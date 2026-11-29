import { Router } from 'express';
import { HttpError, requireAuth } from '../auth.ts';
import { all, audit, get, run, tx } from '../db.ts';
import { addEvent, bookingSummary, bookingView, parseJson } from '../views.ts';
import { onCompleted } from '../bookings.ts';
import { activeTiers, helperStanding, jobMeta, minutesLeft, monthlyBonus, TIERS } from '../standing.ts';

export const helperRouter = Router();
const helper = requireAuth('helper');

const NEXT: Record<string, { to: string; message: string }> = {
  assigned: { to: 'on_the_way', message: 'Người hỗ trợ đang trên đường đến điểm hẹn.' },
  on_the_way: { to: 'in_progress', message: 'Người hỗ trợ đã đến và bắt đầu hỗ trợ.' },
  in_progress: { to: 'completed', message: 'Đã hoàn thành dịch vụ.' },
};

function activeProfile(userId: number) {
  const p = get('SELECT * FROM helper_profiles WHERE user_id = ?', userId);
  if (!p) throw new HttpError(403, 'Chưa có hồ sơ cộng tác viên');
  return p;
}

helperRouter.get('/helper/profile', helper, (req, res) => {
  const p = activeProfile(req.user!.id);
  res.json({ ...p, hospital_ids: parseJson(p.hospital_ids, []), trained_modules: parseJson(p.trained_modules, []) });
});

helperRouter.patch('/helper/profile', helper, (req, res) => {
  activeProfile(req.user!.id);
  const online = typeof req.body?.online === 'boolean' ? (req.body.online ? 1 : 0) : null;
  const bio = req.body?.bio != null ? String(req.body.bio).slice(0, 500) : null;
  const hospitalIds = Array.isArray(req.body?.hospitalIds) ? JSON.stringify(req.body.hospitalIds.map(Number).filter(Boolean)) : null;
  run(
    'UPDATE helper_profiles SET online = COALESCE(?, online), bio = COALESCE(?, bio), hospital_ids = COALESCE(?, hospital_ids) WHERE user_id = ?',
    online, bio, hospitalIds, req.user!.id,
  );
  res.json({ ok: true });
});

/** Đơn đang chờ: ưu tiên đơn khách chọn đích danh mình, lọc theo bệnh viện CTV đăng ký. */
helperRouter.get('/helper/jobs/open', helper, (req, res) => {
  const p = activeProfile(req.user!.id);
  if (p.status !== 'active') return res.json([]);
  const hospitals = parseJson<number[]>(p.hospital_ids, []);
  const filter = hospitals.length ? `AND b.hospital_id IN (${hospitals.map(() => '?').join(',')})` : '';
  const rows = bookingSummary(
    `b.status = 'pending' AND b.helper_id IS NULL AND datetime(b.start_at) > datetime('now')
     AND (b.preferred_helper_id IS NULL OR b.preferred_helper_id = ?)
     AND NOT EXISTS (SELECT 1 FROM blocks bl WHERE bl.customer_id = b.customer_id AND bl.helper_id = ?) ${filter}`,
    req.user!.id,
    req.user!.id,
    ...hospitals,
  ).map(({ customer_name, total_amount, ...r }) => r);
  // Ưu tiên theo hạng: CTV hạng cao thấy đơn trước (cửa sổ ưu tiên), CTV mới được ưu tiên đơn đơn giản.
  const { tier } = helperStanding(req.user!.id);
  const present = activeTiers();
  const meta = jobMeta(rows.map((r) => r.id));
  const visible = rows.filter((r) => {
    const m = meta.get(r.id);
    return m ? minutesLeft(m, req.user!.id, tier, present) === 0 : false;
  });
  res.json(visible.reverse());
});

