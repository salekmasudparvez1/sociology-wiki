import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';

type AuthTab = 'login' | 'register' | 'admin';

export function AuthModal() {
  const {
    authModalOpen,
    authPromptReason,
    closeAuthModal,
    status,
    login,
    register,
    claimAdmin,
    adminPasscodeLogin,
  } = useAuth();

  const [tab, setTab] = useState<AuthTab>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passcode, setPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authModalOpen) {
      setError(null);
      setShowPassword(false);
      if (!status.adminClaimed && !status.hasEnvAdminPasscode) {
        setTab('admin');
      } else {
        setTab('login');
      }
    }
  }, [authModalOpen, status.adminClaimed, status.hasEnvAdminPasscode]);

  if (!authModalOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (tab === 'login') {
        await login(email, password);
      } else if (tab === 'register') {
        await register(name, email, password);
      } else if (status.hasEnvAdminPasscode) {
        await adminPasscodeLogin(passcode, name || undefined, email || undefined);
      } else {
        await claimAdmin(name || 'Archive Administrator', email, password);
      }
      setPassword('');
      setPasscode('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const passwordReady = password.length >= 6;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md max-h-[94vh] flex flex-col rounded-t-3xl sm:rounded-2xl border border-stone-200 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-[#16181E] text-stone-900 dark:text-stone-100 shadow-2xl overflow-hidden">
        <div
          className="sm:hidden w-10 h-1.5 bg-stone-300 dark:bg-zinc-700 rounded-full mx-auto mt-2.5 shrink-0"
          aria-hidden="true"
        />

        {/* Editorial Institutional Header */}
        <div className="px-5 sm:px-6 pt-4 pb-4 border-b border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1C1F26] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#4F46E5] text-white flex items-center justify-center shadow-xs shrink-0">
              {tab === 'admin' ? (
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              ) : (
                <KeyRound className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2 id="auth-modal-title" className="font-editorial text-xl font-bold leading-tight">
                {tab === 'login'
                  ? 'Welcome Back'
                  : tab === 'register'
                    ? 'Create Scholar Account'
                    : 'Administrator Access'}
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 font-bengali">
                সাইন ইন · নিবন্ধন · অ্যাডমিন নিয়ন্ত্রণ
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close sign in dialog"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 sm:px-6 pt-4 space-y-3">
          {authPromptReason && (
            <div className="p-3 rounded-xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 text-xs text-indigo-950 dark:text-indigo-200 leading-relaxed">
              {authPromptReason}
            </div>
          )}

          {/* Segmented Mode Switcher */}
          <div
            role="tablist"
            aria-label="Authentication modes"
            className="grid grid-cols-3 p-1 rounded-xl bg-stone-200/80 dark:bg-zinc-800 text-xs font-semibold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              onClick={() => {
                setTab('login');
                setError(null);
              }}
              className={`py-2.5 rounded-lg transition-colors cursor-pointer ${
                tab === 'login'
                  ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'register'}
              onClick={() => {
                setTab('register');
                setError(null);
              }}
              className={`py-2.5 rounded-lg transition-colors cursor-pointer ${
                tab === 'register'
                  ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Register
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'admin'}
              onClick={() => {
                setTab('admin');
                setError(null);
              }}
              className={`py-2.5 rounded-lg transition-colors cursor-pointer ${
                tab === 'admin'
                  ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Admin
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-y-auto overscroll-y-contain px-5 sm:px-6 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-5 space-y-4"
        >
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 text-xs text-red-800 dark:text-red-200 leading-relaxed"
            >
              {error}
            </div>
          )}

          {tab === 'admin' && status.adminClaimed && !status.hasEnvAdminPasscode ? (
            <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 space-y-3 text-xs text-stone-600 dark:text-stone-300">
              <div className="flex items-center gap-2 font-semibold text-stone-900 dark:text-stone-100">
                <ShieldCheck className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                <span>Single-Owner Administrator Active</span>
              </div>
              <p className="leading-relaxed">
                Only <strong className="text-stone-900 dark:text-stone-100">{status.ownerAdminEmail}</strong> holds the Administrator account. Sign in with that account to manage users, grant theme/feature permissions, or block and delete accounts.
              </p>
              <button
                type="button"
                onClick={() => setTab('login')}
                className="w-full py-2.5 min-h-[42px] rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold cursor-pointer transition-colors"
              >
                Continue to Sign In
              </button>
            </div>
          ) : (
            <>
              {tab === 'admin' && !status.adminClaimed && !status.hasEnvAdminPasscode && (
                <div className="p-3.5 rounded-xl border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs text-stone-600 dark:text-stone-300 space-y-1.5">
                  <div className="font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                    <span>Owner Administrator Setup</span>
                  </div>
                  <p className="leading-relaxed">
                    Restricted exclusively to <strong className="text-stone-900 dark:text-stone-100">{status.ownerAdminEmail}</strong>. Claim your password once to unlock User Manager, permission delegation, menus, and broadcasts.
                  </p>
                </div>
              )}

              {(tab === 'register' ||
                (tab === 'admin' && !status.hasEnvAdminPasscode && !status.adminClaimed)) && (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Nusrat Jahan"
                      className="w-full pl-10 pr-3.5 py-2.5 min-h-[44px] text-base sm:text-sm rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                  </div>
                </div>
              )}

              {!(tab === 'admin' && status.hasEnvAdminPasscode) && (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="scholar@university.edu"
                      className="w-full pl-10 pr-3.5 py-2.5 min-h-[44px] text-base sm:text-sm rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                  </div>
                </div>
              )}

              {tab === 'admin' && status.hasEnvAdminPasscode ? (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                    Server Admin Passcode
                  </label>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="Enter configured ADMIN_PASSCODE"
                      className="w-full pl-10 pr-11 py-2.5 min-h-[44px] text-base sm:text-sm rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                      Password
                    </label>
                    {(tab === 'register' || tab === 'admin') && password.length > 0 && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                          passwordReady
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        <span>{passwordReady ? 'Length valid' : 'Min 6 characters'}</span>
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full pl-10 pr-11 py-2.5 min-h-[44px] text-base sm:text-sm rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {/* Role Capability Summary */}
              <div className="p-3 rounded-xl border border-stone-200/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 text-[11px] text-stone-600 dark:text-stone-400 flex items-center justify-between gap-2">
                <span>
                  {tab === 'register'
                    ? 'Grants User access to add & edit your own thinker entries.'
                    : tab === 'admin'
                      ? 'Grants Admin authority for menus, news feed & RBAC.'
                      : 'Session secured in memory with role-based JWT.'}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl text-sm font-semibold bg-gradient-to-r from-[#1E3A8A] to-[#4F46E5] hover:opacity-95 text-white shadow-sm disabled:opacity-60 cursor-pointer transition-opacity"
              >
                {tab === 'register' ? (
                  <UserPlus className="w-4 h-4" />
                ) : tab === 'admin' ? (
                  <ShieldCheck className="w-4 h-4" />
                ) : (
                  <KeyRound className="w-4 h-4" />
                )}
                <span>
                  {submitting
                    ? 'Authenticating...'
                    : tab === 'login'
                      ? 'Sign In'
                      : tab === 'register'
                        ? 'Create Account'
                        : status.hasEnvAdminPasscode
                          ? 'Verify Passcode'
                          : 'Claim Administrator'}
                </span>
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
