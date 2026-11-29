import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '@/lib/auth';
import { Loading } from '@/components/ui';
import { NotificationBell, tabIcon, tabOptions } from '@/components/tabs';

export default function HelperTabs() {
  const { ready, me } = useAuth();
  if (!ready) return <Loading />;
  if (!me || me.needsConsent || me.user.role !== 'helper') return <Redirect href="/" />;
  return (
    <Tabs screenOptions={{ ...tabOptions, headerRight: () => <NotificationBell /> }}>
      <Tabs.Screen name="jobs" options={{ title: 'Đơn mới', tabBarIcon: tabIcon('flash') }} />
      <Tabs.Screen name="my-jobs" options={{ title: 'Việc của tôi', tabBarIcon: tabIcon('briefcase') }} />
      <Tabs.Screen name="earnings" options={{ title: 'Thu nhập', tabBarIcon: tabIcon('wallet') }} />
      <Tabs.Screen name="profile" options={{ title: 'Hồ sơ', tabBarIcon: tabIcon('person') }} />
    </Tabs>
  );
}
