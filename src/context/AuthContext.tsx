import React, { createContext, useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { authApi } from "../features/auth/auth.api";
import type { UserDTO } from "../features/auth/auth.types";

type AuthState = {
  accessToken: string | null;
  user: UserDTO | null;
  isBooting: boolean;
};

type AuthContextValue = AuthState & {
  signup(email: string, password: string): Promise<void>;
  login(email: string, password: string): Promise<void>;
  logout(): Promise<void>;
  setAccessToken(token: string | null): void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "rbac_auth_v1";

function loadStored(): { accessToken: string | null; user: UserDTO | null } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { accessToken: null, user: null };
    const parsed = JSON.parse(raw) as { accessToken: string; user: UserDTO };
    return { accessToken: parsed.accessToken ?? null, user: parsed.user ?? null };
  } catch {
    return { accessToken: null, user: null };
  }
}

function store(accessToken: string | null, user: UserDTO | null) {
  if (!accessToken || !user) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ accessToken, user }));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const initial = loadStored();
  const [accessToken, setAccessToken] = useState<string | null>(initial.accessToken);
  const [user, setUser] = useState<UserDTO | null>(initial.user);
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        if (accessToken && user) return;

        const refreshed = await authApi.refresh();
        if (cancelled) return;

        setAccessToken(refreshed.accessToken);
      } catch {
      } finally {
        if (!cancelled) setIsBooting(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    store(accessToken, user);
  }, [accessToken, user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      accessToken,
      user,
      isBooting,

      setAccessToken: (token) => {
        setAccessToken(token);
        if (!token) setUser(null);
      },

      signup: async (email, password) => {
        await authApi.signup(email, password);
      },

      login: async (email, password) => {
        const res = await authApi.login(email, password);
        setAccessToken(res.accessToken);
        setUser(res.user);
      },

      logout: async () => {
        try {
          await authApi.logout();
        } finally {
          setAccessToken(null);
          setUser(null);
        }
      },
    }),
    [accessToken, user, isBooting]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const ctx = React.useContext(AuthContext);
  if (!ctx) return <Navigate to="/auth" replace />;

  if (ctx.isBooting) return null;

  if (!ctx.accessToken || !ctx.user) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}
export function PublicRoute({ children }: { children: React.ReactNode }) {
  const ctx = React.useContext(AuthContext);
  if (!ctx) return <>{children}</>;

  if (ctx.isBooting) return null;

  if (ctx.accessToken && ctx.user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

