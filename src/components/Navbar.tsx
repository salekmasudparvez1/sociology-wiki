import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LogIn,
  Menu,
  Plus,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { usePortal } from '../context/PortalContext.tsx';
import { useReader } from '../context/ReaderContext.tsx';
import { BrandLogo } from './BrandLogo.tsx';
import { NewsMarquee } from './NewsMarquee.tsx';
import { NotificationBell } from './NotificationBell.tsx';
import { PWAInstallButton } from './PWAInstallButton.tsx';

interface NavbarProps {
  activeCategory?: string;
  onSelectCategory?: (category: string) => void;
  onOpenAddModal: () => void;
}

export function Navbar({ activeCategory = 'all', onSelectCategory, onOpenAddModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const subNavRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, hasConsoleAccess, hasPermission, openAuthModal } = useAuth();
  const { activeMenuItems } = usePortal();
  const { langMode } = useReader();

  const handleCategoryNav = (categorySlug: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(categorySlug === 'all' ? '/' : `/?category=${encodeURIComponent(categorySlug)}`);
      return;
    }
    onSelectCategory?.(categorySlug);
  };

  const handleAddClick = () => {
    setMobileOpen(false);
    if (!user) {
      openAuthModal('Please sign in to add a sociology thinker.');
      return;
    }
    if (!hasPermission('create_thinker')) {
      openAuthModal('Your account does not currently have the "Add Thinkers" permission.');
      return;
    }
    onOpenAddModal();
  };

  const scrollSubNav = (direction: 'left' | 'right') => {
    if (!subNavRef.current) return;
    subNavRef.current.scrollBy({
      left: direction === 'left' ? -220 : 220,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative md:sticky md:top-0 z-40">
      {/* Tier 1: Clean 3-Zone Top Bar */}
      <header className="border-b border-stone-200 dark:border-zinc-800 bg-[#FBF9F5]/95 dark:bg-[#121316]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            onClick={() => onSelectCategory?.('all')}
            aria-label="Sociology Thinkers home"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6366F1]"
          >
            <BrandLogo className="h-9 sm:h-10 md:h-11 w-auto shrink-0" />
          </Link>

          {/* Zone 2: Concise Single-Line Top Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-300"
          >
            <button
              type="button"
              onClick={() => handleCategoryNav('all')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                location.pathname === '/' && activeCategory === 'all'
                  ? 'border-[#1E3A8A] dark:border-blue-400 text-stone-950 dark:text-white'
                  : 'border-transparent hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Directory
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
            {hasConsoleAccess ? (
              <Link
                to="/admin"
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  location.pathname === '/admin'
                    ? 'border-[#1E3A8A] dark:border-blue-400 text-stone-950 dark:text-white'
                    : 'border-transparent hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-blue-400" aria-hidden="true" />
                <span>{user?.role === 'admin' ? 'Admin Panel' : 'Console'}</span>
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
            {!user && (
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-stone-950 dark:hover:text-white transition-colors cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign In</span>
              </button>
            )}
          </nav>

          {/* Zone 3: Primary Action, Notifications, Install & Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="header" />
            <NotificationBell />
            <button
              type="button"
              onClick={handleAddClick}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-medium bg-[#1E3A8A] hover:bg-[#172554] dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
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

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-stone-200 dark:border-zinc-800 bg-[#FBF9F5] dark:bg-[#121316] px-4 py-3 space-y-1">
            <button
              type="button"
              onClick={() => handleCategoryNav('all')}
              className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              All Thinkers
            </button>
            <Link
              to="/thinkers/karl-marx/topics/historical-materialism"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-zinc-800"
            >
              Wikipedia Encyclopedia
            </Link>
            {hasConsoleAccess ? (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-[#1E3A8A] dark:text-blue-400 hover:bg-stone-100 dark:hover:bg-zinc-800"
              >
                <Settings className="w-4 h-4" />
                <span>
                  {user?.role === 'admin' ? 'Admin Console & User Manager' : 'Delegated Console'}
                </span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openAuthModal();
                }}
                className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-md text-sm font-medium text-[#1E3A8A] dark:text-blue-400 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                Sign In / Register / Admin
              </button>
            )}
            <PWAInstallButton variant="drawer" onAction={() => setMobileOpen(false)} />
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
          </div>
        )}
      </header>

      {/* Tier 2: W3Schools-Style Horizontal Scrollable Dynamic Category Bar */}
      <nav
        aria-label="Dynamic sociological topics menu"
        className="bg-[#282A35] dark:bg-[#0B0D12] text-stone-100 border-b border-black/20 dark:border-zinc-800"
      >
        <div className="max-w-7xl mx-auto flex items-stretch h-10 sm:h-11">
          <button
            type="button"
            onClick={() => scrollSubNav('left')}
            aria-label="Scroll categories left"
            className="hidden sm:flex items-center justify-center w-9 shrink-0 text-stone-300 hover:bg-black/30 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={subNavRef}
            className="flex-1 flex items-stretch overflow-x-auto no-scrollbar scroll-smooth"
          >
            <button
              type="button"
              onClick={() => handleCategoryNav('all')}
              className={`px-4 flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                location.pathname === '/' && activeCategory === 'all'
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-stone-200 hover:bg-black/35 hover:text-white'
              }`}
            >
              <span>{langMode === 'bn' ? 'সকল' : 'ALL'}</span>
            </button>

            {activeMenuItems.map((item) => {
              const isSelected = location.pathname === '/' && activeCategory === item.slug;
              const displayLabel =
                langMode === 'bn' && item.labelBn ? item.labelBn : item.label;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleCategoryNav(item.slug)}
                  className={`px-4 flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    langMode === 'bn' ? 'font-bengali' : 'uppercase'
                  } ${
                    isSelected
                      ? 'bg-[#4F46E5] text-white'
                      : 'text-stone-200 hover:bg-black/35 hover:text-white'
                  }`}
                >
                  <span>{displayLabel}</span>
                </button>
              );
            })}

            {hasPermission('manage_menus') && (
              <Link
                to="/admin?tab=menus"
                className="px-3.5 flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:bg-black/35 hover:text-white whitespace-nowrap shrink-0 ml-auto border-l border-white/10"
              >
                <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Manage Menu</span>
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => scrollSubNav('right')}
            aria-label="Scroll categories right"
            className="hidden sm:flex items-center justify-center w-9 shrink-0 text-stone-300 hover:bg-black/30 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Tier 3: Admin-Managed Marquee News Feed */}
      <NewsMarquee />
    </div>
  );
}
