import { useState } from 'react';
import { View } from 'react-native';
import { Text } from '@/components/Text';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Banner, Button, C, Card, Chips, Field, H, Icon, IconCircle, Row, Screen, T, goBack, notify, useAction } from '@/components/ui';

const STEPS = ['Đăng ký', 'Nộp lý lịch tư pháp & khám sức khỏe', 'Phỏng vấn', 'Đào tạo 7 module', 'Sát hạch & đi kèm 2–3 đơn', 'Ký hợp đồng, nhận đồng phục'];
const AREAS = ['Quận 1, 3', 'Quận 5, 10', 'Bình Thạnh', 'Tân Bình', 'Khác'];
const TIMES = ['Toàn thời gian', 'Buổi sáng', 'Buổi chiều', 'Ca đêm', 'Cuối tuần'];

export default function BecomeHelper() {
  const { me } = useAuth();
  const [name, setName] = useState(me?.user.name ?? '');
  const [phone, setPhone] = useState(me?.user.phone ?? '');
  const [birthYear, setBirthYear] = useState('');
  const [area, setArea] = useState('');
  const [availability, setAvailability] = useState('Toàn thời gian');
  const [experience, setExperience] = useState('');
  const a = useAction();

  const submit = () =>
    a.run(async () => {
      const r = await api<{ message: string }>('/helper-applications', { body: { name, phone, birthYear: birthYear ? Number(birthYear) : undefined, area, availability, experience } });
      notify('Đã gửi hồ sơ', r.message);
      goBack();
    });

  return (
    <Screen footer={<Button title="Gửi hồ sơ ứng tuyển" onPress={submit} loading={a.busy} disabled={!name || !phone || !area} />}>
      <Card style={{ backgroundColor: '#FFF6EE', borderColor: '#F6DCC7' }}>
        <IconCircle icon="hand-left" color={C.accent} size={56} />
        <T size="lg" bold>
          Đồng hành cùng người bệnh, thu nhập ổn định
        </T>
        {['Thu nhập 75–80% giá trị đơn + 100% tiền tip', 'Chủ động giờ làm, gần nơi ở', 'Đào tạo miễn phí, có bảo hiểm tai nạn', 'Thăng hạng: Tập sự → Chính thức → Cấp cao → Trưởng nhóm'].map((t) => (
          <Row key={t} style={{ marginTop: 6, gap: 8 }}>
            <Icon name="checkmark-circle" size={18} color={C.success} />
            <T size="sm" style={{ flex: 1 }}>
              {t}
            </T>
          </Row>
        ))}
      </Card>
      <H>Quy trình tuyển chọn</H>
      <Card>
        {STEPS.map((s, i) => (
          <Row key={s} style={{ marginBottom: 8 }}>
            <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontWeight: '800' }}>{i + 1}</Text>
            </View>
            <T size="sm">{s}</T>
          </Row>
        ))}
      </Card>
      <H>Thông tin ứng tuyển</H>
      <Card>
        <Field label="Họ và tên" value={name} onChangeText={setName} />
        <Field label="Số điện thoại" value={phone} onChangeText={setPhone} keyboardType="phone-pad" hint="Nếu số này đã dùng để đặt dịch vụ, hãy dùng số khác cho tài khoản cộng tác viên." />
        <Field label="Năm sinh" value={birthYear} onChangeText={setBirthYear} keyboardType="number-pad" maxLength={4} hint="Từ 18 tuổi trở lên." />
        <T size="sm" bold style={{ marginBottom: 6 }}>
          Khu vực mong muốn
        </T>
        <Chips value={area} onChange={setArea} options={AREAS.map((x) => ({ value: x, label: x }))} />
        <T size="sm" bold style={{ marginTop: 14, marginBottom: 6 }}>
          Thời gian có thể làm
        </T>
        <Chips value={availability} onChange={setAvailability} options={TIMES.map((x) => ({ value: x, label: x }))} />
        <Field label="Kinh nghiệm (không bắt buộc)" value={experience} onChangeText={setExperience} multiline style={{ marginTop: 14 }} placeholder="Ví dụ: từng chăm người nhà nằm viện, sinh viên điều dưỡng…" />
      </Card>
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
      <T size="xs" color={C.muted}>
        Thông tin chỉ dùng cho mục đích tuyển dụng.
      </T>
    </Screen>
  );
}
