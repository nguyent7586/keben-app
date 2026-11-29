import { View } from 'react-native';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Badge, C, Card, F, MenuRow, Row, Screen, T, callPhone, useLoad } from '@/components/ui';

export default function CustomerAccount() {
  const { me, config, signOut } = useAuth();
  const { data } = useLoad(() => api<any>('/home'));
  if (!me) return null;
  const initials = ((me.user.name || 'K').trim().split(' ').pop()?.[0] ?? 'K').toUpperCase();
  const go = (to: string) => () => router.push(to as any);

  return (
    <Screen>
      <Card>
        <Row style={{ gap: 14 }}>
          <View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 30, fontWeight: '800' }}>{initials}</Text>
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <T size="xl" bold>
              {me.user.name || 'Chưa đặt tên'}
            </T>
            <Row style={{ gap: 6 }}>
              <Badge icon="ribbon" label={data?.points.tier.name ?? 'Thành viên'} color="#9A6B12" />
              <Badge icon="star" label={`${data?.points.balance ?? 0} điểm`} color={C.accent} />
            </Row>
            {data?.points.nextTier ? (
              <T size="xs" color={C.muted}>
                Còn {data.points.nextTier.need} điểm để lên {data.points.nextTier.name}
              </T>
            ) : null}
          </View>
        </Row>
      </Card>

      <Section title="Tài khoản">
        <MenuRow icon="person" label="Hồ sơ cá nhân & quyền riêng tư" onPress={go('/profile')} />
        <MenuRow icon="people" label="Hồ sơ người bệnh" onPress={go('/patients')} />
        <MenuRow icon="location" label="Địa chỉ đã lưu" onPress={go('/addresses')} />
        <MenuRow icon="receipt" label="Lịch sử giao dịch" onPress={go('/transactions')} />
        <MenuRow icon="ticket" label="Ưu đãi của tôi" badge={data?.voucherCount} onPress={go('/vouchers')} />
        <MenuRow icon="heart" label="Người hỗ trợ yêu thích" onPress={go('/favorites')} />
        <MenuRow icon="ban" label="Danh sách chặn" onPress={go('/blocked')} />
        <MenuRow icon="business" label="Tạo tài khoản doanh nghiệp" onPress={go('/business')} last />
      </Section>

      <Section title="Tiện ích">
        <MenuRow icon="star" label="Điểm An Tâm & hạng thành viên" value={`${data?.points.balance ?? 0} điểm`} onPress={go('/customer/rewards')} />
        <MenuRow icon="cube" label="Gói tháng" badge={data?.activePackages} onPress={go('/packages')} />
        <MenuRow icon="repeat" label="Lịch lặp lại" onPress={go('/customer/bookings')} />
        <MenuRow icon="notifications" label="Thông báo" badge={data?.unread} onPress={go('/notifications')} last />
      </Section>

      <Section title="Hỗ trợ">
        <MenuRow icon="call" label={`Tổng đài ${config?.hotline ?? ''}`} onPress={() => callPhone(config?.hotline ?? '')} />
        <MenuRow icon="megaphone" label="Khiếu nại & góp ý" onPress={go('/complaint')} />
        <MenuRow icon="document-text" label="Chính sách & điều khoản" onPress={go('/policy')} />
        <MenuRow icon="hand-left" label="Trở thành người hỗ trợ" onPress={go('/become-helper')} last />
      </Section>

      <Card>
        <MenuRow
          icon="log-out"
          label="Đăng xuất"
          danger
          last
          onPress={async () => {
            await signOut();
            router.replace('/login');
          }}
        />
      </Card>
      <T size="xs" color={C.muted} center>
        {config?.appName} · {me.user.phone}
      </T>
    </Screen>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Text style={{ fontSize: F.md, fontWeight: '800', marginTop: 8, marginBottom: 6, color: C.text }}>{title}</Text>
      <Card style={{ paddingVertical: 2 }}>{children}</Card>
    </>
  );
}
