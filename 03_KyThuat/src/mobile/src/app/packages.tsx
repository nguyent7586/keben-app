import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { PAYMENT, SERVICE_COLOR, money, serviceIcon } from '@/lib/format';
import { Badge, Banner, Button, C, Card, Chips, H, IconCircle, Row, Screen, T, confirm, notify, useAction, useLoad } from '@/components/ui';

export default function Packages() {
  const { data, reload } = useLoad(() => api<{ plans: any[]; mine: any[] }>('/packages'));
  const [method, setMethod] = useState('bank_qr');
  const a = useAction();

  const buy = async (p: any) => {
    if (!(await confirm('Đăng ký gói?', `${p.name}: ${money(p.price)} (${p.sessions} lượt, dùng trong ${p.valid_days} ngày). Thanh toán: ${PAYMENT[method]}.`, 'Đăng ký'))) return;
    const r = await a.run(() => api<{ message: string }>(`/packages/${p.id}/buy`, { body: { paymentMethod: method } }));
    if (r) {
      notify('Đã đăng ký gói', r.message);
      await reload();
    }
  };

  return (
    <Screen>
      <Banner>Gói trả trước cho lịch đi viện đều đặn. Mỗi lượt gói thanh toán phần giá cơ bản; giờ thêm và phụ phí (nếu có) tính riêng. Gói chưa dùng được hoàn tiền theo chính sách.</Banner>
      {data?.plans.map((p) => (
        <Card key={p.id}>
          <Row style={{ alignItems: 'flex-start' }}>
            <IconCircle icon={serviceIcon(p.service_code)} color={SERVICE_COLOR[p.service_code]} size={48} />
            <View style={{ flex: 1 }}>
              <T bold>{p.name}</T>
              <T size="sm" color={C.muted}>
                {p.description}
              </T>
              <Row style={{ marginTop: 6, flexWrap: 'wrap', gap: 6 }}>
                <Badge label={`${p.sessions} lượt ${p.service_name.toLowerCase()}`} />
                <Badge label={`Dùng trong ${p.valid_days} ngày`} color={C.muted} />
                <Badge label={`Tiết kiệm ${money(p.saving)}`} color={C.success} />
              </Row>
              <Row style={{ marginTop: 8, alignItems: 'baseline' }}>
                <T size="lg" bold color={C.primaryDark}>
                  {money(p.price)}
                </T>
                <Text style={{ textDecorationLine: 'line-through', color: C.muted }}>{money(p.retail)}</Text>
              </Row>
            </View>
          </Row>
          <Button title="Đăng ký gói" style={{ marginTop: 10 }} loading={a.busy} onPress={() => buy(p)} />
        </Card>
      ))}
      <H>Thanh toán gói</H>
      <Chips value={method} onChange={setMethod} options={['bank_qr', 'ewallet', 'cash'].map((m) => ({ value: m, label: PAYMENT[m] }))} />
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
      {data?.mine.length ? <Button title="Xem gói của tôi" variant="ghost" style={{ marginTop: 16 }} onPress={() => router.push('/customer/bookings')} /> : null}
    </Screen>
  );
}
