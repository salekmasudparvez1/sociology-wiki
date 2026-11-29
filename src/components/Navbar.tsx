import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ExternalLink, Menu, Plus, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { BrandLogo } from './BrandLogo.tsx';

interface NavbarProps {
  activeCategory?: string;
  onSelectCategory?: (category: 'all' | 'classical' | 'others') => void;
  onOpenAddModal: () => void;
}

export function Navbar({ activeCategory, onSelectCategory, onOpenAddModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();

  const handleCategoryNav = (category: 'all' | 'classical' | 'others') => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/?category=${category}`);
      return;
    }
    onSelectCategory?.(category);
  };

  const handleAddClick = () => {
    setMobileOpen(false);
    if (!user) {
      openAuthModal('Please sign in with a User or Admin account to add a sociology thinker.');
      return;
    }
    onOpenAddModal();
  };

  return (
    <header className="relative md:sticky md:top-0 z-40 border-b border-stone-200 dark:border-zinc-800 bg-[#FBF9F5]/95 dark:bg-[#121316]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Custom SVG Brand Wordmark */}
        <Link
          to="/"
          onClick={() => onSelectCategory?.('all')}
          aria-label="Sociology Thinkers home"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6366F1]"
        >
          <BrandLogo className="h-9 sm:h-11 md:h-12 w-auto shrink-0" />
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-stone-600 dark:text-stone-300"
        >
          <button
            type="button"
            onClick={() => handleCategoryNav('all')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              location.pathname === '/' && (!activeCategory || activeCategory === 'all')
                ? 'border-[#1E3A8A] dark:border-blue-400 text-stone-950 dark:text-white'
                : 'border-transparent hover:text-stone-950 dark:hover:text-white'
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('classical')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              location.pathname === '/' && activeCategory === 'classical'
                ? 'border-[#1E3A8A] dark:border-blue-400 text-stone-950 dark:text-white'
                : 'border-transparent hover:text-stone-950 dark:hover:text-white'
            }`}
          >
            Classical
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('others')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              location.pathname === '/' && activeCategory === 'others'
                ? 'border-[#1E3A8A] dark:border-blue-400 text-stone-950 dark:text-white'
                : 'border-transparent hover:text-stone-950 dark:hover:text-white'
            }`}
          >
            Others
          </button>
          <Link
            to="/thinkers/karl-marx/topics/historical-materialism"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              location.pathname.startsWith('/thinkers/')
                ? 'border-[#1E3A8A] dark:border-blue-400 text-stone-950 dark:text-white'
                : 'border-transparent hover:text-stone-950 dark:hover:text-white'
            }`}
          >
            Encyclopedia
          </Link>
          {user?.role === 'admin' ? (
            <Link
              to="/admin"
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                location.pathname === '/admin'
                  ? 'border-[#1E3A8A] dark:border-blue-400 text-stone-950 dark:text-white'
                  : 'border-transparent hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              RBAC Admin
            </Link>
          ) : (
            <a
              href="https://parvez.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-stone-950 dark:hover:text-white transition-colors"
            >
              <span>parvez.dev</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleAddClick}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium bg-[#1E3A8A] hover:bg-[#172554] dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add Thinker</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-zinc-800 bg-[#FBF9F5] dark:bg-[#121316] px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleCategoryNav('all')}
            className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            All Thinkers
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('classical')}
            className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            Classical
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('others')}
            className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            Anthropology &amp; Others
          </button>
          <a
            href="https://parvez.dev"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-zinc-800"
          >
            <span>parvez.dev</span>
            <ExternalLink className="w-4 h-4 text-stone-400" />
          </a>
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-[#1E3A8A] dark:text-blue-400 hover:bg-stone-100 dark:hover:bg-zinc-800"
            >
              RBAC Admin Console
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
