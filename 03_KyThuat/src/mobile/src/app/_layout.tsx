import { Redirect, Stack, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  BeVietnamPro_300Light,
  BeVietnamPro_400Regular,
  BeVietnamPro_500Medium,
  BeVietnamPro_600SemiBold,
  BeVietnamPro_700Bold,
  BeVietnamPro_800ExtraBold,
} from '@expo-google-fonts/be-vietnam-pro';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Platform, View } from 'react-native';
import { Text } from '@/components/Text';
import { AuthProvider, useAuth } from '@/lib/auth';
import { C, FONT, Loading } from '@/components/ui';

const PUBLIC = ['login', 'policy'];

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BeVietnamPro_300Light,
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    BeVietnamPro_600SemiBold,
    BeVietnamPro_700Bold,
    BeVietnamPro_800ExtraBold,
    ...Ionicons.font,
  });
  if (!fontsLoaded && !fontError) return <Loading />;
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <DemoRibbon />
      <Gate />
    </AuthProvider>
  );
}

/** Dải cảnh báo trên cùng khi máy chủ chạy ở chế độ demo. */
function DemoRibbon() {
  const { config } = useAuth();
  if (!config?.demo) return null;
  return (
    <View style={{ backgroundColor: C.warn, paddingVertical: 4, paddingHorizontal: 12, paddingTop: Platform.OS === 'web' ? 4 : 36 }}>
      <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600', textAlign: 'center' }}>Bản demo thử nghiệm · Không nhập thông tin sức khỏe, số điện thoại thật</Text>
    </View>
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
          headerTintColor: C.text,
          headerTitleStyle: { fontFamily: FONT['700'], fontSize: 18 },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: C.card },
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
        <Stack.Screen name="patients" options={{ title: 'Hồ sơ người bệnh' }} />
        <Stack.Screen name="notifications" options={{ title: 'Thông báo' }} />
        <Stack.Screen name="services" options={{ title: 'Tất cả dịch vụ' }} />
        <Stack.Screen name="history" options={{ title: 'Lịch sử' }} />
        <Stack.Screen name="profile" options={{ title: 'Hồ sơ cá nhân' }} />
        <Stack.Screen name="addresses" options={{ title: 'Địa chỉ đã lưu' }} />
        <Stack.Screen name="transactions" options={{ title: 'Lịch sử giao dịch' }} />
        <Stack.Screen name="vouchers" options={{ title: 'Ưu đãi của tôi' }} />
        <Stack.Screen name="favorites" options={{ title: 'Người hỗ trợ yêu thích' }} />
        <Stack.Screen name="blocked" options={{ title: 'Danh sách chặn' }} />
        <Stack.Screen name="packages" options={{ title: 'Gói tháng' }} />
        <Stack.Screen name="schedule-form" options={{ title: 'Tạo lịch lặp lại' }} />
        <Stack.Screen name="become-helper" options={{ title: 'Trở thành người hỗ trợ' }} />
        <Stack.Screen name="business" options={{ title: 'Tài khoản doanh nghiệp' }} />
        <Stack.Screen name="standing" options={{ title: 'Điểm uy tín & hạng' }} />
        <Stack.Screen name="standings" options={{ title: 'Xếp hạng CTV & thưởng' }} />
      </Stack>
  );
}
