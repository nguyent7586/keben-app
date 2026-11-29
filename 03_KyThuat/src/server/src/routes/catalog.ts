import { Router } from 'express';
import { all } from '../db.ts';
import { DEMO_MODE, requireAuth } from '../auth.ts';
import { quote, MIN_LEAD_MINUTES, NIGHT_SURCHARGE, PLATFORM_FEE_RATE, URGENT_SURCHARGE, WEEKEND_SURCHARGE } from '../pricing.ts';
import { parseJson } from '../views.ts';

export const POLICY_VERSION = '2026-11-v1';
export const HOTLINE = process.env.HOTLINE ?? '1900 0000';

export const catalogRouter = Router();

catalogRouter.get('/config', (_req, res) => {
  res.json({
    appName: process.env.APP_NAME ?? 'Kề Bên',
    demo: DEMO_MODE,
    hotline: HOTLINE,
    policyVersion: POLICY_VERSION,
    minLeadMinutes: MIN_LEAD_MINUTES,
    surcharges: { night: NIGHT_SURCHARGE, weekend: WEEKEND_SURCHARGE, urgent: URGENT_SURCHARGE },
    platformFeeRate: PLATFORM_FEE_RATE,
    cancelPolicy: [
      'Hủy khi chưa có người nhận: miễn phí.',
      'Hủy trước giờ bắt đầu từ 6 giờ trở lên: miễn phí.',
      'Hủy trước giờ bắt đầu từ 2 đến dưới 6 giờ: phí 20% giá trị đơn.',
      'Hủy trong vòng 2 giờ trước giờ bắt đầu: phí 50% giá trị đơn.',
    ],
    disclaimer:
      'Dịch vụ hỗ trợ phi y tế. Chúng tôi không thực hiện khám, chẩn đoán, điều trị hay can thiệp y khoa; không hỗ trợ chen hàng, mua số thứ tự. Chúng tôi là đơn vị độc lập, không trực thuộc bệnh viện.',
  });
});

catalogRouter.get('/services', (_req, res) => {
  const rows = all('SELECT * FROM services WHERE active = 1 ORDER BY sort, id');
  res.json(rows.map((s) => ({ ...s, includes: parseJson(s.includes, []), excludes: parseJson(s.excludes, []) })));
});

catalogRouter.get('/hospitals', (_req, res) => {
  res.json(all('SELECT id, name, short_name, district, address FROM hospitals WHERE active = 1 ORDER BY id'));
});

catalogRouter.post('/quote', requireAuth(), (req, res) => {
  const { serviceId, startAt, hours, promoCode, userPackageId } = req.body ?? {};
  res.json(
    quote({
      serviceId: Number(serviceId),
      startAt,
      hours: Number(hours),
      promoCode,
      customerId: req.user!.id,
      userPackageId: userPackageId ? Number(userPackageId) : null,
    }),
  );
});
