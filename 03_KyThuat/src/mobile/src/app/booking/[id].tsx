import { useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { MOBILITY, PAYMENT, RELATION, STATUS_COLOR, dateTime, money } from '@/lib/format';
import type { Booking } from '@/lib/types';
import { HelperBox, InfoLine, PriceBox, Progress, Stars, Timeline } from '@/components/domain';
import { Badge, Banner, Button, C, Card, Chips, Divider, Field, H, Loading, Row, Screen, T, callPhone, confirm, useAction, useLoad } from '@/components/ui';

const ADVANCE_LABEL: Record<string, string> = {
  assigned: 'Bắt đầu di chuyển đến điểm hẹn',
  on_the_way: 'Đã đến — bắt đầu hỗ trợ (check-in)',
  in_progress: 'Hoàn thành dịch vụ',
};

export default function BookingDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { me, config } = useAuth();
  const role = me?.user.role;
  const { data: b, setData, error, refreshing, refresh } = useLoad(() => api<Booking>(`/bookings/${id}`), [id], 10000);
  const [update, setUpdate] = useState('');
  const [releaseReason, setReleaseReason] = useState('');
  const a = useAction();

  if (!b) return error ? <Banner kind="error">{error}</Banner> : <Loading />;
  const act = (fn: () => Promise<Booking>) => a.run(async () => setData(await fn()));

  const cancel = async () => {
    const ok = await confirm('Hủy đơn?', `Phí hủy (nếu có) theo chính sách:\n${config?.cancelPolicy.join('\n')}`, 'Hủy đơn');
    if (ok) act(() => api(`/bookings/${b.id}/cancel`, { body: { reason: role === 'admin' ? 'Điều phối hủy' : 'Khách hủy' } }));
  };

  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <Badge label={b.statusLabel} color={STATUS_COLOR[b.status]} />
          <T size="xs" color={C.muted}>
            Mã đơn {b.code}
          </T>
        </Row>
        <T size="lg" bold style={{ marginTop: 8 }}>
          {b.service.name}
        </T>
        <T color={C.muted}>{b.hospital.name}</T>
        <T size="sm" color={C.muted}>
          {b.hospital.address}
        </T>
        <T bold style={{ marginTop: 6 }}>
          {dateTime(b.startAt)} · {b.hours} giờ
        </T>
        {b.meetingPoint ? <InfoLine icon="flag-outline">Điểm hẹn: {b.meetingPoint}</InfoLine> : null}
        <Row style={{ flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
          {b.scheduleId ? <Badge icon="repeat" label="Lịch lặp lại" /> : null}
          {b.userPackageId ? <Badge icon="cube" label="Dùng gói tháng" color="#6D5BD0" /> : null}
          {b.pointsEarned ? <Badge icon="star" label={`+${b.pointsEarned} điểm`} color={C.accent} /> : null}
        </Row>
        <Progress status={b.status} />
        {b.cancel ? (
          <Banner kind="error">
            Đơn đã hủy ({b.cancel.by === 'admin' ? 'bởi điều phối' : 'bởi khách'}). Lý do: {b.cancel.reason}
            {b.cancel.fee ? ` · Phí hủy ${money(b.cancel.fee)}` : ' · Không mất phí'}
          </Banner>
        ) : null}
      </Card>

      {a.error ? <Banner kind="error">{a.error}</Banner> : null}

      {/* Hành động của CTV */}
      {role === 'helper' && b.can.accept ? (
        <Card>
          <T bold>Nhận đơn này?</T>
          <T size="sm" color={C.muted} style={{ marginBottom: 10 }}>
            Thu nhập dự kiến {money(b.price.helperEarning)}. Thông tin liên hệ và lưu ý chăm sóc sẽ hiển thị sau khi nhận.
          </T>
          <Button title="Nhận đơn" loading={a.busy} onPress={() => act(() => api(`/helper/jobs/${b.id}/accept`, { body: {} }))} />
        </Card>
      ) : null}
      {role === 'helper' && b.can.advance ? (
        <Card>
          <Button title={ADVANCE_LABEL[b.status]} loading={a.busy} onPress={() => act(() => api(`/helper/jobs/${b.id}/advance`, { body: {} }))} />
          {b.status === 'assigned' ? (
            <View style={{ marginTop: 14 }}>
              <Field label="Báo nghỉ (nếu không thể đi)" value={releaseReason} onChangeText={setReleaseReason} placeholder="Lý do, ví dụ: ốm đột xuất" />
              <T size="xs" color={C.muted} style={{ marginBottom: 8 }}>
                Báo nghỉ trước giờ hẹn hơn 12 tiếng không ảnh hưởng điểm uy tín. Báo muộn hơn sẽ bị ghi nhận vào độ tin cậy.
              </T>
              <Button
                title="Báo nghỉ đơn này"
                variant="danger"
                small
                disabled={releaseReason.trim().length < 5}
                onPress={async () => {
                  if (!(await confirm('Báo nghỉ?', 'Đơn sẽ được chuyển cho người hỗ trợ khác.', 'Báo nghỉ'))) return;
                  a.run(async () => {
                    await api(`/helper/jobs/${b.id}/release`, { body: { reason: releaseReason } });
                    router.back();
                  });
                }}
              />
            </View>
          ) : null}
          {['on_the_way', 'in_progress'].includes(b.status) ? (
            <View style={{ marginTop: 14 }}>
              <Field label="Cập nhật cho người nhà" value={update} onChangeText={setUpdate} placeholder="Ví dụ: Đã lấy số 125, chờ khám phòng 12" multiline />
              <Button
                title="Gửi cập nhật"
                variant="secondary"
                disabled={!update.trim()}
                onPress={() =>
                  act(async () => {
                    const r = await api<Booking>(`/helper/jobs/${b.id}/update`, { body: { message: update } });
                    setUpdate('');
                    return r;
                  })
                }
              />
            </View>
          ) : null}
        </Card>
      ) : null}

      {/* Người hỗ trợ */}
      {b.helper && role !== 'helper' ? (
        <>
          <H>Người hỗ trợ</H>
          <HelperBox h={b.helper} onPress={() => router.push(`/helper-profile/${b.helper!.id}`)} />
          {role === 'customer' ? (
            <Button
              title="Chặn người hỗ trợ này" icon="ban"
              variant="ghost"
              small
              style={{ marginBottom: 12 }}
              onPress={async () => {
                if (!(await confirm('Chặn người hỗ trợ?', `${b.helper!.name} sẽ không nhận được đơn của bạn nữa. Nếu có sự cố, hãy gửi khiếu nại để chúng tôi xử lý.`, 'Chặn'))) return;
                await a.run(async () => {
                  await api(`/blocks/${b.helper!.id}`, { body: { reason: `Từ đơn ${b.code}` } });
                });
              }}
            />
          ) : null}
        </>
      ) : null}

      {b.can.chat ? (
        <Row style={{ marginBottom: 12 }}>
          <Button title="Nhắn tin" icon="chatbubbles-outline" variant="secondary" style={{ flex: 1 }} onPress={() => router.push(`/chat/${b.id}`)} />
          {role === 'helper' && b.customer ? <Button title="Gọi khách" icon="call-outline" variant="secondary" style={{ flex: 1 }} onPress={() => callPhone(b.customer!.phone)} /> : null}
        </Row>
      ) : null}

      {/* Người bệnh */}
      <H>Người bệnh</H>
      <Card>
        <T bold>
          {b.patient.name}
          {b.patient.relation ? ` (${RELATION[b.patient.relation] ?? b.patient.relation})` : ''}
        </T>
        <T size="sm" color={C.muted}>
          {b.patient.age ? `${b.patient.id ? '' : 'Khoảng '}${b.patient.age} tuổi · ` : ''}
          {MOBILITY[b.patient.mobility]}
        </T>
        {b.patient.careNotes ? <InfoLine icon="alert-circle-outline" color={C.warn}>Lưu ý: {b.patient.careNotes}</InfoLine> : null}
        {b.notes ? <InfoLine icon="create-outline">Ghi chú: {b.notes}</InfoLine> : null}
        {b.patient.phone && role !== 'customer' ? <InfoLine icon="call-outline">{b.patient.phone}</InfoLine> : null}
        {b.customer && role !== 'customer' ? (
          <T size="sm" color={C.muted}>
            Người đặt: {b.customer.name} · {b.customer.phone}
          </T>
        ) : null}
      </Card>

      {/* Chi phí */}
      <H>Chi phí</H>
      <Card>
        <PriceBox lines={b.price.lines} total={b.price.total} />
        <Divider />
        <T size="sm" color={C.muted}>
          Thanh toán: {PAYMENT[b.payment.method]} · {b.payment.status === 'paid' ? 'Đã thanh toán' : b.payment.status === 'refunded' ? 'Đã hoàn tiền' : 'Chưa thanh toán'}
        </T>
        {role !== 'customer' && b.price.helperEarning != null ? (
          <T size="sm" color={C.muted}>
            Thu nhập CTV: {money(b.price.helperEarning)}
            {role === 'admin' ? ` · Phí nền tảng: ${money(b.price.platformFee)}` : ''}
          </T>
        ) : null}
      </Card>

      {/* Đánh giá */}
      {b.review ? (
        <Card>
          <T bold>Đánh giá của khách</T>
          <Stars value={b.review.rating} />
          {b.review.tags.length ? <T size="sm">{b.review.tags.join(' · ')}</T> : null}
          {b.review.comment ? <T size="sm">“{b.review.comment}”</T> : null}
          {b.review.tip ? <T size="sm">Tiền tip: {money(b.review.tip)}</T> : null}
          {b.review.admin_reply ? (
            <View style={{ marginTop: 8, padding: 10, backgroundColor: C.primarySoft, borderRadius: 10 }}>
              <T size="sm" bold>
                Phản hồi từ {config?.appName}
              </T>
              <T size="sm">{b.review.admin_reply}</T>
            </View>
          ) : role === 'admin' ? (
            <AdminReply bookingId={b.id} onDone={refresh} />
          ) : null}
        </Card>
      ) : null}
      {b.can.review ? <Button title="Đánh giá người hỗ trợ" icon="star" onPress={() => router.push(`/review/${b.id}`)} style={{ marginBottom: 12 }} /> : null}

      {role === 'admin' ? <AdminPanel b={b} onChange={setData} /> : null}

      <H>Tiến trình</H>
      <Card>
        <Timeline events={b.events} />
      </Card>

      {b.can.cancel ? <Button title="Hủy đơn" variant="danger" onPress={cancel} /> : null}
      {role === 'customer' ? (
        <Button title="Báo sự cố / khiếu nại" variant="ghost" small style={{ marginTop: 10 }} onPress={() => router.push({ pathname: '/complaint', params: { bookingId: String(b.id) } })} />
      ) : null}
      <Button title={`Tổng đài ${config?.hotline ?? ''}`} icon="call-outline" variant="ghost" small style={{ marginTop: 10 }} onPress={() => callPhone(config?.hotline ?? '')} />
    </Screen>
  );
}

function AdminPanel({ b, onChange }: { b: Booking; onChange: (b: Booking) => void }) {
  const { data: helpers } = useLoad(() => api<any[]>('/admin/helpers'));
  const [helperId, setHelperId] = useState<number | null>(null);
  const a = useAction();
  const active = (helpers ?? []).filter((h) => h.status === 'active');
  return (
    <>
      <H>Điều phối</H>
      <Card>
        {['pending', 'assigned'].includes(b.status) ? (
          <>
            <T size="sm" bold style={{ marginBottom: 6 }}>
              Phân công cộng tác viên
            </T>
            <Chips
              value={helperId}
              onChange={setHelperId}
              options={active.map((h) => ({ value: h.id, label: h.name, sub: `${h.online ? 'Trực tuyến' : 'Ngoại tuyến'} · ${h.rating ?? '–'}★ · ${h.jobs_done} đơn` }))}
            />
            <Button
              title="Phân công"
              small
              style={{ marginTop: 10 }}
              disabled={!helperId}
              loading={a.busy}
              onPress={() => a.run(async () => onChange(await api(`/admin/bookings/${b.id}/assign`, { body: { helperId } })))}
            />
            <Divider />
          </>
        ) : null}
        <Row style={{ flexWrap: 'wrap' }}>
          {b.payment.status !== 'paid' ? (
            <Button title="Đánh dấu đã thanh toán" small variant="secondary" onPress={() => a.run(async () => onChange(await api(`/admin/bookings/${b.id}/payment`, { body: { status: 'paid' } })))} />
          ) : (
            <Button title="Hoàn tiền" small variant="danger" onPress={() => a.run(async () => onChange(await api(`/admin/bookings/${b.id}/payment`, { body: { status: 'refunded' } })))} />
          )}
        </Row>
        {a.error ? <Banner kind="error">{a.error}</Banner> : null}
      </Card>
    </>
  );
}

function AdminReply({ bookingId, onDone }: { bookingId: number; onDone: () => void }) {
  const [text, setText] = useState('');
  const a = useAction();
  return (
    <View style={{ marginTop: 8 }}>
      <Field label="Phản hồi công khai cho khách" value={text} onChangeText={setText} multiline />
      <Button
        title="Gửi phản hồi"
        small
        variant="secondary"
        disabled={!text.trim()}
        loading={a.busy}
        onPress={() => a.run(async () => { await api(`/admin/reviews/${bookingId}/reply`, { body: { reply: text } }); onDone(); })}
      />
    </View>
  );
}
