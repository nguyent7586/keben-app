import { useState } from 'react';
import { Switch, View } from 'react-native';
import { api } from '@/lib/api';
import { TIER_STYLE, dateTime, money } from '@/lib/format';
import { Badge, Banner, Button, C, Card, Chips, Field, H, Row, Screen, SegTabs, T, confirm, notify, useAction, useLoad } from '@/components/ui';

type Board = {
  month: string;
  enabled: boolean;
  platformContribution: number;
  fund: number;
  requested: number;
  ratio: number;
  total: number;
  helpers: {
    id: number;
    name: string;
    standing: { tier: string; tierLabel: string; score: number; stars: number; jobs90: number; incidents: Record<string, number> };
    bonus: { gross: number; amount: number; cap: number; reason: string | null };
    payout: number;
  }[];
};
type LowReview = { booking_id: number; code: string; rating: number; comment: string; low_reason: string | null; extra_money: number; helper_note: string | null; excluded: number; created_at: string; helper_name: string };

const INCIDENTS = [
  { value: 'no_show', label: 'Bỏ đơn không báo' },
  { value: 'late_release', label: 'Huỷ sát giờ' },
  { value: 'complaint', label: 'Khiếu nại đã xác minh' },
  { value: 'violation', label: 'Vi phạm quy tắc' },
];
const LOW_REASON: Record<string, string> = { helper: 'Do người hỗ trợ', hospital: 'Do bệnh viện', other: 'Lý do khác' };

