import { Text } from '@/components/Text';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { SERVICE_COLOR, UNIT, money, serviceIcon } from '@/lib/format';
import type { Service } from '@/lib/types';
import { Banner, Button, C, Card, H, Icon, IconCircle, Loading, Row, Screen, T, useLoad } from '@/components/ui';

export default function ServiceDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { config } = useAuth();
  const { data } = useLoad(() => api<Service[]>('/services'), [id]);
  const s = data?.find((x) => String(x.id) === id);
  if (!s) return <Loading />;
  return (
    <Screen footer={<Button title="Đặt dịch vụ này" onPress={() => router.push(`/book/${s.id}`)} />}>
      <Stack.Screen options={{ title: s.name }} />
      <Card>
        <IconCircle icon={serviceIcon(s.code)} color={SERVICE_COLOR[s.code]} size={60} />
        <T size="xl" bold>
          {s.name}
        </T>
        <T color={C.muted} style={{ marginTop: 4 }}>
          {s.description}
        </T>
        <T size="lg" bold color={C.primaryDark} style={{ marginTop: 10 }}>
          {money(s.base_price)} / {UNIT[s.unit]} {s.base_hours} giờ
        </T>
        <T size="sm" color={C.muted}>
          Thêm giờ: {money(s.extra_hour_price)}/giờ
        </T>
      </Card>
      <H>Bao gồm</H>
      <Card>
        {s.includes.map((i) => (
          <Row key={i} style={{ marginBottom: 8, gap: 8, alignItems: 'flex-start' }}>
            <Icon name="checkmark-circle" size={18} color={C.success} />
            <T size="sm" style={{ flex: 1 }}>
              {i}
            </T>
          </Row>
        ))}
      </Card>
      <H>Không bao gồm</H>
      <Card>
        {s.excludes.map((i) => (
          <Row key={i} style={{ marginBottom: 8, gap: 8, alignItems: 'flex-start' }}>
            <Icon name="close-circle" size={18} color={C.danger} />
            <T size="sm" style={{ flex: 1 }}>
              {i}
            </T>
          </Row>
        ))}
      </Card>
      <H>Phụ phí</H>
      <Card>
        <T size="sm">• Ca bắt đầu từ 20:00 đến 05:59: +20%</T>
        <T size="sm">• Thứ Bảy, Chủ nhật: +10%</T>
        <T size="sm">• Đặt gấp (bắt đầu trong vòng 3 giờ): +15%</T>
      </Card>
      <Banner kind="warn">{config?.disclaimer}</Banner>
    </Screen>
  );
}
