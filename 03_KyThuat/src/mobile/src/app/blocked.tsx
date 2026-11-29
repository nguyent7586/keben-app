import { View } from 'react-native';
import { api } from '@/lib/api';
import type { HelperCard } from '@/lib/types';
import { HelperBox } from '@/components/domain';
import { Banner, Button, C, Empty, Screen, T, confirm, useAction, useLoad } from '@/components/ui';

export default function Blocked() {
  const { data, reload } = useLoad(() => api<(HelperCard & { reason: string })[]>('/blocks'));
  const a = useAction();
  return (
    <Screen>
      <Banner>Người hỗ trợ trong danh sách này sẽ không thấy và không nhận được đơn của bạn. Nếu có sự cố an toàn, vui lòng gửi khiếu nại để chúng tôi xử lý.</Banner>
      {data?.map((h) => (
        <View key={h.id} style={{ marginBottom: 8 }}>
          <HelperBox h={h} />
          <Button
            title={`Bỏ chặn ${h.name}`}
            variant="ghost"
            small
            onPress={async () => {
              if (await confirm('Bỏ chặn?', h.name, 'Bỏ chặn')) a.run(async () => { await api(`/blocks/${h.id}`, { method: 'DELETE' }); await reload(); });
            }}
          />
        </View>
      ))}
      {data && !data.length ? <Empty icon="ban" title="Danh sách chặn trống" sub="Bạn có thể chặn người hỗ trợ trong trang chi tiết đơn." /> : null}
      {a.error ? <T color={C.danger}>{a.error}</T> : null}
    </Screen>
  );
}
