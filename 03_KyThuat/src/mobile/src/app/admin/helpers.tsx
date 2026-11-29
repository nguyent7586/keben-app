import { useState } from 'react';
import { api } from '@/lib/api';
import { router } from 'expo-router';
import { LEVEL, TIER_STYLE } from '@/lib/format';
import { Badge, Banner, Button, C, Card, Check, Chips, Field, H, Row, Screen, T, useAction, useLoad } from '@/components/ui';

type H = {
  id: number;
  name: string;
  phone: string;
  status: string;
  level: string;
  online: number;
  verified_background: number;
  verified_health: number;
  rating: number | null;
  jobs_done: number;
  standing?: { tier: string; tierLabel: string; score: number; stars: number; jobs90: number };
};

export default function Helpers() {
  const { data, error, reload, refreshing, refresh } = useLoad(() => api<H[]>('/admin/helpers'));
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const a = useAction();

  const patch = (id: number, body: object) =>
    a.run(async () => {
      await api(`/admin/helpers/${id}`, { method: 'PATCH', body });
      await reload();
    });

  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      {error || a.error ? <Banner kind="error">{error ?? a.error}</Banner> : null}
      <Banner>Quy trình 7 bước: chỉ kích hoạt khi đã xác minh lý lịch tư pháp, giấy khám sức khỏe, và đạt sát hạch đào tạo.</Banner>
      <Button title="Xếp hạng, đánh giá & thưởng doanh số" icon="trophy-outline" variant="secondary" style={{ marginBottom: 12 }} onPress={() => router.push('/standings')} />
      {data?.map((h) => (
        <Card key={h.id}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T bold>
              {h.online ? '● ' : ''}
              {h.name}
            </T>
            <Badge label={h.status === 'active' ? 'Hoạt động' : h.status === 'pending' ? 'Chờ duyệt' : 'Tạm khóa'} color={h.status === 'active' ? C.success : h.status === 'pending' ? C.accent : C.danger} />
          </Row>
          <T size="sm" color={C.muted}>
            {h.phone} · {h.rating ?? '–'}★ · {h.jobs_done} đơn
          </T>
          {h.standing ? (
            <T size="sm" color={TIER_STYLE[h.standing.tier]?.color ?? C.muted}>
              Hạng {h.standing.tierLabel} · {h.standing.score} điểm uy tín
            </T>
          ) : null}
          <Check checked={!!h.verified_background} onChange={(v) => patch(h.id, { verifiedBackground: v })}>
            <T size="sm">Đã xác minh lý lịch tư pháp</T>
          </Check>
          <Check checked={!!h.verified_health} onChange={(v) => patch(h.id, { verifiedHealth: v })}>
            <T size="sm">Đã có giấy khám sức khỏe</T>
          </Check>
          <T size="sm" bold style={{ marginVertical: 6 }}>
            Cấp bậc
          </T>
          <Chips value={h.level} onChange={(level) => patch(h.id, { level })} options={Object.entries(LEVEL).map(([value, label]) => ({ value, label }))} />
          <Row style={{ marginTop: 10 }}>
            {h.status !== 'active' ? <Button title="Kích hoạt" small onPress={() => patch(h.id, { status: 'active' })} /> : null}
            {h.status !== 'suspended' ? <Button title="Tạm khóa" small variant="danger" onPress={() => patch(h.id, { status: 'suspended' })} /> : null}
          </Row>
        </Card>
      ))}
      <H>Thêm cộng tác viên</H>
      <Card>
        <Field label="Họ tên" value={name} onChangeText={setName} />
        <Field label="Số điện thoại" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Button
          title="Tạo hồ sơ (chờ duyệt)"
          variant="secondary"
          disabled={!name || !phone}
          loading={a.busy}
          onPress={() =>
            a.run(async () => {
              await api('/admin/helpers', { body: { name, phone } });
              setName('');
              setPhone('');
              await reload();
            })
          }
        />
      </Card>
    </Screen>
  );
}
