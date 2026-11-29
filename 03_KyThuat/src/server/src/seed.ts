import { db, get, run, tx } from './db.ts';

/** Dữ liệu mẫu cho môi trường phát triển. Số điện thoại thử nghiệm — không phải người thật. */
export const TEST_ACCOUNTS = {
  admin: '0900000001',
  customer: '0900000002',
  helpers: ['0900000011', '0900000012', '0900000013'],
};

const HOSPITALS = [
  ['Bệnh viện Chợ Rẫy', 'Chợ Rẫy', 'Quận 5', '201B Nguyễn Chí Thanh'],
  ['Bệnh viện Đại học Y Dược TP.HCM', 'ĐH Y Dược', 'Quận 5', '215 Hồng Bàng'],
  ['Bệnh viện Bình Dân', 'Bình Dân', 'Quận 3', '371 Điện Biên Phủ'],
  ['Bệnh viện Ung Bướu TP.HCM', 'Ung Bướu', 'Bình Thạnh', '3 Nơ Trang Long'],
  ['Bệnh viện Nhi Đồng 1', 'Nhi Đồng 1', 'Quận 10', '341 Sư Vạn Hạnh'],
  ['Bệnh viện Từ Dũ', 'Từ Dũ', 'Quận 1', '284 Cống Quỳnh'],
  ['Bệnh viện Thống Nhất', 'Thống Nhất', 'Tân Bình', '1 Lý Thường Kiệt'],
  ['Bệnh viện Nhân dân 115', 'BV 115', 'Quận 10', '527 Sư Vạn Hạnh'],
  ['Bệnh viện Nhân dân Gia Định', 'Gia Định', 'Bình Thạnh', '1 Nơ Trang Long'],
  ['Bệnh viện Hùng Vương', 'Hùng Vương', 'Quận 5', '128 Hồng Bàng'],
];

