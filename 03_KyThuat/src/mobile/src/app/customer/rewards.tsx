import { View } from 'react-native';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { dateTime } from '@/lib/format';
import { Banner, Button, C, Card, F, H, Loading, Row, Screen, SectionHeader, T, confirm, notify, useAction, useLoad } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { IconCircle } from '@/components/ui';

type Rewards = {
  points: { balance: number; lifetime: number; tier: { key: string; name: string; perks: string[] }; nextTier: { name: string; need: number } | null };
  tiers: { key: string; name: string; min: number; perks: string[] }[];
  catalog: { id: number; title: string; description: string; points_cost: number; valid_days: number }[];
  history: { id: number; points: number; note: string; created_at: string }[];
};

export default function RewardsTab() {
  const { data, reload, refreshing, refresh } = useLoad(() => api<Rewards>('/rewards'));
  const a = useAction();
  if (!data) return <Loading />;
  const { points } = data;
  const nextMin = data.tiers.find((t) => t.min > points.lifetime)?.min;
  const progress = nextMin ? Math.min(100, (100 * points.lifetime) / nextMin) : 100;

  const redeem = async (r: Rewards['catalog'][number]) => {
    if (!(await confirm('Đổi điểm?', `Dùng ${r.points_cost} điểm để nhận "${r.title}".`, 'Đổi'))) return;
    const res = await a.run(() => api<{ code: string }>(`/rewards/${r.id}/redeem`, { body: {} }));
    if (res) {
      notify('Đổi thành công', `Mã của bạn: ${res.code}. Mã đã lưu trong "Ưu đãi của tôi".`);
      await reload();
    }
  };

  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <Card style={{ backgroundColor: '#1F3B3B', borderColor: '#1F3B3B' }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Row style={{ gap: 6 }}>
            <Icon name="ribbon" size={18} color="#F4D58D" />
            <Text style={{ color: '#F4D58D', fontSize: F.md, fontWeight: '800' }}>{points.tier.name}</Text>
          </Row>
          <Text style={{ color: '#fff', fontSize: F.xs }}>Tích lũy {points.lifetime} điểm</Text>
        </Row>
        <Text style={{ color: '#fff', fontSize: 40, fontWeight: '900', marginTop: 6 }}>{points.balance}</Text>
        <Text style={{ color: '#CFE9E6' }}>điểm An Tâm có thể dùng</Text>
        <View style={{ height: 8, backgroundColor: '#ffffff33', borderRadius: 4, marginTop: 12 }}>
          <View style={{ width: `${progress}%`, height: 8, backgroundColor: '#F4D58D', borderRadius: 4 }} />
        </View>
        <Text style={{ color: '#CFE9E6', fontSize: F.xs, marginTop: 6 }}>
          {points.nextTier ? `Còn ${points.nextTier.need} điểm để lên ${points.nextTier.name}` : 'Bạn đang ở hạng cao nhất'}
        </Text>
      </Card>
      <Banner>Mỗi 10.000đ thanh toán = 1 điểm. Hạng càng cao, tích điểm càng nhanh.</Banner>

      {a.error ? <Banner kind="error">{a.error}</Banner> : null}

      <SectionHeader title="Đổi điểm lấy ưu đãi" action="Ưu đãi của tôi" onAction={() => router.push('/vouchers')} />
      {data.catalog.map((r) => (
        <Card key={r.id}>
          <Row>
            <IconCircle icon="ticket" color={C.accent} size={46} />
            <View style={{ flex: 1 }}>
              <T bold>{r.title}</T>
              <T size="sm" color={C.muted}>
                {r.description} · Hạn {r.valid_days} ngày
              </T>
            </View>
            <Button title={`${r.points_cost} điểm`} small variant={points.balance >= r.points_cost ? 'primary' : 'ghost'} disabled={points.balance < r.points_cost} onPress={() => redeem(r)} />
          </Row>
        </Card>
      ))}

      <H>Quyền lợi theo hạng</H>
      {data.tiers.map((t) => (
        <Card key={t.key} style={t.key === points.tier.key ? { borderColor: C.primary, borderWidth: 2 } : undefined}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T bold>{t.name}</T>
            <T size="sm" color={C.muted}>
              từ {t.min} điểm
            </T>
          </Row>
          {t.perks.map((p) => (
            <T key={p} size="sm" color={C.muted}>
              • {p}
            </T>
          ))}
        </Card>
      ))}

      <H>Lịch sử điểm</H>
      <Card>
        {data.history.length ? (
          data.history.map((h) => (
            <Row key={h.id} style={{ justifyContent: 'space-between', paddingVertical: 6 }}>
              <View style={{ flex: 1 }}>
                <T size="sm">{h.note}</T>
                <T size="xs" color={C.muted}>
                  {dateTime(h.created_at)}
                </T>
              </View>
              <T bold color={h.points > 0 ? C.success : C.danger}>
                {h.points > 0 ? '+' : ''}
                {h.points}
              </T>
            </Row>
          ))
        ) : (
          <T size="sm" color={C.muted}>
            Hoàn thành đơn đầu tiên để bắt đầu tích điểm.
          </T>
        )}
      </Card>
      <T size="xs" color={C.muted}>
        Điểm không có giá trị quy đổi thành tiền mặt.
      </T>
    </Screen>
  );
}
