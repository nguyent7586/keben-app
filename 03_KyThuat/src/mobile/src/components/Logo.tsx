import { View } from 'react-native';
import { Icon } from './Icon';
import { C } from './ui';

/**
 * Biểu trưng tạm thời: trái tim xanh ngọc (sự quan tâm, tin cậy) trong vòng tròn cam ấm (vòng tay đồng hành).
 * Không dùng dấu chữ thập để tránh hiểu nhầm là dịch vụ y tế.
 * Sẽ thay bằng logo chính thức khi chốt tên & nhận diện thương hiệu.
 */
export function Logo({ size = 64 }: { size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: size * 0.06,
        borderColor: C.accent,
      }}
    >
      <Icon name="heart" size={size * 0.48} color={C.primary} />
    </View>
  );
}