// [code, name, name_en, stage, description, includes, excludes, unit, base_hours, base_price, extra_hour_price, icon, sort]
const SERVICES: [string, string, string, string, string, string[], string[], string, number, number, number, string, number][] = [
  ['DI_KHAM', 'Đi cùng khám bệnh', 'Hospital visit companion', 'trong',
    'Người hỗ trợ đón tại cổng, cùng làm thủ tục, dẫn đi khám – xét nghiệm – lấy thuốc và cập nhật cho người nhà.',
    ['Lấy số, hướng dẫn thủ tục', 'Dẫn đi các phòng khám, xét nghiệm, chụp chiếu', 'Đóng phí hộ (tiền của khách)', 'Nhận kết quả, lấy thuốc', 'Cập nhật tiến trình cho người nhà'],
    ['Tư vấn, chẩn đoán y khoa', 'Chen hàng, mua số thứ tự'], 'luot', 4, 300000, 70000, '🏥', 1],
  ['TRUC_CA', 'Trực ca nằm viện', 'Inpatient sitter', 'trong',
    'Ở bên người bệnh trong ca 12 giờ: hỗ trợ ăn uống, vệ sinh cá nhân, di chuyển, gọi điều dưỡng khi cần.',
    ['Hỗ trợ ăn uống, vệ sinh cá nhân', 'Hỗ trợ di chuyển, xe lăn', 'Theo dõi và báo điều dưỡng khi bất thường', 'Nhật ký chăm sóc cho người nhà'],
    ['Tiêm, truyền, thay băng, dùng thuốc', 'Thủ thuật y tế'], 'ca', 12, 500000, 45000, '🛏️', 2],
  ['DUA_DON', 'Đưa đón đến bệnh viện', 'Hospital transfer', 'truoc',
    'Đón người bệnh tại nhà, bến xe hoặc sân bay và đi cùng đến bệnh viện (chi phí xe tính riêng).',
    ['Đi cùng trên xe', 'Hỗ trợ lên xuống xe, mang đồ', 'Bàn giao tại khoa'], ['Chi phí xe/taxi'], 'luot', 2, 150000, 60000, '🚗', 3],
  ['NHAP_VIEN', 'Hỗ trợ thủ tục nhập viện', 'Admission support', 'truoc',
    'Hỗ trợ làm hồ sơ nhập viện, BHYT, nhận giường, chuẩn bị đồ dùng cần thiết.',
    ['Hướng dẫn hồ sơ, BHYT', 'Đi cùng làm thủ tục', 'Mua đồ dùng cần thiết (tiền của khách)'], ['Can thiệp vào quyết định chuyên môn'], 'luot', 3, 250000, 70000, '📋', 4],
  ['MUA_HO', 'Mua hộ & giao vào viện', 'Errands & delivery', 'trong',
    'Mua cơm, đồ dùng cá nhân, giao tận giường bệnh.',
    ['Mua theo danh sách', 'Giao tận giường, gửi hóa đơn'], ['Mua thuốc kê đơn thay người bệnh'], 'luot', 2, 120000, 50000, '🛍️', 5],
  ['XUAT_VIEN', 'Hỗ trợ xuất viện & về nhà', 'Discharge & home', 'sau',
    'Hoàn tất thủ tục xuất viện, thanh toán viện phí (tiền của khách), đưa người bệnh về nhà hoặc ra bến xe/sân bay.',
    ['Thủ tục xuất viện, quyết toán BHYT', 'Nhận giấy ra viện, đơn thuốc', 'Đi cùng về nhà'], ['Chi phí xe/taxi'], 'luot', 4, 300000, 70000, '🏠', 6],
  ['TAI_KHAM', 'Đi cùng tái khám định kỳ', 'Follow-up visit companion', 'sau',
    'Dành cho người bệnh mãn tính: chạy thận, hóa trị, tim mạch… Ưu tiên giữ cùng một người hỗ trợ quen.',
    ['Nhắc lịch trước 1 ngày', 'Đi cùng tái khám', 'Ghi lại lịch hẹn tiếp theo'], ['Tư vấn điều trị'], 'luot', 4, 280000, 70000, '🔁', 7],
];

const HELPERS = [
  ['Nguyễn Thị Hoa', 'Từng 5 năm chăm người bệnh tại Chợ Rẫy. Kiên nhẫn, chu đáo với người lớn tuổi.', 'cao_cap', '["vi"]'],
  ['Trần Minh Tuấn', 'Sinh viên năm 4 ngành Công tác xã hội. Thạo đường các bệnh viện Quận 5, Quận 10.', 'chinh_thuc', '["vi","en"]'],
  ['Lê Thị Mai', 'Đã hoàn thành khóa đào tạo 7 module. Chuyên hỗ trợ bệnh nhân chạy thận, hóa trị.', 'tap_su', '["vi"]'],
];

export function seed() {
  tx(() => {
    for (const h of HOSPITALS) run('INSERT INTO hospitals (name, short_name, district, address) VALUES (?, ?, ?, ?)', ...h);
    for (const s of SERVICES) {
      run(
        `INSERT INTO services (code, name, name_en, stage, description, includes, excludes, unit, base_hours, base_price, extra_hour_price, icon, sort)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        s[0], s[1], s[2], s[3], s[4], JSON.stringify(s[5]), JSON.stringify(s[6]), s[7], s[8], s[9], s[10], s[11], s[12],
      );
    }
    run("INSERT INTO promotions (code, description, percent, max_discount, first_order_only) VALUES ('CHAOBAN', 'Giảm 30% đơn đầu tiên, tối đa 100.000đ', 30, 100000, 1)");
    run("INSERT INTO promotions (code, description, percent, max_discount, first_order_only) VALUES ('ANTAM10', 'Giảm 10%, tối đa 50.000đ', 10, 50000, 0)");

    run("INSERT INTO users (phone, name, role) VALUES (?, 'Điều phối viên', 'admin')", TEST_ACCOUNTS.admin);
    run("INSERT INTO users (phone, name, role) VALUES (?, 'Khách hàng mẫu', 'customer')", TEST_ACCOUNTS.customer);
    HELPERS.forEach(([name, bio, level, langs], i) => {
      const r = run("INSERT INTO users (phone, name, role) VALUES (?, ?, 'helper')", TEST_ACCOUNTS.helpers[i], name);
      const active = i < 2;
      run(
        `INSERT INTO helper_profiles (user_id, bio, level, status, verified_background, verified_health, trained_modules, languages, online, rating_sum, rating_count, jobs_done)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        Number(r.lastInsertRowid), bio, level, active ? 'active' : 'pending', active ? 1 : 0, active ? 1 : 0,
        JSON.stringify(['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7']), langs, active ? 1 : 0,
        active ? (i === 0 ? 96 : 47) : 0, active ? (i === 0 ? 20 : 10) : 0, active ? (i === 0 ? 34 : 12) : 0,
      );
    });
  });
  console.log('Đã tạo dữ liệu mẫu.');
}

