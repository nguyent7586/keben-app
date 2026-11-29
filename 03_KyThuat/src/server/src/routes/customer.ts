import { Router } from 'express';
import { HttpError, requireAuth } from '../auth.ts';
import { all, audit, get, run, tx } from '../db.ts';
import { cancelFee } from '../pricing.ts';
import { createBooking, onCancelled } from '../bookings.ts';
import { ledger, notify } from '../loyalty.ts';
import { addEvent, bookingSummary, bookingView, helperCard, parseJson } from '../views.ts';

export const customerRouter = Router();
const customer = requireAuth('customer');
const anyUser = requireAuth();

const MOBILITY = ['tu_di', 'can_ho_tro', 'xe_lan', 'nam_giuong'];

function hasHealthConsent(userId: number) {
  const c = get<{ granted: number }>(
    "SELECT granted FROM consents WHERE user_id = ? AND kind = 'health_data' ORDER BY id DESC LIMIT 1",
    userId,
  );
  return !!c?.granted;
}

// ---------- Hồ sơ người bệnh ----------
customerRouter.get('/patients', customer, (req, res) => {
  res.json(all('SELECT * FROM patients WHERE owner_id = ? AND deleted_at IS NULL ORDER BY id DESC', req.user!.id));
});

function patientInput(body: any, userId: number) {
  const name = String(body?.name ?? '').trim();
  if (!name) throw new HttpError(400, 'Vui lòng nhập tên người bệnh');
  const mobility = MOBILITY.includes(body?.mobility) ? body.mobility : 'tu_di';
  const careNotes = String(body?.careNotes ?? '').trim().slice(0, 500);
  if (careNotes && !hasHealthConsent(userId)) {
    throw new HttpError(400, 'Cần đồng ý xử lý dữ liệu sức khỏe trước khi lưu ghi chú chăm sóc (Tài khoản → Quyền riêng tư)');
  }
  const birthYear = body?.birthYear ? Number(body.birthYear) : null;
  if (birthYear && (birthYear < 1900 || birthYear > new Date().getFullYear())) throw new HttpError(400, 'Năm sinh không hợp lệ');
  return {
    name: name.slice(0, 80),
    relation: String(body?.relation ?? 'ban_than').slice(0, 30),
    birthYear,
    gender: ['nam', 'nu', 'khac'].includes(body?.gender) ? body.gender : null,
    phone: body?.phone ? String(body.phone).replace(/[^\d+]/g, '').slice(0, 15) : null,
    mobility,
    careNotes,
    patientConsent: body?.patientConsent ? 1 : 0,
  };
}

