import { Router } from 'express';
import { HttpError, requireAuth } from '../auth.ts';
import { all, audit, get, run, tx } from '../db.ts';
import { TIERS, ledger, myVouchers, pointsOf, redeemReward } from '../loyalty.ts';
import { generateFromSchedules } from '../bookings.ts';
import { helperCard } from '../views.ts';
import { normalizePhone } from './auth.ts';

export const extrasRouter = Router();
const anyUser = requireAuth();
const customer = requireAuth('customer');
const admin = requireAuth('admin');

// ---------- Trang chủ ----------
const BANNERS = [
  { id: 'first', title: 'Giảm 30% đơn đầu tiên', subtitle: 'Nhập mã CHAOBAN khi đặt', color: '#0B6E6E', action: { type: 'promo', code: 'CHAOBAN' } },
  { id: 'package', title: 'Gói tái khám định kỳ', subtitle: 'Tiết kiệm đến 12% cho người bệnh mãn tính', color: '#7A4FB3', action: { type: 'route', to: '/packages' } },
  { id: 'helper', title: 'Trở thành người hỗ trợ', subtitle: 'Thu nhập linh hoạt, được đào tạo bài bản', color: '#C2571A', action: { type: 'route', to: '/become-helper' } },
  { id: 'business', title: 'Phúc lợi cho doanh nghiệp', subtitle: 'Chăm lo cha mẹ của nhân viên khi đi viện', color: '#1F5FA8', action: { type: 'route', to: '/business' } },
];

extrasRouter.get('/home', customer, (req, res) => {
  const uid = req.user!.id;
  const last = get(
    `SELECT b.id, b.service_id, b.hospital_id, b.patient_id, b.hours, b.meeting_point, b.helper_id,
            s.name service_name, s.icon service_icon, h.short_name hospital_short, p.name patient_name
     FROM bookings b JOIN services s ON s.id = b.service_id JOIN hospitals h ON h.id = b.hospital_id JOIN patients p ON p.id = b.patient_id
     WHERE b.customer_id = ? AND b.status = 'completed' AND p.deleted_at IS NULL ORDER BY b.start_at DESC LIMIT 1`,
    uid,
  );
  const unread = get<{ n: number }>('SELECT COUNT(*) n FROM notifications WHERE user_id = ? AND read_at IS NULL', uid)!.n;
  const vouchers = myVouchers(uid);
  res.json({
    banners: BANNERS,
    lastBooking: last ?? null,
    points: pointsOf(uid),
    unread,
    voucherCount: vouchers.personal.filter((v) => v.usable).length + vouchers.public.filter((v) => v.usable).length,
    activePackages: get<{ n: number }>(
      'SELECT COUNT(*) n FROM user_packages WHERE user_id = ? AND sessions_left > 0 AND expires_at > ?',
      uid,
      new Date().toISOString(),
    )!.n,
  });
});

// ---------- Thông báo ----------
extrasRouter.get('/notifications', anyUser, (req, res) => {
  res.json(all('SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 100', req.user!.id));
});
extrasRouter.get('/notifications/unread', anyUser, (req, res) => {
  res.json(get('SELECT COUNT(*) count FROM notifications WHERE user_id = ? AND read_at IS NULL', req.user!.id));
});
extrasRouter.post('/notifications/read', anyUser, (req, res) => {
  const id = req.body?.id ? Number(req.body.id) : null;
  if (id) run("UPDATE notifications SET read_at = datetime('now') WHERE id = ? AND user_id = ?", id, req.user!.id);
  else run("UPDATE notifications SET read_at = datetime('now') WHERE user_id = ? AND read_at IS NULL", req.user!.id);
  res.json({ ok: true });
});

// ---------- Điểm thưởng, hạng, ưu đãi ----------
extrasRouter.get('/rewards', customer, (req, res) => {
  res.json({
    points: pointsOf(req.user!.id),
    tiers: TIERS,
    catalog: all('SELECT * FROM rewards WHERE active = 1 ORDER BY points_cost'),
    history: all(
      "SELECT id, kind, points, note, created_at FROM transactions WHERE user_id = ? AND points != 0 ORDER BY id DESC LIMIT 50",
      req.user!.id,
    ),
  });
});
extrasRouter.post('/rewards/:id/redeem', customer, (req, res) => {
  const r = tx(() => redeemReward(req.user!.id, Number(req.params.id)));
  audit(req.user!.id, 'reward_redeem', String(req.params.id));
  res.json(r);
});
extrasRouter.get('/vouchers', customer, (req, res) => res.json(myVouchers(req.user!.id)));

