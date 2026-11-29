import { View } from 'react-native';
import { router } from 'expo-router';
import { Text } from './Text';
import { Icon } from './Icon';
import { Badge, C, Card, F, IconCircle, Row, T } from './ui';
import { LEVEL, MOBILITY, SERVICE_COLOR, STATUS_COLOR, STATUS_STEPS, TIER_STYLE, dateTime, money, serviceIcon } from '@/lib/format';
import type { Booking, BookingSummary, HelperCard, PriceLine } from '@/lib/types';

/** Dòng thông tin có biểu tượng nhỏ phía trước. */
export function InfoLine({ icon, children, color = C.muted }: { icon: any; children: React.ReactNode; color?: string }) {
  return (
    <Row style={{ gap: 6, alignItems: 'flex-start' }}>
      <View style={{ marginTop: 2 }}>
        <Icon name={icon} size={15} color={C.subtle} />
      </View>
      <T size="sm" color={color} style={{ flex: 1 }}>
        {children}
      </T>
    </Row>
  );
}

export function BookingCard({ b, showEarning }: { b: BookingSummary; showEarning?: boolean }) {
  const color = SERVICE_COLOR[b.service_code ?? ''] ?? C.primary;
  return (
    <Card onPress={() => router.push(`/booking/${b.id}`)}>
      <Row style={{ alignItems: 'flex-start', gap: 12 }}>
        <IconCircle icon={serviceIcon(b.service_code, b.service_icon)} color={color} size={48} />
        <View style={{ flex: 1, gap: 3 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T weight="700" style={{ flex: 1 }} numberOfLines={1}>
              {b.service_name}
            </T>
            <T weight="700" color={C.primaryDark}>
              {money(showEarning ? b.helper_earning : b.total_amount)}
            </T>
          </Row>
          <InfoLine icon="time-outline">
            {dateTime(b.start_at)} · {b.hours} giờ
          </InfoLine>
          <InfoLine icon="location-outline">{b.hospital_name ?? b.hospital_short}</InfoLine>
          <InfoLine icon="accessibility-outline">
            {MOBILITY[b.mobility]}
            {b.helper_name ? ` · ${b.helper_name}` : ''}
            {b.customer_name ? ` · Khách: ${b.customer_name}` : ''}
          </InfoLine>
          <Row style={{ justifyContent: 'space-between', marginTop: 6 }}>
            <Badge label={b.statusLabel} color={STATUS_COLOR[b.status]} />
            <Text style={{ fontSize: 11.5, color: C.subtle }}>#{b.code}</Text>
          </Row>
        </View>
      </Row>
    </Card>
  );
}

export function Stars({ value, size = F.md }: { value: number | null; size?: number }) {
  if (value == null) return <Text style={{ fontSize: size * 0.85, color: C.muted }}>Chưa có đánh giá</Text>;
  const full = Math.round(value);
  return (
    <Row style={{ gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name={i <= full ? 'star' : 'star-outline'} size={size} color={i <= full ? '#F5A524' : C.border} />
      ))}
      <Text style={{ fontSize: size * 0.9, fontWeight: '700', color: C.text, marginLeft: 4 }}>{value.toFixed(1)}</Text>
    </Row>
  );
}

export function HelperBox({ h, onPress }: { h: HelperCard; onPress?: () => void }) {
  const initials = (h.name.split(' ').pop()?.[0] ?? '?').toUpperCase();
  return (
    <Card onPress={onPress}>
      <Row style={{ alignItems: 'flex-start', gap: 14 }}>
        <View>
          <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.primaryTint, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 22, color: C.primaryDark, fontWeight: '800' }}>{initials}</Text>
          </View>
          {h.verifiedBackground && h.verifiedHealth ? (
            <View style={{ position: 'absolute', right: -2, bottom: -2, backgroundColor: '#fff', borderRadius: 12 }}>
              <Icon name="shield-checkmark" size={20} color={C.success} />
            </View>
          ) : null}
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <T weight="700">{h.name}</T>
          <Stars value={h.rating} size={14} />
          <T size="sm" color={C.muted}>
            {LEVEL[h.level]} · {h.jobsDone} lượt hỗ trợ{h.languages.includes('en') ? ' · Tiếng Anh' : ''}
          </T>
          <Row style={{ flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
            {h.tier && TIER_STYLE[h.tier.code] ? (
              <Badge icon={TIER_STYLE[h.tier.code].icon as any} label={TIER_STYLE[h.tier.code].publicLabel} color={TIER_STYLE[h.tier.code].color} />
            ) : null}
            {h.verifiedBackground ? <Badge icon="document-text-outline" label="Lý lịch tư pháp" color={C.success} /> : null}
            {h.verifiedHealth ? <Badge icon="fitness-outline" label="Khám sức khỏe" color={C.success} /> : null}
            {h.trainedModules.length >= 7 ? <Badge icon="school-outline" label="Đào tạo 7 module" color={C.success} /> : null}
          </Row>
        </View>
        {onPress ? <Icon name="chevron-forward" size={18} color={C.subtle} /> : null}
      </Row>
    </Card>
  );
}

export function Progress({ status }: { status: Booking['status'] }) {
  if (status === 'cancelled') return null;
  const idx = STATUS_STEPS.findIndex((s) => s.key === status);
  return (
    <Row style={{ alignItems: 'flex-start', gap: 0, marginVertical: 12 }}>
      {STATUS_STEPS.map((st, i) => {
        const done = i < idx || status === 'completed';
        const current = i === idx && status !== 'completed';
        return (
          <View key={st.key} style={{ flex: 1, alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
              <View style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: i === 0 ? 'transparent' : i <= idx ? C.primary : C.border }} />
              <View
                style={{
                  width: current ? 26 : 22,
                  height: current ? 26 : 22,
                  borderRadius: 13,
                  backgroundColor: done || current ? C.primary : '#fff',
                  borderWidth: done || current ? 0 : 2,
                  borderColor: C.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {done ? <Icon name="checkmark" size={14} color="#fff" /> : current ? <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: '#fff' }} /> : null}
              </View>
              <View style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: i === STATUS_STEPS.length - 1 ? 'transparent' : i < idx ? C.primary : C.border }} />
            </View>
            <Text style={{ fontSize: 11, color: i <= idx ? C.text : C.subtle, textAlign: 'center', marginTop: 5, fontWeight: current ? '700' : '500' }}>{st.label}</Text>
          </View>
        );
      })}
    </Row>
  );
}

