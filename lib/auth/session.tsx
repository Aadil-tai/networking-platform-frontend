"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  SESSION_CHANGE_EVENT,
  SESSION_EXPIRED_EVENT,
  clearSession,
  readSession,
  refreshAccessToken,
  writeSession,
  type StoredSession,
} from "@/lib/api/client";
import { authApi, sessionFromAuth } from "@/lib/api/endpoints";

type SessionContextValue = {
  session: StoredSession | null;
  ready: boolean;
  expired: boolean;
  dismissExpired: () => void;
  signInWithCredential: (credential: string) => Promise<void>;
  reactivateWithCredential: (credential: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [session, setSession] = useState<StoredSession | null>(null);
  const [ready, setReady] = useState(false);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      setSession(readSession());
      setReady(true);
    });

    const onSessionChange = () => setSession(readSession());
    const onSessionExpired = () => {
      setSession(null);
      setExpired(true);
      router.replace("/sign-in");
    };

    window.addEventListener(SESSION_CHANGE_EVENT, onSessionChange);
    window.addEventListener(SESSION_EXPIRED_EVENT, onSessionExpired);

    return () => {
      window.removeEventListener(SESSION_CHANGE_EVENT, onSessionChange);
      window.removeEventListener(SESSION_EXPIRED_EVENT, onSessionExpired);
    };
  }, [router]);

  const signInWithCredential = useCallback(async (credential: string) => {
    const result = await authApi.google(credential);
    const next = sessionFromAuth(result);
    writeSession(next);
    setSession(next);
    setExpired(false);
  }, []);

  const reactivateWithCredential = useCallback(async (credential: string) => {
    const result = await authApi.reactivate(credential);
    const next = sessionFromAuth(result);
    writeSession(next);
    setSession(next);
    setExpired(false);
  }, []);

  const signOut = useCallback(async () => {
    let refreshed: StoredSession | null = null;
    let refreshFailed = false;
    const current = readSession();

    if (current?.refresh) {
      try {
        refreshed = await refreshAccessToken();
      } catch {
        refreshFailed = true;
      }
    }

    const latest = refreshed ?? readSession();
    if (latest?.refresh) {
      try {
        await authApi.logout(latest.refresh);
      } catch {}
    }

    clearSession();
    setSession(null);
    setExpired(refreshFailed);
    router.replace("/sign-in");
  }, [router]);

  const value = useMemo<SessionContextValue>(
    () => ({
      session,
      ready,
      expired,
      dismissExpired: () => setExpired(false),
      signInWithCredential,
      reactivateWithCredential,
      signOut,
    }),
    [session, ready, expired, signInWithCredential, reactivateWithCredential, signOut],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession must be used inside SessionProvider.");
  return value;
}
