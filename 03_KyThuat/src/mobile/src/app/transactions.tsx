import { View } from 'react-native';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { dateTime, money } from '@/lib/format';
import { Banner, C, Card, Empty, Row, Screen, T, useLoad } from '@/components/ui';

const KIND: Record<string, string> = {
  booking_payment: 'Thanh toán dịch vụ',
  package_purchase: 'Mua gói tháng',
  cancel_fee: 'Phí hủy đơn',
  refund: 'Hoàn tiền',
  tip: 'Tip người hỗ trợ',
};

export default function Transactions() {
  const { data } = useLoad(() => api<any[]>('/transactions'));
  return (
    <Screen>
      <Banner>
        Lịch sử thanh toán qua dịch vụ. Ứng dụng không giữ tiền của bạn; thanh toán thực hiện bằng tiền mặt, chuyển khoản hoặc ví điện tử được cấp phép.
      </Banner>
      {data?.map((t) => (
        <Card key={t.id} onPress={t.booking_id ? () => router.push(`/booking/${t.booking_id}`) : undefined}>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <T bold>{KIND[t.kind] ?? t.kind}</T>
              <T size="sm" color={C.muted}>
                {t.note}
              </T>
              <T size="xs" color={C.muted}>
                {dateTime(t.created_at)}
              </T>
            </View>
            <T bold color={t.amount < 0 ? C.text : C.success}>
              {t.amount < 0 ? '−' : '+'}
              {money(Math.abs(t.amount))}
            </T>
          </Row>
        </Card>
      ))}
      {data && !data.length ? <Empty icon="receipt" title="Chưa có giao dịch" /> : null}
    </Screen>
  );
}
