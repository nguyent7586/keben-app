import { useState } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { SERVICE_COLOR, SERVICE_TAG, serviceIcon } from '@/lib/format';
import type { BookingSummary, Service } from '@/lib/types';
import { BookingCard } from '@/components/domain';
import { NotificationBell } from '@/components/tabs';
import { Banner, C, Card, F, Icon, IconCircle, Row, SectionHeader, T, Text, callPhone, shadow, useLoad, type IconName } from '@/components/ui';

type HomeData = {
  banners: { id: string; title: string; subtitle: string; color: string; action: { type: string; code?: string; to?: string } }[];
  lastBooking: null | { id: number; service_id: number; hospital_id: number; patient_id: number; hours: number; meeting_point: string; helper_id: number | null; service_name: string; service_icon: string; hospital_short: string; patient_name: string };
  points: { balance: number; tier: { name: string }; nextTier: { name: string; need: number } | null };
  unread: number;
  voucherCount: number;
  activePackages: number;
};

/** Mỗi băng-rôn một cặp màu chuyển và một biểu tượng minh họa. */
const BANNER_STYLE: Record<string, { colors: readonly [string, string]; icon: IconName }> = {
  first: { colors: ['#0F766E', '#14B8A6'], icon: 'gift' },
  package: { colors: ['#6D5BD0', '#9B8AF0'], icon: 'calendar' },
  helper: { colors: ['#E06A3F', '#F4A261'], icon: 'hand-left' },
  business: { colors: ['#1E40AF', '#3B82F6'], icon: 'business' },
};

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
}

