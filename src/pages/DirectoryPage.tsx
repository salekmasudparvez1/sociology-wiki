import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Camera,
  LogIn,
  LogOut,
  Moon,
  Plus,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import type { LanguageMode, Thinker } from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { usePortal } from '../context/PortalContext.tsx';
import { useReader } from '../context/ReaderContext.tsx';
import { optimizeImageUrl, thinkersApi } from '../services/api.ts';
import { ImageUploadField } from '../components/ImageUploadField.tsx';
import { ThinkerMonogram } from '../components/ThinkerMonogram.tsx';
import { TopicEditorModal } from '../components/TopicEditorModal.tsx';

interface DirectoryPageProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  refreshSignal: number;
  onOpenAddThinker: () => void;
}

export function DirectoryPage({
  activeCategory,
  onCategoryChange,
  refreshSignal,
  onOpenAddThinker,
}: DirectoryPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { theme, toggleTheme, fontScale, increaseFont, decreaseFont, langMode, setLangMode } =
    useReader();
  const { user, token, status, hasPermission, hasConsoleAccess, openAuthModal, logout } = useAuth();
  const { activeMenuItems } = usePortal();

  const [searchQuery, setSearchQuery] = useState('');
  const [thinkers, setThinkers] = useState<Thinker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [topicModalThinker, setTopicModalThinker] = useState<Thinker | null>(null);
  const [imageModalThinker, setImageModalThinker] = useState<Thinker | null>(null);
  const [draftImageUrl, setDraftImageUrl] = useState('');
  const [draftImageFileId, setDraftImageFileId] = useState('');
  const [savingImage, setSavingImage] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const paramCat = searchParams.get('category')?.trim().toLowerCase();
    if (paramCat === 'others') {
      onCategoryChange('all');
    } else if (paramCat) {
      onCategoryChange(paramCat);
    }
  }, [searchParams, onCategoryChange]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);
        const list = await thinkersApi.list({
          category: activeCategory,
          q: searchQuery,
        });
        if (active) {
          setThinkers(list);
        }
      } catch (err) {
        if (active) {
          setError((err as Error).message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 120);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [activeCategory, searchQuery, refreshSignal]);

  const handleCategoryClick = (cat: string) => {
    const normalized = cat.trim().toLowerCase() || 'all';
    onCategoryChange(normalized);
    if (normalized === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', normalized);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const handleDeleteThinker = async (thinker: Thinker) => {
    if (!token) {
      openAuthModal('Please sign in to remove entries.');
      return;
    }
    try {
      await thinkersApi.deleteThinker(thinker.slug, token);
      setThinkers((prev) => prev.filter((item) => item.slug !== thinker.slug));
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleAddTopicClick = (thinker: Thinker) => {
    if (!user) {
      openAuthModal(`Sign in to add a topic under ${thinker.name}.`);
      return;
    }
    if (!hasPermission('add_topic')) {
      setError('Your account does not currently have the "Add Topics" permission.');
      return;
    }
    setTopicModalThinker(thinker);
  };

  const handleAddThinkerButton = () => {
    if (!user) {
      openAuthModal('Sign in to add a new sociology thinker.');
      return;
    }
    if (!hasPermission('create_thinker')) {
      setError('Your account does not currently have the "Add Thinkers" permission.');
      return;
    }
    onOpenAddThinker();
  };

  const openPortraitModal = (thinker: Thinker) => {
    if (!token) {
      openAuthModal('Sign in to update thinker portraits.');
      return;
    }
    setImageModalThinker(thinker);
    setDraftImageUrl(thinker.imageUrl || '');
    setDraftImageFileId(thinker.imageFileId || '');
  };

  const handleSavePortrait = async () => {
    if (!imageModalThinker || !token) return;
    setSavingImage(true);
    try {
      const updated = await thinkersApi.updateThinkerImage(
        imageModalThinker.slug,
        { imageUrl: draftImageUrl.trim(), imageFileId: draftImageFileId.trim() },
        token
      );
      setThinkers((prev) => prev.map((t) => (t.slug === updated.slug ? updated : t)));
      setFailedImages((prev) => ({ ...prev, [updated.slug]: false }));
      setImageModalThinker(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSavingImage(false);
    }
  };

  const totalTopics = thinkers.reduce((sum, t) => sum + t.topics.length, 0);

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-10 pb-8">
      {/* Editorial Header */}
      <section className="pb-5 sm:pb-8 border-b border-stone-200 dark:border-zinc-800">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 font-medium">
          Encyclopedic Archive ·{' '}
          <span className="font-bengali">সমাজবিজ্ঞান চিন্তাবিদ ও বাংলা-ইংরেজি পরিভাষা</span>
        </p>
        <div className="mt-2 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5">
          <div className="max-w-2xl">
            <h1 className="font-editorial text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50 text-balance">
              {langMode === 'bn' ? (
                <span className="font-bengali">সমাজবিজ্ঞানের চিন্তাবিদ ও তত্ত্বসমূহ</span>
              ) : (
                'The Thinkers Who Mapped Society'
              )}
            </h1>
            {langMode === 'bilingual' && (
              <p className="mt-1 text-sm sm:text-base font-medium font-bengali text-[#4F46E5] dark:text-[#818CF8]">
                সমাজবিজ্ঞানের ক্লাসিক্যাল চিন্তাবিদ — গ্রন্থাবলি, উদ্ধৃতি ও বাংলা-ইংরেজি পরিভাষাসহ
              </p>
            )}
            <p
              className="mt-2 text-stone-600 dark:text-stone-300 leading-relaxed"
              style={{ fontSize: `${0.95 * fontScale}rem` }}
            >
              {langMode === 'bn' ? (
                <span className="font-bengali">
                  প্রতিটি চিন্তাবিদের বইয়ের তালিকা এবং টপিক কার্ডে ক্লিক করে উইকিপিডিয়া ধাঁচের বিস্তারিত প্রবন্ধ পড়ুন।
                </span>
              ) : (
                'Explore foundational thinkers, their major books list, and paired English–Bangla terminology. Tap any topic card part to open its Wikipedia-style study page.'
              )}
            </p>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-sm text-stone-600 dark:text-stone-400 shrink-0 font-mono-tabular">
            <div className="flex items-baseline gap-1.5 sm:block">
              <span className="text-lg sm:text-2xl font-semibold text-stone-900 dark:text-stone-100">
                {thinkers.length}
              </span>
              <span className="text-xs">Thinkers</span>
            </div>
            <div className="h-4 sm:h-8 w-px bg-stone-200 dark:bg-zinc-800" aria-hidden="true" />
            <div className="flex items-baseline gap-1.5 sm:block">
              <span className="text-lg sm:text-2xl font-semibold text-stone-900 dark:text-stone-100">
                {totalTopics}
              </span>
              <span className="text-xs">Topic Articles</span>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Workspace: Search, Filters, Language Mode, JWT RBAC & Reader Comfort */}
      <section
        aria-label="Catalog filters, language mode, account access, and reading controls"
        className="py-4 sm:py-5 border-b border-stone-200 dark:border-zinc-800 space-y-3"
      >
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
            {/* Search Input (16px font on mobile prevents iOS zoom) */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search thinkers, books, বাংলা terms..."
                aria-label="Search thinkers, books, and topics"
                className="w-full pl-10 pr-11 py-2.5 min-h-[48px] sm:min-h-[44px] text-base sm:text-sm rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2">
              {/* Dynamic Category Segmented Control */}
              <div
                role="group"
                aria-label="Filter thinkers by dynamic category"
                className="flex items-center p-1 rounded-xl bg-stone-200/70 dark:bg-zinc-800/90 overflow-x-auto no-scrollbar max-w-full"
              >
                <button
                  type="button"
                  onClick={() => handleCategoryClick('all')}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                      : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                  }`}
                >
                  All
                </button>
                {activeMenuItems.map((menu) => (
                  <button
                    key={menu.id}
                    type="button"
                    onClick={() => handleCategoryClick(menu.slug)}
                    className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeCategory === menu.slug
                        ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                        : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                    }`}
                  >
                    {langMode === 'bn' && menu.labelBn ? menu.labelBn : menu.label}
                  </button>
                ))}
              </div>

              {/* Bilingual Language Mode Switcher */}
              <div
                role="group"
                aria-label="Language display mode"
                className="grid grid-cols-3 sm:inline-flex items-center p-1 rounded-xl bg-stone-200/70 dark:bg-zinc-800/90"
              >
                {(
                  [
                    { id: 'bilingual', label: 'EN + বাংলা' },
                    { id: 'en', label: 'EN' },
                    { id: 'bn', label: 'বাংলা' },
                  ] as { id: LanguageMode; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLangMode(item.id)}
                    className={`px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer font-bengali ${
                      langMode === item.id
                        ? 'bg-white dark:bg-zinc-950 text-stone-950 dark:text-white shadow-xs'
                        : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Account RBAC Status & Reader Comfort Controls */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
            {user ? (
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 min-h-[44px] rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs">
                <span className="text-stone-800 dark:text-stone-200 font-medium truncate max-w-[140px]">
                  {user.name}
                </span>
                <span aria-hidden="true" className="text-stone-400">
                  ·
                </span>
                <span
                  className={`font-semibold ${
                    user.role === 'admin'
                      ? 'text-[#1E3A8A] dark:text-blue-400'
                      : 'text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {user.role === 'admin' ? 'Admin' : 'User'}
                </span>
                {hasConsoleAccess && (
                  <>
                    <span aria-hidden="true" className="text-stone-400">
                      ·
                    </span>
                    <Link
                      to="/admin"
                      className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] dark:text-blue-400 hover:underline whitespace-nowrap"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{user.role === 'admin' ? 'Manager' : 'Console'}</span>
                    </Link>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => void logout()}
                  title="Sign out"
                  aria-label="Sign out"
                  className="ml-0.5 w-8 h-8 flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>
                  {!status.adminClaimed && !status.hasEnvAdminPasscode
                    ? 'Sign In / Claim Admin'
                    : 'Sign In / Register'}
                </span>
              </button>
            )}

            <div
              role="group"
              aria-label="Reading comfort controls"
              className="inline-flex items-center rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 divide-x divide-stone-200 dark:divide-zinc-700 overflow-hidden"
            >
              <button
                type="button"
                onClick={decreaseFont}
                title="Decrease reading font size"
                aria-label="Decrease reading font size"
                className="px-3.5 py-2 min-h-[44px] min-w-[44px] text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                A-
              </button>
              <button
                type="button"
                onClick={increaseFont}
                title="Increase reading font size"
                aria-label="Increase reading font size"
                className="px-3.5 py-2 min-h-[44px] min-w-[44px] text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                A+
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                className="px-3.5 py-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Results Status Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-stone-500 dark:text-stone-400 pt-1">
          <div className="flex flex-wrap items-center gap-2 font-mono-tabular">
            <span>
              Showing {thinkers.length} {thinkers.length === 1 ? 'thinker' : 'thinkers'} · {totalTopics}{' '}
              topics
            </span>
            {activeCategory !== 'all' && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Category:{' '}
                  <strong className="text-stone-800 dark:text-stone-200">
                    {activeMenuItems.find((m) => m.slug === activeCategory)?.label || activeCategory}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleCategoryClick('all')}
                  className="text-[#4F46E5] dark:text-[#818CF8] hover:underline font-sans font-medium cursor-pointer"
                >
                  Reset
                </button>
              </>
            )}
          </div>
          <span className="hidden sm:inline">
            Tip: Use <strong>A- / A+</strong> or <strong>Theme</strong> above for comfortable reading
          </span>
        </div>

        {/* Mobile Quick-Jump Thinker Scroller */}
        {thinkers.length > 1 && (
          <nav
            aria-label="Quick jump to thinker"
            className="md:hidden -mx-3.5 px-3.5 pt-1 flex items-center gap-2 overflow-x-auto no-scrollbar snap-x"
          >
            {thinkers.map((t) => (
              <a
                key={t.slug}
                href={`#thinker-${t.slug}`}
                className="snap-start shrink-0 px-3 py-2 min-h-[40px] inline-flex items-center rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium text-stone-700 dark:text-stone-200 active:scale-95 transition-transform"
              >
                {langMode === 'bn' && t.nameBn ? t.nameBn : t.name}
              </a>
            ))}
          </nav>
        )}
      </section>

      {/* States: Loading / Error / Empty / Grid */}
      {error && (
        <div
          role="alert"
          className="mt-6 p-4 rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-sm text-red-800 dark:text-red-200"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-96 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 animate-pulse"
            />
          ))}
        </div>
      ) : thinkers.length === 0 ? (
        <div className="mt-10 py-14 px-6 text-center rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-stone-100">
            No matching thinkers found
          </h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
            Try clearing your search filter, or add a new sociology thinker and topic page directly to the archive.
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium border border-stone-300 dark:border-zinc-700 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                Clear Search
              </button>
            )}
            <button
              type="button"
              onClick={handleAddThinkerButton}
              className="px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium bg-[#1E3A8A] text-white hover:bg-[#172554] cursor-pointer"
            >
              Add Thinker
            </button>
          </div>
        </div>
      ) : (
        <main className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {thinkers.map((thinker) => {
            const isCreator =
              Boolean(user) && Boolean(thinker.createdBy) && thinker.createdBy === user?.id;
            const canEditPortrait = Boolean(user) && (hasPermission('edit_any_topic') || isCreator);
            const canDelete = Boolean(user) && (hasPermission('delete_thinker') || isCreator);

            const primaryTitle =
              langMode === 'bn' && thinker.nameBn ? thinker.nameBn : thinker.name;
            const secondaryTitle =
              langMode === 'bilingual' && thinker.nameBn
                ? thinker.nameBn
                : langMode === 'bn' && thinker.nameBn
                  ? thinker.name
                  : null;

            const traditionDisplay =
              langMode === 'bn' && thinker.traditionBn
                ? thinker.traditionBn
                : langMode === 'bilingual' && thinker.traditionBn
                  ? `${thinker.tradition} · ${thinker.traditionBn}`
                  : thinker.tradition;

            const summaryDisplay =
              langMode === 'bn' && thinker.summaryBn ? thinker.summaryBn : thinker.summary;

            const uniqueConcepts = Array.from(
              new Set(
                thinker.topics.flatMap((t) =>
                  langMode === 'bn' && t.keyConceptsBn && t.keyConceptsBn.length > 0
                    ? t.keyConceptsBn
                    : t.keyConcepts || []
                )
              )
            ).slice(0, 5);

            return (
              <article
                key={thinker.slug}
                id={`thinker-${thinker.slug}`}
                className="scroll-mt-6 flex flex-col rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] shadow-xs overflow-hidden"
              >
                {/* Thinker Header & Overview */}
                <div className="p-4 sm:p-6 pb-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono-tabular">
                      <span>{thinker.eraLabel || 'Classical Sociology'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{thinker.lifespan}</span>
                      <span aria-hidden="true">·</span>
                      <span>{thinker.nationality}</span>
                    </div>
                    {(canEditPortrait || canDelete) && (
                      <div className="flex items-center gap-1">
                        {canEditPortrait && (
                          <button
                            type="button"
                            onClick={() => openPortraitModal(thinker)}
                            title={`Update portrait for ${thinker.name}`}
                            aria-label={`Update portrait for ${thinker.name}`}
                            className="w-10 h-10 flex items-center justify-center rounded-lg text-stone-400 hover:text-[#6366F1] hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            <Camera className="w-4 h-4" />
                          </button>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => handleDeleteThinker(thinker)}
                            title={`Remove ${thinker.name}`}
                            aria-label={`Remove ${thinker.name}`}
                            className="w-10 h-10 flex items-center justify-center rounded-lg text-stone-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-start gap-3.5">
                    {optimizeImageUrl(thinker.imageUrl, { width: 180, height: 180 }) &&
                    !failedImages[thinker.slug] ? (
                      <img
                        src={optimizeImageUrl(thinker.imageUrl, { width: 180, height: 180 })}
                        alt={thinker.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [thinker.slug]: true }))
                        }
                        className="w-16 h-16 rounded-xl object-cover border border-stone-200 dark:border-zinc-700 shrink-0 bg-stone-100 dark:bg-zinc-800 shadow-xs"
                      />
                    ) : (
                      <ThinkerMonogram name={thinker.name} motif={thinker.monogramMotif} size="sm" />
                    )}
                    <div className="min-w-0">
                      <h2 className="font-editorial text-xl font-bold text-stone-900 dark:text-stone-50 leading-snug">
                        <Link
                          to={
                            thinker.topics[0]
                              ? `/thinkers/${thinker.slug}/topics/${thinker.topics[0].slug}`
                              : `/thinkers/${thinker.slug}`
                          }
                          className="hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors"
                        >
                          {primaryTitle}
                        </Link>
                      </h2>
                      {secondaryTitle && (
                        <div className="text-sm font-medium font-bengali text-[#1E3A8A] dark:text-blue-400">
                          {secondaryTitle}
                        </div>
                      )}
                      <p className="mt-0.5 text-xs font-medium text-stone-500 dark:text-stone-400 font-bengali">
                        {traditionDisplay}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`mt-3.5 text-stone-600 dark:text-stone-300 leading-relaxed ${
                      langMode === 'bn' ? 'font-bengali' : ''
                    }`}
                    style={{ fontSize: `${0.92 * fontScale}rem` }}
                  >
                    {summaryDisplay}
                  </p>
                  {langMode === 'bilingual' && thinker.summaryBn && (
                    <p
                      className="mt-2 text-stone-500 dark:text-stone-400 leading-relaxed font-bengali"
                      style={{ fontSize: `${0.84 * fontScale}rem` }}
                    >
                      {thinker.summaryBn}
                    </p>
                  )}

                  {/* Key Quote Snippet */}
                  {thinker.keyQuote && (
                    <blockquote className="mt-3.5 px-3 py-2 rounded-lg bg-stone-50 dark:bg-zinc-900/60 border border-stone-200/70 dark:border-zinc-800/80 text-xs italic text-stone-600 dark:text-stone-300 leading-relaxed flex items-start gap-2">
                      <Quote className="w-3.5 h-3.5 text-[#6366F1] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>“{thinker.keyQuote}”</span>
                    </blockquote>
                  )}

                  {/* Core Concepts & Influences Details */}
                  {(uniqueConcepts.length > 0 || (thinker.influencedBy && thinker.influencedBy.length > 0)) && (
                    <div className="mt-3.5 pt-3 border-t border-stone-200/80 dark:border-zinc-800 space-y-2 text-xs">
                      {uniqueConcepts.length > 0 && (
                        <div className="flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#818CF8] shrink-0 mt-0.5" aria-hidden="true" />
                          <div className="text-stone-600 dark:text-stone-300 leading-snug font-bengali">
                            <span className="font-semibold text-stone-800 dark:text-stone-200 mr-1">
                              {langMode === 'bn' ? 'মূল ধারণা:' : 'Key Concepts:'}
                            </span>
                            {uniqueConcepts.join(' · ')}
                          </div>
                        </div>
                      )}
                      {thinker.influencedBy && thinker.influencedBy.length > 0 && (
                        <div className="text-stone-500 dark:text-stone-400 leading-snug">
                          <span className="font-semibold text-stone-700 dark:text-stone-300 mr-1">
                            Influenced by:
                          </span>
                          {thinker.influencedBy.join(', ')}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Major Books Name List on Every Thinker Card */}
                  {thinker.notableWorks && thinker.notableWorks.length > 0 && (
                    <div className="mt-3.5 pt-3 border-t border-stone-200/80 dark:border-zinc-800">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
                        <BookOpen className="w-3.5 h-3.5 text-[#9A3412] dark:text-amber-400" aria-hidden="true" />
                        <span>
                          Major Books{' '}
                          <span className="font-bengali normal-case tracking-normal">
                            · উল্লেখযোগ্য গ্রন্থাবলি
                          </span>
                        </span>
                      </div>
                      <ul className="space-y-1 text-xs text-stone-700 dark:text-stone-300">
                        {thinker.notableWorks.map((book, bIdx) => (
                          <li key={bIdx} className="flex items-baseline gap-2 leading-snug">
                            <span className="font-mono-tabular text-[11px] text-stone-400 shrink-0">
                              {bIdx + 1}.
                            </span>
                            <span className="italic font-bengali">{book}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Clickable Topic Card Parts */}
                <div className="border-t border-stone-200 dark:border-zinc-800">
                  <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between bg-stone-50/80 dark:bg-zinc-900/50 border-b border-stone-200 dark:border-zinc-800">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                      Topics &amp; Wiki Pages ({thinker.topics.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddTopicClick(thinker)}
                      className="inline-flex items-center gap-1 min-h-[40px] px-2.5 text-xs font-medium text-[#1E3A8A] dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Topic</span>
                    </button>
                  </div>

                  <ul className="divide-y divide-stone-200 dark:divide-zinc-800">
                    {thinker.topics.map((topic) => {
                      const topicTitle =
                        langMode === 'bn' && topic.titleBn ? topic.titleBn : topic.title;
                      const topicPairedBn =
                        langMode === 'bilingual' && topic.titleBn
                          ? topic.titleBn
                          : langMode === 'bn' && topic.titleBn
                            ? topic.title
                            : null;

                      return (
                        <li key={topic.slug}>
                          <Link
                            to={`/thinkers/${thinker.slug}/topics/${topic.slug}`}
                            className="group flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 min-h-[60px] hover:bg-stone-100/80 dark:hover:bg-zinc-800/60 active:bg-stone-200/70 dark:active:bg-zinc-800 active:scale-[0.99] transition-all focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E3A8A]"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#1E3A8A] dark:group-hover:text-blue-400 transition-colors">
                                <span>{topicTitle}</span>
                                {topicPairedBn && (
                                  <span className="font-bengali font-medium text-xs text-stone-500 dark:text-stone-400 ml-1.5">
                                    ({topicPairedBn})
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 text-xs text-stone-500 dark:text-stone-400 line-clamp-1 font-bengali">
                                {langMode === 'bn' && topic.subtitleBn
                                  ? topic.subtitleBn
                                  : topic.subtitle || topic.summary}
                              </div>
                              <div className="mt-1 flex items-center gap-2 text-[11px] font-mono-tabular text-stone-400 dark:text-stone-500">
                                {topic.publishedYear && <span>{topic.publishedYear}</span>}
                                {topic.publishedYear && <span aria-hidden="true">·</span>}
                                <span>{topic.readingMinutes || 4} min read</span>
                                {topic.sections.length > 0 && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>{topic.sections.length} sections</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <ArrowUpRight
                              className="w-4 h-4 shrink-0 text-stone-400 group-hover:text-[#1E3A8A] dark:group-hover:text-blue-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            );
          })}
        </main>
      )}

      {topicModalThinker && (
        <TopicEditorModal
          open={Boolean(topicModalThinker)}
          mode="create"
          thinker={topicModalThinker}
          onClose={() => setTopicModalThinker(null)}
          onSaved={(updatedThinker) => {
            setThinkers((prev) =>
              prev.map((item) => (item.slug === updatedThinker.slug ? updatedThinker : item))
            );
          }}
        />
      )}

      {imageModalThinker && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portrait-modal-title"
        >
          <div className="w-full max-w-lg rounded-t-3xl sm:rounded-xl border border-stone-200 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-[#181A20] text-stone-900 dark:text-stone-100 shadow-2xl overflow-hidden">
            <div className="sm:hidden w-10 h-1.5 bg-stone-300 dark:bg-zinc-700 rounded-full mx-auto mt-2.5 shrink-0" aria-hidden="true" />
            <div className="px-5 py-3.5 sm:py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-[#1E2027]">
              <div>
                <h2 id="portrait-modal-title" className="font-editorial text-lg font-bold">
                  Portrait Image · {imageModalThinker.name}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Upload via ImageKit backend or paste a public HTTPS URL
                </p>
              </div>
              <button
                type="button"
                onClick={() => setImageModalThinker(null)}
                aria-label="Close portrait dialog"
                className="w-11 h-11 rounded-lg flex items-center justify-center text-stone-500 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-5 space-y-5">
              <ImageUploadField
                label="Thinker Portrait (ImageKit)"
                value={draftImageUrl}
                folder="sociology-thinkers"
                onChange={(url, fileId) => {
                  setDraftImageUrl(url);
                  setDraftImageFileId(fileId || '');
                }}
              />
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setImageModalThinker(null)}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-medium border border-stone-300 dark:border-zinc-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={savingImage}
                  onClick={handleSavePortrait}
                  className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium bg-[#1E3A8A] text-white hover:bg-[#172554] disabled:opacity-60 cursor-pointer"
                >
                  {savingImage ? 'Saving...' : 'Save Portrait'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
