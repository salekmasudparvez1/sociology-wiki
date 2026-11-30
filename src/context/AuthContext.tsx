import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AuthStatusResponse, AuthUser, UserPermission } from '../../shared/types.ts';
import { authApi } from '../services/api.ts';

interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  initializing: boolean;
  status: AuthStatusResponse;
  authModalOpen: boolean;
  authPromptReason: string | null;
  hasPermission: (permission: UserPermission) => boolean;
  hasConsoleAccess: boolean;
  openAuthModal: (reason?: string) => void;
  closeAuthModal: () => void;
  refreshStatus: () => Promise<void>;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (name: string, email: string, password: string) => Promise<AuthUser>;
  claimAdmin: (name: string, email: string, password: string) => Promise<AuthUser>;
  adminPasscodeLogin: (passcode: string, name?: string, email?: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Access JWT stays strictly in React memory; Refresh JWT is HttpOnly cookie
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [status, setStatus] = useState<AuthStatusResponse>({
    adminClaimed: true,
    hasEnvAdminPasscode: false,
    ownerAdminEmail: 'salekmasudparvz@gmail.com',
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
    let active = true;
    async function bootstrapSession() {
      await refreshStatus();
      try {
        const refreshed = await authApi.refresh();
        if (active && refreshed) {
          setToken(refreshed.token);
          setUser(refreshed.user);
        }
      } catch {
        // Offline or unauthenticated
      } finally {
        if (active) {
          setInitializing(false);
        }
      }
    }
    void bootstrapSession();
    return () => {
      active = false;
    };
  }, [refreshStatus]);

  const hasPermission = useCallback(
    (permission: UserPermission): boolean => {
      if (!user || user.isBlocked) return false;
      if (user.role === 'admin') return true;
      return Array.isArray(user.permissions) && user.permissions.includes(permission);
    },
    [user]
  );

  const hasConsoleAccess =
    Boolean(user && !user.isBlocked) &&
    (user?.role === 'admin' ||
      hasPermission('manage_menus') ||
      hasPermission('manage_news') ||
      hasPermission('send_notifications'));

  const openAuthModal = (reason?: string) => {
    setAuthPromptReason(reason || null);
    setAuthModalOpen(true);
    void refreshStatus();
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
    await refreshStatus();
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

  const logout = async () => {
    setToken(null);
    setUser(null);
    await authApi.logout();
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        initializing,
        status,
        authModalOpen,
        authPromptReason,
        hasPermission,
        hasConsoleAccess,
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
