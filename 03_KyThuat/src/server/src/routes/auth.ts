import { Router } from 'express';
import { DEMO_MODE, HttpError, IS_PROD, issueToken, newOtp, requireAuth } from '../auth.ts';
import { all, audit, get, run, tx } from '../db.ts';
import { POLICY_VERSION } from './catalog.ts';

export const authRouter = Router();

const OTP_TTL_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 5;

/** Chuẩn hóa số điện thoại Việt Nam: +84xxxxxxxxx / 84xxxxxxxxx / 0xxxxxxxxx → 0xxxxxxxxx */
export function normalizePhone(raw: unknown): string {
  const digits = String(raw ?? '').replace(/\D/g, '');
  const local = digits.startsWith('84') ? '0' + digits.slice(2) : digits;
  if (!/^0[35789]\d{8}$/.test(local)) throw new HttpError(400, 'Số điện thoại không hợp lệ');
  return local;
}

authRouter.post('/auth/otp', (req, res) => {
  const phone = normalizePhone(req.body?.phone);
  const code = newOtp();
  run(
    `INSERT INTO otp_codes (phone, code, attempts, expires_at) VALUES (?, ?, 0, ?)
     ON CONFLICT(phone) DO UPDATE SET code = excluded.code, attempts = 0, expires_at = excluded.expires_at`,
    phone,
    code,
    Date.now() + OTP_TTL_MS,
  );
  // TODO(prod): gửi SMS/Zalo ZNS qua nhà cung cấp. Môi trường dev trả mã để thử nghiệm.
  res.json({ ok: true, ...(IS_PROD && !DEMO_MODE ? {} : { devCode: code }) });
});

authRouter.post('/auth/verify', (req, res) => {
  const phone = normalizePhone(req.body?.phone);
  const code = String(req.body?.code ?? '');
  const otp = get<{ code: string; attempts: number; expires_at: number }>('SELECT * FROM otp_codes WHERE phone = ?', phone);
  if (!otp || otp.expires_at < Date.now()) throw new HttpError(400, 'Mã OTP đã hết hạn, vui lòng gửi lại');
  if (otp.attempts >= MAX_ATTEMPTS) throw new HttpError(429, 'Nhập sai quá nhiều lần, vui lòng gửi lại mã mới');
  if (otp.code !== code) {
    run('UPDATE otp_codes SET attempts = attempts + 1 WHERE phone = ?', phone);
    throw new HttpError(400, 'Mã OTP không đúng');
  }
  run('DELETE FROM otp_codes WHERE phone = ?', phone);

  let user = get('SELECT id, role, name, phone FROM users WHERE phone = ? AND deleted_at IS NULL', phone);
  const isNew = !user;
  if (!user) {
    const name = String(req.body?.name ?? '').trim().slice(0, 80);
    const r = run('INSERT INTO users (phone, name, role) VALUES (?, ?, ?)', phone, name, 'customer');
    user = { id: Number(r.lastInsertRowid), role: 'customer', name, phone };
  }
  audit(user.id, 'login');
  res.json({ token: issueToken(user.id), user, isNew, ...meState(user.id) });
});

function meState(userId: number) {
  const consents = all<{ kind: string; granted: number }>(
    `SELECT kind, granted FROM consents c1 WHERE user_id = ? AND policy_version = ?
       AND id = (SELECT MAX(id) FROM consents c2 WHERE c2.user_id = c1.user_id AND c2.kind = c1.kind)`,
    userId,
    POLICY_VERSION,
  );
  const map = Object.fromEntries(consents.map((c) => [c.kind, !!c.granted]));
  return {
    consents: map,
    needsConsent: !(map.terms && map.data_processing),
  };
}

authRouter.get('/me', requireAuth(), (req, res) => {
  const u = get('SELECT id, phone, name, email, role, locale, created_at FROM users WHERE id = ?', req.user!.id);
  const helper = req.user!.role === 'helper' ? get('SELECT * FROM helper_profiles WHERE user_id = ?', req.user!.id) : null;
  res.json({ user: u, helper, ...meState(req.user!.id) });
});

authRouter.patch('/me', requireAuth(), (req, res) => {
  const name = req.body?.name != null ? String(req.body.name).trim().slice(0, 80) : null;
  const email = req.body?.email != null ? String(req.body.email).trim().slice(0, 120) : null;
  const locale = ['vi', 'en'].includes(req.body?.locale) ? req.body.locale : null;
  run(
    'UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email), locale = COALESCE(?, locale) WHERE id = ?',
    name,
    email,
    locale,
    req.user!.id,
  );
  res.json({ ok: true });
});

/** Ghi nhận đồng ý (Luật Bảo vệ dữ liệu cá nhân 2025): mỗi mục tách riêng, lưu lịch sử. */
authRouter.post('/me/consents', requireAuth(), (req, res) => {
  const kinds = ['terms', 'data_processing', 'health_data', 'marketing'] as const;
  tx(() => {
    for (const k of kinds) {
      if (typeof req.body?.[k] === 'boolean') {
        run('INSERT INTO consents (user_id, kind, granted, policy_version) VALUES (?, ?, ?, ?)', req.user!.id, k, req.body[k] ? 1 : 0, POLICY_VERSION);
      }
    }
  });
  audit(req.user!.id, 'consent_update');
  res.json(meState(req.user!.id));
});

/** Quyền truy cập dữ liệu: xuất toàn bộ dữ liệu cá nhân của người dùng. */
authRouter.get('/me/export', requireAuth(), (req, res) => {
  const id = req.user!.id;
  res.json({
    exportedAt: new Date().toISOString(),
    user: get('SELECT id, phone, name, email, role, locale, created_at FROM users WHERE id = ?', id),
    patients: all('SELECT * FROM patients WHERE owner_id = ? AND deleted_at IS NULL', id),
    bookings: all('SELECT * FROM bookings WHERE customer_id = ? OR helper_id = ?', id, id),
    consents: all('SELECT kind, granted, policy_version, created_at FROM consents WHERE user_id = ?', id),
    complaints: all('SELECT * FROM complaints WHERE user_id = ?', id),
  });
});

/** Quyền xóa dữ liệu: ẩn danh hóa tài khoản (giữ đơn hàng đã hoàn thành cho nghĩa vụ kế toán). */
authRouter.delete('/me', requireAuth(), (req, res) => {
  const id = req.user!.id;
  const active = get<{ n: number }>(
    "SELECT COUNT(*) n FROM bookings WHERE (customer_id = ? OR helper_id = ?) AND status IN ('pending','assigned','on_the_way','in_progress')",
    id,
    id,
  );
  if (active && active.n > 0) throw new HttpError(400, 'Bạn còn đơn đang hoạt động. Vui lòng hoàn thành hoặc hủy trước khi xóa tài khoản.');
  tx(() => {
    run("UPDATE users SET phone = 'deleted-' || id, name = 'Người dùng đã xóa', email = NULL, deleted_at = datetime('now') WHERE id = ?", id);
    run("UPDATE patients SET name = 'Đã xóa', phone = NULL, care_notes = '', birth_year = NULL, deleted_at = datetime('now') WHERE owner_id = ?", id);
    run('DELETE FROM favorites WHERE customer_id = ?', id);
  });
  audit(id, 'account_deleted');
  res.json({ ok: true });
});
