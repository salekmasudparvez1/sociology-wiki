import { useEffect, useState, type FormEvent } from 'react';
import { KeyRound, ShieldCheck, UserPlus, X } from 'lucide-react';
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
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authModalOpen) {
      setError(null);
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-xl border border-stone-200 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-[#181A20] text-stone-900 dark:text-stone-100 shadow-2xl overflow-hidden">
        <div className="sm:hidden w-10 h-1.5 bg-stone-300 dark:bg-zinc-700 rounded-full mx-auto mt-2.5 shrink-0" aria-hidden="true" />
        <div className="px-5 sm:px-6 py-3.5 sm:py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-[#1E2027]">
          <div>
            <h2 id="auth-modal-title" className="font-editorial text-xl font-bold">
              Account &amp; RBAC Access
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 font-bengali">
              সাইন ইন · নিবন্ধন · অ্যাডমিন অনুমতি
            </p>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close sign in dialog"
            className="w-11 h-11 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4">
          {authPromptReason && (
            <div className="mb-4 p-3 rounded-lg border border-stone-200 dark:border-zinc-700 bg-stone-100/80 dark:bg-zinc-900 text-xs text-stone-700 dark:text-stone-300">
              {authPromptReason}
            </div>
          )}

          {/* Mode Tabs */}
          <div
            role="tablist"
            aria-label="Authentication modes"
            className="grid grid-cols-3 p-1 rounded-lg bg-stone-200/70 dark:bg-zinc-800/90 text-xs font-medium"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              onClick={() => {
                setTab('login');
                setError(null);
              }}
              className={`py-2 rounded-md transition-colors cursor-pointer ${
                tab === 'login'
                  ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-300'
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
              className={`py-2 rounded-md transition-colors cursor-pointer ${
                tab === 'register'
                  ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-300'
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
              className={`py-2 rounded-md transition-colors cursor-pointer ${
                tab === 'admin'
                  ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              Admin
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto overscroll-y-contain px-5 sm:px-6 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 text-xs text-red-800 dark:text-red-200"
            >
              {error}
            </div>
          )}

          {tab === 'admin' && status.adminClaimed && !status.hasEnvAdminPasscode ? (
            <div className="p-4 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 space-y-2 text-xs text-stone-600 dark:text-stone-300">
              <div className="flex items-center gap-2 font-semibold text-stone-900 dark:text-stone-100">
                <ShieldCheck className="w-4 h-4 text-[#1E3A8A] dark:text-blue-400" />
                <span>Admin Account Already Claimed</span>
              </div>
              <p className="leading-relaxed">
                The initial administrator account has already been configured. Use the <strong>Sign In</strong> tab with your admin email and password to receive an Admin JWT session.
              </p>
              <button
                type="button"
                onClick={() => setTab('login')}
                className="mt-2 px-3.5 py-2 rounded-lg bg-[#1E3A8A] text-white font-medium cursor-pointer"
              >
                Go to Sign In
              </button>
            </div>
          ) : (
            <>
              {tab === 'admin' && !status.adminClaimed && !status.hasEnvAdminPasscode && (
                <div className="p-3.5 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs text-stone-600 dark:text-stone-300 space-y-1">
                  <div className="font-semibold text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#1E3A8A] dark:text-blue-400" />
                    <span>First-Run Admin Setup</span>
                  </div>
                  <p>
                    Claim the primary administrator account for this archive. Once created, this setup route locks automatically.
                  </p>
                </div>
              )}

              {(tab === 'register' ||
                (tab === 'admin' && !status.hasEnvAdminPasscode && !status.adminClaimed)) && (
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Nusrat Jahan"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
              )}

              {!(tab === 'admin' && status.hasEnvAdminPasscode) && (
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="scholar@university.edu"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
              )}

              {tab === 'admin' && status.hasEnvAdminPasscode ? (
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Server Admin Passcode *
                  </label>
                  <input
                    type="password"
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter configured ADMIN_PASSCODE"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                  />
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-3">
                <span className="text-[11px] text-stone-500 dark:text-stone-400">
                  {tab === 'register'
                    ? 'Assigns standard User role'
                    : tab === 'admin'
                      ? 'Assigns Admin RBAC role'
                      : 'Issues in-memory JWT'}
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium bg-[#1E3A8A] hover:bg-[#172554] dark:bg-blue-600 dark:hover:bg-blue-500 text-white disabled:opacity-60 cursor-pointer"
                >
                  {tab === 'register' ? (
                    <UserPlus className="w-4 h-4" />
                  ) : (
                    <KeyRound className="w-4 h-4" />
                  )}
                  <span>
                    {submitting
                      ? 'Verifying...'
                      : tab === 'login'
                        ? 'Sign In'
                        : tab === 'register'
                          ? 'Create Account'
                          : status.hasEnvAdminPasscode
                            ? 'Verify Passcode'
                            : 'Claim Admin'}
                  </span>
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
