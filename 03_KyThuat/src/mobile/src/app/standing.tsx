import { useState } from 'react';
import { View } from 'react-native';
import { api } from '@/lib/api';
import { TIER_STYLE, dateTime, money } from '@/lib/format';
import { Badge, Banner, Button, C, Card, Field, H, IconCircle, Loading, Row, Screen, T, notify, useAction, useLoad } from '@/components/ui';

type Standing = {
  tier: string;
  tierLabel: string;
  score: number;
  stars: number;
  reviews90: number;
  jobs90: number;
  components: { rating: number; onTime: number; reporting: number; reliability: number };
  deduction: number;
  next: { tier: string; needs: string[] } | null;
  windowMinutes: number;
  bonus: {
    month: string;
    gross: number;
    orders: number;
    milestone: number | null;
    nextMilestone: { gross: number; bonus: number } | null;
    amount: number;
    cap: number;
    cappedByPersonal: boolean;
    reason: string | null;
  };
  lowReviews: { booking_id: number; code: string; rating: number; comment: string; low_reason: string | null; helper_note: string | null; excluded: number; created_at: string }[];
};

const PARTS: [keyof Standing['components'], string, string][] = [
  ['rating', 'Đánh giá của khách', '50%'],
  ['onTime', 'Đúng giờ', '20%'],
  ['reporting', 'Báo cáo, quy trình', '15%'],
  ['reliability', 'Không huỷ sát giờ, không bỏ đơn', '15%'],
];

const TIER_BENEFIT: Record<string, string> = {
  kim_cuong: 'Bạn được xem đơn mới trước người khác 20 phút, ưu tiên đơn giá trị cao, thưởng doanh số +20%.',
  vang: 'Bạn được xem đơn mới trước 10 phút và được thưởng doanh số khi đạt mốc.',
  bac: 'Đạt hạng Vàng để được ưu tiên nhận đơn và thưởng doanh số.',
  moi: 'Bạn được ưu tiên các đơn đi khám, nhập/xuất viện để tích luỹ đánh giá. Hạng được xét khi đủ 10 đơn trong 90 ngày.',
  can_cai_thien: 'Trưởng nhóm sẽ kèm cặp bạn. Tạm thời chưa nhận ca 12 tiếng trở lên, gói tháng.',
};

function Bar({ value }: { value: number }) {
  return (
    <View style={{ height: 8, backgroundColor: C.divider, borderRadius: 99, overflow: 'hidden', marginTop: 4 }}>
      <View style={{ width: `${Math.max(2, Math.min(100, value))}%`, height: 8, backgroundColor: value >= 85 ? C.success : value >= 75 ? C.primary : C.accent }} />
    </View>
  );
}

