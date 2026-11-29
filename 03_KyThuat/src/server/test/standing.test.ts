process.env.DB_PATH = ':memory:';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import type { Server } from 'node:http';

const { app } = await import('../src/index.ts');
const { TEST_ACCOUNTS } = await import('../src/seed.ts');
const { get, run } = await import('../src/db.ts');
const { helperStanding, monthlyBonus, bonusBoard, currentMonth } = await import('../src/standing.ts');

let server: Server;
let base = '';
before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://localhost:${(server.address() as any).port}/api`;
});
after(() => server.close());

async function call(path: string, opts: { method?: string; token?: string; body?: unknown } = {}) {
  const res = await fetch(base + path, {
    method: opts.method ?? (opts.body ? 'POST' : 'GET'),
    headers: { 'Content-Type': 'application/json', ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  return { status: res.status, data: (await res.json()) as any };
}
async function login(phone: string) {
  const otp = await call('/auth/otp', { body: { phone } });
  const v = await call('/auth/verify', { body: { phone, code: otp.data.devCode } });
  await call('/me/consents', { token: v.data.token, body: { terms: true, data_processing: true, health_data: true } });
  return v.data.token as string;
}
const inHours = (h: number) => new Date(Date.now() + h * 3600 * 1000).toISOString();
const userId = (phone: string) => get<{ id: number }>('SELECT id FROM users WHERE phone = ?', phone)!.id;
const sqlTime = (iso: string) => iso.replace('T', ' ').slice(0, 19);

let seq = 0;
/** Tạo lịch sử đơn đã hoàn thành (đúng giờ, đủ báo cáo, đã thanh toán, có đánh giá) cho một CTV. */
function history(helperId: number, n: number, rating: number, opts: { gross?: number; hours?: number } = {}) {
  const customerId = userId(TEST_ACCOUNTS.customer);
  const patient = get<{ id: number }>('SELECT id FROM patients WHERE owner_id = ? LIMIT 1', customerId)
    ?? { id: Number(run("INSERT INTO patients (owner_id, name) VALUES (?, 'Người bệnh mẫu')", customerId).lastInsertRowid) };
  const service = get<{ id: number }>("SELECT id FROM services WHERE code = 'DI_KHAM'")!.id;
  const hospital = get<{ id: number }>('SELECT id FROM hospitals LIMIT 1')!.id;
  const gross = opts.gross ?? 300_000;
  const hours = opts.hours ?? 4;
  const fee = Math.round(gross * 0.22);
  for (let i = 0; i < n; i++) {
    const start = new Date(Date.now() - (i + 1) * 60000).toISOString();
    const id = Number(
      run(
        `INSERT INTO bookings (code, customer_id, patient_id, service_id, hospital_id, helper_id, start_at, hours, status,
           base_amount, total_amount, platform_fee, helper_earning, payment_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'completed', ?, ?, ?, ?, 'paid')`,
        `T${++seq}`, customerId, patient.id, service, hospital, helperId, start, hours, gross, gross, fee, gross - fee,
      ).lastInsertRowid,
    );
    run("INSERT INTO booking_events (booking_id, kind, status, message, created_at) VALUES (?, 'checkin', 'in_progress', 'Bắt đầu', ?)", id, sqlTime(start));
    for (let u = 0; u < Math.max(1, Math.floor(hours / 2)); u++) run("INSERT INTO booking_events (booking_id, kind, message) VALUES (?, 'update', 'Cập nhật')", id);
    run('INSERT INTO reviews (booking_id, customer_id, helper_id, rating) VALUES (?, ?, ?, ?)', id, customerId, helperId, rating);
  }
}

test('điểm uy tín và hạng: điểm sao hiệu chỉnh, loại đánh giá "do bệnh viện", trừ điểm sự việc', () => {
  const h = userId(TEST_ACCOUNTS.helpers[1]);
  assert.equal(helperStanding(h).tier, 'moi');
  history(h, 16, 5);
  const s = helperStanding(h);
  assert.equal(s.jobs90, 16);
  assert.equal(s.stars, Math.round(((16 * 5 + 46) / 26) * 100) / 100);
  assert.equal(s.tier, 'vang');
  assert.equal(s.components.onTime, 100);
  assert.equal(s.components.reporting, 100);

  // Một đánh giá 1 sao do "bệnh viện đông" không làm giảm điểm sao của CTV.
  history(h, 1, 1);
  run("UPDATE reviews SET low_reason = 'hospital' WHERE rating = 1 AND helper_id = ?", h);
  assert.equal(helperStanding(h).stars, s.stars);

  // Vi phạm quy tắc ứng xử: −30 điểm → rơi xuống "Cần cải thiện".
  run("INSERT INTO helper_incidents (helper_id, kind, note) VALUES (?, 'violation', 'Nhận tiền ngoài')", h);
  const after = helperStanding(h);
  assert.equal(after.deduction, 30);
  assert.equal(after.tier, 'can_cai_thien');
  run('DELETE FROM helper_incidents WHERE helper_id = ?', h);
});

test('đánh giá mở rộng: câu Có/Chưa, câu an toàn tạo khiếu nại, giải trình của CTV, quản trị loại đánh giá', async () => {
  const c = await login(TEST_ACCOUNTS.customer);
  const hp = TEST_ACCOUNTS.helpers[0];
  const h = await login(hp);
  const admin = await login(TEST_ACCOUNTS.admin);
  const services = (await call('/services')).data;
  const hospitals = (await call('/hospitals')).data;
  const p = (await call('/patients', { token: c, body: { name: 'Bố', relation: 'cha_me', patientConsent: true } })).data;
  const diKham = services.find((s: any) => s.code === 'DI_KHAM');
  const b = (await call('/bookings', { token: c, body: { serviceId: diKham.id, hospitalId: hospitals[0].id, patientId: p.id, startAt: inHours(40), hours: 4 } })).data;
  const acc = await call(`/helper/jobs/${b.id}/accept`, { token: h, body: {} });
  assert.equal(acc.status, 200, JSON.stringify(acc.data));
  for (let i = 0; i < 3; i++) await call(`/helper/jobs/${b.id}/advance`, { token: h, body: {} });

  const r = await call(`/bookings/${b.id}/review`, {
    token: c,
    body: { rating: 2, lowReason: 'helper', checks: { onTime: true, polite: false, careful: true, informed: false }, extraMoney: true, comment: 'Có người đòi thêm' },
  });
  assert.equal(r.status, 200);
  const complaint = get<{ category: string }>('SELECT category FROM complaints WHERE booking_id = ?', b.id);
  assert.equal(complaint?.category, 'doi_tien_ngoai');

  const st = (await call('/helper/standing', { token: h })).data;
  assert.ok(st.lowReviews.some((x: any) => x.booking_id === b.id));
  assert.equal((await call(`/helper/reviews/${b.id}/note`, { token: h, body: { note: 'Tôi không đòi tiền, xin xác minh.' } })).status, 200);

  const list = (await call('/admin/reviews', { token: admin })).data;
  const row = list.find((x: any) => x.booking_id === b.id);
  assert.equal(row.helper_note, 'Tôi không đòi tiền, xin xác minh.');
  assert.equal(row.checks.polite, false);
  const before = helperStanding(userId(hp)).stars;
  assert.equal((await call(`/admin/reviews/${b.id}/exclude`, { token: admin, body: { excluded: true } })).status, 200);
  assert.ok(helperStanding(userId(hp)).stars > before);
  // Hồ sơ công khai không hiện đánh giá đã loại.
  const prof = (await call(`/helpers/${userId(hp)}`, { token: c })).data;
  assert.ok(!prof.reviews.some((x: any) => x.comment === 'Có người đòi thêm'));
});

test('ưu tiên nhận đơn theo hạng và báo nghỉ muộn', async () => {
  const c = await login(TEST_ACCOUNTS.customer);
  const gold = await login(TEST_ACCOUNTS.helpers[1]); // đã là hạng Vàng từ test đầu
  const fresh = await login(TEST_ACCOUNTS.helpers[0]); // hạng Mới
  run("UPDATE helper_profiles SET online = 1, status = 'active'");
  const services = (await call('/services')).data;
  const hospitals = (await call('/hospitals')).data;
  const p = (await call('/patients', { token: c, body: { name: 'Mẹ', relation: 'cha_me', patientConsent: true } })).data;
  const truc = services.find((s: any) => s.code === 'TRUC_CA');
  const diKham = services.find((s: any) => s.code === 'DI_KHAM');
  const night = (await call('/bookings', { token: c, body: { serviceId: truc.id, hospitalId: hospitals[0].id, patientId: p.id, startAt: inHours(60), hours: 12 } })).data;
  const simple = (await call('/bookings', { token: c, body: { serviceId: diKham.id, hospitalId: hospitals[0].id, patientId: p.id, startAt: inHours(80), hours: 4 } })).data;

  const freshOpen = (await call('/helper/jobs/open', { token: fresh })).data.map((x: any) => x.id);
  const goldOpen = (await call('/helper/jobs/open', { token: gold })).data.map((x: any) => x.id);
  assert.ok(goldOpen.includes(night.id), 'CTV Vàng thấy đơn ngay ' + JSON.stringify({ night, goldOpen }).slice(0, 400));
  assert.ok(!freshOpen.includes(night.id), 'CTV Mới chờ cửa sổ ưu tiên 10 phút');
  assert.ok(freshOpen.includes(simple.id), 'CTV Mới được ưu tiên đơn đơn giản');
  const denied = await call(`/helper/jobs/${night.id}/accept`, { token: fresh, body: {} });
  assert.equal(denied.status, 409);

  // Hết cửa sổ ưu tiên → CTV Mới nhận được.
  run("UPDATE bookings SET created_at = datetime('now', '-11 minutes') WHERE id = ?", night.id);
  assert.equal((await call(`/helper/jobs/${night.id}/accept`, { token: fresh, body: {} })).status, 200);

  // Đơn gấp (bắt đầu trong 3 giờ) mở cho tất cả; báo nghỉ dưới 12 giờ bị ghi nhận.
  const urgent = (await call('/bookings', { token: c, body: { serviceId: truc.id, hospitalId: hospitals[0].id, patientId: p.id, startAt: inHours(2), hours: 12 } })).data;
  assert.equal((await call(`/helper/jobs/${urgent.id}/accept`, { token: fresh, body: {} })).status, 200);
  const rel = await call(`/helper/jobs/${urgent.id}/release`, { token: fresh, body: { reason: 'Ốm đột xuất' } });
  assert.equal(rel.data.late, true);
  assert.equal(get<{ status: string }>('SELECT status FROM bookings WHERE id = ?', urgent.id)!.status, 'pending');
  assert.equal(helperStanding(userId(TEST_ACCOUNTS.helpers[0])).incidents.late, 1);
});

test('thưởng doanh số: mốc, trần 25% biên, trần quỹ 10%, công tắc bật thưởng', async () => {
  const admin = await login(TEST_ACCOUNTS.admin);
  const h = userId(TEST_ACCOUNTS.helpers[1]);
  // Cộng 17 lượt đã có từ test đầu: 39 lượt × 300.000đ ≈ 11,7 triệu → đạt mốc 9 triệu.
  history(h, 22, 5);
  const bonus = monthlyBonus(h, currentMonth());
  assert.ok(bonus.gross >= 9_000_000);
  assert.ok(bonus.amount > 0 && bonus.amount <= bonus.cap, 'thưởng không vượt 25% biên nền tảng từ đơn của CTV');
  assert.ok(Math.abs(bonus.cap - bonus.contribution * 0.25) <= 1);

  const off = (await call('/admin/standings', { token: admin })).data;
  assert.equal(off.enabled, false);
  assert.equal(off.total, 0, 'chưa bật thưởng (nền tảng chưa có lãi 2 tháng) thì không chi');

  assert.equal((await call('/admin/settings/bonus', { token: admin, body: { enabled: true } })).status, 200);
  const on = bonusBoard(currentMonth());
  assert.ok(on.total > 0);
  assert.ok(on.total <= on.fund, 'tổng thưởng không vượt 10% biên toàn nền tảng');

  const helpers = (await call('/admin/helpers', { token: admin })).data;
  assert.ok(helpers.find((x: any) => x.id === h).standing.tierLabel);
});
