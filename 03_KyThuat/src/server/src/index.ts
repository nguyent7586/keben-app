import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import { HttpError, IS_PROD } from './auth.ts';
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
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : IS_PROD ? false : true,
  }),
);
app.use(express.json({ limit: '100kb' }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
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
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'Dữ liệu gửi lên không hợp lệ' });
  console.error(err);
  res.status(500).json({ error: 'Lỗi hệ thống, vui lòng thử lại' });
});

if (import.meta.main) {
  const port = Number(process.env.PORT ?? 4000);
  app.listen(port, () => console.log(`API đang chạy: http://localhost:${port}/api`));
  // Sinh đơn từ lịch lặp lại mỗi giờ.
  const tick = () => {
    const r = generateFromSchedules();
    if (r.created) console.log(`Đã tạo ${r.created} đơn từ lịch lặp lại`);
  };
  tick();
  setInterval(tick, 60 * 60 * 1000).unref();
}
