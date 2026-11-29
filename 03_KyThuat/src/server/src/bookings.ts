import { randomBytes } from 'node:crypto';
import { all, audit, get, run, tx } from './db.ts';
import { HttpError } from './auth.ts';
import { quote } from './pricing.ts';
import { addEvent } from './views.ts';
import { POINT_PER_VND, ledger, notify, pointsOf } from './loyalty.ts';

const PAYMENT = ['cash', 'bank_qr', 'ewallet', 'company'];

export type BookingInput = {
  serviceId: number;
  hospitalId: number;
  patientId: number;
  startAt: string;
  hours: number;
  meetingPoint?: string;
  notes?: string;
  promoCode?: string;
  paymentMethod?: string;
  preferredHelperId?: number | null;
  userPackageId?: number | null;
};

/** Tạo đơn (dùng chung cho đặt lẻ và đặt lặp lại). */
export function createBooking(customerId: number, b: BookingInput, scheduleId: number | null = null): number {
  const patient = get('SELECT * FROM patients WHERE id = ? AND owner_id = ? AND deleted_at IS NULL', Number(b.patientId), customerId);
  if (!patient) throw new HttpError(400, 'Vui lòng chọn hồ sơ người bệnh');
  if (patient.relation !== 'ban_than' && !patient.patient_consent) {
    throw new HttpError(400, 'Đặt hộ cần xác nhận người bệnh (hoặc người đại diện hợp pháp) đã đồng ý sử dụng dịch vụ');
  }
  const hospital = get('SELECT id FROM hospitals WHERE id = ? AND active = 1', Number(b.hospitalId));
  if (!hospital) throw new HttpError(400, 'Vui lòng chọn bệnh viện');
  const paymentMethod = PAYMENT.includes(String(b.paymentMethod)) ? String(b.paymentMethod) : 'cash';
  const q = quote({
    serviceId: Number(b.serviceId),
    startAt: b.startAt,
    hours: Number(b.hours),
    promoCode: b.promoCode,
    customerId,
    userPackageId: b.userPackageId ? Number(b.userPackageId) : null,
  });
  const service = get('SELECT base_hours, name FROM services WHERE id = ?', Number(b.serviceId))!;
  const hours = Math.max(Number(b.hours) || 0, service.base_hours);
  let preferred = b.preferredHelperId
    ? get("SELECT user_id FROM helper_profiles WHERE user_id = ? AND status = 'active'", Number(b.preferredHelperId))
    : null;
  if (preferred && get('SELECT 1 FROM blocks WHERE customer_id = ? AND helper_id = ?', customerId, preferred.user_id)) preferred = null;

  const id = tx(() => {
    const code = 'KB' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + randomBytes(2).toString('hex').toUpperCase();
    const r = run(
      `INSERT INTO bookings (code, customer_id, patient_id, service_id, hospital_id, preferred_helper_id, start_at, hours,
         meeting_point, notes, base_amount, surcharge_amount, discount_amount, total_amount, platform_fee, helper_earning,
         price_breakdown, promo_code, payment_method, schedule_id, user_package_id, voucher_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      code, customerId, patient.id, Number(b.serviceId), hospital.id, preferred?.user_id ?? null,
      new Date(b.startAt).toISOString(), hours, String(b.meetingPoint ?? '').slice(0, 200), String(b.notes ?? '').slice(0, 500),
      q.base, q.surcharge, q.discount, q.total, q.platformFee, q.helperEarning, JSON.stringify(q.lines), q.promoCode,
      q.total === 0 ? 'company' : paymentMethod, scheduleId, q.userPackageId, q.voucherId,
    );
    const id = Number(r.lastInsertRowid);
    if (q.voucherId) run('UPDATE user_vouchers SET used_booking_id = ? WHERE id = ?', id, q.voucherId);
    if (q.userPackageId) run('UPDATE user_packages SET sessions_left = sessions_left - 1 WHERE id = ?', q.userPackageId);
    if (q.total === 0) run("UPDATE bookings SET payment_status = 'paid' WHERE id = ?", id);
    addEvent(
      id,
      customerId,
      'status',
      scheduleId ? 'Đơn tạo tự động từ lịch lặp lại. Hệ thống đang tìm người hỗ trợ.' : 'Đã đặt dịch vụ. Hệ thống đang tìm người hỗ trợ phù hợp.',
      'pending',
    );
    if (preferred) notify(preferred.user_id, 'Khách chọn bạn cho đơn mới', `${service.name} · ${code}`, id);
    return id;
  });
  audit(customerId, scheduleId ? 'booking_auto' : 'booking_create', String(id));
  return id;
}

/** Hoàn thành: ghi nhận thanh toán và cộng điểm cho khách. */
export function onCompleted(bookingId: number) {
  const b = get('SELECT * FROM bookings WHERE id = ?', bookingId)!;
  const p = pointsOf(b.customer_id);
  const points = Math.floor((b.total_amount / POINT_PER_VND) * p.multiplier);
  if (b.total_amount > 0) ledger(b.customer_id, 'booking_payment', -b.total_amount, 0, `Thanh toán đơn ${b.code}`, bookingId);
  if (points > 0) {
    ledger(b.customer_id, 'points_earn', 0, points, `Tích điểm đơn ${b.code}`, bookingId);
    run('UPDATE bookings SET points_earned = ? WHERE id = ?', points, bookingId);
    notify(b.customer_id, `+${points} điểm An Tâm`, `Cảm ơn bạn đã sử dụng dịch vụ. Đơn ${b.code} đã được tích điểm.`, bookingId);
  }
}

/** Hủy: trả lại lượt gói và mã ưu đãi cá nhân, ghi phí hủy (nếu có). */
export function onCancelled(bookingId: number) {
  const b = get('SELECT * FROM bookings WHERE id = ?', bookingId)!;
  if (b.user_package_id) run('UPDATE user_packages SET sessions_left = sessions_left + 1 WHERE id = ?', b.user_package_id);
  if (b.voucher_id) run('UPDATE user_vouchers SET used_booking_id = NULL WHERE id = ?', b.voucher_id);
  if (b.cancel_fee > 0) ledger(b.customer_id, 'cancel_fee', -b.cancel_fee, 0, `Phí hủy đơn ${b.code}`, bookingId);
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Sinh đơn từ lịch lặp lại cho 14 ngày tới (theo giờ Việt Nam). */
export function generateFromSchedules(scheduleId?: number) {
  const schedules = all(
    `SELECT * FROM schedules WHERE active = 1 ${scheduleId ? 'AND id = ?' : ''}`,
    ...(scheduleId ? [scheduleId] : []),
  );
  let created = 0;
  const errors: string[] = [];
  for (const s of schedules) {
    const weekdays: number[] = JSON.parse(s.weekdays);
    for (let i = 0; i < 14; i++) {
      const vnNow = new Date(Date.now() + 7 * 3600000);
      const day = new Date(Date.UTC(vnNow.getUTCFullYear(), vnNow.getUTCMonth(), vnNow.getUTCDate() + i));
      if (!weekdays.includes(day.getUTCDay())) continue;
      const startAt = new Date(`${day.getUTCFullYear()}-${pad(day.getUTCMonth() + 1)}-${pad(day.getUTCDate())}T${s.time}:00+07:00`);
      if (startAt.getTime() < Date.now() + 2 * 3600000) continue;
      const iso = startAt.toISOString();
      if (get('SELECT 1 FROM bookings WHERE schedule_id = ? AND start_at = ?', s.id, iso)) continue;
      let pkgId: number | null = s.user_package_id;
      if (pkgId) {
        const pkg = get('SELECT sessions_left, expires_at FROM user_packages WHERE id = ?', pkgId);
        if (!pkg || pkg.sessions_left <= 0 || new Date(pkg.expires_at) < startAt) pkgId = null;
      }
      try {
        createBooking(
          s.customer_id,
          {
            serviceId: s.service_id,
            hospitalId: s.hospital_id,
            patientId: s.patient_id,
            startAt: iso,
            hours: s.hours,
            meetingPoint: s.meeting_point,
            notes: s.notes,
            paymentMethod: s.payment_method,
            preferredHelperId: s.preferred_helper_id,
            userPackageId: pkgId,
          },
          s.id,
        );
        created++;
      } catch (e: any) {
        errors.push(`${iso}: ${e.message}`);
      }
    }
  }
  return { created, errors };
}
