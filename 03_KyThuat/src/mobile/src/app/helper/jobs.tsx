import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import type { BookingSummary } from '@/lib/types';
import { BookingCard } from '@/components/domain';
import { Banner, Empty, Screen, useLoad } from '@/components/ui';

export default function OpenJobs() {
  const { me } = useAuth();
  const status = me?.helper?.status;
  const { data, error, refreshing, refresh } = useLoad(() => api<BookingSummary[]>('/helper/jobs/open'), [], 15000);
  return (
    <Screen onRefresh={refresh} refreshing={refreshing}>
      {status === 'pending' ? (
        <Banner kind="warn">Hồ sơ của bạn đang chờ duyệt: cần nộp lý lịch tư pháp, giấy khám sức khỏe và hoàn thành đào tạo. Bộ phận điều phối sẽ liên hệ bạn.</Banner>
      ) : null}
      {status === 'suspended' ? <Banner kind="error">Tài khoản đang tạm khóa. Vui lòng liên hệ điều phối.</Banner> : null}
      {status === 'active' && !me?.helper?.online ? <Banner kind="warn">Bạn đang tắt nhận đơn. Bật lại trong tab Hồ sơ.</Banner> : null}
      {error ? <Banner kind="error">{error}</Banner> : null}
      {data?.map((b) => (
        <BookingCard key={b.id} b={b} showEarning />
      ))}
      {data && !data.length && status === 'active' ? <Empty icon="cafe" title="Chưa có đơn mới" sub="Danh sách tự cập nhật. Đơn phù hợp với bệnh viện bạn đăng ký sẽ hiện ở đây." /> : null}
    </Screen>
  );
}
