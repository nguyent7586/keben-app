import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Text, FONT } from './Text';
import { Icon, isIconName, type IconName } from './Icon';

export { Text, FONT } from './Text';
export { Icon, type IconName } from './Icon';

/** Quay lại màn trước; nếu mở trực tiếp bằng đường dẫn (không có lịch sử) thì về trang chính. */
export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

/**
 * Bảng màu thương hiệu "Kề Bên" (xem 06_Marketing/06_NhanDienThuongHieu).
 * - Xanh ngọc đậm: tin cậy, an toàn, gần với y tế nhưng không lạnh lùng.
 * - Cam đào ấm: sự quan tâm, đồng hành, tình người — dùng cho điểm nhấn.
 * - Nền trắng ngà ấm, chữ xanh than: dễ đọc, dịu mắt cho người lớn tuổi.
 */
export const C = {
  primary: '#0F766E',
  primaryDark: '#134E4A',
  primaryLight: '#14B8A6',
  primarySoft: '#E6F4F1',
  primaryTint: '#CDEBE5',
  accent: '#EE7F55',
  accentDark: '#C9603A',
  accentSoft: '#FDEEE7',
  bg: '#F6F7F5',
  card: '#FFFFFF',
  text: '#1C2B33',
  muted: '#64748B',
  subtle: '#94A3B8',
  border: '#E2E8EC',
  divider: '#EEF2F4',
  danger: '#DC4C4C',
  dangerSoft: '#FDEDED',
  warn: '#B7791F',
  warnSoft: '#FFF7E6',
  success: '#16A34A',
  successSoft: '#E8F6EE',
  info: '#2563EB',
};

/** Dải chuyển màu cho đầu trang và băng-rôn. */
export const GRADIENT = {
  brand: ['#0F766E', '#0D9488'] as const,
  warm: ['#EE7F55', '#F4A261'] as const,
  deep: ['#134E4A', '#0F766E'] as const,
};

export const F = { xs: 12.5, sm: 14.5, md: 16.5, lg: 19, xl: 23, xxl: 28 };

export const shadow = (level: 1 | 2 | 3 = 1): ViewStyle =>
  Platform.select({
    web: { boxShadow: ['0 1px 3px rgba(16,42,51,0.06)', '0 4px 14px rgba(16,42,51,0.08)', '0 10px 30px rgba(16,42,51,0.14)'][level - 1] } as any,
    default: { shadowColor: '#102A33', shadowOpacity: [0.06, 0.09, 0.15][level - 1], shadowRadius: [3, 10, 20][level - 1], shadowOffset: { width: 0, height: [1, 4, 8][level - 1] }, elevation: level * 2 },
  }) as ViewStyle;

export function Screen({
  children,
  onRefresh,
  refreshing = false,
  footer,
}: {
  children: ReactNode;
  onRefresh?: () => void;
  refreshing?: boolean;
  footer?: ReactNode;
}) {
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        contentContainerStyle={s.screen}
        keyboardShouldPersistTaps="handled"
        refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={C.primary} /> : undefined}
      >
        <View style={s.inner}>{children}</View>
      </ScrollView>
      {footer ? (
        <View style={[s.footer, shadow(3)]}>
          <View style={s.inner}>{footer}</View>
        </View>
      ) : null}
    </View>
  );
}

export function Card({ children, style, onPress }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  if (onPress)
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [s.card, shadow(1), pressed && { transform: [{ scale: 0.99 }], opacity: 0.92 }, style]} accessibilityRole="button">
        {children}
      </Pressable>
    );
  return <View style={[s.card, shadow(1), style]}>{children}</View>;
}

export function T({
  children,
  size = 'md',
  bold,
  weight,
  color,
  center,
  style,
  numberOfLines,
}: {
  children: ReactNode;
  size?: keyof typeof F;
  bold?: boolean;
  weight?: '400' | '500' | '600' | '700' | '800';
  color?: string;
  center?: boolean;
  style?: any;
  numberOfLines?: number;
}) {
  const w = weight ?? (bold ? '700' : '400');
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[{ fontSize: F[size], color: color ?? C.text, fontWeight: w, textAlign: center ? 'center' : 'left', lineHeight: F[size] * 1.45 }, style]}
    >
      {children}
    </Text>
  );
}