customerRouter.post('/patients', customer, (req, res) => {
  const p = patientInput(req.body, req.user!.id);
  const r = run(
    `INSERT INTO patients (owner_id, name, relation, birth_year, gender, phone, mobility, care_notes, patient_consent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    req.user!.id, p.name, p.relation, p.birthYear, p.gender, p.phone, p.mobility, p.careNotes, p.patientConsent,
  );
  res.status(201).json(get('SELECT * FROM patients WHERE id = ?', Number(r.lastInsertRowid)));
});

customerRouter.patch('/patients/:id', customer, (req, res) => {
  const existing = get('SELECT id FROM patients WHERE id = ? AND owner_id = ? AND deleted_at IS NULL', Number(req.params.id), req.user!.id);
  if (!existing) throw new HttpError(404, 'Không tìm thấy hồ sơ');
  const p = patientInput(req.body, req.user!.id);
  run(
    `UPDATE patients SET name=?, relation=?, birth_year=?, gender=?, phone=?, mobility=?, care_notes=?, patient_consent=? WHERE id=?`,
    p.name, p.relation, p.birthYear, p.gender, p.phone, p.mobility, p.careNotes, p.patientConsent, existing.id,
  );
  res.json(get('SELECT * FROM patients WHERE id = ?', existing.id));
});

customerRouter.delete('/patients/:id', customer, (req, res) => {
  run(
    "UPDATE patients SET deleted_at = datetime('now'), care_notes = '', phone = NULL WHERE id = ? AND owner_id = ?",
    Number(req.params.id),
    req.user!.id,
  );
  res.json({ ok: true });
});

// ---------- Đặt dịch vụ ----------
customerRouter.post('/bookings', customer, (req, res) => {
  const id = createBooking(req.user!.id, req.body ?? {});
  res.status(201).json(bookingView(id, req.user!));
});

customerRouter.get('/bookings', customer, (req, res) => {
  const rows = bookingSummary('b.customer_id = ?', req.user!.id).map(({ helper_earning, ...r }) => r);
  res.json(rows);
});

customerRouter.get('/bookings/:id', anyUser, (req, res) => {
  res.json(bookingView(Number(req.params.id), req.user!));
});

customerRouter.post('/bookings/:id/cancel', anyUser, (req, res) => {
  const id = Number(req.params.id);
  const view = bookingView(id, req.user!);
  if (!view.can.cancel) throw new HttpError(400, 'Không thể hủy đơn ở trạng thái hiện tại');
  const reason = String(req.body?.reason ?? '').trim().slice(0, 300) || 'Không nêu lý do';
  const isAdmin = req.user!.role === 'admin';
  const fee = isAdmin ? 0 : cancelFee(view.price.total, view.startAt, view.status);
  tx(() => {
    run(
      "UPDATE bookings SET status = 'cancelled', cancel_reason = ?, cancel_fee = ?, cancelled_by = ? WHERE id = ?",
      reason, fee, isAdmin ? 'admin' : 'customer', id,
    );
    addEvent(id, req.user!.id, 'status', `Đơn đã hủy. Lý do: ${reason}${fee ? `. Phí hủy: ${fee.toLocaleString('vi-VN')}đ` : ''}`, 'cancelled');
    onCancelled(id);
  });
  audit(req.user!.id, 'booking_cancel', String(id));
  res.json(bookingView(id, req.user!));
});

customerRouter.post('/bookings/:id/review', customer, (req, res) => {
  const id = Number(req.params.id);
  const view = bookingView(id, req.user!);
  if (!view.can.review || !view.helper) throw new HttpError(400, 'Không thể đánh giá đơn này');
  const rating = Math.round(Number(req.body?.rating));
  if (!(rating >= 1 && rating <= 5)) throw new HttpError(400, 'Vui lòng chọn số sao từ 1 đến 5');
  const tags = Array.isArray(req.body?.tags) ? req.body.tags.slice(0, 6).map((t: unknown) => String(t).slice(0, 40)) : [];
  const tip = Math.max(0, Math.min(500000, Math.round(Number(req.body?.tip) || 0)));
  // Chỉ đánh giá trong 7 ngày sau khi hoàn thành (chính sách đánh giá CTV).
  const doneAt = get<{ t: string }>("SELECT MAX(created_at) t FROM booking_events WHERE booking_id = ? AND status = 'completed'", id)?.t;
  if (doneAt && Date.now() - Date.parse(doneAt.replace(' ', 'T') + 'Z') > 7 * 86400000) {
    throw new HttpError(400, 'Đã quá 7 ngày kể từ khi hoàn thành, không thể đánh giá đơn này');
  }
  const src = req.body?.checks ?? {};
  const checks = Object.fromEntries(
    ['onTime', 'polite', 'careful', 'informed'].filter((k) => typeof src[k] === 'boolean').map((k) => [k, src[k]]),
  );
  const extraMoney = req.body?.extraMoney === true;
  const lowReason = rating <= 3 && ['helper', 'hospital', 'other'].includes(req.body?.lowReason) ? req.body.lowReason : null;
  tx(() => {
    run(
      'INSERT INTO reviews (booking_id, customer_id, helper_id, rating, tags, comment, tip, checks, extra_money, low_reason) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      id, req.user!.id, view.helper!.id, rating, JSON.stringify(tags), String(req.body?.comment ?? '').slice(0, 500), tip,
      JSON.stringify(checks), extraMoney ? 1 : 0, lowReason,
    );
    if (extraMoney) {
      // Câu an toàn: chuyển ngay thành khiếu nại để CSKH xác minh (SOP-07), không tính vào điểm sao.
      run(
        'INSERT INTO complaints (booking_id, user_id, category, content) VALUES (?, ?, ?, ?)',
        id, req.user!.id, 'doi_tien_ngoai', `Khách báo có người đòi thêm tiền ngoài phiếu tính tiền (đơn ${view.code}).`,
      );
      for (const a of all<{ id: number }>("SELECT id FROM users WHERE role = 'admin' AND deleted_at IS NULL")) {
        notify(a.id, `Cảnh báo đơn ${view.code}`, 'Khách báo có người đòi thêm tiền ngoài phiếu. Vui lòng xác minh trong 24 giờ.', id);
      }
    }
    run('UPDATE helper_profiles SET rating_sum = rating_sum + ?, rating_count = rating_count + 1 WHERE user_id = ?', rating, view.helper!.id);
    if (req.body?.favorite) run('INSERT OR IGNORE INTO favorites (customer_id, helper_id) VALUES (?, ?)', req.user!.id, view.helper!.id);
    if (tip > 0) ledger(req.user!.id, 'tip', -tip, 0, `Tip cho ${view.helper!.name} · đơn ${view.code}`, id);
  });
  res.json(bookingView(id, req.user!));
});

// ---------- Tin nhắn trong đơn ----------
customerRouter.get('/bookings/:id/messages', anyUser, (req, res) => {
  const id = Number(req.params.id);
  bookingView(id, req.user!); // kiểm tra quyền
  res.json(
    all(
      `SELECT m.id, m.text, m.created_at, m.sender_id, u.name sender_name, u.role sender_role
       FROM messages m JOIN users u ON u.id = m.sender_id WHERE m.booking_id = ? ORDER BY m.id`,
      id,
    ),
  );
});

customerRouter.post('/bookings/:id/messages', anyUser, (req, res) => {
  const id = Number(req.params.id);
  const view = bookingView(id, req.user!);
  if (!view.can.chat) throw new HttpError(400, 'Chưa thể nhắn tin cho đơn này');
  const text = String(req.body?.text ?? '').trim().slice(0, 1000);
  if (!text) throw new HttpError(400, 'Tin nhắn trống');
  run('INSERT INTO messages (booking_id, sender_id, text) VALUES (?, ?, ?)', id, req.user!.id, text);
  res.status(201).json({ ok: true });
});

// ---------- Người hỗ trợ yêu thích, hồ sơ CTV ----------
customerRouter.get('/favorites', customer, (req, res) => {
  const ids = all<{ helper_id: number }>('SELECT helper_id FROM favorites WHERE customer_id = ?', req.user!.id);
  res.json(ids.map((r) => helperCard(r.helper_id)).filter(Boolean));
});
customerRouter.post('/favorites/:helperId', customer, (req, res) => {
  run('INSERT OR IGNORE INTO favorites (customer_id, helper_id) VALUES (?, ?)', req.user!.id, Number(req.params.helperId));
  res.json({ ok: true });
});
customerRouter.delete('/favorites/:helperId', customer, (req, res) => {
  run('DELETE FROM favorites WHERE customer_id = ? AND helper_id = ?', req.user!.id, Number(req.params.helperId));
  res.json({ ok: true });
});

customerRouter.get('/helpers/:id', anyUser, (req, res) => {
  const card = helperCard(Number(req.params.id));
  if (!card) throw new HttpError(404, 'Không tìm thấy người hỗ trợ');
  const reviews = all(
    `SELECT r.rating, r.tags, r.comment, r.admin_reply, r.created_at FROM reviews r WHERE r.helper_id = ? AND r.excluded = 0 ORDER BY r.created_at DESC LIMIT 20`,
    card.id,
  ).map((r) => ({ ...r, tags: parseJson(r.tags, []) }));
  res.json({ ...card, reviews });
});

// ---------- Khiếu nại ----------
customerRouter.post('/complaints', anyUser, (req, res) => {
  const content = String(req.body?.content ?? '').trim();
  if (content.length < 10) throw new HttpError(400, 'Vui lòng mô tả vấn đề (ít nhất 10 ký tự)');
  const bookingId = req.body?.bookingId ? Number(req.body.bookingId) : null;
  if (bookingId) bookingView(bookingId, req.user!);
  const r = run(
    'INSERT INTO complaints (booking_id, user_id, category, content) VALUES (?, ?, ?, ?)',
    bookingId, req.user!.id, String(req.body?.category ?? 'khac').slice(0, 40), content.slice(0, 2000),
  );
  res.status(201).json({ id: Number(r.lastInsertRowid), message: 'Đã tiếp nhận. Chúng tôi sẽ phản hồi trong vòng 24 giờ.' });
});

customerRouter.get('/complaints', anyUser, (req, res) => {
  res.json(all('SELECT * FROM complaints WHERE user_id = ? ORDER BY id DESC', req.user!.id));
});
