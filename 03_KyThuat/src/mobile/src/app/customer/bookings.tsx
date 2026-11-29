import { useState } from 'react';
import { Switch, View } from 'react-native';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '@/lib/api';
import { WEEKDAYS, dateTime, money } from '@/lib/format';
import type { BookingSummary } from '@/lib/types';
import { BookingCard } from '@/components/domain';
import { NotificationBell } from '@/components/tabs';
import { Badge, Banner, Button, C, Card, Empty, F, Row, Screen, SegTabs, T, useAction, useLoad } from '@/components/ui';

const ACTIVE = ['pending', 'assigned', 'on_the_way', 'in_progress'];
type Tab = 'active' | 'repeat' | 'package';

export default function Activity() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('active');
  const { data, error, refreshing, refresh, reload } = useLoad(
    async () => {
      const [bookings, schedules, packages] = await Promise.all([api<BookingSummary[]>('/bookings'), api<any[]>('/schedules'), api<{ plans: any[]; mine: any[] }>('/packages')]);
      return { bookings, schedules, packages };
    },
    [],
    15000,
  );
  const a = useAction();
  const active = (data?.bookings ?? []).filter((b) => ACTIVE.includes(b.status)).sort((x, y) => x.start_at.localeCompare(y.start_at));

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ backgroundColor: C.card, paddingTop: insets.top + 8 }}>
        <Row style={{ justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 8 }}>
          <Text style={{ fontSize: F.xl, fontWeight: '800', color: C.text }}>Hoạt động</Text>
          <Row style={{ gap: 0 }}>
            <Text onPress={() => router.push('/history')} style={{ color: C.success, fontWeight: '700', fontSize: F.md, padding: 8 }}>
              Lịch sử
            </Text>
            <NotificationBell />
          </Row>
        </Row>
        <SegTabs<Tab>
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'active', label: 'Chờ làm', count: active.length },
            { value: 'repeat', label: 'Lặp lại' },
            { value: 'package', label: 'Gói tháng' },
          ]}
        />
      </View>
      <Screen onRefresh={refresh} refreshing={refreshing}>
        {error || a.error ? <Banner kind="error">{error ?? a.error}</Banner> : null}

        {tab === 'active' ? (
          active.length ? (
            active.map((b) => <BookingCard key={b.id} b={b} />)
          ) : data ? (
            <Empty
              icon="calendar-clear"
              title="Chưa có lịch hẹn nào"
              sub="Có người đồng hành, cả nhà yên tâm hơn mỗi lần đi viện."
              action={<Button title="Đặt người hỗ trợ ngay" onPress={() => router.push('/services')} />}
            />
          ) : null
        ) : null}

        {tab === 'repeat' ? (
          <>
            <Banner>Phù hợp người bệnh chạy thận, hóa trị, tái khám định kỳ: hệ thống tự tạo đơn cho 14 ngày tới theo lịch bạn chọn.</Banner>
            {data?.schedules.map((s) => (
              <Card key={s.id}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T bold>
                    {s.service_name}
                  </T>
                  <Switch
                    value={!!s.active}
                    trackColor={{ true: C.primary }}
                    onValueChange={(v) =>
                      a.run(async () => {
                        await api(`/schedules/${s.id}`, { method: 'PATCH', body: { active: v } });
                        await reload();
                      })
                    }
                  />
                </Row>
                <T size="sm" color={C.muted}>
                  {s.hospital_short} · {s.patient_name} · {s.hours} giờ
                </T>
                <Row style={{ marginTop: 8, flexWrap: 'wrap', gap: 6 }}>
                  {s.weekdays.map((d: number) => (
                    <Badge key={d} label={WEEKDAYS[d]} />
                  ))}
                  <Badge icon="time-outline" label={s.time} color={C.accent} />
                </Row>
                <T size="xs" color={C.muted} style={{ marginTop: 6 }}>
                  {s.active ? `${s.upcoming} đơn sắp tới đã được tạo` : 'Đang tạm dừng'}
                </T>
              </Card>
            ))}
            {data && !data.schedules.length ? <Empty icon="repeat" title="Chưa có lịch lặp lại" /> : null}
            <Button title="+ Tạo lịch lặp lại" onPress={() => router.push('/schedule-form')} />
          </>
        ) : null}

        {tab === 'package' ? (
          <>
            {data?.packages.mine.map((p) => (
              <Card key={p.id}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T bold>
                    {p.name}
                  </T>
                  <Badge label={p.usable ? 'Đang dùng' : 'Hết hạn/hết lượt'} color={p.usable ? C.success : C.muted} />
                </Row>
                <View style={{ height: 8, backgroundColor: C.primarySoft, borderRadius: 4, marginVertical: 8 }}>
                  <View style={{ width: `${(100 * p.sessions_left) / p.sessions_total}%`, height: 8, backgroundColor: C.primary, borderRadius: 4 }} />
                </View>
                <T size="sm" color={C.muted}>
                  Còn {p.sessions_left}/{p.sessions_total} lượt · Hạn dùng đến {dateTime(p.expires_at).split('·')[1]}
                </T>
                <T size="xs" color={C.muted}>
                  {money(p.price)} · {p.payment_status === 'paid' ? 'Đã thanh toán' : 'Chờ xác nhận thanh toán'}
                </T>
                {p.usable ? (
                  <Button title="Đặt bằng gói này" small variant="secondary" style={{ marginTop: 10 }} onPress={() => router.push({ pathname: '/book/[serviceId]', params: { serviceId: String(p.service_id), packageId: String(p.id) } })} />
                ) : null}
              </Card>
            ))}
            {data && !data.packages.mine.length ? <Empty icon="cube" title="Bạn chưa có gói tháng" sub="Mua gói để tiết kiệm đến 12% cho lịch tái khám đều đặn." /> : null}
            <Button title="Xem các gói tháng" onPress={() => router.push('/packages')} />
          </>
        ) : null}
      </Screen>
    </View>
  );
}
