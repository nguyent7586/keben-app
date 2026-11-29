export type Role = 'customer' | 'helper' | 'admin';
export type BookingStatus = 'pending' | 'assigned' | 'on_the_way' | 'in_progress' | 'completed' | 'cancelled';

export type Me = {
  user: { id: number; phone: string; name: string; email: string | null; role: Role; locale: string };
  helper: any | null;
  consents: Partial<Record<'terms' | 'data_processing' | 'health_data' | 'marketing', boolean>>;
  needsConsent: boolean;
};

export type AppConfig = {
  appName: string;
  demo?: boolean;
  hotline: string;
  policyVersion: string;
  minLeadMinutes: number;
  cancelPolicy: string[];
  disclaimer: string;
};

export type Service = {
  id: number;
  code: string;
  name: string;
  name_en: string;
  stage: 'truoc' | 'trong' | 'sau';
  description: string;
  includes: string[];
  excludes: string[];
  unit: 'luot' | 'ca' | 'gio';
  base_hours: number;
  base_price: number;
  extra_hour_price: number;
  icon: string;
};

export type Hospital = { id: number; name: string; short_name: string; district: string; address: string };

export type Patient = {
  id: number;
  name: string;
  relation: string;
  birth_year: number | null;
  gender: string | null;
  phone: string | null;
  mobility: 'tu_di' | 'can_ho_tro' | 'xe_lan' | 'nam_giuong';
  care_notes: string;
  patient_consent: number;
};

export type PriceLine = { label: string; amount: number };
export type Quote = { base: number; surcharge: number; discount: number; total: number; lines: PriceLine[]; promoCode: string | null };

export type HelperCard = {
  id: number;
  name: string;
  level: string;
  bio: string;
  rating: number | null;
  ratingCount: number;
  jobsDone: number;
  verifiedBackground: boolean;
  verifiedHealth: boolean;
  trainedModules: string[];
  languages: string[];
  /** Huy hiệu hạng công khai (Kim cương, Vàng, Mới); hạng khác không hiển thị cho khách. */
  tier?: { code: string; label: string } | null;
};

export type BookingSummary = {
  id: number;
  code: string;
  status: BookingStatus;
  statusLabel: string;
  start_at: string;
  hours: number;
  total_amount?: number;
  helper_earning?: number;
  payment_status: string;
  service_name: string;
  service_icon: string;
  service_code?: string;
  hospital_short: string;
  hospital_name: string;
  helper_name: string | null;
  customer_name?: string;
  mobility: string;
};

export type BookingEvent = {
  id: number;
  kind: string;
  status: string | null;
  message: string;
  created_at: string;
  author_name: string | null;
  author_role: Role | null;
};

export type Booking = {
  id: number;
  code: string;
  status: BookingStatus;
  statusLabel: string;
  service: { id: number; name: string; code: string; icon: string; unit: string };
  hospital: { id: number; name: string; shortName: string; address: string };
  startAt: string;
  hours: number;
  meetingPoint: string;
  notes: string;
  patient: { id: number | null; name: string; age: number | null; gender: string | null; mobility: string; careNotes: string; phone: string | null; relation: string | null };
  customer: { name: string; phone: string } | null;
  helper: HelperCard | null;
  price: Quote & { helperEarning?: number; platformFee?: number };
  payment: { method: string; status: string };
  cancel: { reason: string; fee: number; by: string } | null;
  review: { rating: number; tags: string[]; comment: string; tip: number; admin_reply?: string | null } | null;
  scheduleId: number | null;
  userPackageId: number | null;
  pointsEarned: number;
  events: BookingEvent[];
  can: { cancel: boolean; review: boolean; chat: boolean; accept: boolean; advance: boolean };
};
