import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';

export function PWAInstallBanner() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [installing, setInstalling] = useState(false);

  if (isInstalled || dismissed || !isInstallable || isIOS) {
    return null;
  }

  const handleInstallNow = async () => {
    setInstalling(true);
    try {
      await install();
    } finally {
      setInstalling(false);
    }
  };

  return (
    <div
      role="region"
      aria-label="Install Sociology Thinkers app"
      className="fixed bottom-20 md:bottom-6 left-3 sm:left-6 z-[55] max-w-xs sm:max-w-sm rounded-xl border border-indigo-200 dark:border-indigo-800/80 bg-white dark:bg-[#1A1C22] text-stone-900 dark:text-stone-100 shadow-2xl p-3.5"
    >
      <div className="flex items-start gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#8B5CF6] text-white flex items-center justify-center shrink-0">
          <Smartphone className="w-5 h-5" aria-hidden="true" />
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-xs sm:text-sm font-bold leading-tight">
                Install Sociology Thinkers
              </h3>
              <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400 leading-snug">
                One-click website install for offline reading &amp; app launch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss app install prompt"
              className="w-7 h-7 -mr-1 -mt-1 rounded-md flex items-center justify-center text-stone-400 hover:text-stone-800 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              disabled={installing}
              onClick={handleInstallNow}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{installing ? 'Installing...' : 'Install Now'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="px-2.5 py-1.5 rounded-lg text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
            >
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
