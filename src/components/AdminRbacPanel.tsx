import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BellRing,
  Eye,
  EyeOff,
  Link2,
  Menu,
  Newspaper,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import type { AuthUser, MarqueeNewsItem, NavMenuItem, UserRole } from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { useNotifications } from '../context/NotificationContext.tsx';
import { usePortal } from '../context/PortalContext.tsx';
import { authApi, portalApi } from '../services/api.ts';

type AdminTab = 'menus' | 'news' | 'notifications' | 'rbac';

const QUICK_NOTIFICATION_URLS = [
  { label: 'Karl Marx: Historical Materialism', url: '/thinkers/karl-marx/topics/historical-materialism' },
  { label: 'Max Weber: Protestant Ethic', url: '/thinkers/max-weber/topics/the-protestant-ethic' },
  { label: 'Émile Durkheim: Social Facts', url: '/thinkers/emile-durkheim/topics/social-facts-and-method' },
  { label: 'W. E. B. Du Bois: Double Consciousness', url: '/thinkers/web-du-bois/topics/double-consciousness-and-veil' },
];

export function AdminRbacPanel() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, token, openAuthModal } = useAuth();
  const { menuItems, newsItems, applyConfig } = usePortal();
  const {
    notifications,
    browserPermission,
    requestBrowserPermission,
    sendTestBrowserNotification,
    publishNotification,
    deleteNotification,
  } = useNotifications();

  const initialTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState<AdminTab>(
    initialTab === 'news' || initialTab === 'notifications' || initialTab === 'rbac'
      ? initialTab
      : 'menus'
  );
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Dynamic Menu Form State
  const [menuLabel, setMenuLabel] = useState('');
  const [menuLabelBn, setMenuLabelBn] = useState('');
  const [menuSlug, setMenuSlug] = useState('');
  const [savingMenu, setSavingMenu] = useState(false);

  // Marquee News Form State (kept independent from Live Notifications by default)
  const [newsTag, setNewsTag] = useState('Update');
  const [newsTitle, setNewsTitle] = useState('');
  const [newsTitleBn, setNewsTitleBn] = useState('');
  const [newsLink, setNewsLink] = useState('');
  const [newsBroadcast, setNewsBroadcast] = useState(false);
  const [savingNews, setSavingNews] = useState(false);

  // Live Notification Announcement Form State
  const [notifTag, setNotifTag] = useState('Announcement');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifTitleBn, setNotifTitleBn] = useState('');
  const [notifMessage, setNotifMessage] = useState('');
  const [notifMessageBn, setNotifMessageBn] = useState('');
  const [notifUrl, setNotifUrl] = useState('');
  const [notifVoice, setNotifVoice] = useState(true);
  const [notifAddToNews, setNotifAddToNews] = useState(false);
  const [savingNotif, setSavingNotif] = useState(false);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (
      tabParam === 'menus' ||
      tabParam === 'news' ||
      tabParam === 'notifications' ||
      tabParam === 'rbac'
    ) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const switchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  useEffect(() => {
    let active = true;
    async function loadUsers() {
      if (!token || user?.role !== 'admin') {
        setLoadingUsers(false);
        return;
      }
      try {
        setLoadingUsers(true);
        const list = await authApi.listUsers(token);
        if (active) setUsers(list);
      } catch (err) {
        if (active) setError((err as Error).message);
      } finally {
        if (active) setLoadingUsers(false);
      }
    }
    loadUsers();
    return () => {
      active = false;
    };
  }, [token, user?.role]);

  const notifySuccess = (msg: string) => {
    setError(null);
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  const handleToggleRole = async (target: AuthUser) => {
    if (!token) return;
    const nextRole: UserRole = target.role === 'admin' ? 'user' : 'admin';
    try {
      setUpdatingId(target.id);
      setError(null);
      const updated = await authApi.updateUserRole(token, target.id, nextRole);
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      notifySuccess(`Updated ${updated.name} to ${updated.role}.`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCreateMenu = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !menuLabel.trim()) return;
    setSavingMenu(true);
    setError(null);
    try {
      const cfg = await portalApi.createMenu(
        {
          label: menuLabel.trim(),
          labelBn: menuLabelBn.trim() || undefined,
          slug: menuSlug.trim() || undefined,
          isActive: true,
        },
        token
      );
      applyConfig(cfg);
      setMenuLabel('');
      setMenuLabelBn('');
      setMenuSlug('');
      notifySuccess('Dynamic navbar menu added and synced live.');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSavingMenu(false);
    }
  };

  const handleToggleMenuActive = async (item: NavMenuItem) => {
    if (!token) return;
    setError(null);
    try {
      const cfg = await portalApi.updateMenu(item.id, { isActive: !item.isActive }, token);
      applyConfig(cfg);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleMoveMenu = async (index: number, direction: -1 | 1) => {
    if (!token) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= menuItems.length) return;
    const current = menuItems[index];
    const swap = menuItems[targetIdx];
    try {
      await portalApi.updateMenu(current.id, { order: swap.order }, token);
      const cfg = await portalApi.updateMenu(swap.id, { order: current.order }, token);
      applyConfig(cfg);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleDeleteMenu = async (item: NavMenuItem) => {
    if (!token) return;
    setError(null);
    try {
      const cfg = await portalApi.deleteMenu(item.id, token);
      applyConfig(cfg);
      notifySuccess(`Removed "${item.label}" from navbar.`);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleCreateNews = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !newsTitle.trim()) return;
    setSavingNews(true);
    setError(null);
    try {
      const cfg = await portalApi.createNews(
        {
          tag: newsTag.trim() || 'Notice',
          title: newsTitle.trim(),
          titleBn: newsTitleBn.trim() || undefined,
          linkUrl: newsLink.trim() || undefined,
          isActive: true,
          broadcastNotification: newsBroadcast,
        },
        token
      );
      applyConfig(cfg);
      setNewsTitle('');
      setNewsTitleBn('');
      setNewsLink('');
      notifySuccess(
        newsBroadcast
          ? 'Marquee news published and announced live to connected users.'
          : 'Marquee news headline published.'
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSavingNews(false);
    }
  };

  const handleToggleNewsActive = async (item: MarqueeNewsItem) => {
    if (!token) return;
    setError(null);
    try {
      const cfg = await portalApi.updateNews(item.id, { isActive: !item.isActive }, token);
      applyConfig(cfg);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleDeleteNews = async (item: MarqueeNewsItem) => {
    if (!token) return;
    setError(null);
    try {
      const cfg = await portalApi.deleteNews(item.id, token);
      applyConfig(cfg);
      notifySuccess('News headline deleted.');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handlePublishNotification = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !notifTitle.trim() || !notifUrl.trim()) return;
    setSavingNotif(true);
    setError(null);
    try {
      if (browserPermission === 'default') {
        await requestBrowserPermission();
      }
      await publishNotification(
        {
          tag: notifTag.trim() || 'Announcement',
          title: notifTitle.trim(),
          titleBn: notifTitleBn.trim() || undefined,
          message: notifMessage.trim() || undefined,
          messageBn: notifMessageBn.trim() || undefined,
          url: notifUrl.trim(),
          announceVoice: notifVoice,
          alsoAddToNews: notifAddToNews,
        },
        token
      );
      setNotifTitle('');
      setNotifTitleBn('');
      setNotifMessage('');
      setNotifMessageBn('');
      setNotifUrl('');
      notifySuccess('Notification URL announced in-app and via browser notifications.');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSavingNotif(false);
    }
  };

  const handleDeleteNotification = async (id: string) => {
    if (!token) return;
    setError(null);
    try {
      await deleteNotification(id, token);
      notifySuccess('Notification removed.');
    } catch (err) {
      setError((err as Error).message);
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
          Sign in with an Admin JWT account to manage dynamic navbar menus, marquee news headlines, and user RBAC permissions.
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
            onClick={() =>
              openAuthModal('Sign in with an Administrator account to open the Admin Console.')
            }
            className="px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium bg-[#1E3A8A] text-white hover:bg-[#172554] cursor-pointer"
          >
            Admin Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-20 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-stone-200 dark:border-zinc-800">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1E3A8A] dark:text-stone-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Directory</span>
          </Link>
          <h1 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50">
            Admin Console · Menu, News &amp; RBAC
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-600 dark:text-stone-400 font-bengali">
            ডাইনামিক নেভিগেশন মেনু, নিউজ ফিড টিকার এবং ব্যবহারকারী অনুমতি নিয়ন্ত্রণ
          </p>
        </div>

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="inline-flex flex-wrap p-1 rounded-xl bg-stone-200/80 dark:bg-zinc-800 text-xs font-semibold gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'menus'}
            onClick={() => switchTab('menus')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'menus'
                ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            <Menu className="w-3.5 h-3.5" />
            <span>Menus ({menuItems.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'news'}
            onClick={() => switchTab('news')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'news'
                ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5" />
            <span>News ({newsItems.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'notifications'}
            onClick={() => switchTab('notifications')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'notifications'
                ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            <BellRing className="w-3.5 h-3.5" />
            <span>Notifications ({notifications.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rbac'}
            onClick={() => switchTab('rbac')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'rbac'
                ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-300'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>RBAC Users</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-sm text-red-800 dark:text-red-200"
        >
          {error}
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="p-3.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-sm text-emerald-800 dark:text-emerald-200"
        >
          {successMsg}
        </div>
      )}

      {/* TAB 1: Dynamic Navbar Menus */}
      {activeTab === 'menus' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Add Dynamic Category to W3Schools-Style Navbar
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Menu items created here appear live in the horizontal category bar (e.g., Classical, Religion, Political Economy, Urban &amp; Race) and inside the Add Thinker selector.
            </p>
            <form onSubmit={handleCreateMenu} className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                  Menu Label (English) *
                </label>
                <input
                  type="text"
                  required
                  value={menuLabel}
                  onChange={(e) => setMenuLabel(e.target.value)}
                  placeholder="e.g., Feminist Theory"
                  className="w-full px-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                  মেনু নাম (বাংলা)
                </label>
                <input
                  type="text"
                  value={menuLabelBn}
                  onChange={(e) => setMenuLabelBn(e.target.value)}
                  placeholder="যেমন: নারীবাদী তত্ত্ব"
                  className="w-full px-3.5 py-2.5 min-h-[42px] text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                  URL Slug (optional)
                </label>
                <input
                  type="text"
                  value={menuSlug}
                  onChange={(e) => setMenuSlug(e.target.value)}
                  placeholder="auto-generated"
                  className="w-full px-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>
              <button
                type="submit"
                disabled={savingMenu}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg text-sm font-semibold bg-[#1E3A8A] hover:bg-[#172554] text-white disabled:opacity-60 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{savingMenu ? 'Adding...' : 'Add Menu Item'}</span>
              </button>
            </form>
          </section>

          <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                Active &amp; Scheduled Navbar Categories
              </h2>
              <span className="text-xs text-stone-500 font-mono-tabular">
                {menuItems.filter((m) => m.isActive).length} visible
              </span>
            </div>

            <div className="divide-y divide-stone-200 dark:divide-zinc-800">
              {menuItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tabular text-xs text-stone-400">
                        #{idx + 1}
                      </span>
                      <span className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                        {item.label}
                      </span>
                      {item.labelBn && (
                        <span className="text-xs font-bengali text-[#4F46E5] dark:text-[#818CF8]">
                          ({item.labelBn})
                        </span>
                      )}
                      <span className="text-xs text-stone-500 font-mono-tabular">
                        · /{item.slug}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMoveMenu(idx, -1)}
                      aria-label={`Move ${item.label} left`}
                      className="w-9 h-9 rounded-lg border border-stone-200 dark:border-zinc-700 flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === menuItems.length - 1}
                      onClick={() => handleMoveMenu(idx, 1)}
                      aria-label={`Move ${item.label} right`}
                      className="w-9 h-9 rounded-lg border border-stone-200 dark:border-zinc-700 flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleMenuActive(item)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border text-xs font-medium cursor-pointer ${
                        item.isActive
                          ? 'border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30'
                          : 'border-stone-300 dark:border-zinc-700 text-stone-500'
                      }`}
                    >
                      {item.isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{item.isActive ? 'Visible' : 'Hidden'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMenu(item)}
                      aria-label={`Delete ${item.label}`}
                      className="w-9 h-9 rounded-lg border border-stone-200 dark:border-zinc-700 flex items-center justify-center text-stone-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Marquee News Feed Manager */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Publish to Live Marquee News Feed
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Headlines stream continuously underneath the W3Schools navbar in English or Bangla depending on the reader’s language mode.
            </p>
            <form onSubmit={handleCreateNews} className="mt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Tag / Topic Prefix
                  </label>
                  <input
                    type="text"
                    value={newsTag}
                    onChange={(e) => setNewsTag(e.target.value)}
                    placeholder="e.g., Research, Seminar, Notice"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Target Link (optional: /thinkers/... or https://...)
                  </label>
                  <input
                    type="text"
                    value={newsLink}
                    onChange={(e) => setNewsLink(e.target.value)}
                    placeholder="/thinkers/max-weber/topics/the-protestant-ethic"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Headline (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={newsTitle}
                    onChange={(e) => setNewsTitle(e.target.value)}
                    placeholder="New study note published on Weber's Bureaucracy..."
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                    শিরোনাম (বাংলা)
                  </label>
                  <input
                    type="text"
                    value={newsTitleBn}
                    onChange={(e) => setNewsTitleBn(e.target.value)}
                    placeholder="ওয়েবারের আমলাতন্ত্র বিষয়ক নতুন প্রবন্ধ যুক্ত হয়েছে..."
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-stone-600 dark:text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newsBroadcast}
                    onChange={(e) => setNewsBroadcast(e.target.checked)}
                    className="w-4 h-4 rounded border-stone-300 text-[#4F46E5] focus:ring-[#4F46E5]"
                  />
                  <span>Also broadcast as a live notification announcement</span>
                </label>

                <button
                  type="submit"
                  disabled={savingNews}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg text-sm font-semibold bg-[#1E3A8A] hover:bg-[#172554] text-white disabled:opacity-60 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{savingNews ? 'Publishing...' : 'Publish News Headline'}</span>
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                Marquee Ticker Headlines
              </h2>
              <span className="text-xs text-stone-500 font-mono-tabular">
                {newsItems.filter((n) => n.isActive).length} active
              </span>
            </div>

            <div className="divide-y divide-stone-200 dark:divide-zinc-800">
              {newsItems.map((item) => (
                <div
                  key={item.id}
                  className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                      {item.tag && (
                        <span className="font-semibold text-[#1E3A8A] dark:text-blue-400 mr-1.5">
                          {item.tag}:
                        </span>
                      )}
                      {item.title}
                    </div>
                    {item.titleBn && (
                      <div className="text-xs font-bengali text-stone-600 dark:text-stone-300">
                        {item.titleBn}
                      </div>
                    )}
                    {item.linkUrl && (
                      <div className="text-[11px] font-mono-tabular text-stone-400 truncate">
                        Link: {item.linkUrl}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleNewsActive(item)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border text-xs font-medium cursor-pointer ${
                        item.isActive
                          ? 'border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30'
                          : 'border-stone-300 dark:border-zinc-700 text-stone-500'
                      }`}
                    >
                      {item.isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{item.isActive ? 'Live' : 'Paused'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteNews(item)}
                      aria-label="Delete news headline"
                      className="w-9 h-9 rounded-lg border border-stone-200 dark:border-zinc-700 flex items-center justify-center text-stone-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Live Notification URL Announcer */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100">
                Browser Push Notification Status:{' '}
                <span className="text-[#4F46E5] dark:text-indigo-300 capitalize">
                  {browserPermission}
                </span>
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                {browserPermission === 'granted'
                  ? 'Connected readers with permission receive native OS/browser alerts whenever you announce a Notification URL.'
                  : browserPermission === 'denied'
                    ? 'Notifications are blocked in your browser site settings. Allow them from the address bar icon.'
                    : 'Enable browser notifications so new announcements also pop up in your OS/browser notification tray.'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {browserPermission === 'granted' ? (
                <button
                  type="button"
                  onClick={() => void sendTestBrowserNotification()}
                  className="px-3.5 py-2 rounded-lg border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-[#4F46E5] dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Send Test Browser Alert
                </button>
              ) : browserPermission === 'default' ? (
                <button
                  type="button"
                  onClick={() => void requestBrowserPermission()}
                  className="px-3.5 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold cursor-pointer"
                >
                  Enable Browser Alerts
                </button>
              ) : null}
            </div>
          </section>

          <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Create &amp; Announce Notification URL
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Publishing a Notification URL triggers a live announcement banner, chime/voice cue, and browser notification across connected readers immediately.
            </p>

            <form onSubmit={handlePublishNotification} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Tag
                  </label>
                  <input
                    type="text"
                    value={notifTag}
                    onChange={(e) => setNotifTag(e.target.value)}
                    placeholder="Announcement / New Study / Alert"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Notification URL * <span className="text-stone-400 font-normal">(/thinkers/... or https://...)</span>
                  </label>
                  <div className="relative">
                    <Link2 className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={notifUrl}
                      onChange={(e) => setNotifUrl(e.target.value)}
                      placeholder="/thinkers/max-weber/topics/the-protestant-ethic"
                      className="w-full pl-9 pr-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="text-stone-500 dark:text-stone-400">Quick URLs:</span>
                {QUICK_NOTIFICATION_URLS.map((preset) => (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => setNotifUrl(preset.url)}
                    className="px-2.5 py-1 rounded-md border border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-stone-300 hover:border-[#4F46E5] cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Announcement Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={notifTitle}
                    onChange={(e) => setNotifTitle(e.target.value)}
                    placeholder="New study note added: Max Weber on Bureaucracy"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                    ঘোষণার শিরোনাম (বাংলা)
                  </label>
                  <input
                    type="text"
                    value={notifTitleBn}
                    onChange={(e) => setNotifTitleBn(e.target.value)}
                    placeholder="নতুন অধ্যায় যুক্ত হয়েছে: ম্যাক্স ওয়েবার"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Summary Message (English)
                  </label>
                  <input
                    type="text"
                    value={notifMessage}
                    onChange={(e) => setNotifMessage(e.target.value)}
                    placeholder="Tap to open the full bilingual Wikipedia-style topic guide."
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                    বিস্তারিত বার্তা (বাংলা)
                  </label>
                  <input
                    type="text"
                    value={notifMessageBn}
                    onChange={(e) => setNotifMessageBn(e.target.value)}
                    placeholder="সম্পূর্ণ বাংলা ও ইংরেজি পরিভাষাসহ প্রবন্ধ পড়তে ক্লিক করুন।"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-900 text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 dark:text-stone-300">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifVoice}
                      onChange={(e) => setNotifVoice(e.target.checked)}
                      className="w-4 h-4 rounded border-stone-300 text-[#4F46E5]"
                    />
                    <span>Voice &amp; chime announcement</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifAddToNews}
                      onChange={(e) => setNotifAddToNews(e.target.checked)}
                      className="w-4 h-4 rounded border-stone-300 text-[#4F46E5]"
                    />
                    <span>Also add to Marquee News</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={savingNotif}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg text-sm font-semibold bg-[#1E3A8A] hover:bg-[#172554] text-white disabled:opacity-60 cursor-pointer"
                >
                  <BellRing className="w-4 h-4" />
                  <span>{savingNotif ? 'Announcing...' : 'Create & Announce URL'}</span>
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                Broadcast History
              </h2>
              <span className="text-xs text-stone-500 font-mono-tabular">
                {notifications.length} total
              </span>
            </div>

            <div className="divide-y divide-stone-200 dark:divide-zinc-800">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      <span className="text-[#4F46E5] dark:text-[#818CF8] mr-1.5">
                        [{item.tag || 'Announcement'}]
                      </span>
                      {item.title}
                    </div>
                    {item.titleBn && (
                      <div className="text-xs font-bengali text-stone-600 dark:text-stone-300">
                        {item.titleBn}
                      </div>
                    )}
                    <div className="text-xs font-mono-tabular text-stone-500 dark:text-stone-400 truncate">
                      URL: {item.url}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteNotification(item.id)}
                    aria-label={`Delete notification ${item.title}`}
                    className="w-9 h-9 rounded-lg border border-stone-200 dark:border-zinc-700 flex items-center justify-center text-stone-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: User Roles & RBAC */}
      {activeTab === 'rbac' && (
        <div className="space-y-6">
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
                    <td className="px-6 py-3 font-medium">Edit / Delete Any Archive Entry</td>
                    <td className="px-6 py-3 text-stone-400">Restricted</td>
                    <td className="px-6 py-3 text-stone-400">Restricted</td>
                    <td className="px-6 py-3 font-semibold text-[#1E3A8A] dark:text-blue-400">
                      Full Authority
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3 font-medium">Manage Dynamic Menus &amp; News Feed</td>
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

            {loadingUsers ? (
              <div className="p-6 text-sm text-stone-500">Loading accounts...</div>
            ) : users.length === 0 ? (
              <div className="p-6 text-sm text-stone-500">
                No database user accounts found yet (currently signed in via server Admin Passcode).
              </div>
            ) : (
              <>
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
      )}
    </div>
  );
}
