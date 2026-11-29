import { useState } from 'react';
import { Pressable } from 'react-native';
import { Text } from '@/components/Text';
import { router, useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { money } from '@/lib/format';
import { Banner, Button, C, Card, Check, Chips, Field, H, Row, Screen, T, useAction } from '@/components/ui';
import { goBack } from '@/components/ui';

const TAGS = ['Đúng giờ', 'Chu đáo', 'Thạo thủ tục', 'Cập nhật thường xuyên', 'Nhẹ nhàng với người bệnh', 'Trung thực'];
const TIPS = [0, 20000, 50000, 100000];

export default function Review() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [rating, setRating] = useState(5);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [tip, setTip] = useState(0);
  const [favorite, setFavorite] = useState(true);
  const a = useAction();

  const submit = () =>
    a.run(async () => {
      await api(`/bookings/${id}/review`, { body: { rating, tags, comment, tip, favorite } });
      goBack();
    });

  return (
    <Screen footer={<Button title="Gửi đánh giá" onPress={submit} loading={a.busy} />}>
      <Card style={{ alignItems: 'center' }}>
        <T bold>Bạn hài lòng với người hỗ trợ chứ?</T>
        <Row style={{ marginTop: 10 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable key={n} onPress={() => setRating(n)} accessibilityLabel={`${n} sao`}>
              <Text style={{ fontSize: 42, color: n <= rating ? '#E0A100' : C.border }}>★</Text>
            </Pressable>
          ))}
        </Row>
      </Card>
      <H>Điều bạn thích</H>
      <Row style={{ flexWrap: 'wrap', gap: 8 }}>
        {TAGS.map((t) => (
          <Check key={t} checked={tags.includes(t)} onChange={(v) => setTags((p) => (v ? [...p, t] : p.filter((x) => x !== t)))}>
            <T size="sm">{t}</T>
          </Check>
        ))}
      </Row>
      <Field label="Nhận xét (không bắt buộc)" value={comment} onChangeText={setComment} multiline style={{ marginTop: 10 }} />
      <H sub="100% tiền tip được chuyển cho người hỗ trợ">Gửi lời cảm ơn</H>
      <Chips value={tip} onChange={setTip} options={TIPS.map((t) => ({ value: t, label: t ? money(t) : 'Không' }))} />
      <Card style={{ marginTop: 12 }}>
        <Check checked={favorite} onChange={setFavorite}>
          <T size="sm">Thêm vào danh sách yêu thích để đặt lại lần sau</T>
        </Check>
      </Card>
      {rating <= 2 ? <Banner kind="warn">Rất tiếc về trải nghiệm chưa tốt. Bạn có thể gửi khiếu nại để chúng tôi xử lý trong 24 giờ.</Banner> : null}
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
    </Screen>
  );
}
