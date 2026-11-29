import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '@/lib/auth';
import { Loading } from '@/components/ui';
import { tabIcon, tabOptions } from '@/components/tabs';

export default function CustomerTabs() {
  const { ready, me } = useAuth();
  if (!ready) return <Loading />;
  if (!me || me.needsConsent || me.user.role !== 'customer') return <Redirect href="/" />;
  return (
    <Tabs screenOptions={tabOptions}>
      <Tabs.Screen name="home" options={{ title: 'Trang chủ', tabBarIcon: tabIcon('🏠'), headerShown: false }} />
      <Tabs.Screen name="bookings" options={{ title: 'Đơn của tôi', tabBarIcon: tabIcon('📋') }} />
      <Tabs.Screen name="patients" options={{ title: 'Người bệnh', tabBarIcon: tabIcon('👵') }} />
      <Tabs.Screen name="account" options={{ title: 'Tài khoản', tabBarIcon: tabIcon('👤') }} />
    </Tabs>
  );
}
