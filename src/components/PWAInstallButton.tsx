import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, ExternalLink, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';

interface PWAInstallButtonProps {
  variant?: 'header' | 'drawer';
  onAction?: () => void;
}

export function PWAInstallButton({ variant = 'header', onAction }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        onAction?.();
        return;
      }
    }
    setShowGuide(true);
  };

  const buttonLabel = isInstallable ? 'Install App' : 'Get App';

  return (
    <>
      {variant === 'drawer' ? (
        <button
          type="button"
          onClick={handleClick}
          className="w-full flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-md text-sm font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] hover:opacity-95 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Install Mobile App</span>
          </span>
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          title={
            isInstallable
              ? 'Click to install Sociology Thinkers app directly'
              : 'Install Sociology Thinkers app on mobile or desktop'
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/90 dark:bg-indigo-950/45 text-xs font-semibold text-[#4F46E5] dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden lg:inline">{buttonLabel}</span>
          <span className="lg:hidden">Install</span>
        </button>
      )}

      {showGuide &&
        createPortal(
          <div
            className="fixed inset-0 z-[85] flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
          >
            <div className="w-full max-w-md rounded-t-3xl sm:rounded-xl border border-stone-200 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-[#181A20] text-stone-900 dark:text-stone-100 shadow-2xl overflow-hidden">
              <div
                className="sm:hidden w-10 h-1.5 bg-stone-300 dark:bg-zinc-700 rounded-full mx-auto mt-2.5 shrink-0"
                aria-hidden="true"
              />
              <div className="px-5 py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-[#1E2027]">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white flex items-center justify-center shrink-0">
                    <Smartphone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2
                      id="pwa-install-guide-title"
                      className="font-editorial text-lg font-bold leading-tight"
                    >
                      Install Sociology Thinkers App
                    </h2>
                    <p className="text-xs text-stone-500 dark:text-stone-400 font-bengali">
                      সরাসরি অ্যাপ হিসেবে ইনস্টল ও অফলাইনে ব্যবহার করুন
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Close install dialog"
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-stone-500 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-5 space-y-4 text-sm">
                {isInIframe && (
                  <div className="p-3.5 rounded-lg border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/35 space-y-2.5">
                    <p className="text-xs text-stone-700 dark:text-stone-200 leading-relaxed">
                      You are viewing the app inside an embedded preview window, where browsers pause one-click app installation. Open the standalone URL in a new tab to install directly with one click:
                    </p>
                    <a
                      href={typeof window !== 'undefined' ? window.location.href : '/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowGuide(false)}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold transition-colors"
                    >
                      <span>Open Full Site for One-Click Install</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                {isIOS ? (
                  <div className="space-y-3">
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                      On iPhone and iPad, Safari installs web apps via Add to Home Screen:
                    </p>
                    <ol className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-200">
                      <li className="flex items-start gap-2.5 p-3 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <span className="font-mono-tabular font-bold text-[#4F46E5] dark:text-indigo-400">
                          1.
                        </span>
                        <span>
                          Tap the{' '}
                          <strong className="inline-flex items-center gap-1">
                            <Share className="w-3.5 h-3.5 inline" /> Share
                          </strong>{' '}
                          button in Safari’s bottom bar.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5 p-3 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <span className="font-mono-tabular font-bold text-[#4F46E5] dark:text-indigo-400">
                          2.
                        </span>
                        <span>
                          Tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.
                        </span>
                      </li>
                    </ol>
                  </div>
                ) : (
                  <div className="space-y-2.5 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    <p>
                      When opened directly in Chrome, Edge, or Android browser, the <strong>Install App</strong> button triggers instant one-click installation without extra steps.
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      Includes offline article caching, home-screen shortcuts, and live notification support.
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setShowGuide(false);
                    onAction?.();
                  }}
                  className="w-full py-2.5 min-h-[44px] rounded-lg bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
