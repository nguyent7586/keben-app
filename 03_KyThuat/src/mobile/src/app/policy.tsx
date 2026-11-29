import { useAuth } from '@/lib/auth';
import { Banner, C, Card, H, Screen, T } from '@/components/ui';

/** Bản tóm tắt chính sách hiển thị trong app. Toàn văn do luật sư duyệt — xem 08_PhapLy/. */
export default function Policy() {
  const { config } = useAuth();
  return (
    <Screen>
      <Banner kind="warn">Bản tóm tắt. Toàn văn chính sách sẽ được cập nhật sau khi luật sư rà soát.</Banner>
      <H>Phạm vi dịch vụ</H>
      <Card>
        <T size="sm">{config?.disclaimer}</T>
      </Card>
      <H>Chính sách hủy đơn</H>
      <Card>
        {config?.cancelPolicy.map((l) => (
          <T key={l} size="sm" style={{ marginBottom: 6 }}>
            • {l}
          </T>
        ))}
        <T size="sm" color={C.muted}>
          Nếu người hỗ trợ không đến, bạn được hoàn 100% và ưu tiên sắp xếp người thay thế.
        </T>
      </Card>
      <H>Bảo vệ dữ liệu cá nhân</H>
      <Card>
        {[
          'Chúng tôi chỉ thu thập thông tin cần thiết để cung cấp dịch vụ: họ tên, số điện thoại, thông tin đơn, và (nếu bạn đồng ý) ghi chú chăm sóc.',
          'Dữ liệu sức khỏe là dữ liệu nhạy cảm: chỉ người hỗ trợ đang phụ trách đơn được xem, và mất quyền xem khi đơn kết thúc.',
          'Doanh nghiệp chi trả hộ chỉ nhận báo cáo tổng hợp, không xem thông tin sức khỏe.',
          'Bạn có quyền xem, tải về, chỉnh sửa, rút lại đồng ý và yêu cầu xóa dữ liệu trong mục Tài khoản.',
          'Khi đặt hộ, bạn cần xác nhận người bệnh (hoặc người đại diện hợp pháp) đã đồng ý.',
          'Không dùng dữ liệu sức khỏe cho quảng cáo. Không bán dữ liệu cho bên thứ ba.',
        ].map((l) => (
          <T key={l} size="sm" style={{ marginBottom: 6 }}>
            • {l}
          </T>
        ))}
      </Card>
      <H>Giải quyết khiếu nại</H>
      <Card>
        <T size="sm">
          Gửi khiếu nại trong app hoặc gọi {config?.hotline}. Chúng tôi xác nhận trong 24 giờ và xử lý trong tối đa 7 ngày làm việc.
        </T>
      </Card>
    </Screen>
  );
}
