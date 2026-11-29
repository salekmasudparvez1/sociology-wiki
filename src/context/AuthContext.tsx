import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AuthStatusResponse, AuthUser } from '../../shared/types.ts';
import { authApi } from '../services/api.ts';

interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  status: AuthStatusResponse;
  authModalOpen: boolean;
  authPromptReason: string | null;
  openAuthModal: (reason?: string) => void;
  closeAuthModal: () => void;
  refreshStatus: () => Promise<void>;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (name: string, email: string, password: string) => Promise<AuthUser>;
  claimAdmin: (name: string, email: string, password: string) => Promise<AuthUser>;
  adminPasscodeLogin: (passcode: string, name?: string, email?: string) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // JWT stays strictly in React memory (never persisted in localStorage or sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatusResponse>({
    adminClaimed: true,
    hasEnvAdminPasscode: false,
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authPromptReason, setAuthPromptReason] = useState<string | null>(null);

  const refreshStatus = useCallback(async () => {
    try {
      const next = await authApi.status();
      setStatus(next);
    } catch {
      // Keep defaults if offline
    }
  }, []);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  const openAuthModal = (reason?: string) => {
    setAuthPromptReason(reason || null);
    setAuthModalOpen(true);
    refreshStatus();
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
    setAuthPromptReason(null);
  };

  const login = async (email: string, password: string) => {
    const res = await authApi.login({ email, password });
    setToken(res.token);
    setUser(res.user);
    closeAuthModal();
    return res.user;
  };

  const register = async (name: string, email: string, password: string) => {
    const res = await authApi.register({ name, email, password });
    setToken(res.token);
    setUser(res.user);
    closeAuthModal();
    return res.user;
  };

  const claimAdmin = async (name: string, email: string, password: string) => {
    const res = await authApi.claimAdmin({ name, email, password });
    setToken(res.token);
    setUser(res.user);
    await refreshStatus();
    closeAuthModal();
    return res.user;
  };

  const adminPasscodeLogin = async (passcode: string, name?: string, email?: string) => {
    const res = await authApi.adminPasscodeLogin({ passcode, name, email });
    setToken(res.token);
    setUser(res.user);
    closeAuthModal();
    return res.user;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        status,
        authModalOpen,
        authPromptReason,
        openAuthModal,
        closeAuthModal,
        refreshStatus,
        login,
        register,
        claimAdmin,
        adminPasscodeLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
