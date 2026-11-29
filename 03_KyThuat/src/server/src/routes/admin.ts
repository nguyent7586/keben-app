import { Router } from 'express';
import { HttpError, requireAuth } from '../auth.ts';
import { all, audit, get, run, tx } from '../db.ts';
import { normalizePhone } from './auth.ts';
import { addEvent, bookingSummary, bookingView, helperCard, parseJson } from '../views.ts';
import { notify } from '../loyalty.ts';
import { onCancelled } from '../bookings.ts';

export const adminRouter = Router();
const admin = requireAuth('admin');

adminRouter.get('/admin/stats', admin, (_req, res) => {
  const one = (sql: string) => get<{ v: number }>(sql)?.v ?? 0;
  res.json({
    bookingsToday: one("SELECT COUNT(*) v FROM bookings WHERE date(created_at, '+7 hours') = date('now', '+7 hours')"),
    pending: one("SELECT COUNT(*) v FROM bookings WHERE status = 'pending'"),
    active: one("SELECT COUNT(*) v FROM bookings WHERE status IN ('assigned','on_the_way','in_progress')"),
    completedMonth: one(
      "SELECT COUNT(*) v FROM bookings WHERE status = 'completed' AND strftime('%Y-%m', start_at, '+7 hours') = strftime('%Y-%m','now','+7 hours')",
    ),
    gmvMonth: one(
      "SELECT COALESCE(SUM(total_amount),0) v FROM bookings WHERE status = 'completed' AND strftime('%Y-%m', start_at, '+7 hours') = strftime('%Y-%m','now','+7 hours')",
    ),
    revenueMonth: one(
      "SELECT COALESCE(SUM(platform_fee),0) v FROM bookings WHERE status = 'completed' AND strftime('%Y-%m', start_at, '+7 hours') = strftime('%Y-%m','now','+7 hours')",
    ),
    customers: one("SELECT COUNT(*) v FROM users WHERE role = 'customer' AND deleted_at IS NULL"),
    repeatCustomers: one(
      "SELECT COUNT(*) v FROM (SELECT customer_id FROM bookings WHERE status = 'completed' GROUP BY customer_id HAVING COUNT(*) >= 2)",
    ),
    helpersActive: one("SELECT COUNT(*) v FROM helper_profiles WHERE status = 'active'"),
    helpersOnline: one("SELECT COUNT(*) v FROM helper_profiles WHERE status = 'active' AND online = 1"),
    helpersPending: one("SELECT COUNT(*) v FROM helper_profiles WHERE status = 'pending'"),
    avgRating: one('SELECT COALESCE(ROUND(AVG(rating), 2), 0) v FROM reviews'),
    openComplaints: one("SELECT COUNT(*) v FROM complaints WHERE status != 'resolved'"),
    cancelRate: one(
      "SELECT COALESCE(ROUND(100.0 * SUM(status = 'cancelled') / NULLIF(COUNT(*),0), 1), 0) v FROM bookings",
    ),
  });
});

adminRouter.get('/admin/bookings', admin, (req, res) => {
  const status = String(req.query.status ?? '');
  if (status && status !== 'all') return res.json(bookingSummary('b.status = ?', status));
  res.json(bookingSummary('1=1'));
});

adminRouter.post('/admin/bookings/:id/assign', admin, (req, res) => {
  const id = Number(req.params.id);
  const helperId = Number(req.body?.helperId);
  const h = get("SELECT u.name FROM helper_profiles hp JOIN users u ON u.id = hp.user_id WHERE hp.user_id = ? AND hp.status = 'active'", helperId);
  if (!h) throw new HttpError(400, 'Cộng tác viên không hợp lệ hoặc chưa kích hoạt');
  if (get('SELECT 1 FROM bookings b JOIN blocks bl ON bl.customer_id = b.customer_id WHERE b.id = ? AND bl.helper_id = ?', id, helperId)) {
    throw new HttpError(400, 'Khách đã chặn cộng tác viên này');
  }
  tx(() => {
    const r = run(
      "UPDATE bookings SET helper_id = ?, status = 'assigned' WHERE id = ? AND status IN ('pending','assigned')",
      helperId,
      id,
    );
    if (r.changes !== 1) throw new HttpError(400, 'Chỉ phân công được đơn đang chờ hoặc vừa nhận');
    addEvent(id, req.user!.id, 'status', `Điều phối viên đã phân công ${h.name}.`, 'assigned');
    notify(helperId, 'Bạn được phân công đơn mới', `Mở đơn để xem chi tiết.`, id);
  });
  audit(req.user!.id, 'admin_assign', `${id}:${helperId}`);
  res.json(bookingView(id, req.user!));
});

