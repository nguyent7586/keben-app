import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '@/lib/auth';
import { Loading } from '@/components/ui';
import { NotificationBell, tabIcon, tabOptions } from '@/components/tabs';

export default function CustomerTabs() {
  const { ready, me } = useAuth();
  if (!ready) return <Loading />;
  if (!me || me.needsConsent || me.user.role !== 'customer') return <Redirect href="/" />;
  return (
    <Tabs screenOptions={{ ...tabOptions, headerRight: () => <NotificationBell /> }}>
      <Tabs.Screen name="home" options={{ title: 'Trang chủ', tabBarIcon: tabIcon('home'), headerShown: false }} />
      <Tabs.Screen name="bookings" options={{ title: 'Hoạt động', tabBarIcon: tabIcon('calendar'), headerShown: false }} />
      <Tabs.Screen name="rewards" options={{ title: 'Ưu đãi', tabBarIcon: tabIcon('gift') }} />
      <Tabs.Screen name="account" options={{ title: 'Tài khoản', tabBarIcon: tabIcon('person') }} />
    </Tabs>
  );
}
