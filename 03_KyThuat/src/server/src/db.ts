import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const DB_PATH = process.env.DB_PATH ?? resolve(import.meta.dirname, '../data/app.db');
if (DB_PATH !== ':memory:') mkdirSync(dirname(DB_PATH), { recursive: true });

export const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;');

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL DEFAULT '',
  email TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer','helper','admin')),
  locale TEXT NOT NULL DEFAULT 'vi',
  deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS helper_profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id),
  bio TEXT NOT NULL DEFAULT '',
  level TEXT NOT NULL DEFAULT 'tap_su' CHECK (level IN ('tap_su','chinh_thuc','cao_cap','truong_nhom')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','active','suspended')),
  verified_background INTEGER NOT NULL DEFAULT 0,
  verified_health INTEGER NOT NULL DEFAULT 0,
  trained_modules TEXT NOT NULL DEFAULT '[]',
  hospital_ids TEXT NOT NULL DEFAULT '[]',
  languages TEXT NOT NULL DEFAULT '["vi"]',
  online INTEGER NOT NULL DEFAULT 0,
  rating_sum INTEGER NOT NULL DEFAULT 0,
  rating_count INTEGER NOT NULL DEFAULT 0,
  jobs_done INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS hospitals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  district TEXT NOT NULL,
  address TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  stage TEXT NOT NULL CHECK (stage IN ('truoc','trong','sau')),
  description TEXT NOT NULL,
  includes TEXT NOT NULL DEFAULT '[]',
  excludes TEXT NOT NULL DEFAULT '[]',
  unit TEXT NOT NULL CHECK (unit IN ('luot','ca','gio')),
  base_hours INTEGER NOT NULL,
  base_price INTEGER NOT NULL,
  extra_hour_price INTEGER NOT NULL,
  icon TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  sort INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS patients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  owner_id INTEGER NOT NULL REFERENCES users(id),
  name TEXT NOT NULL,
  relation TEXT NOT NULL DEFAULT 'ban_than',
  birth_year INTEGER,
  gender TEXT,
  phone TEXT,
  mobility TEXT NOT NULL DEFAULT 'tu_di' CHECK (mobility IN ('tu_di','can_ho_tro','xe_lan','nam_giuong')),
  care_notes TEXT NOT NULL DEFAULT '',
  patient_consent INTEGER NOT NULL DEFAULT 0,
  deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS promotions (
  code TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  percent INTEGER NOT NULL,
  max_discount INTEGER NOT NULL,
  first_order_only INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  customer_id INTEGER NOT NULL REFERENCES users(id),
  patient_id INTEGER NOT NULL REFERENCES patients(id),
  service_id INTEGER NOT NULL REFERENCES services(id),
  hospital_id INTEGER NOT NULL REFERENCES hospitals(id),
  helper_id INTEGER REFERENCES users(id),
  preferred_helper_id INTEGER REFERENCES users(id),
  start_at TEXT NOT NULL,
  hours INTEGER NOT NULL,
  meeting_point TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','assigned','on_the_way','in_progress','completed','cancelled')),
  base_amount INTEGER NOT NULL,
  surcharge_amount INTEGER NOT NULL DEFAULT 0,
  discount_amount INTEGER NOT NULL DEFAULT 0,
  total_amount INTEGER NOT NULL,
  platform_fee INTEGER NOT NULL,
  helper_earning INTEGER NOT NULL,
  price_breakdown TEXT NOT NULL DEFAULT '[]',
  promo_code TEXT,
  payment_method TEXT NOT NULL DEFAULT 'cash' CHECK (payment_method IN ('cash','bank_qr','ewallet','company')),
  payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid','paid','refunded')),
  cancel_reason TEXT,
  cancel_fee INTEGER NOT NULL DEFAULT 0,
  cancelled_by TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_bookings_customer ON bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_bookings_helper ON bookings(helper_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);

CREATE TABLE IF NOT EXISTS booking_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_id INTEGER NOT NULL REFERENCES bookings(id),
  author_id INTEGER REFERENCES users(id),
  kind TEXT NOT NULL CHECK (kind IN ('status','update','checkin','system')),
  status TEXT,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_id INTEGER NOT NULL REFERENCES bookings(id),
  sender_id INTEGER NOT NULL REFERENCES users(id),
  text TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS reviews (
  booking_id INTEGER PRIMARY KEY REFERENCES bookings(id),
  customer_id INTEGER NOT NULL REFERENCES users(id),
  helper_id INTEGER NOT NULL REFERENCES users(id),
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  tags TEXT NOT NULL DEFAULT '[]',
  comment TEXT NOT NULL DEFAULT '',
  tip INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS favorites (
  customer_id INTEGER NOT NULL REFERENCES users(id),
  helper_id INTEGER NOT NULL REFERENCES users(id),
  PRIMARY KEY (customer_id, helper_id)
);

CREATE TABLE IF NOT EXISTS complaints (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_id INTEGER REFERENCES bookings(id),
  user_id INTEGER NOT NULL REFERENCES users(id),
  category TEXT NOT NULL,
  content TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','processing','resolved')),
  resolution TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS consents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  kind TEXT NOT NULL CHECK (kind IN ('terms','data_processing','health_data','marketing')),
  granted INTEGER NOT NULL,
  policy_version TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS otp_codes (
  phone TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor_id INTEGER,
  action TEXT NOT NULL,
  target TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`);

// ---------- v0.2: tiện ích kiểu ứng dụng đặt dịch vụ ----------
db.exec(`
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  booking_id INTEGER REFERENCES bookings(id),
  read_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, read_at);

-- Sổ giao dịch: tiền (amount, đồng) và điểm thưởng (points). Không giữ tiền của khách (không phải ví điện tử).
CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  kind TEXT NOT NULL CHECK (kind IN ('booking_payment','package_purchase','cancel_fee','refund','tip','points_earn','points_redeem','points_bonus')),
  amount INTEGER NOT NULL DEFAULT 0,
  points INTEGER NOT NULL DEFAULT 0,
  booking_id INTEGER REFERENCES bookings(id),
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_transactions_user ON transactions(user_id);

CREATE TABLE IF NOT EXISTS rewards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  points_cost INTEGER NOT NULL,
  percent INTEGER NOT NULL,
  max_discount INTEGER NOT NULL,
  valid_days INTEGER NOT NULL DEFAULT 30,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS user_vouchers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  percent INTEGER NOT NULL,
  max_discount INTEGER NOT NULL,
  source TEXT NOT NULL DEFAULT 'reward',
  expires_at TEXT NOT NULL,
  used_booking_id INTEGER REFERENCES bookings(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS addresses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  label TEXT NOT NULL,
  address TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS blocks (
  customer_id INTEGER NOT NULL REFERENCES users(id),
  helper_id INTEGER NOT NULL REFERENCES users(id),
  reason TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (customer_id, helper_id)
);

CREATE TABLE IF NOT EXISTS schedules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER NOT NULL REFERENCES users(id),
  patient_id INTEGER NOT NULL REFERENCES patients(id),
  service_id INTEGER NOT NULL REFERENCES services(id),
  hospital_id INTEGER NOT NULL REFERENCES hospitals(id),
  weekdays TEXT NOT NULL,
  time TEXT NOT NULL,
  hours INTEGER NOT NULL,
  meeting_point TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  payment_method TEXT NOT NULL DEFAULT 'cash',
  preferred_helper_id INTEGER REFERENCES users(id),
  user_package_id INTEGER,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS package_plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  service_id INTEGER NOT NULL REFERENCES services(id),
  sessions INTEGER NOT NULL,
  price INTEGER NOT NULL,
  valid_days INTEGER NOT NULL,
  active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS user_packages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  plan_id INTEGER NOT NULL REFERENCES package_plans(id),
  sessions_total INTEGER NOT NULL,
  sessions_left INTEGER NOT NULL,
  price INTEGER NOT NULL,
  payment_method TEXT NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'unpaid',
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS helper_applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  birth_year INTEGER,
  area TEXT NOT NULL,
  experience TEXT NOT NULL DEFAULT '',
  availability TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','approved','rejected')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS business_leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id),
  company TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  employees TEXT NOT NULL DEFAULT '',
  needs TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','won','lost')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`);

/** Thêm cột vào bảng đã có (CSDL tạo từ phiên bản trước). */
function addColumn(table: string, column: string, definition: string) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[];
  if (!cols.some((c) => c.name === column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
}
addColumn('bookings', 'schedule_id', 'INTEGER');
addColumn('bookings', 'user_package_id', 'INTEGER');
addColumn('bookings', 'voucher_id', 'INTEGER');
addColumn('bookings', 'points_earned', 'INTEGER NOT NULL DEFAULT 0');
addColumn('complaints', 'claim_amount', 'INTEGER NOT NULL DEFAULT 0');
addColumn('reviews', 'admin_reply', 'TEXT');

// ---------- v0.3: đánh giá CTV, điểm uy tín, hạng, thưởng doanh số ----------
addColumn('reviews', 'checks', "TEXT NOT NULL DEFAULT '{}'"); // 4 câu Có/Chưa: onTime, polite, careful, informed
addColumn('reviews', 'extra_money', 'INTEGER NOT NULL DEFAULT 0'); // câu an toàn: có ai đòi thêm tiền ngoài phiếu
addColumn('reviews', 'low_reason', 'TEXT'); // khi 1–3 sao: helper | hospital | other
addColumn('reviews', 'excluded', 'INTEGER NOT NULL DEFAULT 0'); // quản trị loại khỏi điểm (đánh giá oan, xúc phạm…)
addColumn('reviews', 'helper_note', 'TEXT'); // giải trình của CTV
db.exec(`
CREATE TABLE IF NOT EXISTS helper_incidents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  helper_id INTEGER NOT NULL REFERENCES users(id),
  booking_id INTEGER REFERENCES bookings(id),
  kind TEXT NOT NULL CHECK (kind IN ('late_release','no_show','complaint','violation')),
  note TEXT NOT NULL DEFAULT '',
  created_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_incidents_helper ON helper_incidents(helper_id);
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`);

type Row = Record<string, any>;

export function all<T = Row>(sql: string, ...params: any[]): T[] {
  return db.prepare(sql).all(...params) as T[];
}
export function get<T = Row>(sql: string, ...params: any[]): T | undefined {
  return db.prepare(sql).get(...params) as T | undefined;
}
export function run(sql: string, ...params: any[]) {
  return db.prepare(sql).run(...params);
}
export function tx<T>(fn: () => T): T {
  db.exec('BEGIN');
  try {
    const r = fn();
    db.exec('COMMIT');
    return r;
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}
export function audit(actorId: number | null, action: string, target?: string) {
  run('INSERT INTO audit_logs (actor_id, action, target) VALUES (?, ?, ?)', actorId, action, target ?? null);
}
