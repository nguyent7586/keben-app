process.env.DB_PATH = ':memory:';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import type { Server } from 'node:http';

const { app } = await import('../src/index.ts');
const { TEST_ACCOUNTS } = await import('../src/seed.ts');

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
/** 08:00 giờ Việt Nam của ngày thường (T2–T6) gần nhất, cách hiện tại ít nhất 1 ngày — không phụ phí. */
function weekdayMorning() {
  for (let i = 1; i < 10; i++) {
    const vn = new Date(Date.now() + 7 * 3600000 + i * 86400000);
    const d = vn.getUTCDay();
    if (d >= 1 && d <= 5) {
      const ymd = vn.toISOString().slice(0, 10);
      return new Date(`${ymd}T08:00:00+07:00`).toISOString();
    }
  }
  throw new Error('unreachable');
}

async function completeJob(helper: string, id: number) {
  await call(`/helper/jobs/${id}/accept`, { token: helper, body: {} });
  for (let i = 0; i < 3; i++) await call(`/helper/jobs/${id}/advance`, { token: helper, body: {} });
}

test('điểm thưởng, đổi ưu đãi, thông báo, giao dịch', async () => {
  const c = await login('0911000001');
  const h = await login(TEST_ACCOUNTS.helpers[0]);
  const services = (await call('/services')).data;
  const hospitals = (await call('/hospitals')).data;
  const p = (await call('/patients', { token: c, body: { name: 'Tôi', relation: 'ban_than' } })).data;
  const truc = services.find((s: any) => s.code === 'TRUC_CA');

  // Đơn 1: trực ca 12 giờ (500k) → 50 điểm
  const b1 = (await call('/bookings', { token: c, body: { serviceId: truc.id, hospitalId: hospitals[0].id, patientId: p.id, startAt: inHours(30), hours: 12 } })).data;
  await completeJob(h, b1.id);
  let home = (await call('/home', { token: c })).data;
  assert.ok(home.points.balance >= 50, `điểm: ${home.points.balance}`);
  assert.ok(home.unread >= 4, 'khách nhận thông báo theo trạng thái');
  assert.ok(home.lastBooking && home.lastBooking.id === b1.id, 'có đơn để đặt lại');

  // Đổi 50 điểm lấy mã giảm 10%
  const rewards = (await call('/rewards', { token: c })).data;
  const cheap = rewards.catalog.find((r: any) => r.points_cost === 50);
  const red = await call(`/rewards/${cheap.id}/redeem`, { token: c, body: {} });
  assert.equal(red.status, 200, JSON.stringify(red.data));
  const vouchers = (await call('/vouchers', { token: c })).data;
  assert.equal(vouchers.personal.length, 1);

  // Dùng mã cá nhân, mã chỉ dùng 1 lần; hủy đơn thì được trả lại mã
  const diKham = services.find((s: any) => s.code === 'DI_KHAM');
  const body = { serviceId: diKham.id, hospitalId: hospitals[0].id, patientId: p.id, startAt: inHours(50), hours: 4, promoCode: red.data.code };
  const b2 = await call('/bookings', { token: c, body });
  assert.equal(b2.status, 201, JSON.stringify(b2.data));
  assert.equal(b2.data.price.discount, 30000);
  assert.equal((await call('/quote', { token: c, body })).status, 400, 'mã đã dùng');
  await call(`/bookings/${b2.data.id}/cancel`, { token: c, body: { reason: 'thử' } });
  assert.equal((await call('/quote', { token: c, body })).status, 200, 'hủy đơn trả lại mã');

  // Sổ giao dịch & đọc thông báo
  const tx = (await call('/transactions', { token: c })).data;
  assert.ok(tx.some((t: any) => t.kind === 'booking_payment' && t.amount === -b1.price.total));
  await call('/notifications/read', { token: c, body: {} });
  assert.equal((await call('/notifications/unread', { token: c })).data.count, 0);
  // CTV nhận thông báo khi khách hủy? (đơn 2 chưa có người nhận → không có)
  assert.ok((await call('/notifications', { token: h })).status === 200);
});

