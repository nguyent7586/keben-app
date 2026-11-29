import express, { type NextFunction, type Request, type Response } from 'express';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash, timingSafeEqual } from 'node:crypto';
import cors from 'cors';
import { DEMO_MODE, HttpError, IS_PROD } from './auth.ts';
import { authRouter } from './routes/auth.ts';
import { catalogRouter } from './routes/catalog.ts';
import { customerRouter } from './routes/customer.ts';
import { helperRouter } from './routes/helper.ts';
import { adminRouter } from './routes/admin.ts';
import { get } from './db.ts';
import { seed, seedExtras } from './seed.ts';
import { extrasRouter } from './routes/extras.ts';
import { generateFromSchedules } from './bookings.ts';

if (!get('SELECT id FROM services LIMIT 1')) seed();
seedExtras();

export const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1); // chạy sau proxy HTTPS của nền tảng (lấy đúng IP người dùng)
app.get('/api/health', (_req, res) => res.json({ ok: true }));

/**
 * Mật khẩu truy cập toàn trang (SITE_PASSWORD) cho bản demo: trình duyệt hỏi tên đăng nhập/mật khẩu
 * trước khi mở app, để chỉ nhóm dự án và người được chia sẻ mới vào được.
 */
const SITE_USER = process.env.SITE_USER ?? 'demo';
const SITE_PASSWORD = process.env.SITE_PASSWORD;
if (SITE_PASSWORD) {
  const expected = Buffer.from(`${SITE_USER}:${SITE_PASSWORD}`);
  const pass = createHash('sha256').update(`site:${SITE_USER}:${SITE_PASSWORD}`).digest('hex');
  const hasPass = (cookie = '') => cookie.split(';').some((c) => c.trim() === `site_pass=${pass}`);
  app.use((req, res, next) => {
    if (hasPass(req.headers.cookie)) return next();
    // API dùng token riêng (Bearer) nên không hỏi mật khẩu kiểu trình duyệt; chỉ cần cookie đã cấp khi mở trang.
    if (req.path.startsWith('/api/')) return res.status(401).json({ error: 'Vui lòng tải lại trang và nhập mật khẩu bản demo' });
    const header = req.headers.authorization ?? '';
    const given = header.startsWith('Basic ') ? Buffer.from(header.slice(6), 'base64') : Buffer.alloc(0);
    if (given.length === expected.length && timingSafeEqual(given, expected)) {
      res.setHeader('Set-Cookie', `site_pass=${pass}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${req.secure ? '; Secure' : ''}`);
      return next();
    }
    res.setHeader('WWW-Authenticate', 'Basic realm="Ban demo - vui long nhap mat khau", charset="UTF-8"');
    res.status(401).send('Cần mật khẩu để xem bản demo.');
  });
}
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : IS_PROD ? false : true,
  }),
);
app.use(express.json({ limit: '100kb' }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (DEMO_MODE) res.setHeader('X-Robots-Tag', 'noindex, nofollow'); // bản demo: không cho Google lập chỉ mục
  next();
});

// Giới hạn tần suất đơn giản cho API gửi OTP (theo IP, cửa sổ 10 phút).
const otpHits = new Map<string, number[]>();
app.use('/api/auth/otp', (req, res, next) => {
  const key = req.ip ?? 'x';
  const now = Date.now();
  const hits = (otpHits.get(key) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (hits.length >= 10) return res.status(429).json({ error: 'Bạn gửi mã quá nhiều lần, vui lòng thử lại sau' });
  hits.push(now);
  otpHits.set(key, hits);
  next();
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api', authRouter, catalogRouter, customerRouter, helperRouter, adminRouter, extrasRouter);

app.use('/api', (_req, res) => res.status(404).json({ error: 'Không tìm thấy' }));

// Phục vụ bản web của app (thư mục dist do `expo export` tạo ra) trên cùng địa chỉ với API.
const WEB_DIR = resolve(process.env.WEB_DIR ?? resolve(import.meta.dirname, '../../mobile/dist'));
if (existsSync(resolve(WEB_DIR, 'index.html'))) {
  app.use(express.static(WEB_DIR, { index: false, maxAge: '1h' }));
  app.get(/^(?!\/api\/).*/, (_req, res) => res.sendFile(resolve(WEB_DIR, 'index.html')));
}
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'Dữ liệu gửi lên không hợp lệ' });
  console.error(err);
  res.status(500).json({ error: 'Lỗi hệ thống, vui lòng thử lại' });
});

if (import.meta.main) {
  const port = Number(process.env.PORT ?? 4000);
  app.listen(port, '0.0.0.0', () => console.log(`Máy chủ đang chạy: http://localhost:${port} (API: /api)${DEMO_MODE ? ' · CHẾ ĐỘ DEMO' : ''}`));
  // Sinh đơn từ lịch lặp lại mỗi giờ.
  const tick = () => {
    const r = generateFromSchedules();
    if (r.created) console.log(`Đã tạo ${r.created} đơn từ lịch lặp lại`);
  };
  tick();
  setInterval(tick, 60 * 60 * 1000).unref();
}
