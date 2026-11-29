import { randomBytes } from 'node:crypto';
import { all, get, run } from './db.ts';
import { HttpError } from './auth.ts';

/** 1 điểm cho mỗi 10.000đ khách thanh toán khi đơn hoàn thành. */
export const POINT_PER_VND = 10000;

export const TIERS = [
  { key: 'dong', name: 'Thành viên', min: 0, perks: ['Tích điểm mỗi đơn'] },
  { key: 'bac', name: 'Hạng Bạc', min: 200, perks: ['Tích điểm mỗi đơn', 'Ưu đãi sinh nhật'] },
  { key: 'vang', name: 'Hạng Vàng', min: 1000, perks: ['Tích điểm x1,2', 'Ưu tiên ghép người hỗ trợ cấp cao'] },
  { key: 'kim_cuong', name: 'Hạng Kim Cương', min: 3000, perks: ['Tích điểm x1,5', 'Tổng đài ưu tiên', 'Miễn phụ phí đặt gấp 2 lần/tháng'] },
] as const;

export function pointsOf(userId: number) {
  const r = get<{ balance: number; lifetime: number }>(
    `SELECT COALESCE(SUM(points),0) balance, COALESCE(SUM(CASE WHEN kind IN ('points_earn','points_bonus') THEN points ELSE 0 END),0) lifetime
     FROM transactions WHERE user_id = ?`,
    userId,
  )!;
  const idx = TIERS.reduce((acc, t, i) => (r.lifetime >= t.min ? i : acc), 0);
  const tier = TIERS[idx];
  const next = TIERS[idx + 1] ?? null;
  return {
    balance: r.balance,
    lifetime: r.lifetime,
    tier: { key: tier.key, name: tier.name, perks: tier.perks },
    nextTier: next ? { name: next.name, need: next.min - r.lifetime } : null,
    multiplier: tier.key === 'kim_cuong' ? 1.5 : tier.key === 'vang' ? 1.2 : 1,
  };
}

export function ledger(userId: number, kind: string, amount: number, points: number, note: string, bookingId?: number | null) {
  run(
    'INSERT INTO transactions (user_id, kind, amount, points, booking_id, note) VALUES (?, ?, ?, ?, ?, ?)',
    userId, kind, amount, points, bookingId ?? null, note,
  );
}

export function notify(userId: number, title: string, body: string, bookingId?: number | null) {
  run('INSERT INTO notifications (user_id, title, body, booking_id) VALUES (?, ?, ?, ?)', userId, title, body, bookingId ?? null);
}

export function redeemReward(userId: number, rewardId: number) {
  const reward = get('SELECT * FROM rewards WHERE id = ? AND active = 1', rewardId);
  if (!reward) throw new HttpError(404, 'Ưu đãi không tồn tại');
  const p = pointsOf(userId);
  if (p.balance < reward.points_cost) throw new HttpError(400, `Bạn cần ${reward.points_cost} điểm, hiện có ${p.balance} điểm`);
  const code = 'AT' + randomBytes(3).toString('hex').toUpperCase();
  const expires = new Date(Date.now() + reward.valid_days * 86400000).toISOString();
  run(
    'INSERT INTO user_vouchers (user_id, code, title, percent, max_discount, source, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    userId, code, reward.title, reward.percent, reward.max_discount, 'reward', expires,
  );
  ledger(userId, 'points_redeem', 0, -reward.points_cost, `Đổi điểm: ${reward.title}`);
  return { code, title: reward.title, expiresAt: expires };
}

export function myVouchers(userId: number) {
  const personal = all(
    `SELECT id, code, title, percent, max_discount, expires_at, used_booking_id FROM user_vouchers
     WHERE user_id = ? ORDER BY used_booking_id IS NOT NULL, expires_at`,
    userId,
  ).map((v) => ({ ...v, usable: !v.used_booking_id && new Date(v.expires_at) > new Date() }));
  const used = get<{ n: number }>("SELECT COUNT(*) n FROM bookings WHERE customer_id = ? AND status != 'cancelled'", userId)!.n;
  const publicPromos = all('SELECT code, description title, percent, max_discount, first_order_only FROM promotions WHERE active = 1').map((p) => ({
    ...p,
    usable: !(p.first_order_only && used > 0),
  }));
  return { personal, public: publicPromos };
}
