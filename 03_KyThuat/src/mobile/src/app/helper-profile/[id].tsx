import { useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import type { HelperCard } from '@/lib/types';
import { HelperBox, Stars } from '@/components/domain';
import { Button, C, Card, H, Loading, Screen, T, notify, useAction, useLoad } from '@/components/ui';
import { dateTime } from '@/lib/format';

type Profile = HelperCard & { reviews: { rating: number; tags: string[]; comment: string; admin_reply?: string | null; created_at: string }[] };

export default function HelperProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { me } = useAuth();
  const { data } = useLoad(() => api<Profile>(`/helpers/${id}`), [id]);
  const a = useAction();
  if (!data) return <Loading />;
  return (
    <Screen>
      <HelperBox h={data} />
      {data.bio ? (
        <Card>
          <T size="sm">{data.bio}</T>
        </Card>
      ) : null}
      {me?.user.role === 'customer' ? (
        <Button
          title="Thêm vào yêu thích" icon="heart-outline"
          variant="secondary"
          loading={a.busy}
          onPress={() =>
            a.run(async () => {
              await api(`/favorites/${data.id}`, { body: {} });
              notify('Đã thêm vào danh sách yêu thích');
            })
          }
        />
      ) : null}
      <H>Đánh giá gần đây</H>
      {data.reviews.length ? (
        data.reviews.map((r, i) => (
          <Card key={i}>
            <Stars value={r.rating} size={15} />
            {r.tags.length ? <T size="sm">{r.tags.join(' · ')}</T> : null}
            {r.comment ? <T size="sm">“{r.comment}”</T> : null}
            {r.admin_reply ? (
              <T size="sm" color={C.primaryDark}>
                ↳ Phản hồi: {r.admin_reply}
              </T>
            ) : null}
            <T size="xs" color={C.muted}>
              {dateTime(r.created_at)}
            </T>
          </Card>
        ))
      ) : (
        <T size="sm" color={C.muted}>
          Chưa có đánh giá.
        </T>
      )}
    </Screen>
  );
}
