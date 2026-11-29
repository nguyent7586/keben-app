import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { Badge, Banner, Button, C, Card, Chips, Field, H, Screen, T, notify, useAction, useLoad } from '@/components/ui';
import { goBack } from '@/components/ui';
import { dateTime } from '@/lib/format';

const CATS = [
  { value: 'thai_do', label: 'Thái độ phục vụ' },
  { value: 'tre_gio', label: 'Trễ giờ / không đến' },
  { value: 'chi_phi', label: 'Chi phí, thanh toán' },
  { value: 'an_toan', label: 'An toàn, mất đồ' },
  { value: 'ung_dung', label: 'Lỗi ứng dụng' },
  { value: 'khac', label: 'Khác / Góp ý' },
];
const STATUS: Record<string, string> = { open: 'Đã tiếp nhận', processing: 'Đang xử lý', resolved: 'Đã giải quyết' };

export default function Complaint() {
  const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
  const [category, setCategory] = useState('thai_do');
  const [content, setContent] = useState('');
  const a = useAction();
  const { data, reload } = useLoad(() => api<any[]>('/complaints'));

  const submit = () =>
    a.run(async () => {
      const r = await api<{ message: string }>('/complaints', { body: { bookingId: bookingId ? Number(bookingId) : undefined, category, content } });
      notify('Đã gửi', r.message);
      setContent('');
      await reload();
      if (bookingId) goBack();
    });

  return (
    <Screen>
      <Banner>Chúng tôi xác nhận trong 24 giờ và xử lý trong tối đa 7 ngày làm việc. Trường hợp khẩn cấp, vui lòng gọi tổng đài.</Banner>
      <Card>
        <T size="sm" bold style={{ marginBottom: 6 }}>
          Vấn đề
        </T>
        <Chips value={category} onChange={setCategory} options={CATS} />
        <Field label="Mô tả chi tiết" value={content} onChangeText={setContent} multiline style={{ marginTop: 14 }} maxLength={2000} />
        <Button title="Gửi" onPress={submit} loading={a.busy} disabled={content.trim().length < 10} />
        {a.error ? <Banner kind="error">{a.error}</Banner> : null}
      </Card>
      {data?.length ? (
        <>
          <H>Yêu cầu đã gửi</H>
          {data.map((c) => (
            <Card key={c.id}>
              <Badge label={STATUS[c.status]} color={c.status === 'resolved' ? C.success : C.accent} />
              <T size="sm" style={{ marginTop: 6 }}>
                {c.content}
              </T>
              {c.resolution ? <T size="sm" color={C.success}>Phản hồi: {c.resolution}</T> : null}
              <T size="xs" color={C.muted}>
                {dateTime(c.created_at)}
              </T>
            </Card>
          ))}
        </>
      ) : null}
    </Screen>
  );
}
