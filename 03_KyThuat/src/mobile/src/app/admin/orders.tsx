import { useState } from 'react';
import { View } from 'react-native';
import { api } from '@/lib/api';
import type { BookingSummary } from '@/lib/types';
import { BookingCard } from '@/components/domain';
import { Banner, Chips, Empty, Screen, useLoad } from '@/components/ui';

const FILTERS = [
  { value: 'pending', label: 'Chờ ghép' },
  { value: 'assigned', label: 'Đã nhận' },
  { value: 'in_progress', label: 'Đang làm' },
  { value: 'completed', label: 'Hoàn thành' },
  { value: 'cancelled', label: 'Đã hủy' },
  { value: 'all', label: 'Tất cả' },
];

export default function Orders() {
  const [status, setStatus] = useState('pending');
  const { data, error, refreshing, refresh } = useLoad(() => api<BookingSummary[]>(`/admin/bookings?status=${status}`), [status], 15000);
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <Chips wrap={false} value={status} onChange={setStatus} options={FILTERS} />
      <View style={{ height: 12 }} />
      {error ? <Banner kind="error">{error}</Banner> : null}
      {data?.map((b) => (
        <BookingCard key={b.id} b={b} />
      ))}
      {data && !data.length ? <Empty icon="mail-open" title="Không có đơn" /> : null}
    </Screen>
  );
}
