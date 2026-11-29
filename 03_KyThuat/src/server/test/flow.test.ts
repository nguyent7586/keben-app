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

async function login(phone: string, name?: string) {
  const otp = await call('/auth/otp', { body: { phone } });
  assert.equal(otp.status, 200);
  const v = await call('/auth/verify', { body: { phone, code: otp.data.devCode, name } });
  assert.equal(v.status, 200, JSON.stringify(v.data));
  return v.data;
}

const inHours = (h: number) => new Date(Date.now() + h * 3600 * 1000).toISOString();

test('luồng đầy đủ: đặt → nhận → thực hiện → hoàn thành → đánh giá', async () => {
  // Khách mới đăng nhập, phải đồng ý điều khoản
  const c = await login('0912345678', 'Chị Lan');
  assert.equal(c.isNew, true);
  assert.equal(c.needsConsent, true);
  const consent = await call('/me/consents', { token: c.token, body: { terms: true, data_processing: true, health_data: true, marketing: false } });
  assert.equal(consent.data.needsConsent, false);

  // Đặt hộ cần xác nhận đồng ý của người bệnh
  const p = await call('/patients', { token: c.token, body: { name: 'Bà Tư', relation: 'me', birthYear: 1950, mobility: 'xe_lan', careNotes: 'Tiểu đường, đi lại khó' } });
  assert.equal(p.status, 201);
  const services = (await call('/services')).data;
  const hospitals = (await call('/hospitals')).data;
  const diKham = services.find((s: any) => s.code === 'DI_KHAM');
  const req = { serviceId: diKham.id, hospitalId: hospitals[0].id, patientId: p.data.id, startAt: inHours(26), hours: 5, promoCode: 'CHAOBAN', paymentMethod: 'cash' };
  const blocked = await call('/bookings', { token: c.token, body: req });
  assert.equal(blocked.status, 400);
  await call(`/patients/${p.data.id}`, { method: 'PATCH', token: c.token, body: { ...p.data, careNotes: p.data.care_notes, birthYear: 1950, patientConsent: true } });

  // Báo giá: 300k + 1 giờ thêm 70k, giảm 30% tối đa 100k
  const q = await call('/quote', { token: c.token, body: req });
  assert.equal(q.data.base, 370000);
  assert.ok(q.data.discount > 0 && q.data.discount <= 100000);

  const b = await call('/bookings', { token: c.token, body: req });
  assert.equal(b.status, 201, JSON.stringify(b.data));
  assert.equal(b.data.status, 'pending');
  assert.equal(b.data.price.helperEarning, undefined, 'khách không thấy thu nhập CTV');
  const id = b.data.id;

  // CTV thấy đơn nhưng thông tin người bệnh bị ẩn
  const h = await login(TEST_ACCOUNTS.helpers[0]);
  const open = await call('/helper/jobs/open', { token: h.token });
  assert.ok(open.data.some((j: any) => j.id === id));
  const preview = await call(`/bookings/${id}`, { token: h.token });
  assert.equal(preview.data.patient.careNotes, '');
  assert.equal(preview.data.patient.phone, null);

  // CTV chưa kích hoạt không nhận được đơn
  const pendingHelper = await login(TEST_ACCOUNTS.helpers[2]);
  assert.equal((await call(`/helper/jobs/${id}/accept`, { token: pendingHelper.token, body: {} })).status, 403);

  const acc = await call(`/helper/jobs/${id}/accept`, { token: h.token, body: {} });
  assert.equal(acc.data.status, 'assigned');
  assert.equal(acc.data.patient.careNotes, 'Tiểu đường, đi lại khó');
  // Người thứ hai không nhận trùng
  const h2 = await login(TEST_ACCOUNTS.helpers[1]);
  assert.equal((await call(`/helper/jobs/${id}/accept`, { token: h2.token, body: {} })).status, 409);

  // Nhắn tin
  assert.equal((await call(`/bookings/${id}/messages`, { token: c.token, body: { text: 'Mẹ tôi mặc áo xanh' } })).status, 201);
  assert.equal((await call(`/bookings/${id}/messages`, { token: h.token })).data.length, 1);

  for (const expected of ['on_the_way', 'in_progress']) {
    const r = await call(`/helper/jobs/${id}/advance`, { token: h.token, body: {} });
    assert.equal(r.data.status, expected);
  }
  await call(`/helper/jobs/${id}/update`, { token: h.token, body: { message: 'Đã lấy số, chờ khám phòng 12' } });
  const done = await call(`/helper/jobs/${id}/advance`, { token: h.token, body: {} });
  assert.equal(done.data.status, 'completed');
  // Sau khi hoàn thành, CTV không còn xem được ghi chú sức khỏe
  assert.equal((await call(`/bookings/${id}`, { token: h.token })).data.patient.careNotes, '');

  const rv = await call(`/bookings/${id}/review`, { token: c.token, body: { rating: 5, tags: ['Chu đáo'], tip: 20000, favorite: true } });
  assert.equal(rv.data.review.rating, 5);
  assert.equal((await call('/favorites', { token: c.token })).data.length, 1);
  assert.equal((await call(`/bookings/${id}/review`, { token: c.token, body: { rating: 4 } })).status, 400);

  const earn = await call('/helper/earnings', { token: h.token });
  assert.ok(earn.data.all.total >= 20000);

  // Mã đơn đầu không dùng lại được
  assert.equal((await call('/quote', { token: c.token, body: req })).status, 400);
});

