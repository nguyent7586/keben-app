import { useState } from 'react';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { dateTime } from '@/lib/format';
import { Badge, Banner, Button, C, Card, Empty, Field, Row, Screen, T, useAction, useLoad } from '@/components/ui';

const STATUS: Record<string, [string, string]> = {
  open: ['Mới', C.danger],
  processing: ['Đang xử lý', C.accent],
  resolved: ['Đã giải quyết', C.success],
};

export default function Complaints() {
  const { data, error, reload, refreshing, refresh } = useLoad(() => api<any[]>('/admin/complaints'));
  const [replies, setReplies] = useState<Record<number, string>>({});
  const a = useAction();
  const patch = (id: number, status: string) =>
    a.run(async () => {
      await api(`/admin/complaints/${id}`, { method: 'PATCH', body: { status, resolution: replies[id] || undefined } });
      await reload();
    });
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      {error || a.error ? <Banner kind="error">{error ?? a.error}</Banner> : null}
      {data?.map((c) => (
        <Card key={c.id}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Badge label={STATUS[c.status][0]} color={STATUS[c.status][1]} />
            <T size="xs" color={C.muted}>
              {dateTime(c.created_at)}
            </T>
          </Row>
          <T size="sm" bold style={{ marginTop: 6 }}>
            {c.user_name} · {c.user_phone} · {c.category}
          </T>
          {c.booking_id ? <Button title={`Mở đơn ${c.booking_code}`} variant="ghost" small onPress={() => router.push(`/booking/${c.booking_id}`)} /> : null}
          <T size="sm" style={{ marginVertical: 6 }}>
            {c.content}
          </T>
          {c.resolution ? <T size="sm" color={C.success}>Phản hồi: {c.resolution}</T> : null}
          {c.status !== 'resolved' ? (
            <>
              <Field label="Phản hồi cho khách" value={replies[c.id] ?? ''} onChangeText={(v) => setReplies((r) => ({ ...r, [c.id]: v }))} multiline />
              <Row>
                {c.status === 'open' ? <Button title="Nhận xử lý" small variant="secondary" onPress={() => patch(c.id, 'processing')} /> : null}
                <Button title="Đã giải quyết" small onPress={() => patch(c.id, 'resolved')} />
              </Row>
            </>
          ) : null}
        </Card>
      ))}
      {data && !data.length ? <Empty icon="checkmark-done-circle" title="Không có khiếu nại" /> : null}
    </Screen>
  );
}
