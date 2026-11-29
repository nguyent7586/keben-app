import type { BookingStatus } from './types';

export const money = (n: number | undefined | null) => `${Math.round(n ?? 0).toLocaleString('vi-VN')}đ`;

const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const pad = (n: number) => String(n).padStart(2, '0');

/** Hiển thị theo giờ của thiết bị (người dùng ở Việt Nam). */
export function dateTime(iso: string) {
  const d = new Date(iso.includes('T') ? iso : iso.replace(' ', 'T') + 'Z');
  return `${pad(d.getHours())}:${pad(d.getMinutes())} · ${WEEKDAY[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
}
export function dayLabel(d: Date) {
  const today = new Date();
  const diff = Math.round((new Date(d.toDateString()).getTime() - new Date(today.toDateString()).getTime()) / 86400000);
  if (diff === 0) return 'Hôm nay';
  if (diff === 1) return 'Ngày mai';
  return `${WEEKDAY[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
}
export const timeLabel = (h: number, m: number) => `${pad(h)}:${pad(m)}`;

export const MOBILITY: Record<string, string> = {
  tu_di: 'Tự đi lại được',
  can_ho_tro: 'Cần dìu đỡ',
  xe_lan: 'Dùng xe lăn',
  nam_giuong: 'Nằm tại giường',
};
export const RELATION: Record<string, string> = {
  ban_than: 'Bản thân',
  bo: 'Bố',
  me: 'Mẹ',
  ong_ba: 'Ông/Bà',
  vo_chong: 'Vợ/Chồng',
  con: 'Con',
  khac: 'Người thân khác',
};
export const LEVEL: Record<string, string> = {
  tap_su: 'Tập sự',
  chinh_thuc: 'Chính thức',
  cao_cap: 'Cấp cao',
  truong_nhom: 'Trưởng nhóm',
};
export const STAGE: Record<string, { title: string; subtitle: string }> = {
  truoc: { title: 'Trước điều trị', subtitle: 'Đưa đón, chuẩn bị, nhập viện' },
  trong: { title: 'Trong điều trị', subtitle: 'Đi cùng khám, trực ca, mua hộ' },
  sau: { title: 'Sau điều trị', subtitle: 'Xuất viện, về nhà, tái khám' },
};
export const PAYMENT: Record<string, string> = {
  cash: 'Tiền mặt',
  bank_qr: 'Chuyển khoản (VietQR)',
  ewallet: 'Ví điện tử',
  company: 'Doanh nghiệp chi trả',
};
export const UNIT: Record<string, string> = { luot: 'lượt', ca: 'ca', gio: 'giờ' };

export const STATUS_COLOR: Record<BookingStatus, string> = {
  pending: '#B26A00',
  assigned: '#0B6E99',
  on_the_way: '#0B6E99',
  in_progress: '#1B7F4B',
  completed: '#4A5A63',
  cancelled: '#B3261E',
};
export const STATUS_STEPS: { key: BookingStatus; label: string }[] = [
  { key: 'pending', label: 'Đặt thành công' },
  { key: 'assigned', label: 'Có người nhận' },
  { key: 'on_the_way', label: 'Đang đến' },
  { key: 'in_progress', label: 'Đang hỗ trợ' },
  { key: 'completed', label: 'Hoàn thành' },
];

/** Màu biểu tượng theo dịch vụ — các tông dịu, cùng độ sáng để lưới dịch vụ hài hòa. */
export const SERVICE_COLOR: Record<string, string> = {
  DI_KHAM: '#0F766E',
  TRUC_CA: '#6D5BD0',
  DUA_DON: '#2563EB',
  NHAP_VIEN: '#D97706',
  MUA_HO: '#16A34A',
  XUAT_VIEN: '#0891B2',
  TAI_KHAM: '#DB2777',
  GOI: '#EE7F55',
};
/** Biểu tượng vector theo dịch vụ (Ionicons). */
export const SERVICE_ICON: Record<string, string> = {
  DI_KHAM: 'walk',
  TRUC_CA: 'bed',
  DUA_DON: 'car',
  NHAP_VIEN: 'clipboard',
  MUA_HO: 'bag-handle',
  XUAT_VIEN: 'home',
  TAI_KHAM: 'calendar',
  GOI: 'gift',
};
export const serviceIcon = (code: string | undefined, fallback = 'heart') => SERVICE_ICON[code ?? ''] ?? fallback;
export const SERVICE_TAG: Record<string, string> = { TAI_KHAM: 'Gói tháng', TRUC_CA: 'Phổ biến' };
export const WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

/** Hạng CTV (chính sách đánh giá, ưu tiên, thưởng): biểu tượng, màu, lời hiển thị cho khách. */
export const TIER_STYLE: Record<string, { icon: string; color: string; publicLabel: string }> = {
  kim_cuong: { icon: 'diamond', color: '#2563EB', publicLabel: 'Được yêu thích' },
  vang: { icon: 'medal', color: '#B7791F', publicLabel: 'Đánh giá cao' },
  bac: { icon: 'ribbon', color: '#64748B', publicLabel: 'Bạc' },
  moi: { icon: 'sparkles', color: '#0F766E', publicLabel: 'Người hỗ trợ mới' },
  can_cai_thien: { icon: 'alert-circle', color: '#DC4C4C', publicLabel: 'Cần cải thiện' },
};