test('hủy đơn, phân quyền, admin', async () => {
  const c = await login(TEST_ACCOUNTS.customer);
  await call('/me/consents', { token: c.token, body: { terms: true, data_processing: true } });
  const p = await call('/patients', { token: c.token, body: { name: 'Tôi', relation: 'ban_than' } });
  const services = (await call('/services')).data;
  const hospitals = (await call('/hospitals')).data;
  const b = await call('/bookings', { token: c.token, body: { serviceId: services[1].id, hospitalId: hospitals[1].id, patientId: p.data.id, startAt: inHours(48), hours: 12 } });
  assert.equal(b.status, 201, JSON.stringify(b.data));

  // Ghi chú sức khỏe bị chặn khi chưa đồng ý dữ liệu sức khỏe
  assert.equal((await call('/patients', { token: c.token, body: { name: 'X', careNotes: 'Huyết áp' } })).status, 400);
  // Khách khác không xem được đơn
  const other = await login('0987654321');
  assert.equal((await call(`/bookings/${b.data.id}`, { token: other.token })).status, 404);
  // Khách không gọi được API admin
  assert.equal((await call('/admin/stats', { token: c.token })).status, 403);
  // Đặt quá sát giờ bị từ chối
  assert.equal((await call('/quote', { token: c.token, body: { serviceId: services[0].id, startAt: inHours(0.5), hours: 4 } })).status, 400);

  const a = await login(TEST_ACCOUNTS.admin);
  const stats = await call('/admin/stats', { token: a.token });
  assert.ok(stats.data.pending >= 1);
  const helpers = (await call('/admin/helpers', { token: a.token })).data;
  const pending = helpers.find((x: any) => x.status === 'pending');
  assert.equal((await call(`/admin/helpers/${pending.id}`, { method: 'PATCH', token: a.token, body: { status: 'active' } })).status, 400);
  assert.equal((await call(`/admin/helpers/${pending.id}`, { method: 'PATCH', token: a.token, body: { status: 'active', verifiedBackground: true, verifiedHealth: true } })).status, 200);
  const assigned = await call(`/admin/bookings/${b.data.id}/assign`, { token: a.token, body: { helperId: pending.id } });
  assert.equal(assigned.data.status, 'assigned');

  const cancel = await call(`/bookings/${b.data.id}/cancel`, { token: c.token, body: { reason: 'Đổi lịch' } });
  assert.equal(cancel.data.status, 'cancelled');
  assert.equal(cancel.data.cancel.fee, 0, 'hủy trước 6 giờ được miễn phí');

  const comp = await call('/complaints', { token: c.token, body: { bookingId: b.data.id, category: 'thai_do', content: 'Nội dung khiếu nại thử nghiệm' } });
  assert.equal(comp.status, 201);
  assert.equal((await call('/admin/complaints', { token: a.token })).data.length, 1);

  // Quyền dữ liệu: xuất và xóa tài khoản
  assert.ok((await call('/me/export', { token: c.token })).data.bookings.length >= 1);
  assert.equal((await call('/me', { method: 'DELETE', token: c.token })).status, 200);
  assert.equal((await call('/me', { token: c.token })).status, 401);
});

test('OTP sai quá 5 lần bị khóa', async () => {
  await call('/auth/otp', { body: { phone: '0933333333' } });
  for (let i = 0; i < 5; i++) await call('/auth/verify', { body: { phone: '0933333333', code: '000000' } });
  const r = await call('/auth/verify', { body: { phone: '0933333333', code: '000000' } });
  assert.equal(r.status, 429);
});
