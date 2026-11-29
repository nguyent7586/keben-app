import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { MOBILITY, PAYMENT, WEEKDAYS, timeLabel } from '@/lib/format';
import type { Hospital, Patient, Service } from '@/lib/types';
import { Banner, Button, C, Card, Chips, Field, H, Loading, Row, Screen, T, notify, useAction, useLoad } from '@/components/ui';

const TIMES = Array.from({ length: 30 }, (_, i) => timeLabel(5 + Math.floor(i / 2), (i % 2) * 30));

export default function ScheduleForm() {
  const { data } = useLoad(async () => {
    const [services, hospitals, patients, packages] = await Promise.all([
      api<Service[]>('/services'),
      api<Hospital[]>('/hospitals'),
      api<Patient[]>('/patients'),
      api<{ mine: any[] }>('/packages'),
    ]);
    return { services, hospitals, patients, packages: packages.mine.filter((p) => p.usable) };
  });
  const [serviceId, setServiceId] = useState<number | null>(null);
  const [hospitalId, setHospitalId] = useState<number | null>(null);
  const [patientId, setPatientId] = useState<number | null>(null);
  const [days, setDays] = useState<number[]>([]);
  const [time, setTime] = useState('07:00');
  const [hours, setHours] = useState(4);
  const [meetingPoint, setMeetingPoint] = useState('');
  const [payment, setPayment] = useState('cash');
  const [pkgId, setPkgId] = useState<number>(0);
  const a = useAction();

  useEffect(() => {
    if (data && !serviceId) setServiceId(data.services.find((s) => s.code === 'TAI_KHAM')?.id ?? data.services[0]?.id ?? null);
    if (data?.patients.length && !patientId) setPatientId(data.patients[0].id);
  }, [data, serviceId, patientId]);

  if (!data) return <Loading />;
  const service = data.services.find((s) => s.id === serviceId);
  const pkgs = data.packages.filter((p) => p.service_id === serviceId);
  const toggle = (d: number) => setDays((x) => (x.includes(d) ? x.filter((y) => y !== d) : [...x, d].sort()));

  const submit = () =>
    a.run(async () => {
      const r = await api<{ created: number; errors: string[] }>('/schedules', {
        body: { serviceId, hospitalId, patientId, weekdays: days, time, hours, meetingPoint, paymentMethod: payment, userPackageId: pkgId || undefined },
      });
      notify('Đã tạo lịch lặp lại', `Đã tạo ${r.created} đơn cho 14 ngày tới. Hệ thống sẽ tự tạo tiếp các đơn sau.`);
      router.replace('/customer/bookings');
    });

  return (
    <Screen footer={<Button title="Tạo lịch" onPress={submit} loading={a.busy} disabled={!serviceId || !hospitalId || !patientId || !days.length} />}>
      <Banner>Hệ thống tự tạo đơn cho 14 ngày tới và ưu tiên giữ cùng người hỗ trợ. Bạn có thể tạm dừng bất cứ lúc nào.</Banner>
      <H>Dịch vụ</H>
      <Chips value={serviceId} onChange={(v) => { setServiceId(v); setPkgId(0); }} options={data.services.map((s) => ({ value: s.id, label: s.name }))} />
      <H>Bệnh viện</H>
      <Chips value={hospitalId} onChange={setHospitalId} options={data.hospitals.map((h) => ({ value: h.id, label: h.short_name }))} />
      <H>Người bệnh</H>
      {data.patients.length ? (
        <Chips value={patientId} onChange={setPatientId} options={data.patients.map((p) => ({ value: p.id, label: p.name, sub: MOBILITY[p.mobility] }))} />
      ) : (
        <Button title="+ Thêm hồ sơ người bệnh" variant="ghost" onPress={() => router.push('/patient-form')} />
      )}
      <H>Lặp lại vào</H>
      <Row style={{ flexWrap: 'wrap', gap: 8 }}>
        {[1, 2, 3, 4, 5, 6, 0].map((d) => (
          <Button key={d} title={WEEKDAYS[d]} small variant={days.includes(d) ? 'primary' : 'ghost'} onPress={() => toggle(d)} style={{ minWidth: 52 }} />
        ))}
      </Row>
      <H>Giờ bắt đầu</H>
      <Chips wrap={false} value={time} onChange={setTime} options={TIMES.map((t) => ({ value: t, label: t }))} />
      <Card style={{ marginTop: 12 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <T bold>Thời lượng mỗi lần</T>
          <Row>
            <Button title="−" small variant="secondary" disabled={hours <= (service?.base_hours ?? 1)} onPress={() => setHours((h) => h - 1)} />
            <T size="lg" bold style={{ minWidth: 64, textAlign: 'center' }}>
              {hours} giờ
            </T>
            <Button title="+" small variant="secondary" onPress={() => setHours((h) => Math.min(24, h + 1))} />
          </Row>
        </Row>
      </Card>
      <Field label="Điểm hẹn" value={meetingPoint} onChangeText={setMeetingPoint} placeholder="Ví dụ: Khu chạy thận, tầng 3" />
      {pkgs.length ? (
        <>
          <T size="sm" bold style={{ marginBottom: 6 }}>
            Dùng gói tháng
          </T>
          <Chips value={pkgId} onChange={setPkgId} options={[{ value: 0, label: 'Không dùng gói' }, ...pkgs.map((p) => ({ value: p.id, label: p.name, sub: `còn ${p.sessions_left} lượt` }))]} />
        </>
      ) : null}
      <H>Thanh toán mỗi lần</H>
      <Chips value={payment} onChange={setPayment} options={['cash', 'bank_qr', 'ewallet'].map((m) => ({ value: m, label: PAYMENT[m] }))} />
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
      <T size="xs" color={C.muted} style={{ marginTop: 12 }}>
        Giá mỗi đơn tính theo bảng giá tại thời điểm tạo đơn (gồm phụ phí nếu có).
      </T>
    </Screen>
  );
}
