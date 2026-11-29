import { View } from 'react-native';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { dateTime } from '@/lib/format';
import { Banner, Button, C, Card, Empty, H, Row, Screen, T, notify, useLoad } from '@/components/ui';

type V = { code: string; title: string; percent: number; max_discount: number; usable: boolean; expires_at?: string; used_booking_id?: number | null };

export default function Vouchers() {
  const { data } = useLoad(() => api<{ personal: V[]; public: V[] }>('/vouchers'));
  const copy = async (code: string) => {
    try {
      await (globalThis as any).navigator?.clipboard?.writeText(code);
    } catch {}
    notify('Mã ưu đãi', `${code}\nNhập mã này ở bước thanh toán khi đặt dịch vụ.`);
  };
  const Ticket = ({ v }: { v: V }) => (
    <Card style={{ flexDirection: 'row', padding: 0, overflow: 'hidden', opacity: v.usable ? 1 : 0.5 }}>
      <View style={{ width: 90, backgroundColor: v.usable ? C.accent : C.muted, alignItems: 'center', justifyContent: 'center', padding: 10 }}>
        <Text style={{ color: '#fff', fontSize: 24, fontWeight: '900' }}>{v.percent}%</Text>
        <Text style={{ color: '#fff', fontSize: 11 }}>tối đa {Math.round(v.max_discount / 1000)}k</Text>
      </View>
      <View style={{ flex: 1, padding: 12, gap: 2 }}>
        <T bold>{v.title}</T>
        <T size="sm" color={C.primaryDark}>
          Mã: {v.code}
        </T>
        <T size="xs" color={C.muted}>
          {v.used_booking_id ? 'Đã sử dụng' : v.expires_at ? `HSD ${dateTime(v.expires_at).split('·')[1]}` : v.usable ? 'Đang áp dụng' : 'Không còn áp dụng cho bạn'}
        </T>
        {v.usable ? (
          <Row style={{ marginTop: 6 }}>
            <Button title="Sao chép mã" small variant="secondary" onPress={() => copy(v.code)} />
            <Button title="Dùng ngay" small onPress={() => router.push('/services')} />
          </Row>
        ) : null}
      </View>
    </Card>
  );
  return (
    <Screen>
      <Banner>Giảm tối đa theo mức ghi trên mã, tính trên phần khách trả (không gồm chi phí xe, viện phí).</Banner>
      <H>Mã của tôi</H>
      {data?.personal.map((v) => <Ticket key={v.code} v={v} />)}
      {data && !data.personal.length ? <Empty icon="ticket" title="Chưa có mã riêng" sub="Đổi điểm An Tâm để nhận mã giảm giá." action={<Button title="Đổi điểm" variant="secondary" onPress={() => router.push('/customer/rewards')} />} /> : null}
      <H>Ưu đãi đang diễn ra</H>
      {data?.public.map((v) => <Ticket key={v.code} v={v} />)}
    </Screen>
  );
}