export default function Home() {
  const { me, config } = useAuth();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [slide, setSlide] = useState(0);
  const { data } = useLoad(async () => {
    const [services, bookings, home] = await Promise.all([api<Service[]>('/services'), api<BookingSummary[]>('/bookings'), api<HomeData>('/home')]);
    return { services, bookings, home };
  });
  const active = data?.bookings.filter((b) => ['pending', 'assigned', 'on_the_way', 'in_progress'].includes(b.status)) ?? [];
  const home = data?.home;
  const last = home?.lastBooking;
  const bannerW = Math.min(width, 720) - 32;

  const openBanner = (b: HomeData['banners'][number]) => {
    if (b.action.type === 'route' && b.action.to) router.push(b.action.to as any);
    else router.push('/vouchers');
  };
  const rebook = () => {
    if (!last) return;
    router.push({
      pathname: '/book/[serviceId]',
      params: {
        serviceId: String(last.service_id),
        hospitalId: String(last.hospital_id),
        patientId: String(last.patient_id),
        hours: String(last.hours),
        meetingPoint: last.meeting_point,
        helperId: last.helper_id ? String(last.helper_id) : '',
      },
    });
  };
  const lastCode = data?.services.find((s) => s.id === last?.service_id)?.code;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ paddingBottom: 32 }}>
      <LinearGradient
        colors={['#134E4A', '#0F766E']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingTop: insets.top + 14, paddingBottom: 72, paddingHorizontal: 16, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}
      >
        <View style={{ maxWidth: 720, width: '100%', alignSelf: 'center' }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#BFE3DD', fontSize: F.sm }}>{greeting()},</Text>
              <Text style={{ color: '#fff', fontSize: F.xl, fontWeight: '800' }} numberOfLines={1}>
                {me?.user.name || 'bạn'}
              </Text>
            </View>
            <Pressable
              onPress={() => callPhone(config?.hotline ?? '')}
              accessibilityLabel="Gọi tổng đài"
              style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: '#ffffff26', alignItems: 'center', justifyContent: 'center', marginRight: 8 }}
            >
              <Icon name="call-outline" size={21} color="#fff" />
            </Pressable>
            <NotificationBell color="#fff" onDark />
          </Row>
          <Pressable
            onPress={() => router.push('/services')}
            style={{ marginTop: 16, backgroundColor: '#fff', borderRadius: 14, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 13 }}
          >
            <Icon name="search" size={19} color={C.subtle} />
            <Text style={{ color: C.subtle, fontSize: F.md, flex: 1 }}>Bạn cần hỗ trợ gì hôm nay?</Text>
          </Pressable>
        </View>
      </LinearGradient>

      <View style={{ paddingHorizontal: 16, marginTop: -52, maxWidth: 752, width: '100%', alignSelf: 'center' }}>
        {/* Thẻ đặt lại + điểm + ưu đãi */}
        <Card style={[{ padding: 0, overflow: 'hidden', borderRadius: 20 }, shadow(2)]}>
          {last ? (
            <Pressable onPress={rebook} style={{ flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 }}>
              <IconCircle icon={serviceIcon(lastCode)} color={SERVICE_COLOR[lastCode ?? ''] ?? C.primary} size={44} />
              <View style={{ flex: 1 }}>
                <T size="xs" color={C.muted}>
                  Lần trước
                </T>
                <T weight="700" numberOfLines={1}>
                  {last.service_name}
                </T>
                <T size="sm" color={C.muted} numberOfLines={1}>
                  {last.hospital_short} · {last.patient_name}
                </T>
              </View>
              <View style={{ backgroundColor: C.accentSoft, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Icon name="refresh" size={15} color={C.accentDark} />
                <Text style={{ color: C.accentDark, fontWeight: '700', fontSize: F.sm }}>Đặt lại</Text>
              </View>
            </Pressable>
          ) : (
            <Pressable onPress={() => router.push('/services')} style={{ flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 }}>
              <IconCircle icon="sparkles" color={C.accent} size={44} />
              <View style={{ flex: 1 }}>
                <T weight="700">Đặt người hỗ trợ đầu tiên</T>
                <T size="sm" color={C.muted}>
                  Giảm 30% với mã CHAOBAN
                </T>
              </View>
              <Icon name="chevron-forward" size={18} color={C.subtle} />
            </Pressable>
          )}
          <View style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: C.divider }}>
            <Stat icon="star" color="#F5A524" value={`${home?.points.balance ?? 0} điểm`} sub={home?.points.tier.name ?? ''} onPress={() => router.push('/customer/rewards')} />
            <View style={{ width: 1, backgroundColor: C.divider }} />
            <Stat icon="ticket" color={C.accent} value={`${home?.voucherCount ?? 0} ưu đãi`} sub="Dùng ngay" onPress={() => router.push('/vouchers')} />
          </View>
        </Card>

        {/* Lưới dịch vụ */}
        <SectionHeader title="Dịch vụ" action="Xem tất cả" onAction={() => router.push('/services')} />
        <View style={[{ flexDirection: 'row', flexWrap: 'wrap', backgroundColor: C.card, borderRadius: 20, paddingVertical: 10 }, shadow(1)]}>
          {data?.services.slice(0, 7).map((s) => (
            <ServiceTile key={s.id} code={s.code} name={s.name} price={s.base_price} onPress={() => router.push(`/service/${s.id}`)} />
          ))}
          <ServiceTile code="GOI" name="Gói tháng" onPress={() => router.push('/packages')} />
        </View>

        {/* Băng-rôn trượt */}
        {home?.banners.length ? (
          <View style={{ marginTop: 20 }}>
            <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onScroll={(e) => setSlide(Math.round(e.nativeEvent.contentOffset.x / bannerW))} scrollEventThrottle={32}>
              {home.banners.map((b) => {
                const st = BANNER_STYLE[b.id] ?? { colors: [b.color, b.color] as const, icon: 'sparkles' as IconName };
                return (
                  <Pressable key={b.id} onPress={() => openBanner(b)} style={{ width: bannerW }}>
                    <LinearGradient colors={st.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ height: 136, borderRadius: 20, padding: 18, flexDirection: 'row', alignItems: 'center', overflow: 'hidden' }}>
                      <View style={{ flex: 1, paddingRight: 8 }}>
                        <Text style={{ color: '#fff', fontSize: F.lg, fontWeight: '800' }}>{b.title}</Text>
                        <Text style={{ color: '#ffffffE0', fontSize: F.sm, marginTop: 4 }}>{b.subtitle}</Text>
                        <View style={{ alignSelf: 'flex-start', marginTop: 12, backgroundColor: '#ffffff2E', borderRadius: 99, paddingHorizontal: 12, paddingVertical: 5 }}>
                          <Text style={{ color: '#fff', fontWeight: '700', fontSize: F.xs }}>Xem ngay</Text>
                        </View>
                      </View>
                      <View style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: '#ffffff26', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon name={st.icon} size={42} color="#fff" />
                      </View>
                    </LinearGradient>
                  </Pressable>
                );
              })}
            </ScrollView>
            <Row style={{ justifyContent: 'center', gap: 6, marginTop: 10 }}>
              {home.banners.map((b, i) => (
                <View key={b.id} style={{ width: i === slide ? 20 : 6, height: 6, borderRadius: 3, backgroundColor: i === slide ? C.primary : C.border }} />
              ))}
            </Row>
          </View>
        ) : null}

        {active.length ? (
          <>
            <SectionHeader title="Đơn đang diễn ra" action="Tất cả" onAction={() => router.push('/customer/bookings')} />
            {active.slice(0, 3).map((b) => (
              <BookingCard key={b.id} b={b} />
            ))}
          </>
        ) : null}

        <SectionHeader title="Tiện ích" />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {[
            { icon: 'repeat', label: 'Đặt lặp lại', to: '/schedule-form', color: '#6D5BD0' },
            { icon: 'people', label: 'Hồ sơ người bệnh', to: '/patients', color: C.primary },
            { icon: 'business', label: 'Doanh nghiệp', to: '/business', color: '#2563EB' },
          ].map((u) => (
            <Card key={u.label} onPress={() => router.push(u.to as any)} style={{ flex: 1, alignItems: 'center', gap: 8, marginBottom: 0, paddingVertical: 18 }}>
              <IconCircle icon={u.icon} color={u.color} size={44} />
              <T size="sm" weight="600" center>
                {u.label}
              </T>
            </Card>
          ))}
        </View>

        <Card onPress={() => router.push('/become-helper')} style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.accentSoft }}>
          <IconCircle icon="hand-left" color={C.accent} size={46} />
          <View style={{ flex: 1 }}>
            <T weight="700">Trở thành người hỗ trợ</T>
            <T size="sm" color={C.muted}>
              Thu nhập linh hoạt, được đào tạo và bảo hiểm.
            </T>
          </View>
          <Icon name="arrow-forward-circle" size={30} color={C.accent} />
        </Card>

        <View style={{ marginTop: 8 }}>
          <Banner kind="warn">{config?.disclaimer}</Banner>
        </View>
      </View>
    </ScrollView>
  );
}