export default function Standings() {
  const [tab, setTab] = useState<'rank' | 'reviews'>('rank');
  const board = useLoad(() => api<Board>('/admin/standings'));
  const reviews = useLoad(() => api<LowReview[]>('/admin/reviews'));
  const [target, setTarget] = useState<number | null>(null);
  const [kind, setKind] = useState('complaint');
  const [note, setNote] = useState('');
  const a = useAction();
  const data = board.data;

  const toggle = async (v: boolean) => {
    if (v && !(await confirm('Bật thưởng doanh số?', 'Chỉ bật khi nền tảng đã có lãi 2 tháng liên tiếp (chính sách thưởng, chốt an toàn số 3).', 'Bật thưởng'))) return;
    a.run(async () => {
      await api('/admin/settings/bonus', { body: { enabled: v } });
      await board.reload();
    });
  };

  return (
    <Screen onRefresh={tab === 'rank' ? board.refresh : reviews.refresh} refreshing={board.refreshing || reviews.refreshing}>
      <SegTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { value: 'rank', label: 'Xếp hạng & thưởng' },
          { value: 'reviews', label: 'Đánh giá cần xem', count: reviews.data?.filter((r) => !r.excluded).length },
        ]}
      />
      <View style={{ marginTop: 12 }}>
        {a.error || board.error ? <Banner kind="error">{a.error ?? board.error}</Banner> : null}
        {tab === 'rank' && data ? (
          <>
            <Card>
              <Row style={{ justifyContent: 'space-between' }}>
                <View style={{ flex: 1 }}>
                  <T bold>Thưởng doanh số tháng {data.month}</T>
                  <T size="xs" color={C.muted}>
                    {data.enabled ? 'Đang bật' : 'Đang tắt — chỉ áp dụng ưu tiên nhận đơn'}
                  </T>
                </View>
                <Switch value={data.enabled} onValueChange={toggle} trackColor={{ true: C.primary }} />
              </Row>
              <T size="sm" style={{ marginTop: 8 }}>
                Biên nền tảng tháng: {money(data.platformContribution)} · Quỹ tối đa (10%): {money(data.fund)}
              </T>
              <T size="sm">
                Đề xuất: {money(data.requested)}
                {data.ratio < 1 ? ` · chia theo tỉ lệ ${Math.round(data.ratio * 100)}%` : ''} · Chi thực tế: {money(data.total)}
              </T>
            </Card>

            {target ? (
              <Card style={{ borderWidth: 1, borderColor: C.primaryTint }}>
                <T bold>Ghi nhận sự việc: {data.helpers.find((h) => h.id === target)?.name}</T>
                <T size="xs" color={C.muted} style={{ marginBottom: 8 }}>
                  Chỉ ghi khi đã xác minh. Ảnh hưởng điểm uy tín 90 ngày.
                </T>
                <Chips value={kind} onChange={setKind} options={INCIDENTS} />
                <Field label="Nội dung đã xác minh" value={note} onChangeText={setNote} multiline style={{ marginTop: 10 }} />
                <Row>
                  <Button
                    title="Lưu"
                    small
                    disabled={note.trim().length < 5}
                    loading={a.busy}
                    onPress={() =>
                      a.run(async () => {
                        await api(`/admin/helpers/${target}/incidents`, { body: { kind, note } });
                        setTarget(null);
                        setNote('');
                        notify('Đã ghi nhận');
                        await board.reload();
                      })
                    }
                  />
                  <Button title="Huỷ" small variant="ghost" onPress={() => setTarget(null)} />
                </Row>
              </Card>
            ) : null}

            <H sub="Hạng xét trên 90 ngày gần nhất">Cộng tác viên</H>
            {data.helpers.map((h) => {
              const st = TIER_STYLE[h.standing.tier];
              return (
                <Card key={h.id}>
                  <Row style={{ justifyContent: 'space-between' }}>
                    <T bold>{h.name}</T>
                    <Badge icon={st.icon as any} label={h.standing.tierLabel} color={st.color} />
                  </Row>
                  <T size="sm" color={C.muted}>
                    {h.standing.score} điểm · {h.standing.stars.toFixed(2)}★ · {h.standing.jobs90} đơn/90 ngày
                  </T>
                  <T size="sm">
                    Doanh số tháng {money(h.bonus.gross)} · Thưởng {money(data.enabled ? h.payout : h.bonus.amount)}
                    {!data.enabled && h.bonus.amount ? ' (chưa bật)' : ''}
                  </T>
                  {h.bonus.reason ? (
                    <T size="xs" color={C.muted}>
                      {h.bonus.reason}
                    </T>
                  ) : null}
                  <Button title="Ghi nhận sự việc" small variant="ghost" style={{ marginTop: 8, alignSelf: 'flex-start' }} onPress={() => setTarget(h.id)} />
                </Card>
              );
            })}
          </>
        ) : null}

        {tab === 'reviews'
          ? reviews.data?.map((r) => (
              <Card key={r.booking_id}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T bold>
                    {r.rating}★ · {r.helper_name}
                  </T>
                  <T size="xs" color={C.muted}>
                    {r.code}
                  </T>
                </Row>
                <T size="xs" color={C.muted}>
                  {dateTime(r.created_at)}
                  {r.low_reason ? ` · ${LOW_REASON[r.low_reason]}` : ''}
                </T>
                {r.extra_money ? <Badge icon="warning" label="Khách báo bị đòi tiền ngoài phiếu" color={C.danger} /> : null}
                {r.comment ? <T size="sm" style={{ marginTop: 4 }}>"{r.comment}"</T> : null}
                <T size="sm" color={r.helper_note ? C.primaryDark : C.muted} style={{ marginTop: 4 }}>
                  Giải trình CTV: {r.helper_note ?? 'chưa có'}
                </T>
                <Button
                  title={r.excluded ? 'Khôi phục vào điểm' : 'Loại khỏi điểm (đã xác minh không có lỗi)'}
                  small
                  variant={r.excluded ? 'ghost' : 'secondary'}
                  style={{ marginTop: 8, alignSelf: 'flex-start' }}
                  loading={a.busy}
                  onPress={() =>
                    a.run(async () => {
                      await api(`/admin/reviews/${r.booking_id}/exclude`, { body: { excluded: !r.excluded } });
                      await Promise.all([reviews.reload(), board.reload()]);
                    })
                  }
                />
              </Card>
            ))
          : null}
        {tab === 'reviews' && reviews.data && !reviews.data.length ? (
          <T color={C.muted}>Chưa có đánh giá thấp nào.</T>
        ) : null}
      </View>
    </Screen>
  );
}
