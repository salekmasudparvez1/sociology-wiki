import { BookOpen, Compass, Home, PlusCircle, ShieldCheck, User } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';

interface MobileBottomBarProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenAddModal: () => void;
}

export function MobileBottomBar({
  activeCategory,
  onSelectCategory,
  onOpenAddModal,
}: MobileBottomBarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, hasConsoleAccess, hasPermission, openAuthModal } = useAuth();

  const handleCategory = (cat: string) => {
    if (location.pathname !== '/') {
      navigate(cat === 'all' ? '/' : `/?category=${encodeURIComponent(cat)}`);
    } else {
      onSelectCategory(cat);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAdd = () => {
    if (!user) {
      openAuthModal('Sign in to add a sociology thinker.');
      return;
    }
    if (!hasPermission('create_thinker')) {
      openAuthModal('Your account does not have the "Add Thinkers" permission.');
      return;
    }
    onOpenAddModal();
  };

  const handleAccount = () => {
    if (hasConsoleAccess) {
      navigate('/admin');
      return;
    }
    openAuthModal();
  };

  const isHome = location.pathname === '/' && activeCategory === 'all';
  const isClassical = location.pathname === '/' && activeCategory === 'classical';
  const isWiki = location.pathname.startsWith('/thinkers/');
  const isAdmin = location.pathname === '/admin';

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200/90 dark:border-zinc-800 bg-[#FBF9F5]/95 dark:bg-[#121316]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="h-16 grid grid-cols-5 items-center px-1.5">
        <button
          type="button"
          onClick={() => handleCategory('all')}
          className={`relative flex flex-col items-center justify-center min-h-[48px] rounded-xl active:scale-95 transition-transform cursor-pointer ${
            isHome
              ? 'text-[#4F46E5] dark:text-[#818CF8] font-semibold'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          <Home className="w-[21px] h-[21px]" aria-hidden="true" />
          <span className="text-[10px] mt-1 tracking-tight">Home</span>
          {isHome && (
            <span
              className="absolute bottom-1 w-1 h-1 rounded-full bg-[#4F46E5] dark:bg-[#818CF8]"
              aria-hidden="true"
            />
          )}
        </button>

        <button
          type="button"
          onClick={() => handleCategory('classical')}
          className={`relative flex flex-col items-center justify-center min-h-[48px] rounded-xl active:scale-95 transition-transform cursor-pointer ${
            isClassical
              ? 'text-[#4F46E5] dark:text-[#818CF8] font-semibold'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          <Compass className="w-[21px] h-[21px]" aria-hidden="true" />
          <span className="text-[10px] mt-1 tracking-tight">Classical</span>
          {isClassical && (
            <span
              className="absolute bottom-1 w-1 h-1 rounded-full bg-[#4F46E5] dark:bg-[#818CF8]"
              aria-hidden="true"
            />
          )}
        </button>

        <button
          type="button"
          onClick={handleAdd}
          aria-label="Add new sociology thinker"
          className="flex flex-col items-center justify-center min-h-[48px] rounded-xl active:scale-95 transition-transform cursor-pointer"
        >
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white shadow-sm flex items-center justify-center">
            <PlusCircle className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="text-[10px] mt-0.5 font-semibold text-[#4F46E5] dark:text-[#818CF8] tracking-tight">
            Add
          </span>
        </button>

        <Link
          to="/thinkers/karl-marx/topics/historical-materialism"
          className={`relative flex flex-col items-center justify-center min-h-[48px] rounded-xl active:scale-95 transition-transform ${
            isWiki
              ? 'text-[#4F46E5] dark:text-[#818CF8] font-semibold'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          <BookOpen className="w-[21px] h-[21px]" aria-hidden="true" />
          <span className="text-[10px] mt-1 tracking-tight">Wiki</span>
          {isWiki && (
            <span
              className="absolute bottom-1 w-1 h-1 rounded-full bg-[#4F46E5] dark:bg-[#818CF8]"
              aria-hidden="true"
            />
          )}
        </Link>

        <button
          type="button"
          onClick={handleAccount}
          className={`relative flex flex-col items-center justify-center min-h-[48px] rounded-xl active:scale-95 transition-transform cursor-pointer ${
            isAdmin
              ? 'text-[#4F46E5] dark:text-[#818CF8] font-semibold'
              : 'text-stone-500 dark:text-stone-400'
          }`}
        >
          {user?.role === 'admin' ? (
            <ShieldCheck className="w-[21px] h-[21px]" aria-hidden="true" />
          ) : (
            <User className="w-[21px] h-[21px]" aria-hidden="true" />
          )}
          <span className="text-[10px] mt-1 tracking-tight truncate max-w-[56px]">
            {user ? (user.role === 'admin' ? 'Admin' : 'Account') : 'Sign In'}
          </span>
          {isAdmin && (
            <span
              className="absolute bottom-1 w-1 h-1 rounded-full bg-[#4F46E5] dark:bg-[#818CF8]"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
    </nav>
  );
}
