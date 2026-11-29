import { useState, type ReactNode } from 'react';
import { Platform, Share } from 'react-native';
import { router } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Banner, Button, C, Card, Check, Divider, Field, H, Screen, T, callPhone, confirm, notify, useAction } from './ui';

const ROLE_LABEL = { customer: 'Khách hàng', helper: 'Cộng tác viên', admin: 'Quản trị / Điều phối' };

export function AccountScreen({ children }: { children?: ReactNode }) {
  const { me, config, refresh, signOut } = useAuth();
  const [name, setName] = useState(me?.user.name ?? '');
  const [email, setEmail] = useState(me?.user.email ?? '');
  const a = useAction();
  if (!me) return null;

  const setConsent = (kind: string, value: boolean) =>
    a.run(async () => {
      await api('/me/consents', { body: { [kind]: value } });
      await refresh();
    });

  const exportData = () =>
    a.run(async () => {
      const data = await api('/me/export');
      const json = JSON.stringify(data, null, 2);
      if (Platform.OS === 'web') {
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'du-lieu-ca-nhan.json';
        link.click();
        URL.revokeObjectURL(url);
      } else {
        await Share.share({ message: json, title: 'Dữ liệu cá nhân' });
      }
    });

  const deleteAccount = async () => {
    const ok = await confirm(
      'Xóa tài khoản?',
      'Thông tin cá nhân và hồ sơ người bệnh sẽ bị xóa/ẩn danh. Lịch sử đơn được giữ ở dạng ẩn danh theo nghĩa vụ kế toán. Không thể hoàn tác.',
      'Xóa tài khoản',
    );
    if (!ok) return;
    const r = await a.run(() => api('/me', { method: 'DELETE' }));
    if (r) {
      await signOut();
      router.replace('/login');
    }
  };

  return (
    <Screen>
      <Card>
        <T size="xs" color={C.muted}>
          {ROLE_LABEL[me.user.role]} · {me.user.phone}
        </T>
        <T size="xl" bold>
          {me.user.name || 'Chưa đặt tên'}
        </T>
      </Card>

      {children}

      <H>Thông tin cá nhân</H>
      <Card>
        <Field label="Họ và tên" value={name} onChangeText={setName} />
        <Field label="Email (không bắt buộc)" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <Button
          title="Lưu thông tin"
          variant="secondary"
          loading={a.busy}
          onPress={() =>
            a.run(async () => {
              await api('/me', { method: 'PATCH', body: { name, email } });
              await refresh();
              notify('Đã lưu');
            })
          }
        />
      </Card>

      <H sub="Bạn có thể thay đổi bất cứ lúc nào (Luật Bảo vệ dữ liệu cá nhân)">Quyền riêng tư</H>
      <Card>
        <Check checked={!!me.consents.health_data} onChange={(v) => setConsent('health_data', v)}>
          <T size="sm" bold>
            Xử lý dữ liệu sức khỏe
          </T>
          <T size="xs" color={C.muted}>
            Cho phép lưu ghi chú chăm sóc (dị ứng, khả năng đi lại…) để người hỗ trợ phục vụ an toàn. Chỉ người hỗ trợ đang phụ trách đơn được xem.
          </T>
        </Check>
        <Check checked={!!me.consents.marketing} onChange={(v) => setConsent('marketing', v)}>
          <T size="sm" bold>
            Nhận thông tin ưu đãi
          </T>
        </Check>
        <Divider />
        <Button title="Tải về dữ liệu của tôi" variant="ghost" small onPress={exportData} />
        <Button title="Chính sách & điều khoản" variant="ghost" small onPress={() => router.push('/policy')} style={{ marginTop: 8 }} />
        <Button title="Gửi khiếu nại / góp ý" variant="ghost" small onPress={() => router.push('/complaint')} style={{ marginTop: 8 }} />
      </Card>

      {a.error ? <Banner kind="error">{a.error}</Banner> : null}

      <Card>
        <T size="sm" color={C.muted}>
          Tổng đài hỗ trợ 24/7
        </T>
        <Button title={`Gọi ${config?.hotline ?? ''}`} icon="call-outline" variant="secondary" onPress={() => callPhone(config?.hotline ?? '')} style={{ marginTop: 8 }} />
      </Card>

      <Button
        title="Đăng xuất"
        variant="ghost"
        onPress={async () => {
          await signOut();
          router.replace('/login');
        }}
      />
      <Button title="Xóa tài khoản" variant="danger" small onPress={deleteAccount} style={{ marginTop: 12 }} />
      <T size="xs" color={C.muted} center style={{ marginTop: 16 }}>
        {config?.appName} · Chính sách phiên bản {config?.policyVersion}
      </T>
    </Screen>
  );
}