adminRouter.post('/admin/bookings/:id/payment', admin, (req, res) => {
  const id = Number(req.params.id);
  const status = ['paid', 'unpaid', 'refunded'].includes(req.body?.status) ? req.body.status : null;
  if (!status) throw new HttpError(400, 'Trạng thái thanh toán không hợp lệ');
  run('UPDATE bookings SET payment_status = ? WHERE id = ?', status, id);
  addEvent(id, req.user!.id, 'system', `Cập nhật thanh toán: ${status === 'paid' ? 'đã thanh toán' : status === 'refunded' ? 'đã hoàn tiền' : 'chưa thanh toán'}.`);
  audit(req.user!.id, 'admin_payment', `${id}:${status}`);
  res.json(bookingView(id, req.user!));
});

adminRouter.get('/admin/helpers', admin, (_req, res) => {
  const rows = all(
    `SELECT u.id, u.name, u.phone, hp.status, hp.level, hp.online, hp.verified_background, hp.verified_health,
            hp.rating_sum, hp.rating_count, hp.jobs_done, hp.hospital_ids
     FROM users u JOIN helper_profiles hp ON hp.user_id = u.id WHERE u.deleted_at IS NULL ORDER BY hp.status, u.name`,
  );
  res.json(
    rows.map((r) => ({
      ...r,
      rating: r.rating_count ? Math.round((r.rating_sum / r.rating_count) * 10) / 10 : null,
      hospital_ids: parseJson(r.hospital_ids, []),
    })),
  );
});

adminRouter.post('/admin/helpers', admin, (req, res) => {
  const phone = normalizePhone(req.body?.phone);
  const name = String(req.body?.name ?? '').trim();
  if (!name) throw new HttpError(400, 'Vui lòng nhập tên');
  if (get('SELECT id FROM users WHERE phone = ?', phone)) throw new HttpError(409, 'Số điện thoại đã được sử dụng');
  const id = tx(() => {
    const r = run("INSERT INTO users (phone, name, role) VALUES (?, ?, 'helper')", phone, name.slice(0, 80));
    const id = Number(r.lastInsertRowid);
    run('INSERT INTO helper_profiles (user_id) VALUES (?)', id);
    return id;
  });
  audit(req.user!.id, 'admin_helper_create', String(id));
  res.status(201).json(helperCard(id));
});

/** Duyệt hồ sơ: chỉ kích hoạt khi đã xác minh lý lịch tư pháp và sức khỏe (quy trình 7 bước). */
adminRouter.patch('/admin/helpers/:id', admin, (req, res) => {
  const id = Number(req.params.id);
  const p = get('SELECT * FROM helper_profiles WHERE user_id = ?', id);
  if (!p) throw new HttpError(404, 'Không tìm thấy cộng tác viên');
  const b = req.body ?? {};
  const next = {
    status: ['pending', 'active', 'suspended'].includes(b.status) ? b.status : p.status,
    level: ['tap_su', 'chinh_thuc', 'cao_cap', 'truong_nhom'].includes(b.level) ? b.level : p.level,
    vb: typeof b.verifiedBackground === 'boolean' ? Number(b.verifiedBackground) : p.verified_background,
    vh: typeof b.verifiedHealth === 'boolean' ? Number(b.verifiedHealth) : p.verified_health,
  };
  if (next.status === 'active' && !(next.vb && next.vh)) {
    throw new HttpError(400, 'Cần xác minh lý lịch tư pháp và giấy khám sức khỏe trước khi kích hoạt');
  }
  run(
    'UPDATE helper_profiles SET status = ?, level = ?, verified_background = ?, verified_health = ?, online = CASE WHEN ? = \'active\' THEN online ELSE 0 END WHERE user_id = ?',
    next.status, next.level, next.vb, next.vh, next.status, id,
  );
  audit(req.user!.id, 'admin_helper_update', `${id}:${next.status}`);
  res.json({ ok: true });
});

adminRouter.get('/admin/complaints', admin, (_req, res) => {
  res.json(
    all(
      `SELECT c.*, u.name user_name, u.phone user_phone, b.code booking_code
       FROM complaints c JOIN users u ON u.id = c.user_id LEFT JOIN bookings b ON b.id = c.booking_id
       ORDER BY c.status = 'resolved', c.id DESC`,
    ),
  );
});

adminRouter.patch('/admin/complaints/:id', admin, (req, res) => {
  const status = ['open', 'processing', 'resolved'].includes(req.body?.status) ? req.body.status : 'processing';
  run('UPDATE complaints SET status = ?, resolution = COALESCE(?, resolution) WHERE id = ?', status, req.body?.resolution ?? null, Number(req.params.id));
  audit(req.user!.id, 'admin_complaint', `${req.params.id}:${status}`);
  res.json({ ok: true });
});
