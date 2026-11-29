/**
 * Điểm uy tín, hạng CTV, ưu tiên nhận đơn và thưởng doanh số.
 * Theo chính sách 05_CongTacVien/05_ChinhSachDanhGiaUuTienThuong_v0.1_20261129.md (số liệu là giả định).
 */
import { all, get, run } from './db.ts';

export type TierCode = 'kim_cuong' | 'vang' | 'bac' | 'moi' | 'can_cai_thien';

export const TIERS: Record<TierCode, { label: string; window: number; rank: number }> = {
  kim_cuong: { label: 'Kim cương', window: 0, rank: 0 },
  vang: { label: 'Vàng', window: 10, rank: 1 },
  bac: { label: 'Bạc', window: 20, rank: 2 },
  moi: { label: 'Mới', window: 20, rank: 2 },
  can_cai_thien: { label: 'Cần cải thiện', window: 20, rank: 3 },
};

const WINDOW_DAYS = 90;
const PRIOR_MEAN = 4.6;
const PRIOR_WEIGHT = 10;
/** Dịch vụ đơn giản: dành cơ hội cho CTV mới (không phải chờ cửa sổ ưu tiên). */
const SIMPLE_SERVICES = ['DI_KHAM', 'NHAP_VIEN', 'XUAT_VIEN', 'TAI_KHAM'];
/** Mốc thưởng doanh số tháng (đồng) — hạng Vàng; Kim cương +20%. */
export const MILESTONES: [number, number][] = [
  [15_000_000, 500_000],
  [12_000_000, 350_000],
  [9_000_000, 200_000],
  [6_000_000, 100_000],
];
export const PERSONAL_CAP = 0.25; // thưởng ≤ 25% biên nền tảng từ đơn của CTV
export const FUND_CAP = 0.1; // tổng thưởng ≤ 10% biên toàn nền tảng
const VAT = 0.1;
const PAY_FEE = 0.015;
const PER_ORDER_COST = 13_000; // hoa hồng giới thiệu + xử lý đơn (giả định của mô hình hoà vốn)

const clamp = (n: number) => Math.max(0, Math.min(100, n));
const round1 = (n: number) => Math.round(n * 10) / 10;

/** Biên đóng góp ước tính của một đơn cho nền tảng (cùng giả định với mô hình hoà vốn). */
export function contribution(platformFee: number, gross: number, hours: number) {
  return platformFee / (1 + VAT) - gross * PAY_FEE - PER_ORDER_COST - (hours >= 12 ? 5_000 : 3_000);
}

export function helperStanding(helperId: number) {
  const since = `-${WINDOW_DAYS} days`;
  const r = get<{ s: number; n: number }>(
    `SELECT COALESCE(SUM(r.rating), 0) s, COUNT(*) n FROM reviews r
     WHERE r.helper_id = ? AND r.excluded = 0 AND COALESCE(r.low_reason, '') <> 'hospital'
       AND r.customer_id <> r.helper_id AND datetime(r.created_at) >= datetime('now', ?)`,
    helperId,
    since,
  )!;
  const stars = (r.s + PRIOR_MEAN * PRIOR_WEIGHT) / (r.n + PRIOR_WEIGHT);

  const jobs = get<{ n: number; on_time: number; reported: number }>(
    `SELECT COUNT(*) n,
       SUM(CASE WHEN (SELECT MIN(datetime(e.created_at)) FROM booking_events e WHERE e.booking_id = b.id AND e.status = 'in_progress')
                     <= datetime(b.start_at, '+10 minutes') THEN 1 ELSE 0 END) on_time,
       SUM(CASE WHEN (SELECT COUNT(*) FROM booking_events e WHERE e.booking_id = b.id AND e.kind = 'update')
                     >= (CASE WHEN b.hours >= 8 THEN b.hours / 2 ELSE 1 END) THEN 1 ELSE 0 END) reported
     FROM bookings b WHERE b.helper_id = ? AND b.status = 'completed' AND datetime(b.start_at) >= datetime('now', ?)`,
    helperId,
    since,
  )!;
  const inc = get<{ late: number; noshow: number; complaint: number; violation: number }>(
    `SELECT SUM(kind = 'late_release') late, SUM(kind = 'no_show') noshow, SUM(kind = 'complaint') complaint, SUM(kind = 'violation') violation
     FROM helper_incidents WHERE helper_id = ? AND datetime(created_at) >= datetime('now', ?)`,
    helperId,
    since,
  )!;
  const late = inc.late ?? 0, noshow = inc.noshow ?? 0, complaint = inc.complaint ?? 0, violation = inc.violation ?? 0;

  const components = {
    rating: clamp(((stars - 3) / 2) * 100),
    onTime: jobs.n ? (100 * (jobs.on_time ?? 0)) / jobs.n : 100,
    reporting: jobs.n ? (100 * (jobs.reported ?? 0)) / jobs.n : 100,
    reliability: clamp(100 - 20 * late - 50 * noshow),
  };
  const deduction = 10 * complaint + 30 * violation;
  const score = clamp(components.rating * 0.5 + components.onTime * 0.2 + components.reporting * 0.15 + components.reliability * 0.15 - deduction);

  let tier: TierCode;
  if (jobs.n < 10) tier = 'moi';
  else if (score >= 92 && jobs.n >= 30 && stars >= 4.8) tier = 'kim_cuong';
  else if (score >= 85 && jobs.n >= 15 && stars >= 4.6) tier = 'vang';
  else if (score >= 75) tier = 'bac';
  else tier = 'can_cai_thien';

  const next =
    tier === 'kim_cuong'
      ? null
      : tier === 'vang'
        ? { tier: 'kim_cuong', needs: needs(score, 92, jobs.n, 30, stars, 4.8) }
        : { tier: 'vang', needs: needs(score, 85, jobs.n, 15, stars, 4.6) };

  return {
    tier,
    tierLabel: TIERS[tier].label,
    score: round1(score),
    stars: Math.round(stars * 100) / 100,
    reviews90: r.n,
    jobs90: jobs.n,
    components: Object.fromEntries(Object.entries(components).map(([k, v]) => [k, round1(v)])) as typeof components,
    deduction,
    incidents: { late, noshow, complaint, violation },
    next,
  };
}