function Stat({ icon, color, value, sub, onPress }: { icon: IconName; color: string; value: string; sub: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 }}>
      <Icon name={icon} size={22} color={color} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: F.md, fontWeight: '700', color: C.text }}>{value}</Text>
        <Text style={{ fontSize: F.xs, color: C.muted }}>{sub}</Text>
      </View>
      <Icon name="chevron-forward" size={16} color={C.subtle} />
    </Pressable>
  );
}

function ServiceTile({ code, name, price, onPress }: { code: string; name: string; price?: number; onPress: () => void }) {
  const tag = SERVICE_TAG[code];
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ width: '25%', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 4 }, pressed && { opacity: 0.6 }]}>
      <View>
        <IconCircle icon={serviceIcon(code)} color={SERVICE_COLOR[code] ?? C.primary} size={54} />
        {tag ? (
          <View style={{ position: 'absolute', top: -7, right: -16, backgroundColor: C.accent, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 1, borderWidth: 1.5, borderColor: '#fff' }}>
            <Text style={{ color: '#fff', fontSize: 9, fontWeight: '800' }}>{tag.toUpperCase()}</Text>
          </View>
        ) : null}
      </View>
      <Text style={{ fontSize: 12.5, textAlign: 'center', marginTop: 7, color: C.text, fontWeight: '500', lineHeight: 17 }} numberOfLines={2}>
        {name}
      </Text>
      {price ? <Text style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>từ {Math.round(price / 1000)}k</Text> : null}
    </Pressable>
  );
}
