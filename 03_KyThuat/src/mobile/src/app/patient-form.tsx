import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { MOBILITY, RELATION } from '@/lib/format';
import type { Patient } from '@/lib/types';
import { Banner, Button, C, Card, Check, Chips, Field, H, Screen, T, confirm, useAction } from '@/components/ui';
import { goBack } from '@/components/ui';

export default function PatientForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { me } = useAuth();
  const [f, setF] = useState({ name: '', relation: 'ban_than', birthYear: '', gender: '', phone: '', mobility: 'tu_di', careNotes: '', patientConsent: false });
  const set = (k: keyof typeof f) => (v: any) => setF((p) => ({ ...p, [k]: v }));
  const a = useAction();
  const healthOk = !!me?.consents.health_data;

  useEffect(() => {
    if (!id) return;
    api<Patient[]>('/patients').then((list) => {
      const p = list.find((x) => String(x.id) === id);
      if (p)
        setF({
          name: p.name,
          relation: p.relation,
          birthYear: p.birth_year ? String(p.birth_year) : '',
          gender: p.gender ?? '',
          phone: p.phone ?? '',
          mobility: p.mobility,
          careNotes: p.care_notes,
          patientConsent: !!p.patient_consent,
        });
    });
  }, [id]);

  const save = () =>
    a.run(async () => {
      const body = { ...f, birthYear: f.birthYear ? Number(f.birthYear) : null, gender: f.gender || null };
      if (id) await api(`/patients/${id}`, { method: 'PATCH', body });
      else await api('/patients', { body });
      goBack();
    });

  const remove = async () => {
    if (!(await confirm('Xóa hồ sơ?', `Xóa hồ sơ của ${f.name}?`, 'Xóa'))) return;
    await a.run(async () => {
      await api(`/patients/${id}`, { method: 'DELETE' });
      goBack();
    });
  };

  return (
    <Screen footer={<Button title="Lưu hồ sơ" onPress={save} loading={a.busy} disabled={!f.name.trim() || (f.relation !== 'ban_than' && !f.patientConsent)} />}>
      <Card>
        <T size="sm" bold style={{ marginBottom: 6 }}>
          Người bệnh là
        </T>
        <Chips value={f.relation} onChange={set('relation')} options={Object.entries(RELATION).map(([value, label]) => ({ value, label }))} />
        <Field label="Họ và tên người bệnh" value={f.name} onChangeText={set('name')} style={{ marginTop: 14 }} />
        <Field label="Năm sinh" value={f.birthYear} onChangeText={set('birthYear')} keyboardType="number-pad" maxLength={4} />
        <T size="sm" bold style={{ marginBottom: 6 }}>
          Giới tính
        </T>
        <Chips
          value={f.gender}
          onChange={set('gender')}
          options={[
            { value: 'nam', label: 'Nam' },
            { value: 'nu', label: 'Nữ' },
            { value: 'khac', label: 'Khác' },
          ]}
        />
        <Field label="Số điện thoại người bệnh (nếu có)" value={f.phone} onChangeText={set('phone')} keyboardType="phone-pad" style={{ marginTop: 14 }} />
      </Card>

      <H>Khả năng đi lại</H>
      <Chips value={f.mobility} onChange={set('mobility')} options={Object.entries(MOBILITY).map(([value, label]) => ({ value, label }))} />

      <H sub="Ví dụ: dị ứng, tiểu đường cần ăn đúng giờ, nghe kém… (không cần ghi chẩn đoán)">Lưu ý chăm sóc</H>
      {healthOk ? (
        <Field label="Ghi chú cho người hỗ trợ" value={f.careNotes} onChangeText={set('careNotes')} multiline maxLength={500} />
      ) : (
        <Banner kind="warn">Để lưu lưu ý chăm sóc, vui lòng bật "Xử lý dữ liệu sức khỏe" trong Tài khoản → Quyền riêng tư.</Banner>
      )}

      {f.relation !== 'ban_than' ? (
        <Card>
          <Check checked={f.patientConsent} onChange={set('patientConsent')}>
            <T size="sm">
              Tôi xác nhận người bệnh (hoặc người đại diện hợp pháp) <T size="sm" bold>đã đồng ý</T> sử dụng dịch vụ và cho phép cung cấp các thông tin trên.
            </T>
          </Check>
        </Card>
      ) : null}

      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
      {id ? <Button title="Xóa hồ sơ" variant="danger" small onPress={remove} /> : null}
      <T size="xs" color={C.muted} style={{ marginTop: 10 }}>
        Chúng tôi chỉ dùng thông tin này để phục vụ đơn của bạn.
      </T>
    </Screen>
  );
}
