import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { STAGE, UNIT, money } from '@/lib/format';
import type { BookingSummary, Service } from '@/lib/types';
import { BookingCard } from '@/components/domain';
import { Banner, Button, C, Card, H, Row, Screen, T, callPhone, useLoad } from '@/components/ui';

export default function Home() {
  const { me, config } = useAuth();
  const insets = useSafeAreaInsets();
  const { data, error, refreshing, refresh } = useLoad(async () => {
    const [services, bookings] = await Promise.all([api<Service[]>('/services'), api<BookingSummary[]>('/bookings')]);
    return { services, bookings };
  });
  const active = data?.bookings.filter((b) => ['pending', 'assigned', 'on_the_way', 'in_progress'].includes(b.status)) ?? [];

  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <View style={{ paddingTop: insets.top }} />
      <Row style={{ justifyContent: 'space-between', marginBottom: 12 }}>
        <View style={{ flex: 1 }}>
          <T color={C.muted}>Xin chào{me?.user.name ? ',' : ''}</T>
          <T size="xl" bold>
            {me?.user.name || 'bạn'} 👋
          </T>
        </View>
        <Button title="📞 Tổng đài" variant="secondary" small onPress={() => callPhone(config?.hotline ?? '')} />
      </Row>

      <Card style={{ backgroundColor: C.primary, borderColor: C.primary }}>
        <T size="lg" bold color="#fff">
          Có người đồng hành, cả nhà an tâm
        </T>
        <T size="sm" color="#DDF0EE" style={{ marginTop: 4 }}>
          Người hỗ trợ đã xác minh lý lịch, được đào tạo, cập nhật tình hình cho bạn suốt quá trình.
        </T>
        <Row style={{ marginTop: 12, flexWrap: 'wrap' }}>
          {['✓ Xác minh lý lịch', '✓ Giá minh bạch', '✓ Bảo hiểm'].map((t) => (
            <Text key={t} style={{ color: '#fff', fontSize: 13, fontWeight: '600' }}>
              {t}
            </Text>
          ))}
        </Row>
      </Card>

      {error ? <Banner kind="error">{error}</Banner> : null}

      {active.length ? (
        <>
          <H>Đơn đang diễn ra</H>
          {active.map((b) => (
            <BookingCard key={b.id} b={b} />
          ))}
        </>
      ) : null}

      {(['truoc', 'trong', 'sau'] as const).map((stage) => {
        const list = data?.services.filter((s) => s.stage === stage) ?? [];
        if (!list.length) return null;
        return (
          <View key={stage}>
            <H sub={STAGE[stage].subtitle}>{STAGE[stage].title}</H>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 6 }}>
              {list.map((s) => (
                <Card key={s.id} onPress={() => router.push(`/service/${s.id}`)} style={{ flexBasis: '47%', flexGrow: 1, marginBottom: 0 }}>
                  <Text style={{ fontSize: 30 }}>{s.icon}</Text>
                  <T bold style={{ marginTop: 6 }}>
                    {s.name}
                  </T>
                  <T size="sm" color={C.primaryDark}>
                    Từ {money(s.base_price)}/{UNIT[s.unit]}
                  </T>
                </Card>
              ))}
            </View>
          </View>
        );
      })}

      <Banner kind="warn">{config?.disclaimer}</Banner>
    </Screen>
  );
}