extrasRouter.get('/transactions', anyUser, (req, res) => {
  res.json(
    all(
      `SELECT t.*, b.code booking_code FROM transactions t LEFT JOIN bookings b ON b.id = t.booking_id
       WHERE t.user_id = ? AND t.amount != 0 ORDER BY t.id DESC LIMIT 200`,
      req.user!.id,
    ),
  );
});

// ---------- Địa chỉ đã lưu ----------
extrasRouter.get('/addresses', customer, (req, res) => {
  res.json(all('SELECT * FROM addresses WHERE user_id = ? ORDER BY id DESC', req.user!.id));
});
extrasRouter.post('/addresses', customer, (req, res) => {
  const label = String(req.body?.label ?? '').trim().slice(0, 40);
  const address = String(req.body?.address ?? '').trim().slice(0, 200);
  if (!label || !address) throw new HttpError(400, 'Vui lòng nhập tên gợi nhớ và địa chỉ');
  const count = get<{ n: number }>('SELECT COUNT(*) n FROM addresses WHERE user_id = ?', req.user!.id)!.n;
  if (count >= 20) throw new HttpError(400, 'Tối đa 20 địa chỉ');
  const r = run('INSERT INTO addresses (user_id, label, address, note) VALUES (?, ?, ?, ?)', req.user!.id, label, address, String(req.body?.note ?? '').slice(0, 200));
  res.status(201).json(get('SELECT * FROM addresses WHERE id = ?', Number(r.lastInsertRowid)));
});
extrasRouter.delete('/addresses/:id', customer, (req, res) => {
  run('DELETE FROM addresses WHERE id = ? AND user_id = ?', Number(req.params.id), req.user!.id);
  res.json({ ok: true });
});

// ---------- Danh sách chặn ----------
extrasRouter.get('/blocks', customer, (req, res) => {
  const rows = all<{ helper_id: number; reason: string; created_at: string }>('SELECT * FROM blocks WHERE customer_id = ?', req.user!.id);
  res.json(rows.map((r) => ({ ...helperCard(r.helper_id), reason: r.reason, blockedAt: r.created_at })));
});
extrasRouter.post('/blocks/:helperId', customer, (req, res) => {
  const helperId = Number(req.params.helperId);
  if (!get("SELECT 1 FROM helper_profiles WHERE user_id = ?", helperId)) throw new HttpError(404, 'Không tìm thấy người hỗ trợ');
  tx(() => {
    run('INSERT OR REPLACE INTO blocks (customer_id, helper_id, reason) VALUES (?, ?, ?)', req.user!.id, helperId, String(req.body?.reason ?? '').slice(0, 200));
    run('DELETE FROM favorites WHERE customer_id = ? AND helper_id = ?', req.user!.id, helperId);
  });
  audit(req.user!.id, 'block_helper', String(helperId));
  res.json({ ok: true, message: 'Người hỗ trợ này sẽ không nhận được đơn của bạn nữa.' });
});
extrasRouter.delete('/blocks/:helperId', customer, (req, res) => {
  run('DELETE FROM blocks WHERE customer_id = ? AND helper_id = ?', req.user!.id, Number(req.params.helperId));
  res.json({ ok: true });
});

