import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

/**
 * Địa chỉ API. Đặt EXPO_PUBLIC_API_URL khi chạy trên điện thoại thật
 * (ví dụ http://192.168.1.10:4000/api). Mặc định: localhost (web/iOS simulator), 10.0.2.2 (Android emulator).
 */
function defaultApiUrl() {
  if (Platform.OS === 'web') {
    // Bản web chạy online: API nằm cùng tên miền. Khi phát triển (Expo ở cổng 8081): API ở cổng 4000.
    const loc = (globalThis as any).location;
    if (loc && loc.port !== '8081') return `${loc.origin}/api`;
    return 'http://localhost:4000/api';
  }
  return Platform.OS === 'android' ? 'http://10.0.2.2:4000/api' : 'http://localhost:4000/api';
}
export const API_URL = process.env.EXPO_PUBLIC_API_URL || defaultApiUrl();

const TOKEN_KEY = 'keben_token';

export const tokenStore = {
  async get(): Promise<string | null> {
    if (Platform.OS === 'web') {
      try {
        return globalThis.localStorage?.getItem(TOKEN_KEY) ?? null;
      } catch {
        return null;
      }
    }
    return SecureStore.getItemAsync(TOKEN_KEY);
  },
  async set(token: string | null) {
    if (Platform.OS === 'web') {
      try {
        if (token) globalThis.localStorage?.setItem(TOKEN_KEY, token);
        else globalThis.localStorage?.removeItem(TOKEN_KEY);
      } catch {}
      return;
    }
    if (token) await SecureStore.setItemAsync(TOKEN_KEY, token);
    else await SecureStore.deleteItemAsync(TOKEN_KEY);
  },
};

let currentToken: string | null = null;
let onUnauthorized: (() => void) | null = null;
export function setApiToken(t: string | null) {
  currentToken = t;
}
export function setUnauthorizedHandler(fn: () => void) {
  onUnauthorized = fn;
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function api<T = any>(path: string, opts: { method?: string; body?: unknown } = {}): Promise<T> {
  let res: Response;
  const sentToken = currentToken;
  try {
    res = await fetch(API_URL + path, {
      method: opts.method ?? (opts.body !== undefined ? 'POST' : 'GET'),
      headers: {
        'Content-Type': 'application/json',
        ...(currentToken ? { Authorization: `Bearer ${currentToken}` } : {}),
      },
      body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'Không kết nối được máy chủ. Vui lòng kiểm tra mạng.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Chỉ đăng xuất khi chính token đang dùng bị từ chối (tránh nhầm với yêu cầu gửi trước khi đăng nhập).
    if (res.status === 401 && sentToken && sentToken === currentToken) onUnauthorized?.();
    throw new ApiError(res.status, data?.error ?? 'Đã có lỗi xảy ra');
  }
  return data as T;
}