/** Dữ liệu cho tính năng v0.2 (chạy được trên CSDL đã có). */
export function seedExtras() {
  tx(() => {
    if (!get('SELECT 1 FROM rewards LIMIT 1')) {
      run("INSERT INTO rewards (title, description, points_cost, percent, max_discount, valid_days) VALUES ('Giảm 10% (tối đa 30.000đ)', 'Áp dụng cho mọi dịch vụ', 50, 10, 30000, 30)");
      run("INSERT INTO rewards (title, description, points_cost, percent, max_discount, valid_days) VALUES ('Giảm 20% (tối đa 80.000đ)', 'Áp dụng cho mọi dịch vụ', 120, 20, 80000, 30)");
      run("INSERT INTO rewards (title, description, points_cost, percent, max_discount, valid_days) VALUES ('Giảm 50% ca trực đêm (tối đa 300.000đ)', 'Dùng cho đơn bất kỳ', 400, 50, 300000, 60)");
    }
    if (!get('SELECT 1 FROM package_plans LIMIT 1')) {
      const sid = (code: string) => get<{ id: number }>('SELECT id FROM services WHERE code = ?', code)?.id;
      const plans: [string, string, string, number, number, number][] = [
        ['Gói tái khám 4 lượt', 'Cho người bệnh mãn tính: chạy thận, hóa trị, tim mạch. Giữ cùng một người hỗ trợ quen.', 'TAI_KHAM', 4, 985000, 35],
        ['Gói đi khám 4 lượt', 'Dùng linh hoạt cho cả gia đình trong 2 tháng.', 'DI_KHAM', 4, 1056000, 60],
        ['Gói trực ca 7 ngày', '7 ca 12 giờ cho đợt nằm viện dài ngày.', 'TRUC_CA', 7, 3150000, 30],
      ];
      for (const [name, desc, code, sessions, price, days] of plans) {
        const id = sid(code);
        if (id) run('INSERT INTO package_plans (name, description, service_id, sessions, price, valid_days) VALUES (?, ?, ?, ?, ?, ?)', name, desc, id, sessions, price, days);
      }
    }
  });
}

if (import.meta.main) {
  db.exec('DELETE FROM helper_incidents; DELETE FROM settings; DELETE FROM notifications; DELETE FROM transactions; DELETE FROM user_vouchers; DELETE FROM rewards; DELETE FROM addresses; DELETE FROM blocks; DELETE FROM user_packages; DELETE FROM package_plans; DELETE FROM helper_applications; DELETE FROM business_leads; DELETE FROM audit_logs; DELETE FROM consents; DELETE FROM complaints; DELETE FROM favorites; DELETE FROM reviews; DELETE FROM messages; DELETE FROM booking_events; DELETE FROM bookings; DELETE FROM schedules; DELETE FROM patients; DELETE FROM promotions; DELETE FROM helper_profiles; DELETE FROM users; DELETE FROM services; DELETE FROM hospitals; DELETE FROM otp_codes; DELETE FROM sqlite_sequence;');
  seed();
  seedExtras();
}