export function H({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <View style={{ marginTop: 14, marginBottom: 10 }}>
      <T size="lg" weight="700">
        {children}
      </T>
      {sub ? (
        <T size="sm" color={C.muted}>
          {sub}
        </T>
      ) : null}
    </View>
  );
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled,
  loading,
  small,
  icon,
  style,
}: {
  title: string;
  onPress: () => void | Promise<void>;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'accent';
  disabled?: boolean;
  loading?: boolean;
  small?: boolean;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
}) {
  const bg = { primary: C.primary, accent: C.accent, secondary: C.primarySoft, danger: C.dangerSoft, ghost: C.card }[variant];
  const fg = { primary: '#fff', accent: '#fff', secondary: C.primaryDark, danger: C.danger, ghost: C.primary }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        small && s.btnSmall,
        { backgroundColor: bg, opacity: disabled ? 0.45 : pressed ? 0.85 : 1 },
        variant === 'ghost' && { borderWidth: 1, borderColor: C.border },
        (variant === 'primary' || variant === 'accent') && !disabled && shadow(1),
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {icon ? <Icon name={icon} size={small ? 16 : 19} color={fg} /> : null}
          <Text style={{ color: fg, fontSize: small ? F.sm : F.md, fontWeight: '600' }}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

export function Field({ label, hint, ...props }: TextInputProps & { label: string; hint?: string }) {
  const [focus, setFocus] = useState(false);
  return (
    <View style={{ marginBottom: 14 }}>
      <T size="sm" weight="600" style={{ marginBottom: 6 }}>
        {label}
      </T>
      <TextInput
        placeholderTextColor={C.subtle}
        {...props}
        onFocus={(e) => {
          setFocus(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocus(false);
          props.onBlur?.(e);
        }}
        style={[s.input, focus && { borderColor: C.primary, backgroundColor: '#fff' }, props.multiline && { minHeight: 88, textAlignVertical: 'top' }, props.style]}
      />
      {hint ? (
        <T size="xs" color={C.muted} style={{ marginTop: 4 }}>
          {hint}
        </T>
      ) : null}
    </View>
  );
}

export function Chips<V extends string | number>({
  options,
  value,
  onChange,
  wrap = true,
}: {
  options: { value: V; label: string; sub?: string }[];
  value: V | null | undefined;
  onChange: (v: V) => void;
  wrap?: boolean;
}) {
  const content = options.map((o) => {
    const active = o.value === value;
    return (
      <Pressable
        key={String(o.value)}
        onPress={() => onChange(o.value)}
        accessibilityRole="radio"
        accessibilityState={{ selected: active }}
        style={[s.chip, active && s.chipActive]}
      >
        <Text style={{ color: active ? C.primaryDark : C.text, fontSize: F.sm, fontWeight: active ? '700' : '500' }}>{o.label}</Text>
        {o.sub ? <Text style={{ color: active ? C.primary : C.muted, fontSize: F.xs }}>{o.sub}</Text> : null}
      </Pressable>
    );
  });
  if (!wrap)
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 4 }}>
        {content}
      </ScrollView>
    );
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{content}</View>;
}

export function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingVertical: 8 }}
    >
      <View style={[s.box, checked && { backgroundColor: C.primary, borderColor: C.primary }]}>{checked ? <Icon name="checkmark" size={17} color="#fff" /> : null}</View>
      <View style={{ flex: 1 }}>{children}</View>
    </Pressable>
  );
}

export function Badge({ label, color = C.primary, icon }: { label: string; color?: string; icon?: IconName }) {
  return (
    <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: color + '17', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 4 }}>
      {icon ? <Icon name={icon} size={13} color={color} /> : null}
      <Text style={{ color, fontSize: F.xs, fontWeight: '600' }}>{label}</Text>
    </View>
  );
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>{children}</View>;
}

