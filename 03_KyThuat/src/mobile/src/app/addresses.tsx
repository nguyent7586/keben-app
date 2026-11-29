import { useState } from 'react';
import { View } from 'react-native';
import { api } from '@/lib/api';
import { Banner, Button, C, Card, Chips, Empty, Field, H, Row, Screen, T, confirm, useAction, useLoad } from '@/components/ui';

const LABELS = ['Nhà', 'Nhà bố mẹ', 'Nơi làm việc', 'Bến xe Miền Tây', 'Bến xe Miền Đông', 'Sân bay Tân Sơn Nhất'];

export default function Addresses() {
  const { data, reload } = useLoad(() => api<any[]>('/addresses'));
  const [label, setLabel] = useState('Nhà');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const a = useAction();
  return (
    <Screen>
      <Banner>Lưu địa chỉ hay dùng để chọn nhanh điểm đón khi đặt dịch vụ đưa đón, xuất viện.</Banner>
      {data?.map((x) => (
        <Card key={x.id}>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <T bold>{x.label}</T>
              <T size="sm" color={C.muted}>{x.address}</T>
              {x.note ? <T size="xs" color={C.muted}>{x.note}</T> : null}
            </View>
            <Button title="Xóa" small variant="danger" onPress={async () => { if (await confirm('Xóa địa chỉ?', x.label, 'Xóa')) a.run(async () => { await api(`/addresses/${x.id}`, { method: 'DELETE' }); await reload(); }); }} />
          </Row>
        </Card>
      ))}
      {data && !data.length ? <Empty icon="location" title="Chưa có địa chỉ nào" /> : null}
      <H>Thêm địa chỉ</H>
      <Card>
        <Chips value={label} onChange={setLabel} options={LABELS.map((l) => ({ value: l, label: l }))} />
        <Field label="Tên gợi nhớ" value={label} onChangeText={setLabel} style={{ marginTop: 12 }} />
        <Field label="Địa chỉ" value={address} onChangeText={setAddress} placeholder="Số nhà, đường, phường, quận" />
        <Field label="Ghi chú (không bắt buộc)" value={note} onChangeText={setNote} placeholder="Ví dụ: hẻm nhỏ, xe hơi không vào được" />
        <Button title="Lưu địa chỉ" disabled={!label || !address} loading={a.busy} onPress={() => a.run(async () => { await api('/addresses', { body: { label, address, note } }); setAddress(''); setNote(''); await reload(); })} />
        {a.error ? <Banner kind="error">{a.error}</Banner> : null}
      </Card>
    </Screen>
  );
}