function needs(score: number, minScore: number, jobs: number, minJobs: number, stars: number, minStars: number) {
  const out: string[] = [];
  if (jobs < minJobs) out.push(`thêm ${minJobs - jobs} đơn hoàn thành`);
  if (stars < minStars) out.push(`điểm sao từ ${minStars}`);
  if (score < minScore) out.push(`điểm uy tín từ ${minScore}`);
  return out;
}

/** Huy hiệu khách nhìn thấy (không hiển thị hạng Bạc, Cần cải thiện). */
export function publicTier(helperId: number) {
  const t = helperStanding(helperId).tier;
  return t === 'kim_cuong' || t === 'vang' || t === 'moi' ? { code: t, label: TIERS[t].label } : null;
}

// ---------- Ưu tiên nhận đơn ----------

type JobMeta = { id: number; created_at: string; start_at: string; hours: number; user_package_id: number | null; preferred_helper_id: number | null; service_code: string };

/** Hạng của các CTV đang hoạt động và bật nhận đơn (để biết có ai ở hạng cao hơn không). */
export function activeTiers(): Set<TierCode> {
  const ids = all<{ user_id: number }>("SELECT user_id FROM helper_profiles WHERE status = 'active' AND online = 1");
  return new Set(ids.map((h) => helperStanding(h.user_id).tier));
}

const isHighValue = (j: JobMeta) => j.hours >= 12 || !!j.user_package_id;

/**
 * Số phút CTV phải chờ (tính từ lúc tạo đơn) mới được thấy/nhận đơn; null = không bao giờ.
 * Cửa sổ dịch theo hạng tốt nhất đang có người, nên không có ai hạng cao hơn thì không phải chờ.
 */
export function waitMinutes(j: JobMeta, helperId: number, tier: TierCode, present: Set<TierCode>): number | null {
  if (tier === 'can_cai_thien' && isHighValue(j)) return null;
  if (j.preferred_helper_id === helperId) return 0;
  const minutesToStart = (Date.parse(j.start_at) - Date.now()) / 60000;
  if (minutesToStart < 180) return 0; // đơn gấp: mở cho tất cả
  const best = Math.min(...[...present, tier].map((t) => TIERS[t].window));
  const own = tier === 'moi' && SIMPLE_SERVICES.includes(j.service_code) ? 0 : TIERS[tier].window;
  return Math.max(0, own - best);
}

export function jobMeta(ids: number[]): Map<number, JobMeta> {
  if (!ids.length) return new Map();
  const rows = all<JobMeta>(
    `SELECT b.id, b.created_at, b.start_at, b.hours, b.user_package_id, b.preferred_helper_id, s.code service_code
     FROM bookings b JOIN services s ON s.id = b.service_id WHERE b.id IN (${ids.map(() => '?').join(',')})`,
    ...ids,
  );
  return new Map(rows.map((r) => [r.id, r]));
}

/** Đơn đã mở cho CTV này chưa; trả về số phút còn phải chờ (0 = được nhận). */
export function minutesLeft(j: JobMeta, helperId: number, tier: TierCode, present: Set<TierCode>): number | null {
  const wait = waitMinutes(j, helperId, tier, present);
  if (wait === null) return null;
  const age = (Date.now() - Date.parse(j.created_at.replace(' ', 'T') + 'Z')) / 60000;
  return Math.max(0, Math.ceil(wait - age));
}

