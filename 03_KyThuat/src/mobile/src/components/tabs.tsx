import { Icon, type IconName } from './Icon';
import { FONT } from './Text';
import { C, shadow } from './ui';

/** Biểu tượng tab: dạng viền khi không chọn, dạng đặc khi đang chọn. */
export const tabIcon =
  (name: string) =>
  ({ focused, color }: { focused: boolean; color: unknown }) => (
    <Icon name={(focused ? name : `${name}-outline`) as IconName} size={24} color={typeof color === 'string' ? color : C.subtle} />
  );

export const tabOptions = {
  tabBarActiveTintColor: C.primary,
  tabBarInactiveTintColor: C.subtle,
  tabBarLabelStyle: { fontSize: 11.5, lineHeight: 16, fontFamily: FONT['600'], paddingBottom: 2 },
  tabBarStyle: { borderTopWidth: 0, height: 70, paddingTop: 6, paddingBottom: 10, backgroundColor: C.card, ...shadow(3) },
  headerTintColor: C.text,
  headerTitleStyle: { fontFamily: FONT['700'], fontSize: 18 },
  headerShadowVisible: false,
  headerStyle: { backgroundColor: C.card },
  sceneStyle: { backgroundColor: C.bg },
};

export { NotificationBell } from './NotificationBell';
