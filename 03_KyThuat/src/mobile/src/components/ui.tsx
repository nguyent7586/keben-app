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
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';

/** Quay lại màn trước; nếu mở trực tiếp bằng đường dẫn (không có lịch sử) thì về trang chính. */
export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

export const C = {
  primary: '#0B6E6E',
  primaryDark: '#084F4F',
  primarySoft: '#E3F2F1',
  accent: '#E8833A',
  bg: '#F5F7F7',
  card: '#FFFFFF',
  text: '#1A2526',
  muted: '#5B6B6D',
  border: '#D5DEDF',
  danger: '#B3261E',
  dangerSoft: '#FDECEA',
  warnSoft: '#FFF6E0',
  success: '#1B7F4B',
};

export const F = { xs: 13, sm: 15, md: 17, lg: 20, xl: 24, xxl: 28 };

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
        refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} /> : undefined}
      >
        <View style={s.inner}>{children}</View>
      </ScrollView>
      {footer ? (
        <View style={s.footer}>
          <View style={s.inner}>{footer}</View>
        </View>
      ) : null}
    </View>
  );
}

export function Card({ children, style, onPress }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  if (onPress)
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [s.card, pressed && { opacity: 0.85 }, style]} accessibilityRole="button">
        {children}
      </Pressable>
    );
  return <View style={[s.card, style]}>{children}</View>;
}

export function T({
  children,
  size = 'md',
  bold,
  color,
  center,
  style,
  numberOfLines,
}: {
  children: ReactNode;
  size?: keyof typeof F;
  bold?: boolean;
  color?: string;
  center?: boolean;
  style?: any;
  numberOfLines?: number;
}) {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[{ fontSize: F[size], color: color ?? C.text, fontWeight: bold ? '700' : '400', textAlign: center ? 'center' : 'left', lineHeight: F[size] * 1.4 }, style]}
    >
      {children}
    </Text>
  );
}

export function H({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <View style={{ marginTop: 8, marginBottom: 10 }}>
      <T size="lg" bold>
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
  style,
}: {
  title: string;
  onPress: () => void | Promise<void>;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const bg = { primary: C.primary, secondary: C.primarySoft, danger: C.dangerSoft, ghost: 'transparent' }[variant];
  const fg = { primary: '#fff', secondary: C.primaryDark, danger: C.danger, ghost: C.primary }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        small && s.btnSmall,
        { backgroundColor: bg, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 },
        variant === 'ghost' && { borderWidth: 1, borderColor: C.border },
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={fg} /> : <Text style={{ color: fg, fontSize: small ? F.sm : F.md, fontWeight: '700' }}>{title}</Text>}
    </Pressable>
  );
}

export function Field({ label, hint, ...props }: TextInputProps & { label: string; hint?: string }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <T size="sm" bold style={{ marginBottom: 6 }}>
        {label}
      </T>
      <TextInput placeholderTextColor="#8A9799" {...props} style={[s.input, props.multiline && { minHeight: 84, textAlignVertical: 'top' }, props.style]} />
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
        <Text style={{ color: active ? '#fff' : C.text, fontSize: F.sm, fontWeight: active ? '700' : '500' }}>{o.label}</Text>
        {o.sub ? <Text style={{ color: active ? '#E0F0EF' : C.muted, fontSize: F.xs }}>{o.sub}</Text> : null}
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
      <View style={[s.box, checked && { backgroundColor: C.primary, borderColor: C.primary }]}>
        {checked ? <Text style={{ color: '#fff', fontWeight: '900' }}>✓</Text> : null}
      </View>
      <View style={{ flex: 1 }}>{children}</View>
    </Pressable>
  );
}

export function Badge({ label, color = C.primary }: { label: string; color?: string }) {
  return (
    <View style={{ alignSelf: 'flex-start', backgroundColor: color + '1A', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3 }}>
      <Text style={{ color, fontSize: F.xs, fontWeight: '700' }}>{label}</Text>
    </View>
  );
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>{children}</View>;
}

export function Banner({ kind = 'info', children }: { kind?: 'info' | 'warn' | 'error'; children: ReactNode }) {
  const bg = { info: C.primarySoft, warn: C.warnSoft, error: C.dangerSoft }[kind];
  const fg = { info: C.primaryDark, warn: '#6B4E00', error: C.danger }[kind];
  return (
    <View style={{ backgroundColor: bg, borderRadius: 12, padding: 12, marginBottom: 12 }}>
      <Text style={{ color: fg, fontSize: F.sm, lineHeight: F.sm * 1.45 }}>{children}</Text>
    </View>
  );
}

export function Empty({ icon, title, sub, action }: { icon: string; title: string; sub?: string; action?: ReactNode }) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 40, gap: 6 }}>
      <Text style={{ fontSize: 44 }}>{icon}</Text>
      <T bold center>
        {title}
      </T>
      {sub ? (
        <T size="sm" color={C.muted} center>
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
  return <View style={{ height: 1, backgroundColor: C.border, marginVertical: 12 }} />;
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

const s = StyleSheet.create({
  screen: { padding: 16, paddingBottom: 40 },
  inner: { width: '100%', maxWidth: 720, alignSelf: 'center' },
  footer: { padding: 12, paddingBottom: 16, backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.border },
  card: { backgroundColor: C.card, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E4EBEB' },
  btn: { minHeight: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  btnSmall: { minHeight: 40, borderRadius: 10, paddingHorizontal: 14 },
  input: { borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: F.md, backgroundColor: '#fff', color: C.text },
  chip: { borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: '#fff', minHeight: 44, justifyContent: 'center' },
  chipActive: { backgroundColor: C.primary, borderColor: C.primary },
  box: { width: 26, height: 26, borderRadius: 7, borderWidth: 2, borderColor: C.border, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
});
