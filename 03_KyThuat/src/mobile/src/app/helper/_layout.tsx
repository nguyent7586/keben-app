import { Redirect, Tabs } from 'expo-router';
import { useAuth } from '@/lib/auth';
import { Loading } from '@/components/ui';
import { tabIcon, tabOptions } from '@/components/tabs';

export default function HelperTabs() {
  const { ready, me } = useAuth();
  if (!ready) return <Loading />;
  if (!me || me.needsConsent || me.user.role !== 'helper') return <Redirect href="/" />;
  return (
    <Tabs screenOptions={tabOptions}>
      <Tabs.Screen name="jobs" options={{ title: 'Đơn mới', tabBarIcon: tabIcon('🔔') }} />
      <Tabs.Screen name="my-jobs" options={{ title: 'Việc của tôi', tabBarIcon: tabIcon('🗂️') }} />
      <Tabs.Screen name="earnings" options={{ title: 'Thu nhập', tabBarIcon: tabIcon('💰') }} />
      <Tabs.Screen name="profile" options={{ title: 'Hồ sơ', tabBarIcon: tabIcon('👤') }} />
    </Tabs>
  );
}
