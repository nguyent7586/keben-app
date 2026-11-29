import { useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, TextInput, View } from 'react-native';
import { Text } from '@/components/Text';
import { useLocalSearchParams } from 'expo-router';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { dateTime } from '@/lib/format';
import { Banner, Button, C, F, Row, useLoad } from '@/components/ui';

type Msg = { id: number; text: string; created_at: string; sender_id: number; sender_name: string; sender_role: string };

const QUICK = ['Tôi đã đến cổng', 'Đang chờ khám', 'Đã xong, đang lấy thuốc', 'Cảm ơn bạn!'];

export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { me } = useAuth();
  const { data, error, reload } = useLoad(() => api<Msg[]>(`/bookings/${id}/messages`), [id], 4000);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState<string | null>(null);
  const list = useRef<FlatList<Msg>>(null);

  const send = async (t = text) => {
    if (!t.trim()) return;
    setSending(true);
    try {
      await api(`/bookings/${id}/messages`, { body: { text: t } });
      setText('');
      setSendErr(null);
      await reload();
    } catch (e: any) {
      setSendErr(e.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      {error || sendErr ? <Banner kind="error">{error ?? sendErr}</Banner> : null}
      <FlatList
        ref={list}
        data={data ?? []}
        keyExtractor={(m) => String(m.id)}
        contentContainerStyle={{ padding: 16, gap: 8, maxWidth: 720, width: '100%', alignSelf: 'center' }}
        onContentSizeChange={() => list.current?.scrollToEnd({ animated: false })}
        ListEmptyComponent={<Text style={{ color: C.muted, textAlign: 'center', marginTop: 30 }}>Chưa có tin nhắn. Hãy chào hỏi nhé!</Text>}
        renderItem={({ item }) => {
          const mine = item.sender_id === me?.user.id;
          return (
            <View style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
              {!mine ? <Text style={{ fontSize: F.xs, color: C.muted, marginBottom: 2 }}>{item.sender_name}</Text> : null}
              <View style={{ backgroundColor: mine ? C.primary : '#fff', borderRadius: 16, padding: 12, borderWidth: mine ? 0 : 1, borderColor: C.border }}>
                <Text style={{ color: mine ? '#fff' : C.text, fontSize: F.md }}>{item.text}</Text>
              </View>
              <Text style={{ fontSize: 11, color: C.muted, alignSelf: mine ? 'flex-end' : 'flex-start' }}>{dateTime(item.created_at)}</Text>
            </View>
          );
        }}
      />
      <View style={{ backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: C.border, padding: 10 }}>
        <View style={{ maxWidth: 720, width: '100%', alignSelf: 'center' }}>
          <Row style={{ flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {QUICK.map((q) => (
              <Text key={q} onPress={() => send(q)} style={{ fontSize: F.xs, color: C.primaryDark, backgroundColor: C.primarySoft, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 6, overflow: 'hidden' }}>
                {q}
              </Text>
            ))}
          </Row>
          <Row>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Nhập tin nhắn…"
              onSubmitEditing={() => send()}
              style={{ flex: 1, borderWidth: 1, borderColor: C.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: F.md }}
            />
            <Button title="Gửi" small onPress={() => send()} loading={sending} disabled={!text.trim()} />
          </Row>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
