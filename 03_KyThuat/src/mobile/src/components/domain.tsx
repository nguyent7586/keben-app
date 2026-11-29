import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { Badge, C, Card, F, Row, T } from './ui';
import { LEVEL, MOBILITY, STATUS_COLOR, STATUS_STEPS, dateTime, money } from '@/lib/format';
import type { Booking, BookingSummary, HelperCard, PriceLine } from '@/lib/types';

export function BookingCard({ b, showEarning }: { b: BookingSummary; showEarning?: boolean }) {
  return (
    <Card onPress={() => router.push(`/booking/${b.id}`)}>
      <Row style={{ justifyContent: 'space-between', marginBottom: 6 }}>
        <Badge label={b.statusLabel} color={STATUS_COLOR[b.status]} />
        <T size="xs" color={C.muted}>
          {b.code}
        </T>
      </Row>
      <Row style={{ alignItems: 'flex-start' }}>
        <Text style={{ fontSize: 30 }}>{b.service_icon}</Text>
        <View style={{ flex: 1 }}>
          <T bold>{b.service_name}</T>
          <T size="sm" color={C.muted}>
            {b.hospital_short} · {dateTime(b.start_at)} · {b.hours} giờ
          </T>
          <T size="sm" color={C.muted}>
            {MOBILITY[b.mobility]}
            {b.helper_name ? ` · Người hỗ trợ: ${b.helper_name}` : ''}
            {b.customer_name ? ` · Khách: ${b.customer_name}` : ''}
          </T>
        </View>
        <T bold color={C.primaryDark}>
          {money(showEarning ? b.helper_earning : b.total_amount)}
        </T>
      </Row>
    </Card>
  );
}

export function Stars({ value, size = F.md }: { value: number | null; size?: number }) {
  if (value == null) return <Text style={{ fontSize: size, color: C.muted }}>Chưa có đánh giá</Text>;
  return (
    <Text style={{ fontSize: size, color: '#E0A100' }}>
      {'★'.repeat(Math.round(value))}
      <Text style={{ color: C.border }}>{'★'.repeat(5 - Math.round(value))}</Text>
      <Text style={{ color: C.text, fontWeight: '700' }}> {value.toFixed(1)}</Text>
    </Text>
  );
}

export function HelperBox({ h, onPress }: { h: HelperCard; onPress?: () => void }) {
  return (
    <Card onPress={onPress}>
      <Row style={{ alignItems: 'flex-start' }}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: C.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: F.xl, color: C.primaryDark, fontWeight: '800' }}>{h.name.split(' ').pop()?.[0] ?? '?'}</Text>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <T bold>{h.name}</T>
          <Stars value={h.rating} size={F.sm} />
          <T size="sm" color={C.muted}>
            {LEVEL[h.level]} · {h.jobsDone} lượt hỗ trợ{h.languages.includes('en') ? ' · Nói tiếng Anh' : ''}
          </T>
          <Row style={{ flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
            {h.verifiedBackground ? <Badge label="✓ Lý lịch tư pháp" color={C.success} /> : null}
            {h.verifiedHealth ? <Badge label="✓ Khám sức khỏe" color={C.success} /> : null}
            {h.trainedModules.length >= 7 ? <Badge label="✓ Đào tạo 7 module" color={C.success} /> : null}
          </Row>
        </View>
      </Row>
    </Card>
  );
}

export function Progress({ status }: { status: Booking['status'] }) {
  if (status === 'cancelled') return null;
  const idx = STATUS_STEPS.findIndex((s) => s.key === status);
  return (
    <Row style={{ alignItems: 'flex-start', gap: 0, marginVertical: 8 }}>
      {STATUS_STEPS.map((st, i) => (
        <View key={st.key} style={{ flex: 1, alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
            <View style={{ flex: 1, height: 3, backgroundColor: i === 0 ? 'transparent' : i <= idx ? C.primary : C.border }} />
            <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: i <= idx ? C.primary : C.border, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>{i < idx || status === 'completed' ? '✓' : i + 1}</Text>
            </View>
            <View style={{ flex: 1, height: 3, backgroundColor: i === STATUS_STEPS.length - 1 ? 'transparent' : i < idx ? C.primary : C.border }} />
          </View>
          <Text style={{ fontSize: 11, color: i <= idx ? C.text : C.muted, textAlign: 'center', marginTop: 4, fontWeight: i === idx ? '700' : '400' }}>{st.label}</Text>
        </View>
      ))}
    </Row>
  );
}

export function Timeline({ events }: { events: Booking['events'] }) {
  return (
    <View>
      {[...events].reverse().map((e, i) => (
        <Row key={e.id} style={{ alignItems: 'flex-start', marginBottom: 12 }}>
          <View style={{ alignItems: 'center', width: 18 }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: i === 0 ? C.primary : C.border, marginTop: 5 }} />
          </View>
          <View style={{ flex: 1 }}>
            <T size="sm">{e.message}</T>
            <T size="xs" color={C.muted}>
              {dateTime(e.created_at)}
              {e.author_name ? ` · ${e.author_name}` : ''}
              {e.kind === 'update' ? ' · Cập nhật tiến trình' : ''}
            </T>
          </View>
        </Row>
      ))}
    </View>
  );
}

export function PriceBox({ lines, total, footnote }: { lines: PriceLine[]; total: number; footnote?: string }) {
  return (
    <View style={{ gap: 6 }}>
      {lines.map((l, i) => (
        <Row key={i} style={{ justifyContent: 'space-between' }}>
          <T size="sm" color={C.muted} style={{ flex: 1 }}>
            {l.label}
          </T>
          <T size="sm" color={l.amount < 0 ? C.success : C.text}>
            {l.amount < 0 ? '−' + money(-l.amount) : money(l.amount)}
          </T>
        </Row>
      ))}
      <View style={{ height: 1, backgroundColor: C.border, marginVertical: 4 }} />
      <Row style={{ justifyContent: 'space-between' }}>
        <T bold>Tổng cộng</T>
        <T bold size="lg" color={C.primaryDark}>
          {money(total)}
        </T>
      </Row>
      {footnote ? (
        <T size="xs" color={C.muted}>
          {footnote}
        </T>
      ) : null}
    </View>
  );
}
