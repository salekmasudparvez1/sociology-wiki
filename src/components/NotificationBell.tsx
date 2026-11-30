import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Bell,
  BellOff,
  BellRing,
  CheckCheck,
  ExternalLink,
  Plus,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AppNotification } from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { useNotifications } from '../context/NotificationContext.tsx';
import { useReader } from '../context/ReaderContext.tsx';

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return new Date(iso).toLocaleDateString();
}

function NotificationUrlLink({
  item,
  onClick,
}: {
  item: AppNotification;
  onClick: () => void;
}) {
  const safeUrl = (item.url || '/').trim();
  const isInternal = safeUrl.startsWith('/') && !safeUrl.startsWith('//');

  if (isInternal) {
    return (
      <Link
        to={safeUrl}
        onClick={onClick}
        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#818CF8] hover:underline break-all"
      >
        <span>Open Link: {safeUrl}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <a
      href={safeUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#818CF8] hover:underline break-all"
    >
      <span>Open External URL</span>
      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const { langMode } = useReader();
  const {
    notifications,
    unreadCount,
    unreadIds,
    voiceEnabled,
    browserPermission,
    toggleVoice,
    requestBrowserPermission,
    sendTestBrowserNotification,
    markAllRead,
    markOneRead,
  } = useNotifications();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Announcements & Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
        aria-expanded={open}
        className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
      >
        <Bell className="w-4 h-4" aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-md bg-[#4F46E5] text-white text-[10px] font-mono-tabular font-bold flex items-center justify-center shadow-xs">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[80] flex justify-end">
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Live notification announcements"
              className="relative z-10 w-full max-w-sm h-full flex flex-col border-l border-stone-200 dark:border-zinc-800 bg-[#FBF9F5] dark:bg-[#181A20] text-stone-900 dark:text-stone-100 shadow-2xl"
            >
              <div className="px-4 py-3.5 border-b border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1E2027] flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <BellRing className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" aria-hidden="true" />
                  <h2 className="text-sm font-semibold">Live Announcements</h2>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={toggleVoice}
                    title={
                      voiceEnabled ? 'Mute voice/chime announcement' : 'Enable voice/chime announcement'
                    }
                    aria-label={voiceEnabled ? 'Mute voice announcement' : 'Enable voice announcement'}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    {voiceEnabled ? (
                      <Volume2 className="w-4 h-4 text-[#4F46E5]" />
                    ) : (
                      <VolumeX className="w-4 h-4" />
                    )}
                  </button>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllRead}
                      title="Mark all as read"
                      aria-label="Mark all as read"
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                    >
                      <CheckCheck className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close notifications"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-500 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Browser Push Notification Opt-In / Test Bar */}
              <div className="px-4 py-2.5 border-b border-stone-200 dark:border-zinc-800 bg-indigo-50/70 dark:bg-indigo-950/35 flex items-center justify-between gap-2 text-xs shrink-0">
                {browserPermission === 'granted' ? (
                  <>
                    <span className="text-emerald-700 dark:text-emerald-300 font-medium">
                      Browser alerts are active
                    </span>
                    <button
                      type="button"
                      onClick={() => void sendTestBrowserNotification()}
                      className="px-2.5 py-1 rounded-md border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-zinc-900 text-[#4F46E5] dark:text-indigo-300 font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-indigo-50 dark:hover:bg-zinc-800"
                    >
                      Test Alert
                    </button>
                  </>
                ) : browserPermission === 'denied' ? (
                  <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
                    <BellOff className="w-3.5 h-3.5 shrink-0" />
                    <span>Browser notifications blocked in site settings.</span>
                  </span>
                ) : browserPermission === 'unsupported' ? (
                  <span className="text-stone-500 dark:text-stone-400">
                    In-app live announcements active.
                  </span>
                ) : (
                  <>
                    <span className="text-stone-700 dark:text-stone-200">
                      Notify in browser when URLs post?
                    </span>
                    <button
                      type="button"
                      onClick={() => void requestBrowserPermission()}
                      className="px-2.5 py-1 rounded-md bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Allow Browser Alerts
                    </button>
                  </>
                )}
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-stone-200 dark:divide-zinc-800">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-xs text-stone-500 dark:text-stone-400">
                    No announcements published yet.
                  </div>
                ) : (
                  notifications.map((item) => {
                    const isUnread = unreadIds.has(item.id);
                    const title =
                      langMode === 'bn' && item.titleBn ? item.titleBn : item.title;
                    const message =
                      langMode === 'bn' && item.messageBn ? item.messageBn : item.message;

                    return (
                      <div
                        key={item.id}
                        className={`p-4 transition-colors ${
                          isUnread ? 'bg-indigo-50/40 dark:bg-indigo-950/20' : 'bg-transparent'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular text-stone-500 dark:text-stone-400">
                          <span className="font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
                            {item.tag || 'Announcement'}
                          </span>
                          <span>{formatRelativeTime(item.createdAt)}</span>
                        </div>
                        <h3 className="mt-1 text-sm font-semibold text-stone-900 dark:text-stone-100 leading-snug font-bengali">
                          {title}
                        </h3>
                        {message && (
                          <p className="mt-1 text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-bengali">
                            {message}
                          </p>
                        )}
                        <NotificationUrlLink
                          item={item}
                          onClick={() => {
                            markOneRead(item.id);
                            setOpen(false);
                          }}
                        />
                      </div>
                    );
                  })
                )}
              </div>

              {user?.role === 'admin' && (
                <div className="px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1E2027] flex justify-end shrink-0">
                  <Link
                    to="/admin?tab=notifications"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1E3A8A] text-white text-xs font-semibold hover:bg-[#172554]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create Notification URL</span>
                  </Link>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
