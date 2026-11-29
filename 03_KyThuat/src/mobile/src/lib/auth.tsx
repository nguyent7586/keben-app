import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api, setApiToken, setUnauthorizedHandler, tokenStore } from './api';
import type { AppConfig, Me } from './types';

type AuthState = {
  ready: boolean;
  me: Me | null;
  config: AppConfig | null;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
};

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [me, setMe] = useState<Me | null>(null);
  const [config, setConfig] = useState<AppConfig | null>(null);

  const signOut = useCallback(async () => {
    setApiToken(null);
    await tokenStore.set(null);
    setMe(null);
  }, []);

  const refresh = useCallback(async () => {
    try {
      setMe(await api<Me>('/me'));
    } catch {
      setMe(null);
    }
  }, []);

  const signIn = useCallback(
    async (token: string) => {
      setApiToken(token);
      await tokenStore.set(token);
      await refresh();
    },
    [refresh],
  );

  useEffect(() => {
    setUnauthorizedHandler(() => void signOut());
    (async () => {
      api<AppConfig>('/config').then(setConfig).catch(() => {});
      const t = await tokenStore.get();
      if (t) {
        setApiToken(t);
        await refresh();
      }
      setReady(true);
    })();
  }, [refresh, signOut]);

  const value = useMemo(() => ({ ready, me, config, signIn, signOut, refresh }), [ready, me, config, signIn, signOut, refresh]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used inside AuthProvider');
  return v;
}