// ---------- Đặt lặp lại ----------
extrasRouter.get('/schedules', customer, (req, res) => {
  const rows = all(
    `SELECT sc.*, s.name service_name, s.icon service_icon, s.code service_code, h.short_name hospital_short, p.name patient_name,
            (SELECT COUNT(*) FROM bookings b WHERE b.schedule_id = sc.id AND b.status IN ('pending','assigned','on_the_way','in_progress')) upcoming
     FROM schedules sc JOIN services s ON s.id = sc.service_id JOIN hospitals h ON h.id = sc.hospital_id JOIN patients p ON p.id = sc.patient_id
     WHERE sc.customer_id = ? ORDER BY sc.active DESC, sc.id DESC`,
    req.user!.id,
  );
  res.json(rows.map((r) => ({ ...r, weekdays: JSON.parse(r.weekdays) })));
});
extrasRouter.post('/schedules', customer, (req, res) => {
  const b = req.body ?? {};
  const weekdays = Array.isArray(b.weekdays) ? [...new Set(b.weekdays.map(Number).filter((d: number) => d >= 0 && d <= 6))] : [];
  if (!weekdays.length) throw new HttpError(400, 'Vui lòng chọn ít nhất một ngày trong tuần');
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(b.time))) throw new HttpError(400, 'Giờ không hợp lệ');
  if (!get('SELECT 1 FROM patients WHERE id = ? AND owner_id = ? AND deleted_at IS NULL', Number(b.patientId), req.user!.id)) throw new HttpError(400, 'Vui lòng chọn người bệnh');
  if (!get('SELECT 1 FROM services WHERE id = ?', Number(b.serviceId))) throw new HttpError(400, 'Dịch vụ không hợp lệ');
  if (!get('SELECT 1 FROM hospitals WHERE id = ?', Number(b.hospitalId))) throw new HttpError(400, 'Vui lòng chọn bệnh viện');
  const r = run(
    `INSERT INTO schedules (customer_id, patient_id, service_id, hospital_id, weekdays, time, hours, meeting_point, notes, payment_method, preferred_helper_id, user_package_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    req.user!.id, Number(b.patientId), Number(b.serviceId), Number(b.hospitalId), JSON.stringify(weekdays), b.time,
    Math.max(1, Math.min(24, Number(b.hours) || 4)), String(b.meetingPoint ?? '').slice(0, 200), String(b.notes ?? '').slice(0, 500),
    ['cash', 'bank_qr', 'ewallet'].includes(b.paymentMethod) ? b.paymentMethod : 'cash',
    b.preferredHelperId ? Number(b.preferredHelperId) : null, b.userPackageId ? Number(b.userPackageId) : null,
  );
  const id = Number(r.lastInsertRowid);
  const gen = generateFromSchedules(id);
  audit(req.user!.id, 'schedule_create', String(id));
  res.status(201).json({ id, ...gen });
});
extrasRouter.patch('/schedules/:id', customer, (req, res) => {
  const active = req.body?.active ? 1 : 0;
  const r = run('UPDATE schedules SET active = ? WHERE id = ? AND customer_id = ?', active, Number(req.params.id), req.user!.id);
  if (!r.changes) throw new HttpError(404, 'Không tìm thấy lịch');
  if (active) generateFromSchedules(Number(req.params.id));
  res.json({ ok: true });
});

// ---------- Gói tháng ----------
extrasRouter.get('/packages', customer, (req, res) => {
  const plans = all(
    `SELECT pp.*, s.name service_name, s.icon service_icon, s.code service_code, s.base_price FROM package_plans pp JOIN services s ON s.id = pp.service_id WHERE pp.active = 1`,
  ).map((p) => ({ ...p, retail: p.base_price * p.sessions, saving: p.base_price * p.sessions - p.price }));
  const mine = all(
    `SELECT up.*, pp.name, pp.service_id, s.name service_name, s.icon service_icon, s.code service_code FROM user_packages up
     JOIN package_plans pp ON pp.id = up.plan_id JOIN services s ON s.id = pp.service_id
     WHERE up.user_id = ? ORDER BY up.id DESC`,
    req.user!.id,
  ).map((p) => ({ ...p, usable: p.sessions_left > 0 && new Date(p.expires_at) > new Date() }));
  res.json({ plans, mine });
});
extrasRouter.post('/packages/:planId/buy', customer, (req, res) => {
  const plan = get('SELECT * FROM package_plans WHERE id = ? AND active = 1', Number(req.params.planId));
  if (!plan) throw new HttpError(404, 'Gói không tồn tại');
  const method = ['cash', 'bank_qr', 'ewallet'].includes(req.body?.paymentMethod) ? req.body.paymentMethod : 'bank_qr';
  const expires = new Date(Date.now() + plan.valid_days * 86400000).toISOString();
  const id = tx(() => {
    const r = run(
      'INSERT INTO user_packages (user_id, plan_id, sessions_total, sessions_left, price, payment_method, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      req.user!.id, plan.id, plan.sessions, plan.sessions, plan.price, method, expires,
    );
    ledger(req.user!.id, 'package_purchase', -plan.price, 0, `Mua ${plan.name}`);
    return Number(r.lastInsertRowid);
  });
  audit(req.user!.id, 'package_buy', String(id));
  res.status(201).json({ id, message: 'Đã đăng ký gói. Bộ phận CSKH sẽ xác nhận thanh toán.' });
});

// ---------- Ứng tuyển cộng tác viên & tài khoản doanh nghiệp ----------
extrasRouter.post('/helper-applications', anyUser, (req, res) => {
  const b = req.body ?? {};
  const name = String(b.name ?? '').trim();
  const area = String(b.area ?? '').trim();
  if (!name || !area) throw new HttpError(400, 'Vui lòng nhập họ tên và khu vực');
  const phone = normalizePhone(b.phone ?? req.user!.phone);
  const birthYear = b.birthYear ? Number(b.birthYear) : null;
  if (birthYear && (birthYear > new Date().getFullYear() - 18 || birthYear < 1950)) throw new HttpError(400, 'Cộng tác viên cần từ 18 tuổi trở lên');
  run(
    'INSERT INTO helper_applications (user_id, name, phone, birth_year, area, experience, availability) VALUES (?, ?, ?, ?, ?, ?, ?)',
    req.user!.id, name.slice(0, 80), phone, birthYear, area.slice(0, 100), String(b.experience ?? '').slice(0, 1000), String(b.availability ?? '').slice(0, 200),
  );
  res.status(201).json({ message: 'Đã nhận hồ sơ. Bộ phận tuyển dụng sẽ liên hệ trong 3 ngày làm việc.' });
});

extrasRouter.post('/business-leads', anyUser, (req, res) => {
  const b = req.body ?? {};
  const company = String(b.company ?? '').trim();
  const contact = String(b.contactName ?? '').trim();
  if (!company || !contact) throw new HttpError(400, 'Vui lòng nhập tên doanh nghiệp và người liên hệ');
  run(
    'INSERT INTO business_leads (user_id, company, contact_name, phone, email, employees, needs) VALUES (?, ?, ?, ?, ?, ?, ?)',
    req.user!.id, company.slice(0, 120), contact.slice(0, 80), normalizePhone(b.phone ?? req.user!.phone),
    String(b.email ?? '').slice(0, 120), String(b.employees ?? '').slice(0, 20), String(b.needs ?? '').slice(0, 1000),
  );
  res.status(201).json({ message: 'Cảm ơn bạn! Chuyên viên doanh nghiệp sẽ liên hệ trong 1 ngày làm việc.' });
});

extrasRouter.get('/admin/applications', admin, (_req, res) => {
  res.json({
    helpers: all("SELECT * FROM helper_applications ORDER BY status = 'new' DESC, id DESC"),
    business: all("SELECT * FROM business_leads ORDER BY status = 'new' DESC, id DESC"),
  });
});
extrasRouter.patch('/admin/applications/:kind/:id', admin, (req, res) => {
  const table = req.params.kind === 'business' ? 'business_leads' : 'helper_applications';
  const allowed = table === 'business_leads' ? ['new', 'contacted', 'won', 'lost'] : ['new', 'contacted', 'approved', 'rejected'];
  if (!allowed.includes(req.body?.status)) throw new HttpError(400, 'Trạng thái không hợp lệ');
  const id = Number(req.params.id);
  tx(() => {
    run(`UPDATE ${table} SET status = ? WHERE id = ?`, req.body.status, id);
    if (table === 'helper_applications' && req.body.status === 'approved') {
      const a = get('SELECT * FROM helper_applications WHERE id = ?', id)!;
      const u = get('SELECT id, role FROM users WHERE phone = ? AND deleted_at IS NULL', a.phone);
      if (!u) {
        const r = run("INSERT INTO users (phone, name, role) VALUES (?, ?, 'helper')", a.phone, a.name);
        run('INSERT INTO helper_profiles (user_id, bio) VALUES (?, ?)', Number(r.lastInsertRowid), a.experience);
      } else if (u.role === 'customer') {
        const hasBookings = get('SELECT 1 FROM bookings WHERE customer_id = ?', u.id);
        if (hasBookings) throw new HttpError(400, 'Số điện thoại này đang là tài khoản khách hàng có đơn. Vui lòng dùng số khác cho tài khoản cộng tác viên.');
        run("UPDATE users SET role = 'helper' WHERE id = ?", u.id);
        run('INSERT OR IGNORE INTO helper_profiles (user_id, bio) VALUES (?, ?)', u.id, a.experience);
      }
    }
  });
  audit(req.user!.id, `admin_${table}`, `${id}:${req.body.status}`);
  res.json({ ok: true });
});

/** Phản hồi công khai của nhà vận hành dưới đánh giá (như "Phản hồi từ nhà phát triển"). */
extrasRouter.post('/admin/reviews/:bookingId/reply', admin, (req, res) => {
  const text = String(req.body?.reply ?? '').trim().slice(0, 1000);
  if (!text) throw new HttpError(400, 'Nội dung phản hồi trống');
  run('UPDATE reviews SET admin_reply = ? WHERE booking_id = ?', text, Number(req.params.bookingId));
  res.json({ ok: true });
});
