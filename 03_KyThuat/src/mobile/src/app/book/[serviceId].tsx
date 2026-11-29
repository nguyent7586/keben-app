import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { Text } from '@/components/Text';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { MOBILITY, PAYMENT, RELATION, SERVICE_COLOR, dayLabel, money, serviceIcon, timeLabel } from '@/lib/format';
import type { Booking, HelperCard, Hospital, Patient, Quote, Service } from '@/lib/types';
import { PriceBox } from '@/components/domain';
import { Banner, Button, C, Card, Chips, Field, H, IconCircle, Loading, Row, Screen, T, useAction, useLoad } from '@/components/ui';

const TIMES = Array.from({ length: 36 }, (_, i) => ({ h: 5 + Math.floor(i / 2), m: (i % 2) * 30 })); // 05:00–22:30

export default function Book() {
  const params = useLocalSearchParams<{ serviceId: string; hospitalId?: string; patientId?: string; hours?: string; meetingPoint?: string; helperId?: string; packageId?: string }>();
  const { serviceId } = params;
  const { data } = useLoad(async () => {
    const [services, hospitals, patients, favorites, addresses, vouchers, packages] = await Promise.all([
      api<Service[]>('/services'),
      api<Hospital[]>('/hospitals'),
      api<Patient[]>('/patients'),
      api<HelperCard[]>('/favorites'),
      api<{ id: number; label: string; address: string }[]>('/addresses'),
      api<{ personal: any[]; public: any[] }>('/vouchers'),
      api<{ mine: any[] }>('/packages'),
    ]);
    return {
      services,
      hospitals,
      patients,
      favorites,
      addresses,
      vouchers: [...vouchers.personal, ...vouchers.public].filter((v) => v.usable),
      packages: packages.mine.filter((p) => p.usable && String(p.service_id) === serviceId),
    };
  }, [serviceId]);
  const service = data?.services.find((s) => String(s.id) === serviceId);

  const [hospitalId, setHospitalId] = useState<number | null>(params.hospitalId ? Number(params.hospitalId) : null);
  const [patientId, setPatientId] = useState<number | null>(params.patientId ? Number(params.patientId) : null);
  const [packageId, setPackageId] = useState<number>(params.packageId ? Number(params.packageId) : 0);
  const [dayIdx, setDayIdx] = useState(1);
  const [time, setTime] = useState<string | null>('07:00');
  const [hours, setHours] = useState(params.hours ? Number(params.hours) : 0);
  const [meetingPoint, setMeetingPoint] = useState(params.meetingPoint ?? '');
  const [notes, setNotes] = useState('');
  const [promo, setPromo] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [payment, setPayment] = useState('cash');
  const [helperPref, setHelperPref] = useState<number>(params.helperId ? Number(params.helperId) : 0);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteErr, setQuoteErr] = useState<string | null>(null);
  const a = useAction();

  useEffect(() => {
    if (service && !hours) setHours(service.base_hours);
  }, [service, hours]);
  useEffect(() => {
    if (data?.patients.length && !patientId) setPatientId(data.patients[0].id);
  }, [data, patientId]);

  const days = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() + i);
        return d;
      }),
    [],
  );
  const startAt = useMemo(() => {
    if (!time) return null;
    const [h, m] = time.split(':').map(Number);
    const d = new Date(days[dayIdx]);
    d.setHours(h, m, 0, 0);
    return d;
  }, [days, dayIdx, time]);
  const minStart = Date.now() + 60 * 60 * 1000;
  const timeOptions = TIMES.filter(({ h, m }) => {
    const d = new Date(days[dayIdx]);
    d.setHours(h, m, 0, 0);
    return d.getTime() >= minStart;
  }).map(({ h, m }) => ({ value: timeLabel(h, m), label: timeLabel(h, m) }));

  useEffect(() => {
    if (!service || !startAt || !hours) return;
    const t = setTimeout(() => {
      api<Quote>('/quote', { body: { serviceId: service.id, startAt: startAt.toISOString(), hours, promoCode: appliedPromo || undefined, userPackageId: packageId || undefined } })
        .then((q) => {
          setQuote(q);
          setQuoteErr(null);
        })
        .catch((e) => {
          setQuote(null);
          setQuoteErr(e.message);
        });
    }, 250);
    return () => clearTimeout(t);
  }, [service, startAt, hours, appliedPromo, packageId]);

  if (!data) return <Loading />;
  if (!service) return <Banner kind="error">Không tìm thấy dịch vụ</Banner>;
  const patient = data.patients.find((p) => p.id === patientId);
  const timeValid = !!time && timeOptions.some((o) => o.value === time);
  const ready = hospitalId && patient && timeValid && quote;

  const submit = () =>
    a.run(async () => {
      const b = await api<Booking>('/bookings', {
        body: {
          serviceId: service.id,
          hospitalId,
          patientId,
          startAt: startAt!.toISOString(),
          hours,
          meetingPoint,
          notes,
          promoCode: appliedPromo || undefined,
          paymentMethod: payment,
          preferredHelperId: helperPref || undefined,
          userPackageId: packageId || undefined,
        },
      });
      router.replace(`/booking/${b.id}`);
    });

  return (
    <Screen
      footer={
        <Row>
          <View style={{ flex: 1 }}>
            <T size="xs" color={C.muted}>
              Tổng tạm tính
            </T>
            <T size="lg" bold color={C.primaryDark}>
              {quote ? money(quote.total) : '—'}
            </T>
          </View>
          <Button title="Xác nhận đặt" onPress={submit} loading={a.busy} disabled={!ready} style={{ flex: 1.3 }} />
        </Row>
      }
    >
      <Stack.Screen options={{ title: service.name }} />
      <Card style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
        <IconCircle icon={serviceIcon(service.code)} color={SERVICE_COLOR[service.code]} size={48} />
        <View style={{ flex: 1 }}>
          <T bold>{service.name}</T>
          <T size="sm" color={C.muted}>
            {money(service.base_price)} cho {service.base_hours} giờ · thêm {money(service.extra_hour_price)}/giờ
          </T>
        </View>
      </Card>

      <H>1. Bệnh viện</H>
      <Chips value={hospitalId} onChange={setHospitalId} options={data.hospitals.map((h) => ({ value: h.id, label: h.short_name, sub: h.district }))} />

      <H>2. Người bệnh</H>
      {data.patients.length ? (
        <Chips
          value={patientId}
          onChange={setPatientId}
          options={data.patients.map((p) => ({ value: p.id, label: p.name, sub: `${RELATION[p.relation] ?? ''} · ${MOBILITY[p.mobility]}` }))}
        />
      ) : null}
      <Button title="+ Thêm hồ sơ người bệnh" variant="ghost" small onPress={() => router.push('/patient-form')} style={{ marginTop: 8 }} />
      {patient && patient.relation !== 'ban_than' && !patient.patient_consent ? (
        <Banner kind="warn">Hồ sơ này chưa xác nhận người bệnh đồng ý. Vui lòng mở hồ sơ và xác nhận trước khi đặt hộ.</Banner>
      ) : null}

      <H>3. Thời gian</H>
      <Chips wrap={false} value={dayIdx} onChange={setDayIdx} options={days.map((d, i) => ({ value: i, label: dayLabel(d) }))} />
      <View style={{ height: 10 }} />
      {timeOptions.length ? (
        <Chips wrap={false} value={time} onChange={setTime} options={timeOptions} />
      ) : (
        <T size="sm" color={C.muted}>
          Đã hết khung giờ trong ngày, vui lòng chọn ngày khác.
        </T>
      )}
      <Card style={{ marginTop: 12 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <View>
            <T bold>Thời lượng</T>
            <T size="sm" color={C.muted}>
              Tối thiểu {service.base_hours} giờ
            </T>
          </View>
          <Row>
            <Button title="−" small variant="secondary" disabled={hours <= service.base_hours} onPress={() => setHours((h) => h - 1)} />
            <T size="lg" bold style={{ minWidth: 64, textAlign: 'center' }}>
              {hours} giờ
            </T>
            <Button title="+" small variant="secondary" disabled={hours >= 24} onPress={() => setHours((h) => h + 1)} />
          </Row>
        </Row>
      </Card>

      <H>4. Thông tin thêm</H>
      {data.addresses.length ? (
        <View style={{ marginBottom: 8 }}>
          <T size="sm" bold style={{ marginBottom: 6 }}>
            Địa chỉ đã lưu
          </T>
          <Chips
            wrap={false}
            value={meetingPoint}
            onChange={setMeetingPoint}
            options={data.addresses.map((x) => ({ value: `${x.label}: ${x.address}`, label: x.label, sub: x.address }))}
          />
        </View>
      ) : null}
      <Field label="Điểm hẹn / điểm đón" value={meetingPoint} onChangeText={setMeetingPoint} placeholder="Ví dụ: Cổng số 1, khu khám dịch vụ" />
      <Button title="+ Quản lý địa chỉ đã lưu" variant="ghost" small onPress={() => router.push('/addresses')} style={{ marginBottom: 14 }} />
      <Field label="Ghi chú cho người hỗ trợ" value={notes} onChangeText={setNotes} placeholder="Ví dụ: mang theo sổ khám, đã đặt lịch khám qua tổng đài" multiline />

      {data.favorites.length || helperPref ? (
        <>
          <T size="sm" bold style={{ marginBottom: 6 }}>
            Người hỗ trợ
          </T>
          <Chips
            value={helperPref}
            onChange={setHelperPref}
            options={[
              { value: 0, label: 'Bất kỳ ai phù hợp' },
              ...(params.helperId && !data.favorites.some((h) => String(h.id) === params.helperId)
                ? [{ value: Number(params.helperId), label: 'Người hỗ trợ lần trước' }]
                : []),
              ...data.favorites.map((h) => ({ value: h.id, label: `${h.name} (yêu thích)` })),
            ]}
          />
          <T size="xs" color={C.muted} style={{ marginTop: 4, marginBottom: 12 }}>
            Khi chọn người quen, đơn chỉ gửi cho người đó.
          </T>
        </>
      ) : null}

      {data.packages.length ? (
        <>
          <H>Dùng gói tháng</H>
          <Chips
            value={packageId}
            onChange={setPackageId}
            options={[{ value: 0, label: 'Không dùng gói' }, ...data.packages.map((p) => ({ value: p.id, label: p.name, sub: `còn ${p.sessions_left} lượt` }))]}
          />
        </>
      ) : null}

      <H>5. Thanh toán</H>
      <Chips value={payment} onChange={setPayment} options={Object.entries(PAYMENT).filter(([k]) => k !== 'company').map(([value, label]) => ({ value, label }))} />
      <Row style={{ marginTop: 14, alignItems: 'flex-end' }}>
        <View style={{ flex: 1 }}>
          <Field label="Mã ưu đãi" value={promo} onChangeText={(v) => setPromo(v.toUpperCase())} placeholder="Ví dụ: CHAOBAN" autoCapitalize="characters" />
        </View>
        <Button
          title={appliedPromo && appliedPromo === promo ? 'Bỏ mã' : 'Áp dụng'}
          variant="secondary"
          small
          style={{ marginBottom: 16 }}
          onPress={() => setAppliedPromo(appliedPromo && appliedPromo === promo ? '' : promo.trim())}
        />
      </Row>

      {data.vouchers.length ? (
        <>
          <T size="sm" bold style={{ marginBottom: 6 }}>
            Ưu đãi của bạn
          </T>
          <Chips
            wrap={false}
            value={appliedPromo}
            onChange={(code) => {
              setPromo(code);
              setAppliedPromo(code === appliedPromo ? '' : code);
            }}
            options={data.vouchers.map((v) => ({ value: v.code, label: v.code, sub: `-${v.percent}% tối đa ${Math.round(v.max_discount / 1000)}k` }))}
          />
        </>
      ) : null}

      <H>Chi phí</H>
      <Card>
        {quote ? (
          <PriceBox lines={quote.lines} total={quote.total} footnote="Chưa gồm chi phí xe, viện phí, thuốc (khách tự chi trả theo hóa đơn)." />
        ) : quoteErr ? (
          <Banner kind="error">{quoteErr}</Banner>
        ) : (
          <T color={C.muted}>Chọn thời gian để xem giá</T>
        )}
      </Card>
      {a.error ? <Banner kind="error">{a.error}</Banner> : null}
    </Screen>
  );
}