// ---------- Thưởng doanh số tháng ----------

export function bonusEnabled() {
  return get<{ value: string }>("SELECT value FROM settings WHERE key = 'bonus_enabled'")?.value === '1';
}
export function setBonusEnabled(on: boolean) {
  run("INSERT INTO settings (key, value) VALUES ('bonus_enabled', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value", on ? '1' : '0');
}

/** Tháng theo giờ Việt Nam, dạng YYYY-MM. */
export const currentMonth = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 7);

function monthTotals(helperId: number | null, month: string) {
  return get<{ gross: number; contrib: number; n: number }>(
    `SELECT COALESCE(SUM(b.platform_fee + b.helper_earning), 0) gross,
            COALESCE(SUM(b.platform_fee / 1.1 - (b.platform_fee + b.helper_earning) * ${PAY_FEE} - ${PER_ORDER_COST}
                         - CASE WHEN b.hours >= 12 THEN 5000 ELSE 3000 END), 0) contrib,
            COUNT(*) n
     FROM bookings b
     WHERE b.status = 'completed' AND (b.payment_status = 'paid' OR b.user_package_id IS NOT NULL)
       AND strftime('%Y-%m', b.start_at, '+7 hours') = ? ${helperId ? 'AND b.helper_id = ?' : 'AND b.helper_id IS NOT NULL'}`,
    month,
    ...(helperId ? [helperId] : []),
  )!;
}

/** Thưởng của một CTV trước khi áp trần toàn quỹ. */
export function monthlyBonus(helperId: number, month = currentMonth(), standing = helperStanding(helperId)) {
  const t = monthTotals(helperId, month);
  const blocked = get<{ n: number }>(
    `SELECT COUNT(*) n FROM helper_incidents WHERE helper_id = ? AND kind IN ('no_show','violation') AND strftime('%Y-%m', created_at, '+7 hours') = ?`,
    helperId,
    month,
  )!.n;
  const eligibleTier = standing.tier === 'kim_cuong' || standing.tier === 'vang';
  const milestone = MILESTONES.find(([g]) => t.gross >= g);
  const nextMilestone = [...MILESTONES].reverse().find(([g]) => t.gross < g) ?? null;
  const base = milestone ? milestone[1] * (standing.tier === 'kim_cuong' ? 1.2 : 1) : 0;
  const cap = Math.max(0, Math.floor(t.contrib * PERSONAL_CAP));
  let reason: string | null = null;
  if (!eligibleTier) reason = 'Cần hạng Vàng hoặc Kim cương';
  else if (blocked) reason = 'Có vi phạm hoặc bỏ đơn trong tháng';
  else if (!milestone) reason = 'Chưa đạt mốc doanh số đầu tiên';
  const amount = reason ? 0 : Math.min(base, cap);
  return {
    month,
    gross: Math.round(t.gross),
    orders: t.n,
    contribution: Math.round(t.contrib),
    milestone: milestone ? milestone[0] : null,
    nextMilestone: nextMilestone ? { gross: nextMilestone[0], bonus: nextMilestone[1] } : null,
    base: Math.round(base),
    cap,
    cappedByPersonal: !reason && base > cap,
    amount: Math.round(amount),
    reason,
  };
}

/** Bảng thưởng toàn nền tảng, áp trần quỹ 10% và chốt "chỉ bật khi nền tảng có lãi". */
export function bonusBoard(month = currentMonth()) {
  const helpers = all<{ id: number; name: string }>(
    "SELECT u.id, u.name FROM users u JOIN helper_profiles hp ON hp.user_id = u.id WHERE hp.status = 'active' AND u.deleted_at IS NULL",
  );
  const rows = helpers.map((h) => {
    const standing = helperStanding(h.id);
    return { id: h.id, name: h.name, standing, bonus: monthlyBonus(h.id, month, standing) };
  });
  const platformContribution = Math.round(monthTotals(null, month).contrib);
  const fund = Math.max(0, Math.floor(platformContribution * FUND_CAP));
  const requested = rows.reduce((s, r) => s + r.bonus.amount, 0);
  const ratio = requested > fund ? fund / requested : 1;
  const enabled = bonusEnabled();
  const result = rows
    .map((r) => ({ ...r, payout: enabled ? Math.floor((r.bonus.amount * ratio) / 1000) * 1000 : 0 }))
    .sort((a, b) => TIERS[a.standing.tier].rank - TIERS[b.standing.tier].rank || b.standing.score - a.standing.score);
  return { month, enabled, platformContribution, fund, requested, ratio: Math.round(ratio * 1000) / 1000, total: result.reduce((s, r) => s + r.payout, 0), helpers: result };
}