export function Timeline({ events }: { events: Booking['events'] }) {
  const list = [...events].reverse();
  return (
    <View>
      {list.map((e, i) => (
        <Row key={e.id} style={{ alignItems: 'stretch', gap: 12 }}>
          <View style={{ alignItems: 'center', width: 20 }}>
            <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: i === 0 ? C.primary : C.primarySoft, alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>
              <Icon name={e.kind === 'update' ? 'chatbubble-ellipses' : e.kind === 'checkin' ? 'location' : 'ellipse'} size={e.kind === 'status' || e.kind === 'system' ? 7 : 11} color={i === 0 ? '#fff' : C.primary} />
            </View>
            {i < list.length - 1 ? <View style={{ flex: 1, width: 2, backgroundColor: C.divider, marginVertical: 2 }} /> : null}
          </View>
          <View style={{ flex: 1, paddingBottom: 14 }}>
            <T size="sm" weight={i === 0 ? '600' : '400'}>
              {e.message}
            </T>
            <T size="xs" color={C.subtle}>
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
    <View style={{ gap: 8 }}>
      {lines.map((l, i) => (
        <Row key={i} style={{ justifyContent: 'space-between' }}>
          <T size="sm" color={C.muted} style={{ flex: 1 }}>
            {l.label}
          </T>
          <T size="sm" weight="500" color={l.amount < 0 ? C.success : C.text}>
            {l.amount < 0 ? '−' + money(-l.amount) : money(l.amount)}
          </T>
        </Row>
      ))}
      <View style={{ height: 1, backgroundColor: C.divider, marginVertical: 2 }} />
      <Row style={{ justifyContent: 'space-between' }}>
        <T weight="700">Tổng cộng</T>
        <T weight="800" size="lg" color={C.primaryDark}>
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
