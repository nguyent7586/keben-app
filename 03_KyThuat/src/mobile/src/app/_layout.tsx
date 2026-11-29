import { Redirect, Stack, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from '@/lib/auth';
import { C, Loading } from '@/components/ui';

const PUBLIC = ['login', 'policy'];

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Gate />
    </AuthProvider>
  );
}

/** Chờ khôi phục phiên đăng nhập trước khi hiển thị màn hình; chặn truy cập khi chưa đăng nhập. */
function Gate() {
  const { ready, me } = useAuth();
  const segments = useSegments();
  if (!ready) return <Loading />;
  const first = segments[0] ?? '';
  if (!me && first && !PUBLIC.includes(first)) return <Redirect href="/login" />;
  if (me?.needsConsent && first && !['consent', 'policy'].includes(first)) return <Redirect href="/consent" />;
  return (
      <Stack
        screenOptions={{
          headerTintColor: C.primaryDark,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: C.bg },
          headerBackTitle: 'Quay lại',
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="consent" options={{ title: 'Điều khoản & quyền riêng tư', headerBackVisible: false }} />
        <Stack.Screen name="customer" options={{ headerShown: false }} />
        <Stack.Screen name="helper" options={{ headerShown: false }} />
        <Stack.Screen name="admin" options={{ headerShown: false }} />
        <Stack.Screen name="service/[id]" options={{ title: 'Chi tiết dịch vụ' }} />
        <Stack.Screen name="book/[serviceId]" options={{ title: 'Đặt người hỗ trợ' }} />
        <Stack.Screen name="patient-form" options={{ title: 'Hồ sơ người bệnh' }} />
        <Stack.Screen name="booking/[id]" options={{ title: 'Chi tiết đơn' }} />
        <Stack.Screen name="chat/[id]" options={{ title: 'Nhắn tin' }} />
        <Stack.Screen name="review/[id]" options={{ title: 'Đánh giá' }} />
        <Stack.Screen name="helper-profile/[id]" options={{ title: 'Người hỗ trợ' }} />
        <Stack.Screen name="complaint" options={{ title: 'Khiếu nại & góp ý' }} />
        <Stack.Screen name="policy" options={{ title: 'Chính sách' }} />
      </Stack>
  );
}
