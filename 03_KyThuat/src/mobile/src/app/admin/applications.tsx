import { useState } from 'react';
import { View } from 'react-native';
import { api } from '@/lib/api';
import { dateTime } from '@/lib/format';
import { Badge, Banner, Button, C, Card, Empty, Row, Screen, SegTabs, T, callPhone, useAction, useLoad } from '@/components/ui';

const HELPER_STATUS: Record<string, [string, string]> = {
  new: ['Mới', C.danger],
  contacted: ['Đã liên hệ', C.accent],
  approved: ['Đã duyệt', C.success],
  rejected: ['Từ chối', C.muted],
};
const LEAD_STATUS: Record<string, [string, string]> = {
  new: ['Mới', C.danger],
  contacted: ['Đã liên hệ', C.accent],
  won: ['Ký hợp đồng', C.success],
  lost: ['Không thành', C.muted],
};

export default function Applications() {
  const [tab, setTab] = useState<'helpers' | 'business'>('helpers');
  const { data, reload, refreshing, refresh } = useLoad(() => api<{ helpers: any[]; business: any[] }>('/admin/applications'));
  const a = useAction();
  const set = (kind: string, id: number, status: string) =>
    a.run(async () => {
      await api(`/admin/applications/${kind}/${id}`, { method: 'PATCH', body: { status } });
      await reload();
    });

  return (
    <View style={{ flex: 1 }}>
      <SegTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { value: 'helpers', label: 'Ứng tuyển CTV', count: data?.helpers.filter((x) => x.status === 'new').length },
          { value: 'business', label: 'Doanh nghiệp', count: data?.business.filter((x) => x.status === 'new').length },
        ]}
      />
      <Screen onRefresh={refresh} refreshing={refreshing}>
        {a.error ? <Banner kind="error">{a.error}</Banner> : null}
        {tab === 'helpers' ? (
          <>
            <Banner>Duyệt hồ sơ sẽ tạo tài khoản CTV ở trạng thái "chờ duyệt". Kích hoạt trong tab Cộng tác viên sau khi xác minh lý lịch tư pháp, sức khỏe và hoàn thành đào tạo.</Banner>
            {data?.helpers.map((x) => (
              <Card key={x.id}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T bold>{x.name}</T>
                  <Badge label={HELPER_STATUS[x.status][0]} color={HELPER_STATUS[x.status][1]} />
                </Row>
                <T size="sm" color={C.muted}>
                  {x.phone} · {x.birth_year ? `sinh ${x.birth_year} · ` : ''}
                  {x.area} · {x.availability}
                </T>
                {x.experience ? <T size="sm">{x.experience}</T> : null}
                <T size="xs" color={C.muted}>
                  {dateTime(x.created_at)}
                </T>
                <Row style={{ marginTop: 8, flexWrap: 'wrap' }}>
                  <Button title="Gọi" icon="call" small variant="secondary" onPress={() => callPhone(x.phone)} />
                  {x.status === 'new' ? <Button title="Đã liên hệ" small variant="ghost" onPress={() => set('helper', x.id, 'contacted')} /> : null}
                  {!['approved', 'rejected'].includes(x.status) ? (
                    <>
                      <Button title="Duyệt" small onPress={() => set('helper', x.id, 'approved')} />
                      <Button title="Từ chối" small variant="danger" onPress={() => set('helper', x.id, 'rejected')} />
                    </>
                  ) : null}
                </Row>
              </Card>
            ))}
            {data && !data.helpers.length ? <Empty icon="mail-unread" title="Chưa có hồ sơ ứng tuyển" /> : null}
          </>
        ) : (
          <>
            {data?.business.map((x) => (
              <Card key={x.id}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T bold>{x.company}</T>
                  <Badge label={LEAD_STATUS[x.status][0]} color={LEAD_STATUS[x.status][1]} />
                </Row>
                <T size="sm" color={C.muted}>
                  {x.contact_name} · {x.phone}
                  {x.email ? ` · ${x.email}` : ''} · {x.employees || '—'} nhân sự
                </T>
                {x.needs ? <T size="sm">{x.needs}</T> : null}
                <Row style={{ marginTop: 8, flexWrap: 'wrap' }}>
                  <Button title="Gọi" icon="call" small variant="secondary" onPress={() => callPhone(x.phone)} />
                  {x.status === 'new' ? <Button title="Đã liên hệ" small variant="ghost" onPress={() => set('business', x.id, 'contacted')} /> : null}
                  {!['won', 'lost'].includes(x.status) ? (
                    <>
                      <Button title="Ký hợp đồng" small onPress={() => set('business', x.id, 'won')} />
                      <Button title="Không thành" small variant="danger" onPress={() => set('business', x.id, 'lost')} />
                    </>
                  ) : null}
                </Row>
              </Card>
            ))}
            {data && !data.business.length ? <Empty icon="business" title="Chưa có yêu cầu doanh nghiệp" /> : null}
          </>
        )}
      </Screen>
    </View>
  );
}
