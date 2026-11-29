import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Logo } from '@/components/Logo';
import { Banner, Button, C, Card, Field, GRADIENT, Icon, Row, T, Text, callPhone, shadow, useAction } from '@/components/ui';

const TRUST = [
  { icon: 'shield-checkmark', label: 'Xác minh lý lịch' },
  { icon: 'school', label: 'Đào tạo bài bản' },
  { icon: 'pricetag', label: 'Giá minh bạch' },
] as const;

export default function Login() {
  const { signIn, config } = useAuth();
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [devCode, setDevCode] = useState<string | null>(null);
  const a = useAction();

  const sendOtp = () =>
    a.run(async () => {
      const r = await api<{ devCode?: string }>('/auth/otp', { body: { phone } });
      setDevCode(r.devCode ?? null);
      setStep('code');
    });

  const verify = () =>
    a.run(async () => {
      const r = await api<{ token: string }>('/auth/verify', { body: { phone, code, name } });
      await signIn(r.token);
      router.replace('/');
    });

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
      <LinearGradient colors={GRADIENT.deep} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ paddingTop: insets.top + 48, paddingBottom: 96, alignItems: 'center', paddingHorizontal: 24 }}>
        <Logo size={76} />
        <Text style={{ color: '#fff', fontSize: 34, fontWeight: '800', marginTop: 14, letterSpacing: 0.3 }}>{config?.appName ?? 'Kề Bên'}</Text>
        <Text style={{ color: '#D6EEEA', fontSize: 16, marginTop: 4, textAlign: 'center' }}>Người đồng hành tin cậy mỗi lần đi viện</Text>
      </LinearGradient>

      <View style={{ paddingHorizontal: 16, marginTop: -64, width: '100%', maxWidth: 480, alignSelf: 'center' }}>
        <Card style={[{ padding: 20, borderRadius: 22 }, shadow(3)]}>
          {step === 'phone' ? (
            <>
              <T size="lg" weight="700" style={{ marginBottom: 4 }}>
                Đăng nhập hoặc đăng ký
              </T>
              <T size="sm" color={C.muted} style={{ marginBottom: 16 }}>
                Nhập số điện thoại, chúng tôi sẽ gửi mã xác thực (OTP).
              </T>
              <Field label="Số điện thoại" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="09xx xxx xxx" autoComplete="tel" />
              <Button title="Nhận mã OTP" icon="arrow-forward" onPress={sendOtp} loading={a.busy} disabled={phone.replace(/\D/g, '').length < 9} />
            </>
          ) : (
            <>
              <T size="lg" weight="700" style={{ marginBottom: 4 }}>
                Nhập mã xác thực
              </T>
              <T size="sm" color={C.muted} style={{ marginBottom: 12 }}>
                Mã đã gửi đến {phone}.{' '}
                <Text style={{ color: C.primary, fontWeight: '700' }} onPress={() => setStep('phone')}>
                  Đổi số
                </Text>
              </T>
              {devCode ? <Banner kind="warn">Môi trường thử nghiệm: mã OTP là {devCode}</Banner> : null}
              <Field label="Mã OTP (6 số)" value={code} onChangeText={setCode} keyboardType="number-pad" maxLength={6} autoComplete="one-time-code" style={{ letterSpacing: 6, fontSize: 20 }} />
              <Field label="Họ tên của bạn (nếu là lần đầu)" value={name} onChangeText={setName} placeholder="Ví dụ: Nguyễn Văn An" />
              <Button title="Đăng nhập" onPress={verify} loading={a.busy} disabled={code.length !== 6} />
              <Button title="Gửi lại mã" variant="ghost" small onPress={sendOtp} style={{ marginTop: 10 }} />
            </>
          )}
          {a.error ? (
            <View style={{ marginTop: 12 }}>
              <Banner kind="error">{a.error}</Banner>
            </View>
          ) : null}
        </Card>

        <Row style={{ justifyContent: 'space-around', marginTop: 8, marginBottom: 16 }}>
          {TRUST.map((t) => (
            <View key={t.label} style={{ alignItems: 'center', gap: 6, flex: 1 }}>
              <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={t.icon} size={20} color={C.primary} />
              </View>
              <T size="xs" weight="600" center>
                {t.label}
              </T>
            </View>
          ))}
        </Row>

        <Button title={`Cần hỗ trợ? Gọi ${config?.hotline ?? 'tổng đài'}`} icon="call-outline" variant="ghost" onPress={() => callPhone(config?.hotline ?? '')} />
        <T size="xs" color={C.muted} center style={{ marginTop: 16, marginBottom: 24 }}>
          {config?.disclaimer}
        </T>
      </View>
    </ScrollView>
  );
}