export function Banner({ kind = 'info', children }: { kind?: 'info' | 'warn' | 'error'; children: ReactNode }) {
  const bg = { info: C.primarySoft, warn: C.warnSoft, error: C.dangerSoft }[kind];
  const fg = { info: C.primaryDark, warn: '#7A5410', error: C.danger }[kind];
  const icon: IconName = { info: 'information-circle', warn: 'shield-checkmark', error: 'alert-circle' }[kind] as IconName;
  return (
    <View style={{ backgroundColor: bg, borderRadius: 14, padding: 12, marginBottom: 12, flexDirection: 'row', gap: 10 }}>
      <Icon name={icon} size={20} color={fg} />
      <Text style={{ color: fg, fontSize: F.sm, lineHeight: F.sm * 1.5, flex: 1 }}>{children}</Text>
    </View>
  );
}

export function Empty({ icon, title, sub, action }: { icon: string; title: string; sub?: string; action?: ReactNode }) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 36, gap: 8 }}>
      <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: C.primarySoft, alignItems: 'center', justifyContent: 'center', marginBottom: 6 }}>
        {isIconName(icon) ? <Icon name={icon} size={44} color={C.primary} /> : <Text style={{ fontSize: 44 }}>{icon}</Text>}
      </View>
      <T weight="700" center>
        {title}
      </T>
      {sub ? (
        <T size="sm" color={C.muted} center style={{ maxWidth: 320 }}>
          {sub}
        </T>
      ) : null}
      {action ? <View style={{ marginTop: 12, alignSelf: 'stretch' }}>{action}</View> : null}
    </View>
  );
}

export function Loading() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40, backgroundColor: C.bg }}>
      <ActivityIndicator size="large" color={C.primary} />
    </View>
  );
}

export function Divider() {
  return <View style={{ height: 1, backgroundColor: C.divider, marginVertical: 12 }} />;
}

export function callPhone(phone: string) {
  Linking.openURL(`tel:${phone.replace(/\s/g, '')}`).catch(() => notify('Không gọi được', `Vui lòng gọi số ${phone}`));
}

export function notify(title: string, message?: string) {
  if (Platform.OS === 'web') globalThis.alert?.(message ? `${title}\n\n${message}` : title);
  else Alert.alert(title, message);
}

export function confirm(title: string, message: string, okText = 'Đồng ý'): Promise<boolean> {
  if (Platform.OS === 'web') return Promise.resolve(globalThis.confirm?.(`${title}\n\n${message}`) ?? false);
  return new Promise((resolve) =>
    Alert.alert(title, message, [
      { text: 'Không', style: 'cancel', onPress: () => resolve(false) },
      { text: okText, style: 'destructive', onPress: () => resolve(true) },
    ]),
  );
}

/** Tải dữ liệu, tải lại khi màn hình được mở lại và (tuỳ chọn) tự cập nhật định kỳ. */
export function useLoad<T>(loader: () => Promise<T>, deps: unknown[] = [], pollMs?: number) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  const reload = useCallback(async (silent = true) => {
    if (!silent) setRefreshing(true);
    try {
      setData(await loaderRef.current());
      setError(null);
    } catch (e: any) {
      setError(e?.message ?? 'Đã có lỗi xảy ra');
    } finally {
      setRefreshing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useFocusEffect(
    useCallback(() => {
      reload();
      if (!pollMs) return;
      const t = setInterval(reload, pollMs);
      return () => clearInterval(t);
    }, [reload, pollMs]),
  );

  return { data, setData, error, refreshing, reload, refresh: () => reload(false) };
}

export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = useCallback(async <R,>(fn: () => Promise<R>): Promise<R | undefined> => {
    setBusy(true);
    setError(null);
    try {
      return await fn();
    } catch (e: any) {
      setError(e?.message ?? 'Đã có lỗi xảy ra');
      return undefined;
    } finally {
      setBusy(false);
    }
  }, []);
  useEffect(() => () => setBusy(false), []);
  return { busy, error, setError, run };
}

/** Biểu tượng tròn có nền màu nhạt (lưới dịch vụ, menu). Nhận tên Ionicons hoặc emoji. */
export function IconCircle({ icon, color = C.primary, size = 52 }: { icon: string; color?: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.32, backgroundColor: color + '17', alignItems: 'center', justifyContent: 'center' }}>
      {isIconName(icon) ? <Icon name={icon} size={size * 0.48} color={color} /> : <Text style={{ fontSize: size * 0.48 }}>{icon}</Text>}
    </View>
  );
}

