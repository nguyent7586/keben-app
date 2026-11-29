import { useCallback, useState } from 'react';
import { Pressable, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { api } from '@/lib/api';
import { Icon } from './Icon';
import { Text } from './Text';
import { C } from './ui';

/** Chuông thông báo có chấm đỏ khi có thông báo chưa đọc. */
export function NotificationBell({ color = C.text, onDark }: { color?: string; onDark?: boolean }) {
  const [count, setCount] = useState(0);
  useFocusEffect(
    useCallback(() => {
      const load = () => api<{ count: number }>('/notifications/unread').then((r) => setCount(r.count)).catch(() => {});
      load();
      const t = setInterval(load, 20000);
      return () => clearInterval(t);
    }, []),
  );
  return (
    <Pressable
      onPress={() => router.push('/notifications')}
      accessibilityLabel={`Thông báo${count ? `, ${count} chưa đọc` : ''}`}
      style={{ width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', marginRight: 8, backgroundColor: onDark ? '#ffffff26' : 'transparent' }}
    >
      <Icon name="notifications-outline" size={23} color={color} />
      {count ? (
        <View style={{ position: 'absolute', top: 4, right: 3, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, borderWidth: 2, borderColor: onDark ? C.primary : '#fff' }}>
          <Text style={{ color: '#fff', fontSize: 10, fontWeight: '800' }}>{count > 99 ? '99+' : count}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}
