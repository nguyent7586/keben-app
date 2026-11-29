import { api } from '@/lib/api';
import type { BookingSummary } from '@/lib/types';
import { BookingCard } from '@/components/domain';
import { Empty, Screen, useLoad } from '@/components/ui';

export default function History() {
  const { data, refreshing, refresh } = useLoad(() => api<BookingSummary[]>('/bookings'));
  const list = (data ?? []).filter((b) => ['completed', 'cancelled'].includes(b.status));
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      {list.map((b) => <BookingCard key={b.id} b={b} />)}
      {data && !list.length ? <Empty icon="folder-open" title="Chưa có lịch sử" /> : null}
    </Screen>
  );
}
