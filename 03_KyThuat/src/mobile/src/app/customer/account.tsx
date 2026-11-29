import { router } from 'expo-router';
import { api } from '@/lib/api';
import type { HelperCard } from '@/lib/types';
import { AccountScreen } from '@/components/AccountScreen';
import { HelperBox } from '@/components/domain';
import { H, T, C, useLoad } from '@/components/ui';

export default function CustomerAccount() {
  const { data } = useLoad(() => api<HelperCard[]>('/favorites'));
  return (
    <AccountScreen>
      <H sub="Chọn lại người quen khi đặt đơn mới">Người hỗ trợ yêu thích</H>
      {data?.length ? (
        data.map((h) => <HelperBox key={h.id} h={h} onPress={() => router.push(`/helper-profile/${h.id}`)} />)
      ) : (
        <T size="sm" color={C.muted} style={{ marginBottom: 12 }}>
          Sau mỗi đơn, bạn có thể thêm người hỗ trợ vào danh sách yêu thích.
        </T>
      )}
    </AccountScreen>
  );
}