helperRouter.post('/helper/jobs/:id/accept', helper, (req, res) => {
  const id = Number(req.params.id);
  const p = activeProfile(req.user!.id);
  if (p.status !== 'active') throw new HttpError(403, 'Tài khoản cộng tác viên chưa được kích hoạt');
  const clash = get(
    `SELECT b2.id FROM bookings b1, bookings b2
     WHERE b1.id = ? AND b2.helper_id = ? AND b2.status IN ('assigned','on_the_way','in_progress')
       AND datetime(b2.start_at) < datetime(b1.start_at, '+' || b1.hours || ' hours')
       AND datetime(b1.start_at) < datetime(b2.start_at, '+' || b2.hours || ' hours')`,
    id,
    req.user!.id,
  );
  if (clash) throw new HttpError(409, 'Bạn đã có đơn khác trùng thời gian');
  const m = jobMeta([id]).get(id);
  if (m) {
    const left = minutesLeft(m, req.user!.id, helperStanding(req.user!.id).tier, activeTiers());
    if (left === null) throw new HttpError(403, 'Đơn này cần người hỗ trợ có điểm uy tín cao hơn');
    if (left > 0) throw new HttpError(409, `Đơn đang trong thời gian ưu tiên cho người hỗ trợ hạng cao hơn, vui lòng thử lại sau ${left} phút`);
  }
  if (get('SELECT 1 FROM bookings b JOIN blocks bl ON bl.customer_id = b.customer_id WHERE b.id = ? AND bl.helper_id = ?', id, req.user!.id)) {
    throw new HttpError(403, 'Bạn không thể nhận đơn này');
  }
  const ok = tx(() => {
    const r = run(
      `UPDATE bookings SET helper_id = ?, status = 'assigned'
       WHERE id = ? AND status = 'pending' AND helper_id IS NULL AND (preferred_helper_id IS NULL OR preferred_helper_id = ?)`,
      req.user!.id, id, req.user!.id,
    );
    if (r.changes !== 1) return false;
    addEvent(id, req.user!.id, 'status', `${req.user!.name} đã nhận đơn.`, 'assigned');
    return true;
  });
  if (!ok) throw new HttpError(409, 'Đơn đã có người khác nhận');
  audit(req.user!.id, 'job_accept', String(id));
  res.json(bookingView(id, req.user!));
});

helperRouter.get('/helper/jobs', helper, (req, res) => {
  res.json(bookingSummary('b.helper_id = ?', req.user!.id).map(({ total_amount, ...r }) => r));
});

helperRouter.post('/helper/jobs/:id/advance', helper, (req, res) => {
  const id = Number(req.params.id);
  const b = get('SELECT status, helper_id FROM bookings WHERE id = ?', id);
  if (!b || b.helper_id !== req.user!.id) throw new HttpError(404, 'Không tìm thấy đơn');
  const step = NEXT[b.status];
  if (!step) throw new HttpError(400, 'Không thể cập nhật trạng thái đơn này');
  const note = String(req.body?.message ?? '').trim().slice(0, 500);
  tx(() => {
    const r = run('UPDATE bookings SET status = ? WHERE id = ? AND status = ?', step.to, id, b.status);
    if (r.changes !== 1) throw new HttpError(409, 'Trạng thái đơn đã thay đổi, vui lòng tải lại');
    addEvent(id, req.user!.id, step.to === 'in_progress' ? 'checkin' : 'status', note ? `${step.message} ${note}` : step.message, step.to);
    if (step.to === 'completed') {
      run('UPDATE helper_profiles SET jobs_done = jobs_done + 1 WHERE user_id = ?', req.user!.id);
      onCompleted(id);
    }
  });
  audit(req.user!.id, `job_${step.to}`, String(id));
  res.json(bookingView(id, req.user!));
});

/** Cập nhật tiến trình cho người nhà (mỗi 1–2 giờ trong ca dài — SOP). */
helperRouter.post('/helper/jobs/:id/update', helper, (req, res) => {
  const id = Number(req.params.id);
  const b = get('SELECT status, helper_id FROM bookings WHERE id = ?', id);
  if (!b || b.helper_id !== req.user!.id) throw new HttpError(404, 'Không tìm thấy đơn');
  if (!['on_the_way', 'in_progress'].includes(b.status)) throw new HttpError(400, 'Chỉ cập nhật khi đang thực hiện đơn');
  const message = String(req.body?.message ?? '').trim().slice(0, 500);
  if (!message) throw new HttpError(400, 'Vui lòng nhập nội dung cập nhật');
  addEvent(id, req.user!.id, 'update', message);
  res.json(bookingView(id, req.user!));
});

