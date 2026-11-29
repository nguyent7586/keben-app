import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '@/lib/auth';
import { Loading } from '@/components/ui';
import { NotificationBell, tabIcon, tabOptions } from '@/components/tabs';

export default function AdminTabs() {
  const { ready, me } = useAuth();
  if (!ready) return <Loading />;
  if (!me || me.needsConsent || me.user.role !== 'admin') return <Redirect href="/" />;
  return (
    <Tabs screenOptions={{ ...tabOptions, headerRight: () => <NotificationBell /> }}>
      <Tabs.Screen name="dashboard" options={{ title: 'Tổng quan', tabBarIcon: tabIcon('stats-chart') }} />
      <Tabs.Screen name="orders" options={{ title: 'Đơn hàng', tabBarIcon: tabIcon('receipt') }} />
      <Tabs.Screen name="helpers" options={{ title: 'Cộng tác viên', tabBarIcon: tabIcon('people') }} />
      <Tabs.Screen name="applications" options={{ title: 'Tuyển dụng & DN', tabBarIcon: tabIcon('mail-unread') }} />
      <Tabs.Screen name="complaints" options={{ title: 'Khiếu nại', tabBarIcon: tabIcon('chatbubble-ellipses') }} />
      <Tabs.Screen name="account" options={{ title: 'Tài khoản', tabBarIcon: tabIcon('person') }} />
    </Tabs>
  );
}
