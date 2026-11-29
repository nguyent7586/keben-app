import { router } from 'expo-router';
import { View } from 'react-native';
import { api } from '@/lib/api';
import { dateTime } from '@/lib/format';
import { Button, C, Card, Empty, Row, Screen, T, useLoad } from '@/components/ui';

type N = { id: number; title: string; body: string; booking_id: number | null; read_at: string | null; created_at: string };

export default function Notifications() {
  const { data, reload, refreshing, refresh } = useLoad(() => api<N[]>('/notifications'));
  const open = async (n: N) => {
    if (!n.read_at) await api('/notifications/read', { body: { id: n.id } }).catch(() => {});
    if (n.booking_id) router.push(`/booking/${n.booking_id}`);
    else reload();
  };
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      {data?.some((n) => !n.read_at) ? (
        <Button title="Đánh dấu tất cả đã đọc" variant="ghost" small style={{ marginBottom: 12 }} onPress={async () => { await api('/notifications/read', { body: {} }); reload(); }} />
      ) : null}
      {data?.map((n) => (
        <Card key={n.id} onPress={() => open(n)} style={!n.read_at ? { backgroundColor: '#F0F8F7', borderColor: C.primary + '55' } : undefined}>
          <Row style={{ alignItems: 'flex-start' }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, marginTop: 7, backgroundColor: n.read_at ? 'transparent' : C.danger }} />
            <View style={{ flex: 1 }}>
              <T bold={!n.read_at}>{n.title}</T>
              <T size="sm" color={C.muted}>{n.body}</T>
              <T size="xs" color={C.muted}>{dateTime(n.created_at)}</T>
            </View>
          </Row>
        </Card>
      ))}
      {data && !data.length ? <Empty icon="notifications" title="Chưa có thông báo" sub="Cập nhật về đơn của bạn sẽ hiện ở đây." /> : null}
    </Screen>
  );
}
