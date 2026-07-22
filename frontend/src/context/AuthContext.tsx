import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import * as authService from '../services/authService';
import { clearSessionTokens, getRefreshToken, setSessionTokens } from '../services/api';

interface AuthContextValue {
  user: authService.AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (payload: authService.LoginPayload) => Promise<void>;
  register: (payload: authService.RegisterPayload) => Promise<{ user: authService.AuthUser; verificationToken?: string | null }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<authService.AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      try {
        const currentUser = await authService.me();
        if (active) {
          setUser(currentUser);
        }
      } catch {
        const refreshToken = getRefreshToken();
        if (refreshToken) {
          try {
            await refreshSessionInternal(refreshToken);
          } catch {
            clearSessionTokens();
          }
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void bootstrap();

    return () => {
      active = false;
    };
  }, []);

  async function refreshSessionInternal(refreshToken: string) {
    const tokenPair = await authService.refreshToken(refreshToken);
    setSessionTokens(tokenPair.access_token, tokenPair.refresh_token);
    const currentUser = await authService.me();
    setUser(currentUser);
  }

  async function login(payload: authService.LoginPayload) {
    const tokenPair = await authService.login(payload);
    setSessionTokens(tokenPair.access_token, tokenPair.refresh_token);
    const currentUser = await authService.me();
    setUser(currentUser);
  }

  async function register(payload: authService.RegisterPayload) {
    const result = await authService.register(payload);
    return { user: result.user, verificationToken: result.verification_token ?? null };
  }

  async function logout() {
    const refreshToken = getRefreshToken();
    if (refreshToken) {
      try {
        await authService.logout(refreshToken);
      } catch {
        // Ignore logout errors and clear local state anyway.
      }
    }
    clearSessionTokens();
    setUser(null);
  }

  async function refreshSession() {
    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      return;
    }
    await refreshSessionInternal(refreshToken);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
}
