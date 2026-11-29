import { useState } from 'react';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Banner, Button, C, Card, Check, Screen, T, useAction } from '@/components/ui';

export default function Consent() {
  const { refresh, config } = useAuth();
  const [terms, setTerms] = useState(false);
  const [data, setData] = useState(false);
  const [health, setHealth] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const a = useAction();

  const submit = () =>
    a.run(async () => {
      await api('/me/consents', { body: { terms, data_processing: data, health_data: health, marketing } });
      await refresh();
      router.replace('/');
    });

  return (
    <Screen
      footer={<Button title="Tiếp tục" onPress={submit} loading={a.busy} disabled={!terms || !data} />}
    >
      <Banner>{config?.disclaimer}</Banner>
      <Card>
        <T size="sm" color={C.muted} style={{ marginBottom: 8 }}>
          Bắt buộc
        </T>
        <Check checked={terms} onChange={setTerms}>
          <T size="sm">
            Tôi đồng ý với <T size="sm" bold color={C.primary} style={{}}>Điều khoản sử dụng</T> và chính sách hủy, hoàn tiền.
          </T>
        </Check>
        <Check checked={data} onChange={setData}>
          <T size="sm">
            Tôi đồng ý cho xử lý dữ liệu cá nhân (họ tên, số điện thoại, thông tin đơn hàng) để cung cấp dịch vụ, theo Chính sách bảo vệ dữ liệu cá nhân.
          </T>
        </Check>
        <T size="sm" color={C.muted} style={{ marginTop: 12, marginBottom: 8 }}>
          Không bắt buộc — có thể thay đổi trong mục Tài khoản
        </T>
        <Check checked={health} onChange={setHealth}>
          <T size="sm">
            Đồng ý xử lý <T size="sm" bold>dữ liệu sức khỏe</T> (khả năng đi lại, lưu ý chăm sóc) để người hỗ trợ phục vụ an toàn. Chỉ người hỗ trợ đang phụ trách đơn được xem.
          </T>
        </Check>
        <Check checked={marketing} onChange={setMarketing}>
          <T size="sm">Nhận thông tin ưu đãi qua tin nhắn/Zalo.</T>
        </Check>
      </Card>
      <Button title="Đọc toàn văn chính sách" variant="ghost" small onPress={() => router.push('/policy')} />
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
    </Screen>
  );
}
