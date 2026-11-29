import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { get } from './db.ts';

export const IS_PROD = process.env.NODE_ENV === 'production';
/** Bản demo trực tuyến: hiện mã OTP trên màn hình (chưa có nhà cung cấp SMS). Không dùng cho vận hành thật. */
export const DEMO_MODE = process.env.DEMO_MODE === 'true';
const SECRET = process.env.AUTH_SECRET ?? (IS_PROD ? '' : 'dev-only-secret-change-me');
if (!SECRET) throw new Error('AUTH_SECRET is required in production');

const TOKEN_TTL_SEC = 60 * 60 * 24 * 30;

export type Role = 'customer' | 'helper' | 'admin';
export type AuthUser = { id: number; role: Role; name: string; phone: string };

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

const b64 = (s: string) => Buffer.from(s).toString('base64url');
const sign = (payload: string) => createHmac('sha256', SECRET).update(payload).digest('base64url');

export function issueToken(userId: number): string {
  const payload = b64(JSON.stringify({ uid: userId, exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SEC }));
  return `${payload}.${sign(payload)}`;
}

function verifyToken(token: string): number | null {
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const actual = Buffer.from(sig);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  try {
    const { uid, exp } = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (typeof uid !== 'number' || exp < Date.now() / 1000) return null;
    return uid;
  } catch {
    return null;
  }
}

export function newOtp(): string {
  return String(randomInt(100000, 1000000));
}

export function requireAuth(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization ?? '';
    const uid = header.startsWith('Bearer ') ? verifyToken(header.slice(7)) : null;
    const user = uid
      ? get<AuthUser>('SELECT id, role, name, phone FROM users WHERE id = ? AND deleted_at IS NULL', uid)
      : undefined;
    if (!user) return res.status(401).json({ error: 'Phiên đăng nhập hết hạn, vui lòng đăng nhập lại' });
    if (roles.length && !roles.includes(user.role)) return res.status(403).json({ error: 'Bạn không có quyền thực hiện thao tác này' });
    req.user = user;
    next();
  };
}

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
