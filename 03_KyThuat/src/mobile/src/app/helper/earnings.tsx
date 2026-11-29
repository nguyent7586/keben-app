import { View } from 'react-native';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { LEVEL, dateTime, money } from '@/lib/format';
import { Stars } from '@/components/domain';
import { Button, C, Card, H, Loading, Row, Screen, T, useLoad } from '@/components/ui';

type Sum = { n: number; total: number };
type Earn = { today: Sum; week: Sum; month: Sum; all: Sum; rating: number | null; ratingCount: number; level: string; recent: any[] };

export default function Earnings() {
  const { data, refreshing, refresh } = useLoad(() => api<Earn>('/helper/earnings'));
  if (!data) return <Loading />;
  const tiles: [string, Sum][] = [
    ['Hôm nay', data.today],
    ['7 ngày', data.week],
    ['Tháng này', data.month],
    ['Tổng', data.all],
  ];
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {tiles.map(([label, s]) => (
          <Card key={label} style={{ flexBasis: '47%', flexGrow: 1, marginBottom: 0 }}>
            <T size="sm" color={C.muted}>
              {label}
            </T>
            <T size="lg" bold color={C.primaryDark}>
              {money(s.total)}
            </T>
            <T size="xs" color={C.muted}>
              {s.n} đơn
            </T>
          </Card>
        ))}
      </View>
      <Card style={{ marginTop: 12 }}>
        <T size="sm" color={C.muted}>
          Cấp bậc: {LEVEL[data.level]}
        </T>
        <Stars value={data.rating} />
        <T size="xs" color={C.muted}>
          {data.ratingCount} lượt đánh giá. Cấp bậc cao hơn được tỉ lệ ăn chia tốt hơn; hạng uy tín cao được ưu tiên nhận đơn và thưởng doanh số.
        </T>
        <Button title="Xem điểm uy tín, hạng & thưởng" icon="trophy-outline" variant="secondary" small style={{ marginTop: 10 }} onPress={() => router.push('/standing')} />
      </Card>
      <H>Đơn đã hoàn thành</H>
      {data.recent.map((r) => (
        <Card key={r.id} onPress={() => router.push(`/booking/${r.id}`)}>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <T bold>{r.service_name}</T>
              <T size="sm" color={C.muted}>
                {r.code} · {dateTime(r.start_at)}
              </T>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <T bold>{money(r.helper_earning)}</T>
              {r.tip ? (
                <T size="xs" color={C.success}>
                  + tip {money(r.tip)}
                </T>
              ) : null}
            </View>
          </Row>
        </Card>
      ))}
    </Screen>
  );
}
