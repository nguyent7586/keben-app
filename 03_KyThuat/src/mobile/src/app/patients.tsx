import { router } from 'expo-router';
import { api } from '@/lib/api';
import { MOBILITY, RELATION } from '@/lib/format';
import type { Patient } from '@/lib/types';
import { Badge, Banner, Button, C, Card, Empty, Row, Screen, T, useLoad } from '@/components/ui';

export default function Patients() {
  const { data, error, refreshing, refresh } = useLoad(() => api<Patient[]>('/patients'));
  return (
    <Screen onRefresh={refresh} refreshing={refreshing} footer={<Button title="+ Thêm hồ sơ người bệnh" onPress={() => router.push('/patient-form')} />}>
      <Banner>Lưu sẵn hồ sơ cho bản thân hoặc người thân để đặt nhanh hơn. Thông tin sức khỏe chỉ người hỗ trợ đang phụ trách đơn được xem.</Banner>
      {error ? <Banner kind="error">{error}</Banner> : null}
      {data?.map((p) => (
        <Card key={p.id} onPress={() => router.push({ pathname: '/patient-form', params: { id: String(p.id) } })}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T bold>{p.name}</T>
            <Badge label={RELATION[p.relation] ?? p.relation} />
          </Row>
          <T size="sm" color={C.muted}>
            {p.birth_year ? `Sinh năm ${p.birth_year} · ` : ''}
            {MOBILITY[p.mobility]}
          </T>
          {p.care_notes ? (
            <T size="sm" color={C.muted} numberOfLines={2}>
              Lưu ý: {p.care_notes}
            </T>
          ) : null}
        </Card>
      ))}
      {data && !data.length ? <Empty icon="people" title="Chưa có hồ sơ người bệnh" sub="Thêm hồ sơ để bắt đầu đặt dịch vụ." /> : null}
    </Screen>
  );
}