/** Dòng menu kiểu danh sách cài đặt: biểu tượng · nhãn · giá trị · mũi tên. */
export function MenuRow({
  icon,
  label,
  value,
  onPress,
  badge,
  danger,
  last,
  color,
}: {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  badge?: string | number;
  danger?: boolean;
  last?: boolean;
  color?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, borderBottomWidth: last ? 0 : 1, borderBottomColor: C.divider },
        pressed && { opacity: 0.6 },
      ]}
    >
      <IconCircle icon={icon} size={38} color={danger ? C.danger : color ?? C.primary} />
      <Text style={{ flex: 1, fontSize: F.md, color: danger ? C.danger : C.text, fontWeight: '500' }}>{label}</Text>
      {badge != null && badge !== 0 ? (
        <View style={{ backgroundColor: C.accent, borderRadius: 99, minWidth: 22, paddingHorizontal: 7, paddingVertical: 2, alignItems: 'center' }}>
          <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{badge}</Text>
        </View>
      ) : null}
      {value ? <Text style={{ fontSize: F.sm, color: C.muted }}>{value}</Text> : null}
      <Icon name="chevron-forward" size={18} color={C.subtle} />
    </Pressable>
  );
}

/** Tab ngang có gạch chân (như "Chờ làm · Lặp lại · Gói tháng"). */
export function SegTabs<V extends string>({ tabs, value, onChange }: { tabs: { value: V; label: string; count?: number }[]; value: V; onChange: (v: V) => void }) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: C.card, borderBottomWidth: 1, borderBottomColor: C.divider }}>
      {tabs.map((t) => {
        const active = t.value === value;
        return (
          <Pressable key={t.value} onPress={() => onChange(t.value)} style={{ flex: 1, alignItems: 'center', paddingVertical: 14 }} accessibilityRole="tab" accessibilityState={{ selected: active }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={{ fontSize: F.md, fontWeight: active ? '700' : '500', color: active ? C.primary : C.muted }}>{t.label}</Text>
              {t.count ? (
                <View style={{ backgroundColor: active ? C.primary : C.border, borderRadius: 99, paddingHorizontal: 7, minWidth: 20, alignItems: 'center' }}>
                  <Text style={{ color: active ? '#fff' : C.muted, fontSize: 12, fontWeight: '700' }}>{t.count}</Text>
                </View>
              ) : null}
            </View>
            <View style={{ position: 'absolute', bottom: -1, left: '20%', right: '20%', height: 3, borderRadius: 3, backgroundColor: active ? C.primary : 'transparent' }} />
          </Pressable>
        );
      })}
    </View>
  );
}

/** Tiêu đề mục có liên kết "Xem tất cả". */
export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 22, marginBottom: 12 }}>
      <T size="lg" weight="700">
        {title}
      </T>
      {action ? (
        <Pressable onPress={onAction} style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
          <Text style={{ color: C.primary, fontWeight: '600', fontSize: F.sm }}>{action}</Text>
          <Icon name="chevron-forward" size={15} color={C.primary} />
        </Pressable>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  screen: { padding: 16, paddingBottom: 40 },
  inner: { width: '100%', maxWidth: 720, alignSelf: 'center' },
  footer: { padding: 12, paddingBottom: 16, backgroundColor: C.card, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  card: { backgroundColor: C.card, borderRadius: 18, padding: 16, marginBottom: 12 },
  btn: { minHeight: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  btnSmall: { minHeight: 40, borderRadius: 11, paddingHorizontal: 14 },
  input: { borderWidth: 1.5, borderColor: C.border, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 12, fontSize: F.md, backgroundColor: '#FAFBFB', color: C.text, fontFamily: FONT['400'] },
  chip: { borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 9, backgroundColor: '#fff', minHeight: 44, justifyContent: 'center' },
  chipActive: { backgroundColor: C.primarySoft, borderColor: C.primary },
  box: { width: 26, height: 26, borderRadius: 8, borderWidth: 2, borderColor: C.border, alignItems: 'center', justifyContent: 'center', marginTop: 1, backgroundColor: '#fff' },
});
