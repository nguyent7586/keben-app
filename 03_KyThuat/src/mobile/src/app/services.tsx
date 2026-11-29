import { View } from 'react-native';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { SERVICE_COLOR, STAGE, UNIT, money, serviceIcon } from '@/lib/format';
import type { Service } from '@/lib/types';
import { C, Card, H, IconCircle, Row, Screen, T, useLoad } from '@/components/ui';

export default function AllServices() {
  const { data } = useLoad(() => api<Service[]>('/services'));
  return (
    <Screen>
      {(['truoc', 'trong', 'sau'] as const).map((stage) => (
        <View key={stage}>
          <H sub={STAGE[stage].subtitle}>{STAGE[stage].title}</H>
          {data?.filter((s) => s.stage === stage).map((s) => (
            <Card key={s.id} onPress={() => router.push(`/service/${s.id}`)}>
              <Row style={{ alignItems: 'flex-start' }}>
                <IconCircle icon={serviceIcon(s.code)} color={SERVICE_COLOR[s.code]} />
                <View style={{ flex: 1 }}>
                  <T bold>{s.name}</T>
                  <T size="sm" color={C.muted} numberOfLines={2}>{s.description}</T>
                  <T size="sm" bold color={C.primaryDark}>Từ {money(s.base_price)}/{UNIT[s.unit]}</T>
                </View>
                <Text style={{ fontSize: 22, color: C.muted }}>›</Text>
              </Row>
            </Card>
          ))}
        </View>
      ))}
    </Screen>
  );
}
