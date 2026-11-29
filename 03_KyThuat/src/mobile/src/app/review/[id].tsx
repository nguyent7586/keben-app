import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/components/Text';
import { useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { money } from '@/lib/format';
import { Banner, Button, C, Card, Check, Chips, Field, H, Row, Screen, T, useAction } from '@/components/ui';
import { goBack } from '@/components/ui';

const STAR_TEXT = ['', 'Rất không hài lòng', 'Chưa hài lòng', 'Tạm được', 'Hài lòng', 'Rất hài lòng'];

/** 4 câu "Có / Chưa" — dễ trả lời, dùng để chấm điểm uy tín (chính sách đánh giá CTV). */
const QUESTIONS: { key: 'onTime' | 'polite' | 'careful' | 'informed'; text: string; tag: string }[] = [
  { key: 'onTime', text: 'Người hỗ trợ đến đúng giờ?', tag: 'Đúng giờ' },
  { key: 'polite', text: 'Người hỗ trợ lễ phép, nhẹ nhàng?', tag: 'Nhẹ nhàng với người bệnh' },
  { key: 'careful', text: 'Người hỗ trợ chăm sóc cẩn thận, an toàn?', tag: 'Chu đáo' },
  { key: 'informed', text: 'Người nhà được báo tin đầy đủ?', tag: 'Cập nhật thường xuyên' },
];
const LOW_REASONS = [
  { value: 'helper', label: 'Do người hỗ trợ' },
  { value: 'hospital', label: 'Do bệnh viện đông, chờ lâu' },
  { value: 'other', label: 'Lý do khác' },
];
const TIPS = [0, 20000, 50000, 100000];

export default function Review() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [rating, setRating] = useState(5);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [extraMoney, setExtraMoney] = useState<boolean | null>(null);
  const [lowReason, setLowReason] = useState<string | null>(null);
  const [comment, setComment] = useState('');
  const [tip, setTip] = useState(0);
  const [favorite, setFavorite] = useState(true);
  const a = useAction();

  const low = rating <= 3;
  const submit = () =>
    a.run(async () => {
      if (low && !lowReason) throw new Error('Vui lòng cho biết vì sao bạn chưa hài lòng');
      const tags = QUESTIONS.filter((q) => checks[q.key] === true).map((q) => q.tag);
      await api(`/bookings/${id}/review`, {
        body: { rating, checks, extraMoney: extraMoney === true, lowReason: low ? lowReason : null, tags, comment, tip, favorite },
      });
      goBack();
    });

  return (
    <Screen footer={<Button title="Gửi đánh giá" onPress={submit} loading={a.busy} />}>
      <Card style={{ alignItems: 'center' }}>
        <T bold>Bạn hài lòng với người hỗ trợ chứ?</T>
        <Row style={{ marginTop: 10 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable key={n} onPress={() => setRating(n)} accessibilityLabel={`${n} sao: ${STAR_TEXT[n]}`}>
              <Text style={{ fontSize: 42, color: n <= rating ? '#E0A100' : C.border }}>★</Text>
            </Pressable>
          ))}
        </Row>
        <T bold color={C.primaryDark}>
          {STAR_TEXT[rating]}
        </T>
      </Card>

      {low ? (
        <>
          <H>Vì sao bạn chưa hài lòng?</H>
          <Chips value={lowReason} onChange={setLowReason} options={LOW_REASONS} />
        </>
      ) : null}

      <H sub="Bấm Có hoặc Chưa — mất khoảng 10 giây">Vài câu hỏi nhanh</H>
      {QUESTIONS.map((q) => (
        <Card key={q.key} style={{ paddingVertical: 12 }}>
          <T size="sm" style={{ marginBottom: 8 }}>
            {q.text}
          </T>
          <Chips
            value={checks[q.key] === undefined ? null : checks[q.key] ? 'yes' : 'no'}
            onChange={(v) => setChecks((p) => ({ ...p, [q.key]: v === 'yes' }))}
            options={[
              { value: 'yes', label: 'Có' },
              { value: 'no', label: 'Chưa' },
            ]}
          />
        </Card>
      ))}

      <Card style={{ borderWidth: 1, borderColor: C.warnSoft, backgroundColor: '#FFFCF5' }}>
        <T size="sm" bold style={{ marginBottom: 8 }}>
          Có ai đòi thêm tiền ngoài phiếu tính tiền không?
        </T>
        <Chips
          value={extraMoney === null ? null : extraMoney ? 'yes' : 'no'}
          onChange={(v) => setExtraMoney(v === 'yes')}
          options={[
            { value: 'no', label: 'Không' },
            { value: 'yes', label: 'Có' },
          ]}
        />
        {extraMoney ? (
          <View style={{ marginTop: 10 }}>
            <Banner kind="warn">Cảm ơn bạn đã báo. Bộ phận chăm sóc khách hàng sẽ liên hệ xác minh trong 24 giờ.</Banner>
          </View>
        ) : null}
      </Card>

      <Field label="Lời nhắn (không bắt buộc)" value={comment} onChangeText={setComment} multiline style={{ marginTop: 10 }} placeholder="Lời khen hoặc góp ý của bạn" />
      <H sub="Tự nguyện · 100% chuyển cho người hỗ trợ · không ảnh hưởng điểm đánh giá">Gửi lời cảm ơn</H>
      <Chips value={tip} onChange={setTip} options={TIPS.map((t) => ({ value: t, label: t ? money(t) : 'Không' }))} />
      <Card style={{ marginTop: 12 }}>
        <Check checked={favorite} onChange={setFavorite}>
          <T size="sm">Lần sau tôi muốn chọn lại người hỗ trợ này</T>
        </Check>
      </Card>
      {rating <= 2 ? <Banner kind="warn">Rất tiếc về trải nghiệm chưa tốt. Bạn có thể gửi khiếu nại để chúng tôi xử lý trong 24 giờ.</Banner> : null}
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
    </Screen>
  );
}
