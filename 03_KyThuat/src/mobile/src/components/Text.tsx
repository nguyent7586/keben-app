import { StyleSheet, Text as RNText, type TextProps } from 'react-native';

/** Font Be Vietnam Pro theo độ đậm (mỗi độ đậm là một tệp font riêng). */
export const FONT: Record<string, string> = {
  '300': 'BeVietnamPro_300Light',
  '400': 'BeVietnamPro_400Regular',
  normal: 'BeVietnamPro_400Regular',
  '500': 'BeVietnamPro_500Medium',
  '600': 'BeVietnamPro_600SemiBold',
  '700': 'BeVietnamPro_700Bold',
  bold: 'BeVietnamPro_700Bold',
  '800': 'BeVietnamPro_800ExtraBold',
  '900': 'BeVietnamPro_800ExtraBold',
};

/** Thay cho Text của React Native: tự chọn đúng tệp font theo fontWeight. */
export function Text({ style, ...props }: TextProps) {
  const flat = StyleSheet.flatten(style) ?? {};
  const family = flat.fontFamily ?? FONT[String(flat.fontWeight ?? '400')] ?? FONT['400'];
  return <RNText {...props} style={[style, { fontFamily: family, fontWeight: undefined }]} />;
}
