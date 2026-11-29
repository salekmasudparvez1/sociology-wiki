import { useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from './BrandLogo.tsx';

interface FooterProps {
  onSelectCategory?: (category: 'all' | 'classical' | 'others') => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpToCategory = (category: 'all' | 'classical' | 'others') => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (location.pathname !== '/') {
      navigate(`/?category=${category}`);
      return;
    }
    onSelectCategory?.(category);
  };

  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-zinc-800 bg-stone-100/70 dark:bg-zinc-900/50 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-stone-200 dark:border-zinc-800">
          <div className="max-w-md space-y-2.5">
            <BrandLogo className="h-11 sm:h-12 w-auto shrink-0" />
            <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Exploring the ideas that shaped society, culture, and human thought.
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Created by{' '}
              <span className="font-semibold text-stone-800 dark:text-stone-200">
                Salek Masud Parvez
              </span>
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-stone-700 dark:text-stone-300">
              <button
                type="button"
                onClick={() => jumpToCategory('all')}
                className="min-h-[40px] hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                All Thinkers
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory('classical')}
                className="min-h-[40px] hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                Classical
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory('others')}
                className="min-h-[40px] hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors cursor-pointer"
              >
                Anthropology
              </button>
              <a
                href="https://parvez.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors"
              >
                parvez.dev
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-stone-600 dark:text-stone-400">
              <a
                href="mailto:salekmasudparvez@gmail.com"
                className="hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors"
              >
                salekmasudparvez@gmail.com
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://wa.me/+8801829134844"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
          <span>© 2026 Sociology Thinkers</span>
          <span>Built by Salek Masud Parvez</span>
        </div>
      </div>
    </footer>
  );
}
