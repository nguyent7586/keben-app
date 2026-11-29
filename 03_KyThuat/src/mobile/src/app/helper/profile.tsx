import { useEffect, useState } from 'react';
import { Switch } from 'react-native';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { LEVEL } from '@/lib/format';
import type { Hospital } from '@/lib/types';
import { AccountScreen } from '@/components/AccountScreen';
import { Badge, Banner, Button, C, Card, Check, Field, H, Row, T, notify, useAction, useLoad } from '@/components/ui';

export default function HelperProfileTab() {
  const { me, refresh } = useAuth();
  const p = me?.helper;
  const { data: hospitals } = useLoad(() => api<Hospital[]>('/hospitals'));
  const [bio, setBio] = useState(p?.bio ?? '');
  const [selected, setSelected] = useState<number[]>([]);
  const a = useAction();

  useEffect(() => {
    try {
      setSelected(JSON.parse(p?.hospital_ids ?? '[]'));
    } catch {}
  }, [p?.hospital_ids]);

  if (!p) return null;
  const save = (body: object, msg?: string) =>
    a.run(async () => {
      await api('/helper/profile', { method: 'PATCH', body });
      await refresh();
      if (msg) notify(msg);
    });

  return (
    <AccountScreen>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <T bold>Nhận đơn mới</T>
          <Switch value={!!p.online} disabled={p.status !== 'active'} onValueChange={(v) => save({ online: v })} trackColor={{ true: C.primary }} />
        </Row>
        <Row style={{ marginTop: 8, flexWrap: 'wrap', gap: 6 }}>
          <Badge label={LEVEL[p.level]} />
          <Badge label={p.status === 'active' ? 'Đã kích hoạt' : p.status === 'pending' ? 'Chờ duyệt' : 'Tạm khóa'} color={p.status === 'active' ? C.success : C.accent} />
          {p.verified_background ? <Badge icon="document-text-outline" label="Lý lịch tư pháp" color={C.success} /> : null}
          {p.verified_health ? <Badge icon="fitness-outline" label="Khám sức khỏe" color={C.success} /> : null}
        </Row>
      </Card>
      <H sub="Chỉ nhận đơn ở các bệnh viện đã chọn. Bỏ trống = nhận tất cả.">Bệnh viện hoạt động</H>
      <Card>
        {hospitals?.map((h) => (
          <Check key={h.id} checked={selected.includes(h.id)} onChange={(v) => setSelected((s) => (v ? [...s, h.id] : s.filter((x) => x !== h.id)))}>
            <T size="sm">{h.name}</T>
          </Check>
        ))}
        <Field label="Giới thiệu bản thân" value={bio} onChangeText={setBio} multiline style={{ marginTop: 10 }} />
        <Button title="Lưu hồ sơ" variant="secondary" loading={a.busy} onPress={() => save({ bio, hospitalIds: selected }, 'Đã lưu hồ sơ')} />
      </Card>
      <Banner kind="warn">Quy tắc ứng xử: không nhận tiền ngoài app, không chen hàng hay mua số thứ tự, không can thiệp y khoa, bảo mật thông tin người bệnh.</Banner>
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
    </AccountScreen>
  );
}
