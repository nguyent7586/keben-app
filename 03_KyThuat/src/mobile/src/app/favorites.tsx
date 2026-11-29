import { router } from 'expo-router';
import { api } from '@/lib/api';
import type { HelperCard } from '@/lib/types';
import { HelperBox } from '@/components/domain';
import { Banner, Button, Empty, Screen, useLoad } from '@/components/ui';

export default function Favorites() {
  const { data } = useLoad(() => api<HelperCard[]>('/favorites'));
  return (
    <Screen>
      <Banner>Khi đặt dịch vụ, bạn có thể chọn đích danh người hỗ trợ quen — đơn sẽ chỉ gửi cho người đó.</Banner>
      {data?.map((h) => (
        <HelperBox key={h.id} h={h} onPress={() => router.push(`/helper-profile/${h.id}`)} />
      ))}
      {data && !data.length ? (
        <Empty icon="heart" title="Chưa có người hỗ trợ yêu thích" sub="Sau khi đánh giá đơn, chọn 'Thêm vào yêu thích'." action={<Button title="Đặt dịch vụ" onPress={() => router.push('/services')} />} />
      ) : null}
    </Screen>
  );
}