test('gói tháng, đặt lặp lại, địa chỉ, chặn CTV', async () => {
  const c = await login('0911000002');
  const h1 = await login(TEST_ACCOUNTS.helpers[0]);
  const services = (await call('/services')).data;
  const hospitals = (await call('/hospitals')).data;
  const p = (await call('/patients', { token: c, body: { name: 'Tôi', relation: 'ban_than' } })).data;

  // Gói tái khám 4 lượt
  const pk = (await call('/packages', { token: c })).data;
  const plan = pk.plans.find((x: any) => x.sessions === 4 && x.name.includes('tái khám'));
  assert.ok(plan.saving > 0);
  const bought = await call(`/packages/${plan.id}/buy`, { token: c, body: { paymentMethod: 'bank_qr' } });
  assert.equal(bought.status, 201);
  const taiKham = services.find((s: any) => s.code === 'TAI_KHAM');
  const withPkg = await call('/bookings', {
    token: c,
    body: { serviceId: taiKham.id, hospitalId: hospitals[0].id, patientId: p.id, startAt: weekdayMorning(), hours: 4, userPackageId: bought.data.id },
  });
  assert.equal(withPkg.status, 201, JSON.stringify(withPkg.data));
  assert.equal(withPkg.data.price.total, 0, 'gói trả trước phần giá cơ bản');
  assert.equal((await call('/packages', { token: c })).data.mine[0].sessions_left, 3);
  // Gói không dùng cho dịch vụ khác
  const wrong = await call('/quote', { token: c, body: { serviceId: services[0].id, startAt: inHours(40), hours: 4, userPackageId: bought.data.id } });
  assert.equal(wrong.status, 400);

  // Lịch lặp lại: thứ 2, 4, 6 → sinh đơn cho 14 ngày tới
  const sc = await call('/schedules', {
    token: c,
    body: { serviceId: taiKham.id, hospitalId: hospitals[1].id, patientId: p.id, weekdays: [1, 3, 5], time: '07:30', hours: 4 },
  });
  assert.equal(sc.status, 201, JSON.stringify(sc.data));
  assert.ok(sc.data.created >= 5 && sc.data.created <= 7, `tạo ${sc.data.created} đơn`);
  const list = (await call('/schedules', { token: c })).data;
  assert.equal(list[0].upcoming, sc.data.created);

  // Địa chỉ đã lưu
  assert.equal((await call('/addresses', { token: c, body: { label: 'Nhà', address: '12 Đường Thử, Quận 3' } })).status, 201);
  assert.equal((await call('/addresses', { token: c })).data.length, 1);

  // Chặn CTV: không còn thấy đơn của khách này, không nhận được
  const jobId = withPkg.data.id;
  assert.ok((await call('/helper/jobs/open', { token: h1 })).data.some((j: any) => j.id === jobId));
  const helperId = (await call('/me', { token: h1 })).data.user.id;
  await call(`/blocks/${helperId}`, { token: c, body: { reason: 'thử' } });
  assert.ok(!(await call('/helper/jobs/open', { token: h1 })).data.some((j: any) => j.id === jobId));
  assert.equal((await call(`/helper/jobs/${jobId}/accept`, { token: h1, body: {} })).status, 403);
  assert.equal((await call('/blocks', { token: c })).data.length, 1);
});

test('ứng tuyển CTV, tài khoản doanh nghiệp, phản hồi đánh giá', async () => {
  const applicant = await login('0911000003');
  assert.equal((await call('/helper-applications', { token: applicant, body: { name: 'Người ứng tuyển', area: 'Quận 5', birthYear: 1990 } })).status, 201);
  assert.equal((await call('/business-leads', { token: applicant, body: { company: 'Công ty Thử', contactName: 'Chị A', employees: '50-200' } })).status, 201);
  const a = await login(TEST_ACCOUNTS.admin);
  const apps = (await call('/admin/applications', { token: a })).data;
  assert.equal(apps.helpers.length, 1);
  assert.equal(apps.business.length, 1);
  await call(`/admin/applications/helper/${apps.helpers[0].id}`, { method: 'PATCH', token: a, body: { status: 'approved' } });
  // Tài khoản khách chưa có đơn được chuyển thành CTV chờ duyệt
  const me = (await call('/me', { token: applicant })).data;
  assert.equal(me.user.role, 'helper');
  assert.equal(me.helper.status, 'pending');
});
