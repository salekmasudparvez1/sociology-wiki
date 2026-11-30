import { Link } from 'react-router-dom';
import { ArrowUpRight, BellRing, ExternalLink, Megaphone, X } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext.tsx';
import { useReader } from '../context/ReaderContext.tsx';

export function NotificationAnnouncementBanner() {
  const {
    activeAnnouncement,
    browserPermission,
    requestBrowserPermission,
    dismissAnnouncement,
    markOneRead,
  } = useNotifications();
  const { langMode } = useReader();

  if (!activeAnnouncement) return null;

  const title =
    langMode === 'bn' && activeAnnouncement.titleBn
      ? activeAnnouncement.titleBn
      : activeAnnouncement.title;
  const message =
    langMode === 'bn' && activeAnnouncement.messageBn
      ? activeAnnouncement.messageBn
      : activeAnnouncement.message;

  const safeUrl = (activeAnnouncement.url || '/').trim();
  const isInternal = safeUrl.startsWith('/') && !safeUrl.startsWith('//');

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 left-3 sm:left-auto sm:w-[400px] z-[75] rounded-xl border border-indigo-200 dark:border-indigo-800/80 bg-white dark:bg-[#1A1C22] text-stone-900 dark:text-stone-100 shadow-2xl p-4"
    >
      <div className="flex items-start gap-3">
        <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white flex items-center justify-center shrink-0 mt-0.5">
          <Megaphone className="w-4 h-4" aria-hidden="true" />
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
              {activeAnnouncement.tag || 'Live Announcement'}
            </span>
            <button
              type="button"
              onClick={dismissAnnouncement}
              aria-label="Dismiss announcement"
              className="w-7 h-7 -mr-1 -mt-1 rounded-md flex items-center justify-center text-stone-400 hover:text-stone-800 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h3 className="mt-0.5 text-sm font-bold leading-snug font-bengali">{title}</h3>
          {message && (
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-2 font-bengali">
              {message}
            </p>
          )}

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            {isInternal ? (
              <Link
                to={safeUrl}
                onClick={() => {
                  markOneRead(activeAnnouncement.id);
                  dismissAnnouncement();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white text-xs font-semibold transition-colors"
              >
                <span>Open Notification URL</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  markOneRead(activeAnnouncement.id);
                  dismissAnnouncement();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white text-xs font-semibold transition-colors"
              >
                <span>Open Notification URL</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}

            {browserPermission === 'default' && (
              <button
                type="button"
                onClick={() => void requestBrowserPermission()}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 text-xs font-medium text-[#4F46E5] dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 cursor-pointer"
              >
                <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Notify in Browser</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
