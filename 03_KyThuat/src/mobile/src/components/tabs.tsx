import { Text } from 'react-native';
import { C } from './ui';

export const tabIcon =
  (emoji: string) =>
  ({ focused }: { focused: boolean }) => <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.55 }}>{emoji}</Text>;

export const tabOptions = {
  tabBarActiveTintColor: C.primary,
  tabBarLabelStyle: { fontSize: 12, fontWeight: '600' as const },
  headerTintColor: C.primaryDark,
  headerTitleStyle: { fontWeight: '700' as const },
  sceneStyle: { backgroundColor: C.bg },
};
