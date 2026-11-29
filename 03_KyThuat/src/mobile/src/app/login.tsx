import { useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Banner, Button, C, Card, Field, Screen, T, callPhone, useAction } from '@/components/ui';

export default function Login() {
  const { signIn, config } = useAuth();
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
    <Screen>
      <View style={{ alignItems: 'center', marginTop: 32, marginBottom: 24 }}>
        <Text style={{ fontSize: 56 }}>🤝</Text>
        <T size="xxl" bold color={C.primaryDark} center>
          {config?.appName ?? 'Kề Bên'}
        </T>
        <T color={C.muted} center>
          Người đồng hành tin cậy mỗi lần đi viện
        </T>
      </View>

      <Card>
        {step === 'phone' ? (
          <>
            <Field
              label="Số điện thoại"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="09xx xxx xxx"
              autoComplete="tel"
              hint="Chúng tôi sẽ gửi mã xác thực (OTP) qua tin nhắn."
            />
            <Button title="Nhận mã OTP" onPress={sendOtp} loading={a.busy} disabled={phone.replace(/\D/g, '').length < 9} />
          </>
        ) : (
          <>
            <T size="sm" color={C.muted} style={{ marginBottom: 12 }}>
              Mã đã gửi đến {phone}.{' '}
              <Text style={{ color: C.primary, fontWeight: '700' }} onPress={() => setStep('phone')}>
                Đổi số
              </Text>
            </T>
            {devCode ? <Banner kind="warn">Môi trường thử nghiệm: mã OTP là {devCode}</Banner> : null}
            <Field label="Mã OTP (6 số)" value={code} onChangeText={setCode} keyboardType="number-pad" maxLength={6} autoComplete="one-time-code" />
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

      <Button title={`📞 Cần hỗ trợ? Gọi ${config?.hotline ?? 'tổng đài'}`} variant="ghost" onPress={() => callPhone(config?.hotline ?? '')} />
      <T size="xs" color={C.muted} center style={{ marginTop: 16 }}>
        {config?.disclaimer}
      </T>
    </Screen>
  );
}
