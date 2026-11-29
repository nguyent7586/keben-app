import { useState } from 'react';
import { View } from 'react-native';
import { api } from '@/lib/api';
import type { BookingSummary } from '@/lib/types';
import { BookingCard } from '@/components/domain';
import { Banner, Chips, Empty, Screen, useLoad } from '@/components/ui';

const ACTIVE = ['assigned', 'on_the_way', 'in_progress'];

export default function MyJobs() {
  const [tab, setTab] = useState<'active' | 'done'>('active');
  const { data, error, refreshing, refresh } = useLoad(() => api<BookingSummary[]>('/helper/jobs'), [], 15000);
  const list = (data ?? []).filter((b) => (tab === 'active' ? ACTIVE.includes(b.status) : !ACTIVE.includes(b.status)));
  if (tab === 'active') list.sort((a, b) => a.start_at.localeCompare(b.start_at));
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <Chips
        value={tab}
        onChange={setTab}
        options={[
          { value: 'active', label: 'Sắp tới & đang làm' },
          { value: 'done', label: 'Đã xong' },
        ]}
      />
      <View style={{ height: 12 }} />
      {error ? <Banner kind="error">{error}</Banner> : null}
      {list.map((b) => (
        <BookingCard key={b.id} b={b} showEarning />
      ))}
      {data && !list.length ? <Empty icon="folder-open" title="Chưa có việc" /> : null}
    </Screen>
  );
}
