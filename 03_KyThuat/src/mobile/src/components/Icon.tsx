import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

export type IconName = ComponentProps<typeof Ionicons>['name'];

/** Biểu tượng vector (Ionicons) — hiển thị đồng nhất trên iOS, Android và Web. */
export function Icon({ name, size = 22, color }: { name: IconName; size?: number; color?: string }) {
  return <Ionicons name={name} size={size} color={color} />;
}

/** Chuỗi là tên biểu tượng (chữ thường, gạch nối) chứ không phải emoji. */
export const isIconName = (s: string): s is IconName => /^[a-z0-9-]+$/.test(s);
