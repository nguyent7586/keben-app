import { all, get, run } from './db.ts';
import { HttpError, type AuthUser } from './auth.ts';
import { notify } from './loyalty.ts';
import { publicTier } from './standing.ts';

export const STATUS_LABEL: Record<string, string> = {
  pending: 'Đang tìm người hỗ trợ',
  assigned: 'Đã có người nhận',
  on_the_way: 'Người hỗ trợ đang đến',
  in_progress: 'Đang hỗ trợ',
  completed: 'Hoàn thành',
  cancelled: 'Đã hủy',
};

const ACTIVE = ['assigned', 'on_the_way', 'in_progress'];

export const parseJson = <T>(s: string | null | undefined, fallback: T): T => {
  try {
    return s ? (JSON.parse(s) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function helperCard(helperId: number | null) {
  if (!helperId) return null;
  const h = get(
    `SELECT u.id, u.name, hp.level, hp.bio, hp.rating_sum, hp.rating_count, hp.jobs_done,
            hp.verified_background, hp.verified_health, hp.trained_modules, hp.languages
     FROM users u JOIN helper_profiles hp ON hp.user_id = u.id WHERE u.id = ?`,
    helperId,
  );
  if (!h) return null;
  return {
    id: h.id,
    name: h.name,
    level: h.level,
    bio: h.bio,
    rating: h.rating_count ? Math.round((h.rating_sum / h.rating_count) * 10) / 10 : null,
    ratingCount: h.rating_count,
    jobsDone: h.jobs_done,
    verifiedBackground: !!h.verified_background,
    verifiedHealth: !!h.verified_health,
    trainedModules: parseJson<string[]>(h.trained_modules, []),
    languages: parseJson<string[]>(h.languages, ['vi']),
    tier: publicTier(h.id),
  };
}

/**
 * Trả về đơn hàng theo quyền của người xem.
 * Dữ liệu sức khỏe/liên hệ của người bệnh chỉ hiển thị cho chủ đơn, admin,
 * và CTV đang phụ trách khi đơn còn hoạt động (thu thập & truy cập tối thiểu).
 */
export function bookingView(id: number, viewer: AuthUser) {
  const b = get(
    `SELECT b.*, s.name service_name, s.code service_code, s.icon service_icon, s.unit service_unit,
            h.name hospital_name, h.short_name hospital_short, h.address hospital_address,
            p.name patient_name, p.birth_year, p.gender, p.mobility, p.care_notes, p.phone patient_phone, p.relation,
            c.name customer_name, c.phone customer_phone
     FROM bookings b
     JOIN services s ON s.id = b.service_id
     JOIN hospitals h ON h.id = b.hospital_id
     JOIN patients p ON p.id = b.patient_id
     JOIN users c ON c.id = b.customer_id
     WHERE b.id = ?`,
    id,
  );
  if (!b) throw new HttpError(404, 'Không tìm thấy đơn');

  const isOwner = b.customer_id === viewer.id;
  const isAdmin = viewer.role === 'admin';
  const isAssigned = b.helper_id === viewer.id;
  const isOpenForHelper = viewer.role === 'helper' && b.status === 'pending' && !b.helper_id;
  if (!isOwner && !isAdmin && !isAssigned && !isOpenForHelper) throw new HttpError(404, 'Không tìm thấy đơn');

  const fullPatient = isOwner || isAdmin || (isAssigned && ACTIVE.includes(b.status));
  const age = b.birth_year ? new Date().getFullYear() - b.birth_year : null;

  const review = get('SELECT rating, tags, comment, tip, admin_reply FROM reviews WHERE booking_id = ?', id);
  const events = all(
    `SELECT e.id, e.kind, e.status, e.message, e.created_at, u.name author_name, u.role author_role
     FROM booking_events e LEFT JOIN users u ON u.id = e.author_id
     WHERE e.booking_id = ? ORDER BY e.id`,
    id,
  );

  return {
    id: b.id,
    code: b.code,
    status: b.status,
    statusLabel: STATUS_LABEL[b.status],
    service: { id: b.service_id, name: b.service_name, code: b.service_code, icon: b.service_icon, unit: b.service_unit },
    hospital: { id: b.hospital_id, name: b.hospital_name, shortName: b.hospital_short, address: b.hospital_address },
    startAt: b.start_at,
    hours: b.hours,
    meetingPoint: b.meeting_point,
    notes: fullPatient || isAssigned ? b.notes : '',
    patient: fullPatient
      ? {
          id: b.patient_id,
          name: b.patient_name,
          age,
          gender: b.gender,
          mobility: b.mobility,
          careNotes: b.care_notes,
          phone: b.patient_phone,
          relation: b.relation,
        }
      : { id: null, name: isAssigned ? b.patient_name : 'Ẩn đến khi nhận đơn', age: age ? Math.floor(age / 10) * 10 : null, gender: b.gender, mobility: b.mobility, careNotes: '', phone: null, relation: null },
    customer: isOwner || isAdmin || (isAssigned && ACTIVE.includes(b.status)) ? { name: b.customer_name, phone: b.customer_phone } : null,
    helper: helperCard(b.helper_id),
    price: {
      base: b.base_amount,
      surcharge: b.surcharge_amount,
      discount: b.discount_amount,
      total: b.total_amount,
      lines: parseJson(b.price_breakdown, []),
      promoCode: b.promo_code,
      ...(viewer.role !== 'customer' ? { helperEarning: b.helper_earning, platformFee: b.platform_fee } : {}),
    },
    payment: { method: b.payment_method, status: b.payment_status },
    cancel: b.status === 'cancelled' ? { reason: b.cancel_reason, fee: b.cancel_fee, by: b.cancelled_by } : null,
    review: review ? { ...review, tags: parseJson(review.tags, []) } : null,
    events,
    scheduleId: b.schedule_id ?? null,
    userPackageId: b.user_package_id ?? null,
    pointsEarned: b.points_earned ?? 0,
    createdAt: b.created_at,
    can: {
      cancel: (isOwner && ['pending', 'assigned', 'on_the_way'].includes(b.status)) || (isAdmin && !['completed', 'cancelled'].includes(b.status)),
      review: isOwner && b.status === 'completed' && !review,
      chat: (isOwner || isAssigned || isAdmin) && !!b.helper_id && b.status !== 'cancelled',
      accept: isOpenForHelper,
      advance: isAssigned && ACTIVE.includes(b.status),
    },
  };
}

export function addEvent(bookingId: number, authorId: number | null, kind: string, message: string, status?: string) {
  run(
    'INSERT INTO booking_events (booking_id, author_id, kind, status, message) VALUES (?, ?, ?, ?, ?)',
    bookingId,
    authorId,
    kind,
    status ?? null,
    message,
  );
  run("UPDATE bookings SET updated_at = datetime('now') WHERE id = ?", bookingId);
  // Thông báo cho các bên liên quan (trừ người thực hiện thao tác).
  const b = get('SELECT b.code, b.customer_id, b.helper_id, s.name service FROM bookings b JOIN services s ON s.id = b.service_id WHERE b.id = ?', bookingId);
  if (!b || kind === 'system') return;
  const title = status ? `${STATUS_LABEL[status]} · ${b.code}` : `Cập nhật đơn ${b.code}`;
  for (const uid of [b.customer_id, b.helper_id]) {
    if (uid && uid !== authorId) notify(uid, title, message, bookingId);
  }
}

export function bookingSummary(where: string, ...params: any[]) {
  return all(
    `SELECT b.id, b.code, b.status, b.start_at, b.hours, b.total_amount, b.helper_earning, b.payment_status,
            s.name service_name, s.icon service_icon, s.code service_code, h.short_name hospital_short, h.name hospital_name,
            hu.name helper_name, c.name customer_name, p.mobility
     FROM bookings b
     JOIN services s ON s.id = b.service_id
     JOIN hospitals h ON h.id = b.hospital_id
     JOIN users c ON c.id = b.customer_id
     JOIN patients p ON p.id = b.patient_id
     LEFT JOIN users hu ON hu.id = b.helper_id
     WHERE ${where}
     ORDER BY b.start_at DESC LIMIT 200`,
    ...params,
  ).map((r) => ({ ...r, statusLabel: STATUS_LABEL[r.status] }));
}
