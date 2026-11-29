import { Redirect } from 'expo-router';
import { useAuth } from '@/lib/auth';
import { Loading } from '@/components/ui';

export default function Index() {
  const { ready, me } = useAuth();
  if (!ready) return <Loading />;
  if (!me) return <Redirect href="/login" />;
  if (me.needsConsent) return <Redirect href="/consent" />;
  if (me.user.role === 'helper') return <Redirect href="/helper/jobs" />;
  if (me.user.role === 'admin') return <Redirect href="/admin/dashboard" />;
  return <Redirect href="/customer/home" />;
}
