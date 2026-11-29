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
import { seed, seedDemoStanding, seedExtras } from './seed.ts';
import { extrasRouter } from './routes/extras.ts';
import { generateFromSchedules } from './bookings.ts';

if (!get('SELECT id FROM services LIMIT 1')) seed();
seedExtras();
if (process.env.DB_PATH !== ':memory:') seedDemoStanding(); // lịch sử mẫu cho xem hạng CTV (không chạy khi kiểm thử)

export const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1); // chạy sau proxy HTTPS của nền tảng (lấy đúng IP người dùng)
app.get('/api/health', (_req, res) => res.json({ ok: true }));

/**
 * Mật khẩu truy cập toàn trang (SITE_PASSWORD) cho bản demo.
 * Hiển thị một trang nhập mật khẩu riêng (chạy được cả trong trình duyệt của Zalo, Facebook, app Claude —
 * những nơi không hiện hộp hỏi mật khẩu kiểu Basic Auth). Nhập đúng → cấp cookie 30 ngày.
 */
const SITE_USER = process.env.SITE_USER ?? 'demo';
const SITE_PASSWORD = process.env.SITE_PASSWORD;
if (SITE_PASSWORD) {
  const pass = createHash('sha256').update(`site:${SITE_USER}:${SITE_PASSWORD}`).digest('hex');
  const hasPass = (cookie = '') => cookie.split(';').some((c) => c.trim() === `site_pass=${pass}`);
  const matches = (given: string) => {
    const a = createHash('sha256').update(given).digest();
    const b = createHash('sha256').update(SITE_PASSWORD).digest();
    return timingSafeEqual(a, b);
  };
  const grant = (req: Request, res: Response) =>
    res.setHeader('Set-Cookie', `site_pass=${pass}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${req.secure ? '; Secure' : ''}`);

  // Giới hạn thử mật khẩu: 10 lần / 10 phút / IP.
  const tries = new Map<string, number[]>();
  const tooMany = (ip: string) => {
    const now = Date.now();
    const list = (tries.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
    list.push(now);
    tries.set(ip, list);
    return list.length > 10;
  };

  app.post('/__demo-unlock', express.urlencoded({ extended: false, limit: '2kb' }), (req, res) => {
    const next = typeof req.body?.next === 'string' && req.body.next.startsWith('/') && !req.body.next.startsWith('//') ? req.body.next : '/';
    if (tooMany(req.ip ?? 'x')) return res.status(429).type('html').send(unlockPage('Bạn nhập sai quá nhiều lần. Vui lòng thử lại sau 10 phút.', next));
    if (!matches(String(req.body?.password ?? ''))) return res.status(401).type('html').send(unlockPage('Mật khẩu chưa đúng, vui lòng thử lại.', next));
    grant(req, res);
    res.redirect(303, next);
  });

  app.use((req, res, next) => {
    if (hasPass(req.headers.cookie)) return next();
    // Vẫn hỗ trợ Basic Auth (dùng cho công cụ dòng lệnh, kiểm thử tự động).
    const header = req.headers.authorization ?? '';
    if (header.startsWith('Basic ')) {
      const [user, ...rest] = Buffer.from(header.slice(6), 'base64').toString().split(':');
      if (user === SITE_USER && matches(rest.join(':'))) {
        grant(req, res);
        return next();
      }
    }
    if (req.path.startsWith('/api/')) return res.status(401).json({ error: 'Vui lòng tải lại trang và nhập mật khẩu bản demo' });
    res.status(401).type('html').send(unlockPage('', req.originalUrl));
  });
}

/** Trang nhập mật khẩu bản demo (HTML tĩnh, theo màu thương hiệu). */
function unlockPage(error: string, next: string) {
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Kề Bên · Bản demo</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:linear-gradient(160deg,#134E4A,#0F766E);display:flex;align-items:center;justify-content:center;padding:16px;color:#1C2B33}
.card{background:#fff;border-radius:22px;padding:28px 22px;width:100%;max-width:380px;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.logo{width:64px;height:64px;border-radius:50%;border:4px solid #EE7F55;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;font-size:30px;color:#0F766E}
h1{text-align:center;margin:0 0 4px;font-size:24px}p{text-align:center;color:#64748B;margin:0 0 20px;font-size:15px;line-height:1.5}
label{font-weight:600;font-size:14px}input{width:100%;margin-top:6px;padding:13px 14px;font-size:17px;border:1.5px solid #E2E8EC;border-radius:13px;outline:none}input:focus{border-color:#0F766E}
button{width:100%;margin-top:16px;padding:14px;border:0;border-radius:14px;background:#0F766E;color:#fff;font-size:17px;font-weight:700;cursor:pointer}
.err{background:#FDEDED;color:#DC4C4C;border-radius:12px;padding:10px 12px;font-size:14px;margin-bottom:14px}
.note{font-size:12.5px;color:#94A3B8;margin:16px 0 0}
</style></head><body><form class="card" method="post" action="/__demo-unlock">
<div class="logo">&#9829;</div><h1>Kề Bên</h1><p>Bản demo nội bộ. Vui lòng nhập mật khẩu được chia sẻ để xem.</p>
${error ? `<div class="err">${esc(error)}</div>` : ''}
<label for="pw">Mật khẩu bản demo</label><input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>
<input type="hidden" name="next" value="${esc(next)}"><button type="submit">Vào xem</button>
<p class="note">Bản thử nghiệm · Không nhập thông tin sức khỏe, số điện thoại thật</p>
</form></body></html>`;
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
