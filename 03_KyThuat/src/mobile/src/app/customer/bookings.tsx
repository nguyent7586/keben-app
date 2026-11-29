import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import type { BookingSummary } from '@/lib/types';
import { BookingCard } from '@/components/domain';
import { Banner, Button, Chips, Empty, Screen, useLoad } from '@/components/ui';

const ACTIVE = ['pending', 'assigned', 'on_the_way', 'in_progress'];

export default function Bookings() {
  const [tab, setTab] = useState<'active' | 'done'>('active');
  const { data, error, refreshing, refresh } = useLoad(() => api<BookingSummary[]>('/bookings'), [], 15000);
  const list = (data ?? []).filter((b) => (tab === 'active' ? ACTIVE.includes(b.status) : !ACTIVE.includes(b.status)));
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <Chips
        value={tab}
        onChange={setTab}
        options={[
          { value: 'active', label: 'Đang diễn ra' },
          { value: 'done', label: 'Lịch sử' },
        ]}
      />
      {error ? <Banner kind="error">{error}</Banner> : null}
      <View style={{ height: 12 }} />
      {list.map((b) => (
        <BookingCard key={b.id} b={b} />
      ))}
      {data && !list.length ? (
        <Empty
          icon="🗓️"
          title={tab === 'active' ? 'Chưa có đơn nào đang diễn ra' : 'Chưa có lịch sử đơn'}
          action={<Button title="Đặt người hỗ trợ" onPress={() => router.push('/customer/home')} />}
        />
      ) : null}
    </Screen>
  );
}