/**
 * Lịch sử mẫu cho bản demo: CTV đầu tiên có 18 đơn đã hoàn thành, đánh giá tốt → hạng Vàng,
 * để xem được điểm uy tín, ưu tiên nhận đơn, thưởng doanh số. Không chạy với CSDL kiểm thử.
 */
export function seedDemoStanding() {
  const helper = get<{ id: number }>('SELECT id FROM users WHERE phone = ?', TEST_ACCOUNTS.helpers[0]);
  const customer = get<{ id: number }>('SELECT id FROM users WHERE phone = ?', TEST_ACCOUNTS.customer);
  if (!helper || !customer) return;
  if (get("SELECT 1 FROM bookings WHERE code LIKE 'MAU-%' LIMIT 1")) return;
  const hospital = get<{ id: number }>('SELECT id FROM hospitals ORDER BY id LIMIT 1')!.id;
  const svc = (code: string) => get<{ id: number; base_price: number; base_hours: number }>('SELECT id, base_price, base_hours FROM services WHERE code = ?', code);
  const kham = svc('DI_KHAM');
  const truc = svc('TRUC_CA');
  if (!kham || !truc) return;
  tx(() => {
    const patient =
      get<{ id: number }>('SELECT id FROM patients WHERE owner_id = ? AND deleted_at IS NULL LIMIT 1', customer.id)?.id ??
      Number(run("INSERT INTO patients (owner_id, name, relation, patient_consent) VALUES (?, 'Bà Tám (mẫu)', 'cha_me', 1)", customer.id).lastInsertRowid);
    for (let i = 0; i < 18; i++) {
      const s = i % 3 === 0 ? truc : kham;
      const start = new Date(Date.now() - (i * 2 + 1) * 86400000);
      start.setUTCHours(1, 0, 0, 0); // 8:00 giờ Việt Nam
      const iso = start.toISOString();
      const gross = s.base_price;
      const fee = Math.round(gross * 0.22);
      const id = Number(
        run(
          `INSERT INTO bookings (code, customer_id, patient_id, service_id, hospital_id, helper_id, start_at, hours, status,
             base_amount, total_amount, platform_fee, helper_earning, payment_status, payment_method)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'completed', ?, ?, ?, ?, 'paid', 'bank_qr')`,
          `MAU-${String(i + 1).padStart(3, '0')}`, customer.id, patient, s.id, hospital, helper.id, iso, s.base_hours, gross, gross, fee, gross - fee,
        ).lastInsertRowid,
      );
      const t = iso.replace('T', ' ').slice(0, 19);
      run("INSERT INTO booking_events (booking_id, author_id, kind, status, message, created_at) VALUES (?, ?, 'checkin', 'in_progress', 'Đã đến và bắt đầu hỗ trợ.', ?)", id, helper.id, t);
      for (let u = 0; u < Math.max(1, Math.floor(s.base_hours / 2)); u++) {
        run("INSERT INTO booking_events (booking_id, author_id, kind, message, created_at) VALUES (?, ?, 'update', 'Cập nhật cho người nhà.', ?)", id, helper.id, t);
      }
      run("INSERT INTO booking_events (booking_id, author_id, kind, status, message, created_at) VALUES (?, ?, 'status', 'completed', 'Đã hoàn thành dịch vụ.', ?)", id, helper.id, t);
      run(
        `INSERT INTO reviews (booking_id, customer_id, helper_id, rating, tags, checks, created_at) VALUES (?, ?, ?, ?, '["Đúng giờ","Chu đáo"]', '{"onTime":true,"polite":true,"careful":true,"informed":true}', ?)`,
        id, customer.id, helper.id, i === 4 ? 4 : 5, t,
      );
    }
  });
}
