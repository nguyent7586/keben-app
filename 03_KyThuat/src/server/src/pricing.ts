import { get } from './db.ts';
import { HttpError } from './auth.ts';

/** Tỉ lệ phí nền tảng (CLAUDE.md mục 6.1: 20–25%). */
export const PLATFORM_FEE_RATE = 0.22;
export const NIGHT_SURCHARGE = 0.2; // ca bắt đầu 20:00–05:59
export const WEEKEND_SURCHARGE = 0.1; // thứ Bảy, Chủ nhật
export const URGENT_SURCHARGE = 0.15; // đặt gấp, bắt đầu trong vòng 3 giờ
export const MIN_LEAD_MINUTES = 60;

export type PriceLine = { label: string; amount: number };
export type Quote = {
  base: number;
  surcharge: number;
  discount: number;
  total: number;
  platformFee: number;
  helperEarning: number;
  lines: PriceLine[];
  promoCode: string | null;
  voucherId: number | null;
  userPackageId: number | null;
};

type Service = { id: number; name: string; unit: string; base_hours: number; base_price: number; extra_hour_price: number };

const round1k = (n: number) => Math.round(n / 1000) * 1000;

/** Giờ địa phương Việt Nam (UTC+7) của một thời điểm ISO. */
function vnParts(iso: string) {
  const d = new Date(new Date(iso).getTime() + 7 * 3600 * 1000);
  return { hour: d.getUTCHours(), day: d.getUTCDay() };
}

export function quote(input: {
  serviceId: number;
  startAt: string;
  hours: number;
  promoCode?: string | null;
  customerId?: number;
  userPackageId?: number | null;
  now?: Date;
}): Quote {
  const service = get<Service>('SELECT * FROM services WHERE id = ? AND active = 1', input.serviceId);
  if (!service) throw new HttpError(400, 'Dịch vụ không tồn tại');
  const start = new Date(input.startAt);
  if (Number.isNaN(start.getTime())) throw new HttpError(400, 'Thời gian bắt đầu không hợp lệ');
  const now = input.now ?? new Date();
  const leadMin = (start.getTime() - now.getTime()) / 60000;
  if (leadMin < MIN_LEAD_MINUTES) throw new HttpError(400, `Vui lòng đặt trước ít nhất ${MIN_LEAD_MINUTES} phút`);
  const hours = Math.max(service.base_hours, Math.min(24, Math.round(input.hours || service.base_hours)));

  const lines: PriceLine[] = [];
  const base = service.base_price;
  lines.push({ label: `${service.name} (${service.base_hours} giờ)`, amount: base });
  const extraHours = hours - service.base_hours;
  let subtotal = base;
  if (extraHours > 0) {
    const extra = extraHours * service.extra_hour_price;
    lines.push({ label: `Thêm ${extraHours} giờ`, amount: extra });
    subtotal += extra;
  }

  const { hour, day } = vnParts(input.startAt);
  let surcharge = 0;
  if (hour >= 20 || hour < 6) {
    const s = round1k(subtotal * NIGHT_SURCHARGE);
    lines.push({ label: 'Phụ phí ca đêm (20%)', amount: s });
    surcharge += s;
  }
  if (day === 0 || day === 6) {
    const s = round1k(subtotal * WEEKEND_SURCHARGE);
    lines.push({ label: 'Phụ phí cuối tuần (10%)', amount: s });
    surcharge += s;
  }
  if (leadMin < 180) {
    const s = round1k(subtotal * URGENT_SURCHARGE);
    lines.push({ label: 'Phụ phí đặt gấp (15%)', amount: s });
    surcharge += s;
  }

  // Dùng lượt trong gói tháng: gói trả trước phần giá cơ bản; giờ thêm và phụ phí vẫn tính.
  let packageCovered = 0;
  let packageCredit = 0;
  let userPackageId: number | null = null;
  if (input.userPackageId) {
    const pkg = get(
      `SELECT up.*, pp.service_id, pp.name FROM user_packages up JOIN package_plans pp ON pp.id = up.plan_id
       WHERE up.id = ? AND up.user_id = ?`,
      input.userPackageId,
      input.customerId ?? -1,
    );
    if (!pkg) throw new HttpError(400, 'Gói không hợp lệ');
    if (pkg.service_id !== service.id) throw new HttpError(400, 'Gói này không áp dụng cho dịch vụ đã chọn');
    if (pkg.sessions_left <= 0) throw new HttpError(400, 'Gói đã dùng hết lượt');
    if (new Date(pkg.expires_at) < start) throw new HttpError(400, 'Gói hết hạn trước ngày hẹn');
    packageCovered = base;
    packageCredit = Math.round(pkg.price / pkg.sessions_total);
    userPackageId = pkg.id;
    lines.push({ label: `Trừ 1 lượt "${pkg.name}"`, amount: -base });
  }

  let discount = 0;
  let promoCode: string | null = null;
  let voucherId: number | null = null;
  if (input.promoCode) {
    const code = input.promoCode.trim().toUpperCase();
    let promo = get<{ code: string; percent: number; max_discount: number; first_order_only: number }>(
      'SELECT * FROM promotions WHERE code = ? AND active = 1',
      code,
    );
    if (!promo && input.customerId) {
      const v = get(
        "SELECT * FROM user_vouchers WHERE code = ? AND user_id = ? AND used_booking_id IS NULL AND expires_at > ?",
        code,
        input.customerId,
        new Date().toISOString(),
      );
      if (v) {
        promo = { code: v.code, percent: v.percent, max_discount: v.max_discount, first_order_only: 0 };
        voucherId = v.id;
      }
    }
    if (!promo) throw new HttpError(400, 'Mã ưu đãi không hợp lệ hoặc đã hết hạn');
    if (promo.first_order_only && input.customerId) {
      const used = get<{ n: number }>(
        "SELECT COUNT(*) n FROM bookings WHERE customer_id = ? AND status != 'cancelled'",
        input.customerId,
      );
      if (used && used.n > 0) throw new HttpError(400, 'Mã này chỉ áp dụng cho đơn đầu tiên');
    }
    discount = Math.min(promo.max_discount, round1k(((subtotal - packageCovered + surcharge) * promo.percent) / 100));
    lines.push({ label: `Ưu đãi ${code}`, amount: -discount });
    promoCode = code;
  }

  const gross = subtotal + surcharge;
  const total = gross - packageCovered - discount;
  // Ưu đãi do nền tảng chịu: thu nhập CTV tính trên giá trước ưu đãi.
  const helperEarning = round1k(gross * (1 - PLATFORM_FEE_RATE));
  return {
    base: subtotal,
    surcharge,
    discount: discount + packageCovered,
    total,
    platformFee: total + packageCredit - helperEarning,
    helperEarning,
    lines,
    promoCode,
    voucherId,
    userPackageId,
  };
}

/** Phí hủy theo thời điểm hủy so với giờ bắt đầu (chính sách hủy). */
export function cancelFee(total: number, startAt: string, status: string, now = new Date()): number {
  if (status === 'pending') return 0;
  const hoursLeft = (new Date(startAt).getTime() - now.getTime()) / 3600000;
  if (hoursLeft >= 6) return 0;
  if (hoursLeft >= 2) return round1k(total * 0.2);
  return round1k(total * 0.5);
}
