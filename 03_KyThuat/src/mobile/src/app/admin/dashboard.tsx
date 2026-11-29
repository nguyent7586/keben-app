import { View } from 'react-native';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { money } from '@/lib/format';
import { Banner, C, Card, H, Loading, Screen, T, useLoad } from '@/components/ui';

type Stats = Record<string, number>;

export default function Dashboard() {
  const { data: s, error, refreshing, refresh } = useLoad(() => api<Stats>('/admin/stats'), [], 20000);
  if (!s) return error ? <Banner kind="error">{error}</Banner> : <Loading />;
  const repeatRate = s.customers ? Math.round((100 * s.repeatCustomers) / s.customers) : 0;
  const groups: { title: string; items: [string, string, string?, (() => void)?][] }[] = [
    {
      title: 'Vận hành hôm nay',
      items: [
        ['Đơn mới hôm nay', String(s.bookingsToday)],
        ['Đang chờ ghép', String(s.pending), s.pending ? C.accent : undefined, () => router.push('/admin/orders')],
        ['Đang thực hiện', String(s.active)],
        ['CTV đang bật nhận đơn', `${s.helpersOnline}/${s.helpersActive}`],
      ],
    },
    {
      title: 'Tháng này',
      items: [
        ['Đơn hoàn thành', String(s.completedMonth)],
        ['Giá trị đơn (GMV)', money(s.gmvMonth)],
        ['Doanh thu nền tảng', money(s.revenueMonth)],
        ['Tỉ lệ hủy (toàn thời gian)', `${s.cancelRate}%`],
      ],
    },
    {
      title: 'Chất lượng & tăng trưởng (KPI)',
      items: [
        ['Điểm đánh giá TB', s.avgRating ? `${s.avgRating}★` : '—', s.avgRating && s.avgRating < 4.6 ? C.danger : undefined],
        ['Khách quay lại', `${repeatRate}%`, repeatRate < 25 ? C.accent : undefined],
        ['Khiếu nại chưa xử lý', String(s.openComplaints), s.openComplaints ? C.danger : undefined, () => router.push('/admin/complaints')],
        ['CTV chờ duyệt', String(s.helpersPending), s.helpersPending ? C.accent : undefined, () => router.push('/admin/helpers')],
      ],
    },
  ];
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      {groups.map((g) => (
        <View key={g.title}>
          <H>{g.title}</H>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {g.items.map(([label, value, color, onPress]) => (
              <Card key={label} onPress={onPress} style={{ flexBasis: '47%', flexGrow: 1, marginBottom: 0 }}>
                <T size="sm" color={C.muted}>
                  {label}
                </T>
                <T size="xl" bold color={color ?? C.primaryDark}>
                  {value}
                </T>
              </Card>
            ))}
          </View>
        </View>
      ))}
      <T size="xs" color={C.muted} style={{ marginTop: 16 }}>
        Mục tiêu giai đoạn thí điểm: đánh giá ≥ 4,6★ · khách quay lại ≥ 25% · không có sự cố nghiêm trọng.
      </T>
    </Screen>
  );
}
