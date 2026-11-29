import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 md:bottom-6 md:right-6 z-30 w-11 h-11 rounded-full border border-stone-300 dark:border-zinc-700 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm text-stone-800 dark:text-stone-100 shadow-lg flex items-center justify-center hover:bg-stone-100 dark:hover:bg-zinc-800 active:scale-95 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