export default function StandingScreen() {
  const { data, error, reload, refreshing, refresh } = useLoad(() => api<Standing>('/helper/standing'));
  const [notes, setNotes] = useState<Record<number, string>>({});
  const a = useAction();
  if (!data) return error ? <Banner kind="error">{error}</Banner> : <Loading />;
  const st = TIER_STYLE[data.tier];
  const b = data.bonus;
  const progress = b.nextMilestone ? Math.round((b.gross / b.nextMilestone.gross) * 100) : 100;

  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <Card style={{ alignItems: 'center', gap: 6 }}>
        <IconCircle icon={st.icon} size={64} color={st.color} />
        <T size="lg" bold color={st.color}>
          Hạng {data.tierLabel}
        </T>
        <T size="xl" bold>
          {data.score} điểm uy tín
        </T>
        <T size="sm" color={C.muted}>
          {data.stars.toFixed(2)}★ · {data.reviews90} đánh giá · {data.jobs90} đơn trong 90 ngày
        </T>
        <T size="sm" style={{ textAlign: 'center', marginTop: 4 }}>
          {TIER_BENEFIT[data.tier]}
        </T>
        {data.next?.needs.length ? (
          <Banner>
            Để lên hạng {data.next.tier === 'kim_cuong' ? 'Kim cương' : 'Vàng'}: cần {data.next.needs.join(', ')}.
          </Banner>
        ) : null}
      </Card>

      <H sub="Tính trên 90 ngày gần nhất, cập nhật sau mỗi đơn">Điểm uy tín gồm những gì</H>
      <Card>
        {PARTS.map(([k, label, w]) => (
          <View key={k} style={{ marginBottom: 12 }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <T size="sm">
                {label} <T size="xs" color={C.muted}>({w})</T>
              </T>
              <T size="sm" bold>
                {data.components[k]}
              </T>
            </Row>
            <Bar value={data.components[k]} />
          </View>
        ))}
        {data.deduction ? (
          <T size="sm" color={C.danger}>
            Bị trừ {data.deduction} điểm do khiếu nại đã xác minh hoặc vi phạm quy tắc ứng xử.
          </T>
        ) : null}
      </Card>

      <H sub={`Tháng ${b.month} · tính đơn đã hoàn thành và đã thu tiền`}>Thưởng doanh số</H>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <T>Doanh số tháng</T>
          <T bold>{money(b.gross)}</T>
        </Row>
        {b.nextMilestone ? (
          <>
            <Bar value={progress} />
            <T size="xs" color={C.muted} style={{ marginTop: 4 }}>
              Còn {money(b.nextMilestone.gross - b.gross)} để đạt mốc {money(b.nextMilestone.gross)} (thưởng {money(b.nextMilestone.bonus)}
              {data.tier === 'kim_cuong' ? ' +20%' : ''})
            </T>
          </>
        ) : (
          <Badge icon="trophy" label="Đã đạt mốc cao nhất" color={C.success} />
        )}
        <Row style={{ justifyContent: 'space-between', marginTop: 10 }}>
          <T>Thưởng dự kiến</T>
          <T bold color={b.amount ? C.success : C.muted}>
            {money(b.amount)}
          </T>
        </Row>
        {b.reason ? (
          <T size="xs" color={C.muted}>
            {b.reason}.
          </T>
        ) : null}
        {b.cappedByPersonal ? (
          <T size="xs" color={C.muted}>
            Đã áp mức tối đa theo chính sách ({money(b.cap)}).
          </T>
        ) : null}
        <T size="xs" color={C.subtle} style={{ marginTop: 6 }}>
          Thưởng tiền chỉ được chi khi nền tảng đã có lãi ổn định; tổng thưởng có giới hạn để giữ dịch vụ bền vững. Số tiền chính thức hiện trong bảng kê đầu tháng sau.
        </T>
      </Card>

      <H sub="Bạn có 7 ngày để gửi giải trình; điều phối sẽ xác minh">Đánh giá dưới 4 sao</H>
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
      {data.lowReviews.length ? (
        data.lowReviews.map((r) => (
          <Card key={r.booking_id}>
            <Row style={{ justifyContent: 'space-between' }}>
              <T bold>
                {r.rating}★ · {r.code}
              </T>
              {r.excluded ? <Badge label="Đã loại khỏi điểm" color={C.success} /> : r.low_reason === 'hospital' ? <Badge label="Do bệnh viện — không tính" color={C.muted} /> : null}
            </Row>
            <T size="xs" color={C.muted}>
              {dateTime(r.created_at)}
            </T>
            {r.comment ? <T size="sm" style={{ marginTop: 4 }}>"{r.comment}"</T> : null}
            {r.helper_note ? (
              <T size="sm" color={C.primaryDark} style={{ marginTop: 6 }}>
                Giải trình của bạn: {r.helper_note}
              </T>
            ) : (
              <View style={{ marginTop: 8 }}>
                <Field label="Giải trình" value={notes[r.booking_id] ?? ''} onChangeText={(t) => setNotes((p) => ({ ...p, [r.booking_id]: t }))} multiline />
                <Button
                  title="Gửi giải trình"
                  small
                  variant="secondary"
                  disabled={(notes[r.booking_id] ?? '').trim().length < 5}
                  loading={a.busy}
                  onPress={() =>
                    a.run(async () => {
                      await api(`/helper/reviews/${r.booking_id}/note`, { body: { note: notes[r.booking_id] } });
                      notify('Đã gửi giải trình');
                      await reload();
                    })
                  }
                />
              </View>
            )}
          </Card>
        ))
      ) : (
        <Card>
          <T size="sm" color={C.muted}>
            Chưa có đánh giá dưới 4 sao. Tiếp tục phát huy nhé!
          </T>
        </Card>
      )}
    </Screen>
  );
}
