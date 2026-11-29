import { useState } from 'react';
import { Text } from '@/components/Text';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Banner, Button, C, Card, Check, Chips, Field, H, Icon, IconCircle, Row, Screen, T, goBack, notify, useAction } from '@/components/ui';

const SIZES = ['< 50', '50–200', '200–1000', '> 1000'];
const NEEDS = ['Phúc lợi cho cha mẹ nhân viên', 'Dịch vụ cho khách hàng bảo hiểm', 'Bệnh nhân phòng khám / du lịch y tế', 'Tài trợ bệnh nhân khó khăn (CSR)'];

export default function Business() {
  const { me } = useAuth();
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState(me?.user.name ?? '');
  const [phone, setPhone] = useState(me?.user.phone ?? '');
  const [email, setEmail] = useState('');
  const [employees, setEmployees] = useState('');
  const [needs, setNeeds] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const a = useAction();

  const submit = () =>
    a.run(async () => {
      const r = await api<{ message: string }>('/business-leads', { body: { company, contactName, phone, email, employees, needs: [...needs, note].filter(Boolean).join('; ') } });
      notify('Đã gửi yêu cầu', r.message);
      goBack();
    });

  return (
    <Screen footer={<Button title="Nhận tư vấn & báo giá" onPress={submit} loading={a.busy} disabled={!company || !contactName || !phone} />}>
      <Card>
        <IconCircle icon="business" color="#2563EB" size={56} />
        <T size="lg" bold>
          Phúc lợi chăm sóc cho doanh nghiệp
        </T>
        {['Nhân viên không phải nghỉ làm khi cha mẹ đi viện', 'Doanh nghiệp chi trả, có hóa đơn VAT', 'Báo cáo sử dụng hằng tháng (không chứa dữ liệu sức khỏe)', 'Báo giá theo quy mô và tần suất'].map((t) => (
          <Row key={t} style={{ marginTop: 6, gap: 8 }}>
            <Icon name="checkmark-circle" size={18} color={C.success} />
            <T size="sm" style={{ flex: 1 }}>
              {t}
            </T>
          </Row>
        ))}
      </Card>
      <H>Thông tin doanh nghiệp</H>
      <Card>
        <Field label="Tên doanh nghiệp" value={company} onChangeText={setCompany} />
        <Field label="Người liên hệ" value={contactName} onChangeText={setContactName} />
        <Field label="Số điện thoại" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Field label="Email công việc" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <T size="sm" bold style={{ marginBottom: 6 }}>
          Quy mô nhân sự
        </T>
        <Chips value={employees} onChange={setEmployees} options={SIZES.map((x) => ({ value: x, label: x }))} />
        <T size="sm" bold style={{ marginTop: 14 }}>
          Nhu cầu
        </T>
        {NEEDS.map((n) => (
          <Check key={n} checked={needs.includes(n)} onChange={(v) => setNeeds((x) => (v ? [...x, n] : x.filter((y) => y !== n)))}>
            <T size="sm">{n}</T>
          </Check>
        ))}
        <Field label="Ghi chú thêm" value={note} onChangeText={setNote} multiline />
      </Card>
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
    </Screen>
  );
}