helperRouter.get('/helper/earnings', helper, (req, res) => {
  const sum = (where: string) =>
    get<{ n: number; total: number }>(
      `SELECT COUNT(*) n, COALESCE(SUM(b.helper_earning + COALESCE(r.tip, 0)), 0) total
       FROM bookings b LEFT JOIN reviews r ON r.booking_id = b.id
       WHERE b.helper_id = ? AND b.status = 'completed' AND ${where}`,
      req.user!.id,
    )!;
  const p = activeProfile(req.user!.id);
  res.json({
    today: sum("date(b.start_at, '+7 hours') = date('now', '+7 hours')"),
    week: sum("datetime(b.start_at) >= datetime('now', '-7 days')"),
    month: sum("strftime('%Y-%m', b.start_at, '+7 hours') = strftime('%Y-%m', 'now', '+7 hours')"),
    all: sum('1=1'),
    rating: p.rating_count ? Math.round((p.rating_sum / p.rating_count) * 10) / 10 : null,
    ratingCount: p.rating_count,
    level: p.level,
    recent: all(
      `SELECT b.id, b.code, b.start_at, b.helper_earning, COALESCE(r.tip,0) tip, s.name service_name
       FROM bookings b JOIN services s ON s.id = b.service_id LEFT JOIN reviews r ON r.booking_id = b.id
       WHERE b.helper_id = ? AND b.status = 'completed' ORDER BY b.start_at DESC LIMIT 20`,
      req.user!.id,
    ),
  });
});

/** CTV báo nghỉ một đơn đã nhận: đơn quay lại hàng chờ. Báo dưới 12 giờ trước giờ hẹn bị ghi nhận vào độ tin cậy. */
helperRouter.post('/helper/jobs/:id/release', helper, (req, res) => {
  const id = Number(req.params.id);
  const b = get('SELECT status, helper_id, start_at, code FROM bookings WHERE id = ?', id);
  if (!b || b.helper_id !== req.user!.id) throw new HttpError(404, 'Không tìm thấy đơn');
  if (b.status !== 'assigned') throw new HttpError(400, 'Chỉ báo nghỉ được khi chưa bắt đầu đi');
  const reason = String(req.body?.reason ?? '').trim().slice(0, 300);
  if (reason.length < 5) throw new HttpError(400, 'Vui lòng ghi lý do báo nghỉ');
  const late = Date.parse(b.start_at) - Date.now() < 12 * 3600000;
  tx(() => {
    run("UPDATE bookings SET helper_id = NULL, status = 'pending' WHERE id = ? AND status = 'assigned'", id);
    addEvent(id, req.user!.id, 'status', 'Người hỗ trợ đã báo nghỉ. Hệ thống đang tìm người thay.', 'pending');
    if (late) run("INSERT INTO helper_incidents (helper_id, booking_id, kind, note) VALUES (?, ?, 'late_release', ?)", req.user!.id, id, reason);
  });
  audit(req.user!.id, 'job_release', `${id}:${late ? 'late' : 'ok'}`);
  res.json({ ok: true, late });
});

/** Điểm uy tín, hạng, thưởng doanh số tháng của CTV (minh bạch với CTV). */
helperRouter.get('/helper/standing', helper, (req, res) => {
  activeProfile(req.user!.id);
  const standing = helperStanding(req.user!.id);
  res.json({
    ...standing,
    windowMinutes: TIERS[standing.tier].window,
    bonus: monthlyBonus(req.user!.id, undefined, standing),
    lowReviews: all(
      `SELECT r.booking_id, b.code, r.rating, r.comment, r.low_reason, r.helper_note, r.excluded, r.created_at
       FROM reviews r JOIN bookings b ON b.id = r.booking_id
       WHERE r.helper_id = ? AND r.rating <= 3 ORDER BY r.created_at DESC LIMIT 20`,
      req.user!.id,
    ),
  });
});

/** CTV gửi giải trình cho đánh giá thấp (CSKH xác minh, có thể loại khỏi điểm). */
helperRouter.post('/helper/reviews/:bookingId/note', helper, (req, res) => {
  const note = String(req.body?.note ?? '').trim().slice(0, 500);
  if (note.length < 5) throw new HttpError(400, 'Vui lòng ghi nội dung giải trình');
  const r = run('UPDATE reviews SET helper_note = ? WHERE booking_id = ? AND helper_id = ?', note, Number(req.params.bookingId), req.user!.id);
  if (r.changes !== 1) throw new HttpError(404, 'Không tìm thấy đánh giá');
  res.json({ ok: true });
});
