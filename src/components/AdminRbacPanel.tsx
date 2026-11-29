import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Users } from 'lucide-react';
import type { AuthUser, UserRole } from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { authApi } from '../services/api.ts';

export function AdminRbacPanel() {
  const { user, token, openAuthModal } = useAuth();
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadUsers() {
      if (!token || user?.role !== 'admin') {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const list = await authApi.listUsers(token);
        if (active) setUsers(list);
      } catch (err) {
        if (active) setError((err as Error).message);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadUsers();
    return () => {
      active = false;
    };
  }, [token, user?.role]);

  const handleToggleRole = async (target: AuthUser) => {
    if (!token) return;
    const nextRole: UserRole = target.role === 'admin' ? 'user' : 'admin';
    try {
      setUpdatingId(target.id);
      setError(null);
      const updated = await authApi.updateUserRole(token, target.id, nextRole);
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUpdatingId(null);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <ShieldCheck className="w-10 h-10 mx-auto text-stone-400" />
        <h1 className="font-editorial text-3xl font-bold text-stone-900 dark:text-stone-100">
          Administrator Access Required
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
          Sign in with an Admin JWT account to manage user roles and RBAC permissions across Sociology Thinkers.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium border border-stone-300 dark:border-zinc-700 hover:bg-stone-100 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Directory</span>
          </Link>
          <button
            type="button"
            onClick={() => openAuthModal('Sign in with an Administrator account to open RBAC Management.')}
            className="px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium bg-[#1E3A8A] text-white hover:bg-[#172554] cursor-pointer"
          >
            Admin Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-zinc-800">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1E3A8A] dark:text-stone-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Directory</span>
          </Link>
          <h1 className="mt-2 font-editorial text-3xl font-bold text-stone-900 dark:text-stone-50">
            Role-Based Access Control (RBAC)
          </h1>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400 font-bengali">
            অ্যাডমিন ও ব্যবহারকারী ভূমিকা নিয়ন্ত্রণ · JWT Session Administration
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-sm text-red-800 dark:text-red-200"
        >
          {error}
        </div>
      )}

      {/* Role Permissions Matrix */}
      <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#1E3A8A] dark:text-blue-400" />
          <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            Permission Matrix
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-stone-50 dark:bg-zinc-900/60 text-stone-500 dark:text-stone-400 border-b border-stone-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-3 font-medium">Capability</th>
                <th className="px-6 py-3 font-medium">Guest</th>
                <th className="px-6 py-3 font-medium">User (JWT)</th>
                <th className="px-6 py-3 font-medium">Admin (JWT)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-zinc-800 text-stone-700 dark:text-stone-300">
              <tr>
                <td className="px-6 py-3 font-medium">Read Bangla &amp; English Articles</td>
                <td className="px-6 py-3">Allowed</td>
                <td className="px-6 py-3">Allowed</td>
                <td className="px-6 py-3">Allowed</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-medium">Add New Thinkers &amp; Topics</td>
                <td className="px-6 py-3 text-stone-400">Restricted</td>
                <td className="px-6 py-3">Allowed</td>
                <td className="px-6 py-3">Allowed</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-medium">Edit / Delete Own Contributions</td>
                <td className="px-6 py-3 text-stone-400">Restricted</td>
                <td className="px-6 py-3">Allowed</td>
                <td className="px-6 py-3">Allowed</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-medium">Edit / Delete Any Archive Entry</td>
                <td className="px-6 py-3 text-stone-400">Restricted</td>
                <td className="px-6 py-3 text-stone-400">Restricted</td>
                <td className="px-6 py-3 font-semibold text-[#1E3A8A] dark:text-blue-400">
                  Full Authority
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-medium">Manage User Roles (RBAC)</td>
                <td className="px-6 py-3 text-stone-400">Restricted</td>
                <td className="px-6 py-3 text-stone-400">Restricted</td>
                <td className="px-6 py-3 font-semibold text-[#1E3A8A] dark:text-blue-400">
                  Full Authority
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Registered Users Table */}
      <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#1E3A8A] dark:text-blue-400" />
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Registered Accounts ({users.length})
            </h2>
          </div>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            Signed in as {user.email}
          </span>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-stone-500">Loading accounts...</div>
        ) : users.length === 0 ? (
          <div className="p-6 text-sm text-stone-500">
            No database user accounts found yet (currently signed in via server Admin Passcode).
          </div>
        ) : (
          <>
            {/* Mobile Account Cards */}
            <div className="md:hidden divide-y divide-stone-200 dark:divide-zinc-800">
              {users.map((account) => (
                <div key={account.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-stone-900 dark:text-stone-100 truncate">
                        {account.name}
                      </div>
                      <div className="text-xs text-stone-600 dark:text-stone-400 truncate">
                        {account.email}
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        account.role === 'admin'
                          ? 'text-[#1E3A8A] dark:text-blue-400'
                          : 'text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      {account.role === 'admin' ? 'Admin' : 'User'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-stone-500 font-mono-tabular">
                      Joined{' '}
                      {account.createdAt ? new Date(account.createdAt).toLocaleDateString() : '—'}
                    </span>
                    <button
                      type="button"
                      disabled={updatingId === account.id}
                      onClick={() => handleToggleRole(account)}
                      className="px-3.5 py-2 min-h-[44px] rounded-lg border border-stone-300 dark:border-zinc-700 text-xs font-medium hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-50 cursor-pointer"
                    >
                      {account.role === 'admin' ? 'Set as User' : 'Promote to Admin'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-stone-50 dark:bg-zinc-900/60 text-stone-500 dark:text-stone-400 border-b border-stone-200 dark:border-zinc-800">
                  <tr>
                    <th className="px-6 py-3 font-medium">Name</th>
                    <th className="px-6 py-3 font-medium">Email</th>
                    <th className="px-6 py-3 font-medium">Role</th>
                    <th className="px-6 py-3 font-medium">Joined</th>
                    <th className="px-6 py-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-zinc-800">
                  {users.map((account) => (
                    <tr key={account.id}>
                      <td className="px-6 py-3.5 font-medium text-stone-900 dark:text-stone-100">
                        {account.name}
                      </td>
                      <td className="px-6 py-3.5 text-stone-600 dark:text-stone-300">
                        {account.email}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`text-xs font-semibold ${
                            account.role === 'admin'
                              ? 'text-[#1E3A8A] dark:text-blue-400'
                              : 'text-stone-600 dark:text-stone-400'
                          }`}
                        >
                          {account.role === 'admin' ? 'Admin' : 'User'}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-xs text-stone-500 font-mono-tabular">
                        {account.createdAt
                          ? new Date(account.createdAt).toLocaleDateString()
                          : '—'}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <button
                          type="button"
                          disabled={updatingId === account.id}
                          onClick={() => handleToggleRole(account)}
                          className="px-3 py-1.5 min-h-[36px] rounded-md border border-stone-300 dark:border-zinc-700 text-xs font-medium hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-50 cursor-pointer"
                        >
                          {account.role === 'admin' ? 'Set as User' : 'Promote to Admin'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
