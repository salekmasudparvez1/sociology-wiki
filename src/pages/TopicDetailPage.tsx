import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Camera,
  ChevronDown,
  ChevronRight,
  Edit3,
  List,
  LogIn,
  Moon,
  Plus,
  Sun,
  X,
} from 'lucide-react';
import type { LanguageMode, Thinker, Topic } from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { useReader } from '../context/ReaderContext.tsx';
import { optimizeImageUrl, thinkersApi } from '../services/api.ts';
import { ImageUploadField } from '../components/ImageUploadField.tsx';
import { ThinkerMonogram } from '../components/ThinkerMonogram.tsx';
import { TopicEditorModal } from '../components/TopicEditorModal.tsx';

export function TopicDetailPage() {
  const { slug, topicSlug } = useParams<{ slug: string; topicSlug?: string }>();
  const navigate = useNavigate();
  const { theme, toggleTheme, fontScale, increaseFont, decreaseFont, langMode, setLangMode } =
    useReader();
  const { user, token, hasPermission, openAuthModal } = useAuth();

  const [thinker, setThinker] = useState<Thinker | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [editorMode, setEditorMode] = useState<'create' | 'edit' | null>(null);
  const [portraitOpen, setPortraitOpen] = useState(false);
  const [draftPortraitUrl, setDraftPortraitUrl] = useState('');
  const [draftPortraitFileId, setDraftPortraitFileId] = useState('');
  const [savingPortrait, setSavingPortrait] = useState(false);
  const [plateImageFailed, setPlateImageFailed] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!slug) return;
      try {
        setLoading(true);
        setError(null);
        if (topicSlug) {
          const res = await thinkersApi.getTopic(slug, topicSlug);
          if (active) {
            setThinker(res.thinker);
            setTopic(res.topic);
          }
        } else {
          const loadedThinker = await thinkersApi.getThinker(slug);
          if (active) {
            if (loadedThinker.topics[0]) {
              navigate(`/thinkers/${loadedThinker.slug}/topics/${loadedThinker.topics[0].slug}`, {
                replace: true,
              });
              return;
            }
            setThinker(loadedThinker);
            setTopic(null);
          }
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
    }
    load();
    setPlateImageFailed(false);
    window.scrollTo({ top: 0 });
    return () => {
      active = false;
    };
  }, [slug, topicSlug, navigate]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-8 w-48 rounded bg-stone-200 dark:bg-zinc-800 animate-pulse mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_300px] gap-8">
          <div className="h-64 rounded-xl bg-stone-200 dark:bg-zinc-800 animate-pulse" />
          <div className="h-[520px] rounded-xl bg-stone-200 dark:bg-zinc-800 animate-pulse" />
          <div className="h-96 rounded-xl bg-stone-200 dark:bg-zinc-800 animate-pulse" />
        </div>
      </div>
    );
  }

  if (error || !thinker || !topic) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-editorial text-3xl font-bold text-stone-900 dark:text-stone-100">
          Topic Article Not Found
        </h1>
        <p className="mt-3 text-sm text-stone-600 dark:text-stone-400">
          {error || 'The requested sociological topic could not be located in the archive.'}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium bg-[#1E3A8A] text-white hover:bg-[#172554]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Directory</span>
        </Link>
      </div>
    );
  }

  const isOwner =
    Boolean(user) &&
    ((Boolean(topic.createdBy) && topic.createdBy === user?.id) ||
      (Boolean(thinker.createdBy) && thinker.createdBy === user?.id));
  const canEditTopic = hasPermission('edit_any_topic') || isOwner;

  const handleEditClick = () => {
    if (!user) {
      openAuthModal('Sign in as the Administrator, delegated editor, or topic author to edit this article.');
      return;
    }
    if (!canEditTopic) {
      openAuthModal('Only the Administrator, delegated editors, or the original author can edit this article.');
      return;
    }
    setEditorMode('edit');
  };

  const handleAddTopicClick = () => {
    if (!user) {
      openAuthModal(`Sign in to add a topic under ${thinker.name}.`);
      return;
    }
    if (!hasPermission('add_topic')) {
      openAuthModal('Your account does not currently have the "Add Topics" permission.');
      return;
    }
    setEditorMode('create');
  };

  const handleOpenPortraitModal = () => {
    if (!token) {
      openAuthModal('Sign in as Admin or creator to update portrait images.');
      return;
    }
    setDraftPortraitUrl(thinker.imageUrl || '');
    setDraftPortraitFileId(thinker.imageFileId || '');
    setPortraitOpen(true);
  };

  const handleSavePortrait = async () => {
    if (!token) return;
    setSavingPortrait(true);
    try {
      const updated = await thinkersApi.updateThinkerImage(
        thinker.slug,
        { imageUrl: draftPortraitUrl.trim(), imageFileId: draftPortraitFileId.trim() },
        token
      );
      setThinker(updated);
      setPlateImageFailed(false);
      setPortraitOpen(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSavingPortrait(false);
    }
  };

  const sectionAnchors = topic.sections.map((sec, i) => ({
    id: `section-${i + 1}`,
    number: i + 1,
    heading: langMode === 'bn' && sec.headingBn ? sec.headingBn : sec.heading,
  }));

  const currentTopicIndex = thinker.topics.findIndex((t) => t.slug === topic.slug);
  const prevTopic = currentTopicIndex > 0 ? thinker.topics[currentTopicIndex - 1] : null;
  const nextTopic =
    currentTopicIndex >= 0 && currentTopicIndex < thinker.topics.length - 1
      ? thinker.topics[currentTopicIndex + 1]
      : null;

  const glossaryOffset = topic.keyTerms && topic.keyTerms.length > 0 ? 1 : 0;
  const booksOffset = thinker.notableWorks && thinker.notableWorks.length > 0 ? 1 : 0;
  const booksSectionNumber = sectionAnchors.length + glossaryOffset + 1;
  const refsSectionNumber = booksSectionNumber + booksOffset;
  const seeAlsoNumber = refsSectionNumber + (topic.references.length > 0 ? 1 : 0);

  const renderInfobox = () => (
    <aside
      aria-label={`Summary infobox for ${topic.title}`}
      className="rounded-xl overflow-hidden border border-stone-300 dark:border-zinc-700 bg-stone-50/90 dark:bg-[#181A20] text-sm"
    >
      <div className="px-4 py-3 bg-stone-200/70 dark:bg-zinc-800/90 border-b border-stone-300 dark:border-zinc-700 text-center">
        <div className="font-editorial text-base font-bold text-stone-900 dark:text-stone-50">
          {langMode === 'bn' && topic.titleBn ? topic.titleBn : topic.title}
        </div>
        {topic.titleBn && (
          <div className="text-xs font-bengali text-[#1E3A8A] dark:text-blue-400 mt-0.5">
            {langMode === 'bn' ? topic.title : topic.titleBn}
          </div>
        )}
        <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
          {thinker.name} {thinker.nameBn ? `(${thinker.nameBn})` : ''}
        </div>
      </div>

      <div className="p-3 border-b border-stone-200 dark:border-zinc-800">
        {optimizeImageUrl(topic.imageUrl || thinker.imageUrl, { width: 640, height: 420 }) &&
        !plateImageFailed ? (
          <img
            src={optimizeImageUrl(topic.imageUrl || thinker.imageUrl, { width: 640, height: 420 })}
            alt={`${thinker.name} — ${topic.title}`}
            onError={() => setPlateImageFailed(true)}
            className="w-full max-h-56 rounded-lg object-cover border border-stone-200 dark:border-zinc-700 bg-stone-100 dark:bg-zinc-900"
          />
        ) : (
          <ThinkerMonogram name={thinker.name} motif={thinker.monogramMotif} size="lg" />
        )}
        <p className="mt-2 text-center text-xs italic text-stone-500 dark:text-stone-400">
          Archival plate · {thinker.tradition}
        </p>
        {canEditTopic && (
          <button
            type="button"
            onClick={handleOpenPortraitModal}
            className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-stone-200 dark:border-zinc-700 text-xs font-medium text-[#1E3A8A] dark:text-blue-400 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{thinker.imageUrl ? 'Change Portrait (ImageKit)' : 'Upload Portrait (ImageKit)'}</span>
          </button>
        )}
      </div>

      <dl className="divide-y divide-stone-200 dark:divide-zinc-800 text-xs">
        <div className="grid grid-cols-[105px_1fr] gap-2 px-3.5 py-2.5">
          <dt className="font-semibold text-stone-700 dark:text-stone-300">Thinker</dt>
          <dd className="text-stone-800 dark:text-stone-200">
            {thinker.name}
            {thinker.nameBn && (
              <span className="block font-bengali text-stone-500 dark:text-stone-400">
                {thinker.nameBn}
              </span>
            )}
          </dd>
        </div>
        <div className="grid grid-cols-[105px_1fr] gap-2 px-3.5 py-2.5">
          <dt className="font-semibold text-stone-700 dark:text-stone-300">Lifespan</dt>
          <dd className="text-stone-800 dark:text-stone-200 font-mono-tabular">
            {thinker.lifespan}
          </dd>
        </div>
        <div className="grid grid-cols-[105px_1fr] gap-2 px-3.5 py-2.5">
          <dt className="font-semibold text-stone-700 dark:text-stone-300">Nationality</dt>
          <dd className="text-stone-800 dark:text-stone-200">{thinker.nationality}</dd>
        </div>
        <div className="grid grid-cols-[105px_1fr] gap-2 px-3.5 py-2.5">
          <dt className="font-semibold text-stone-700 dark:text-stone-300">Tradition</dt>
          <dd className="text-stone-800 dark:text-stone-200">
            {thinker.tradition}
            {thinker.traditionBn && (
              <span className="block font-bengali text-stone-500 dark:text-stone-400 mt-0.5">
                {thinker.traditionBn}
              </span>
            )}
          </dd>
        </div>
        <div className="grid grid-cols-[105px_1fr] gap-2 px-3.5 py-2.5">
          <dt className="font-semibold text-stone-700 dark:text-stone-300">Subfield</dt>
          <dd className="text-stone-800 dark:text-stone-200">
            {topic.category || thinker.eraLabel}
          </dd>
        </div>
        {topic.publishedYear && (
          <div className="grid grid-cols-[105px_1fr] gap-2 px-3.5 py-2.5">
            <dt className="font-semibold text-stone-700 dark:text-stone-300">Key Year</dt>
            <dd className="text-stone-800 dark:text-stone-200 font-mono-tabular">
              {topic.publishedYear}
            </dd>
          </div>
        )}
        {thinker.notableWorks.length > 0 && (
          <div className="grid grid-cols-[105px_1fr] gap-2 px-3.5 py-2.5">
            <dt className="font-semibold text-stone-700 dark:text-stone-300">Books</dt>
            <dd className="text-stone-800 dark:text-stone-200 space-y-1">
              {thinker.notableWorks.map((work) => (
                <div key={work} className="italic font-bengali">
                  {work}
                </div>
              ))}
            </dd>
          </div>
        )}
        {thinker.influencedBy.length > 0 && (
          <div className="grid grid-cols-[105px_1fr] gap-2 px-3.5 py-2.5">
            <dt className="font-semibold text-stone-700 dark:text-stone-300">Influences</dt>
            <dd className="text-stone-800 dark:text-stone-200">
              {thinker.influencedBy.join(', ')}
            </dd>
          </div>
        )}
      </dl>
    </aside>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12">
      {/* Breadcrumb & Reader Utility Strip */}
      <div className="pb-4 border-b border-stone-200 dark:border-zinc-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center flex-wrap gap-1.5 text-xs text-stone-500 dark:text-stone-400"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1 min-h-[36px] font-medium text-stone-700 dark:text-stone-200 hover:text-[#1E3A8A] dark:hover:text-blue-400"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Directory</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{thinker.name}</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="font-medium text-stone-900 dark:text-stone-100">{topic.title}</span>
        </nav>

        <div className="flex items-center flex-wrap gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language mode"
            className="inline-flex items-center p-0.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium"
          >
            {(
              [
                { id: 'bilingual', label: 'EN+বাংলা' },
                { id: 'en', label: 'EN' },
                { id: 'bn', label: 'বাংলা' },
              ] as { id: LanguageMode; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLangMode(item.id)}
                className={`px-3 py-1.5 min-h-[40px] rounded-lg transition-colors cursor-pointer font-bengali ${
                  langMode === item.id
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {!user && (
            <button
              type="button"
              onClick={() => openAuthModal()}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleEditClick}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            onClick={handleAddTopicClick}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Topic</span>
          </button>

          <div
            role="group"
            aria-label="Reading comfort controls"
            className="inline-flex items-center rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 divide-x divide-stone-200 dark:divide-zinc-700 overflow-hidden"
          >
            <button
              type="button"
              onClick={decreaseFont}
              aria-label="Decrease reading font size"
              className="px-3 py-2 min-h-[44px] min-w-[44px] text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              A-
            </button>
            <button
              type="button"
              onClick={increaseFont}
              aria-label="Increase reading font size"
              className="px-3 py-2 min-h-[44px] min-w-[44px] text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              A+
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="px-3 py-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Table of Contents */}
      <div className="lg:hidden mt-4 border border-stone-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-[#181A20]">
        <button
          type="button"
          onClick={() => setMobileTocOpen((prev) => !prev)}
          className="w-full px-4 py-3.5 min-h-[48px] flex items-center justify-between text-sm font-semibold text-stone-900 dark:text-stone-100 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <List className="w-4 h-4" />
            <span>Contents &amp; Topics by {thinker.name}</span>
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${mobileTocOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {mobileTocOpen && (
          <div className="px-4 pb-4 pt-2 border-t border-stone-200 dark:border-zinc-800 space-y-4 text-sm">
            <ol className="space-y-2">
              {topic.keyTerms && topic.keyTerms.length > 0 && (
                <li>
                  <a
                    href="#bilingual-glossary"
                    onClick={() => setMobileTocOpen(false)}
                    className="block py-1 text-[#1E3A8A] dark:text-blue-400 hover:underline font-mono-tabular"
                  >
                    1. Bilingual Terminology (বাংলা-ইংরেজি পরিভাষা)
                  </a>
                </li>
              )}
              {sectionAnchors.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileTocOpen(false)}
                    className="block py-1 text-[#1E3A8A] dark:text-blue-400 hover:underline font-mono-tabular"
                  >
                    {item.number + glossaryOffset}. {item.heading}
                  </a>
                </li>
              ))}
              {thinker.notableWorks.length > 0 && (
                <li>
                  <a
                    href="#books-list"
                    onClick={() => setMobileTocOpen(false)}
                    className="block py-1 text-[#1E3A8A] dark:text-blue-400 hover:underline font-mono-tabular"
                  >
                    {booksSectionNumber}. Major Books &amp; Works
                  </a>
                </li>
              )}
              {topic.references.length > 0 && (
                <li>
                  <a
                    href="#references"
                    onClick={() => setMobileTocOpen(false)}
                    className="block py-1 text-[#1E3A8A] dark:text-blue-400 hover:underline font-mono-tabular"
                  >
                    {refsSectionNumber}. References
                  </a>
                </li>
              )}
            </ol>

            <div className="pt-3 border-t border-stone-200 dark:border-zinc-800">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                All Topics by {thinker.name}
              </div>
              <ul className="space-y-1.5">
                {thinker.topics.map((t) => (
                  <li key={t.slug}>
                    <Link
                      to={`/thinkers/${thinker.slug}/topics/${t.slug}`}
                      onClick={() => setMobileTocOpen(false)}
                      className={`block py-1.5 text-sm ${
                        t.slug === topic.slug
                          ? 'font-semibold text-stone-950 dark:text-white'
                          : 'text-[#1E3A8A] dark:text-blue-400 hover:underline'
                      }`}
                    >
                      {t.title} {t.titleBn ? `(${t.titleBn})` : ''}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Wikipedia 3-Column Layout */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)_305px] gap-8 items-start">
        {/* Left Sticky Wikipedia Contents & Topic Switcher */}
        <aside className="hidden lg:block sticky top-24 space-y-6">
          <div className="pb-5 border-b border-stone-200 dark:border-zinc-800">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
              Contents
            </h2>
            <ol className="space-y-2 text-sm">
              <li>
                <a
                  href="#top"
                  className="text-stone-700 dark:text-stone-300 hover:text-[#1E3A8A] dark:hover:text-blue-400 font-medium"
                >
                  (Top)
                </a>
              </li>
              {topic.keyTerms && topic.keyTerms.length > 0 && (
                <li>
                  <a
                    href="#bilingual-glossary"
                    className="text-stone-600 dark:text-stone-400 hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors block leading-snug font-bengali"
                  >
                    <span className="font-mono-tabular text-xs mr-1.5 text-stone-400">1.</span>
                    বাংলা ও ইংরেজি পরিভাষা
                  </a>
                </li>
              )}
              {sectionAnchors.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-stone-600 dark:text-stone-400 hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors block leading-snug"
                  >
                    <span className="font-mono-tabular text-xs mr-1.5 text-stone-400">
                      {item.number + glossaryOffset}.
                    </span>
                    {item.heading}
                  </a>
                </li>
              ))}
              {thinker.notableWorks.length > 0 && (
                <li>
                  <a
                    href="#books-list"
                    className="text-stone-600 dark:text-stone-400 hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors block"
                  >
                    <span className="font-mono-tabular text-xs mr-1.5 text-stone-400">
                      {booksSectionNumber}.
                    </span>
                    Major Books
                  </a>
                </li>
              )}
              {topic.references.length > 0 && (
                <li>
                  <a
                    href="#references"
                    className="text-stone-600 dark:text-stone-400 hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors block"
                  >
                    <span className="font-mono-tabular text-xs mr-1.5 text-stone-400">
                      {refsSectionNumber}.
                    </span>
                    References
                  </a>
                </li>
              )}
              <li>
                <a
                  href="#see-also"
                  className="text-stone-600 dark:text-stone-400 hover:text-[#1E3A8A] dark:hover:text-blue-400 transition-colors block"
                >
                  <span className="font-mono-tabular text-xs mr-1.5 text-stone-400">
                    {seeAlsoNumber}.
                  </span>
                  See also
                </a>
              </li>
            </ol>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
              Topics by {thinker.name}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {thinker.topics.map((t) => {
                const isActive = t.slug === topic.slug;
                return (
                  <li key={t.slug}>
                    <Link
                      to={`/thinkers/${thinker.slug}/topics/${t.slug}`}
                      className={`block leading-snug py-0.5 transition-colors ${
                        isActive
                          ? 'font-semibold text-[#1E3A8A] dark:text-blue-400'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-white'
                      }`}
                    >
                      <span>{t.title}</span>
                      {t.titleBn && (
                        <span className="block text-xs font-bengali text-stone-500 dark:text-stone-400">
                          {t.titleBn}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Center Main Encyclopedia Article */}
        <main id="top" className="min-w-0 max-w-3xl">
          {/* Wikipedia Article Header */}
          <header className="border-b border-stone-300 dark:border-zinc-700 pb-3">
            <h1 className="font-editorial text-2xl sm:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
              {langMode === 'bn' && topic.titleBn ? topic.titleBn : topic.title}
            </h1>
            {topic.titleBn && (
              <p className="mt-1 text-base sm:text-lg font-medium font-bengali text-[#1E3A8A] dark:text-blue-400">
                {langMode === 'bn' ? topic.title : topic.titleBn}
              </p>
            )}
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span>From Sociology Thinkers</span>
              <span aria-hidden="true">·</span>
              <span>
                {thinker.name}
                {thinker.nameBn ? ` (${thinker.nameBn})` : ''}
              </span>
              <span aria-hidden="true">·</span>
              <span>{topic.category || thinker.tradition}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{topic.readingMinutes || 4} min read</span>
            </div>
          </header>

          {/* Infobox on Mobile / Tablet (< xl) */}
          <div className="xl:hidden my-6">{renderInfobox()}</div>

          {/* Lead Summary */}
          <section className="mt-6 space-y-4">
            <p
              className={`leading-[1.8] text-stone-800 dark:text-stone-200 ${
                langMode === 'bn'
                  ? 'font-bengali'
                  : 'sm:first-letter:font-editorial sm:first-letter:text-5xl sm:first-letter:font-bold sm:first-letter:float-left sm:first-letter:mr-3 sm:first-letter:mt-1 sm:first-letter:leading-none'
              }`}
              style={{ fontSize: `${1.02 * fontScale}rem` }}
            >
              {langMode === 'bn' && topic.summaryBn ? topic.summaryBn : topic.summary}
            </p>

            {langMode === 'bilingual' && topic.summaryBn && (
              <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-100/70 dark:bg-zinc-900/50">
                <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 mb-1 font-bengali">
                  বাংলা সারসংক্ষেপ (Bangla Summary)
                </div>
                <p
                  className="font-bengali leading-relaxed text-stone-800 dark:text-stone-200"
                  style={{ fontSize: `${0.96 * fontScale}rem` }}
                >
                  {topic.summaryBn}
                </p>
              </div>
            )}

            {topic.keyConcepts.length > 0 && (
              <div className="pt-3 border-t border-stone-200 dark:border-zinc-800 text-xs text-stone-600 dark:text-stone-400">
                <span className="font-semibold text-stone-800 dark:text-stone-200 mr-2">
                  Key concepts:
                </span>
                <span>{topic.keyConcepts.join(' · ')}</span>
                {topic.keyConceptsBn && topic.keyConceptsBn.length > 0 && (
                  <span className="block mt-1 font-bengali text-stone-500 dark:text-stone-400">
                    মূল পরিভাষা: {topic.keyConceptsBn.join(' · ')}
                  </span>
                )}
              </div>
            )}
          </section>

          {/* Bilingual Terminology Glossary (English + বাংলা পরিভাষা) */}
          {topic.keyTerms && topic.keyTerms.length > 0 && (
            <section id="bilingual-glossary" className="mt-8 scroll-mt-24">
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-stone-900 dark:text-stone-50 border-b border-stone-200 dark:border-zinc-800 pb-1.5 mb-4">
                <span className="font-mono-tabular text-base text-stone-400 mr-2">1.</span>
                Bilingual Terminology{' '}
                <span className="font-bengali text-lg sm:text-xl">(ইংরেজি ও বাংলা পরিভাষা)</span>
              </h2>

              {/* Mobile Card Stack (no horizontal scroll) */}
              <div className="sm:hidden space-y-2.5">
                {topic.keyTerms.map((term, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] space-y-1"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm text-stone-900 dark:text-stone-100">
                        {term.en}
                      </span>
                      <span className="font-bengali font-semibold text-sm text-[#4F46E5] dark:text-[#818CF8]">
                        {term.bn}
                      </span>
                    </div>
                    {term.explanationBn && (
                      <p className="font-bengali text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                        {term.explanationBn}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Desktop / Tablet Table */}
              <div className="hidden sm:block overflow-x-auto border border-stone-200 dark:border-zinc-800 rounded-xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-stone-100/80 dark:bg-zinc-900/70 text-xs text-stone-600 dark:text-stone-400 border-b border-stone-200 dark:border-zinc-800">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">English Term</th>
                      <th className="px-4 py-2.5 font-semibold font-bengali">বাংলা পরিভাষা</th>
                      <th className="px-4 py-2.5 font-semibold font-bengali">সংক্ষিপ্ত ব্যাখ্যা</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 dark:divide-zinc-800 bg-white dark:bg-[#1A1C21]">
                    {topic.keyTerms.map((term, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-2.5 font-medium text-stone-900 dark:text-stone-100">
                          {term.en}
                        </td>
                        <td className="px-4 py-2.5 font-bengali font-semibold text-[#1E3A8A] dark:text-blue-400">
                          {term.bn}
                        </td>
                        <td className="px-4 py-2.5 font-bengali text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                          {term.explanationBn || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Numbered Encyclopedic Sections */}
          <div className="mt-8 space-y-8">
            {topic.sections.map((section, idx) => {
              const primaryHeading =
                langMode === 'bn' && section.headingBn ? section.headingBn : section.heading;
              const pairedHeadingBn =
                langMode === 'bilingual' && section.headingBn
                  ? section.headingBn
                  : langMode === 'bn' && section.headingBn
                    ? section.heading
                    : null;
              const primaryContent =
                langMode === 'bn' && section.contentBn ? section.contentBn : section.content;

              return (
                <section key={idx} id={`section-${idx + 1}`} className="scroll-mt-24">
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-stone-900 dark:text-stone-50 border-b border-stone-200 dark:border-zinc-800 pb-1.5 mb-3.5">
                    <span className="font-mono-tabular text-base text-stone-400 mr-2">
                      {idx + 1 + glossaryOffset}.
                    </span>
                    <span className={langMode === 'bn' ? 'font-bengali' : ''}>{primaryHeading}</span>
                    {pairedHeadingBn && (
                      <span className="block sm:inline sm:ml-2.5 text-sm sm:text-base font-medium font-bengali text-[#1E3A8A] dark:text-blue-400">
                        ({pairedHeadingBn})
                      </span>
                    )}
                  </h2>

                  <p
                    className={`leading-[1.8] text-stone-800 dark:text-stone-200 whitespace-pre-line ${
                      langMode === 'bn' && section.contentBn ? 'font-bengali' : ''
                    }`}
                    style={{ fontSize: `${1 * fontScale}rem` }}
                  >
                    {primaryContent}
                  </p>

                  {langMode === 'bilingual' && section.contentBn && (
                    <div className="mt-4 p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-100/70 dark:bg-zinc-900/50">
                      <div className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 mb-1.5 font-bengali">
                        বাংলা বিশ্লেষণ {section.headingBn ? `· ${section.headingBn}` : ''}
                      </div>
                      <p
                        className="font-bengali leading-[1.8] text-stone-800 dark:text-stone-200 whitespace-pre-line"
                        style={{ fontSize: `${0.95 * fontScale}rem` }}
                      >
                        {section.contentBn}
                      </p>
                    </div>
                  )}

                  {section.quote?.text && (
                    <blockquote className="my-6 py-4 border-y border-stone-200 dark:border-zinc-800 text-center px-4 sm:px-8">
                      <p
                        className="font-editorial italic text-stone-800 dark:text-stone-100 leading-relaxed"
                        style={{ fontSize: `${1.12 * fontScale}rem` }}
                      >
                        “{section.quote.text}”
                      </p>
                      {section.quote.attribution && (
                        <footer className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                          — {section.quote.attribution}
                        </footer>
                      )}
                    </blockquote>
                  )}
                </section>
              );
            })}
          </div>

          {thinker.keyQuote && !topic.sections.some((s) => s.quote?.text) && (
            <blockquote className="my-8 py-4 border-y border-stone-200 dark:border-zinc-800 text-center px-4 sm:px-8">
              <p
                className="font-editorial italic text-stone-800 dark:text-stone-100 leading-relaxed"
                style={{ fontSize: `${1.12 * fontScale}rem` }}
              >
                “{thinker.keyQuote}”
              </p>
              <footer className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                — {thinker.name}
              </footer>
            </blockquote>
          )}

          {/* Major Books & Works List */}
          {thinker.notableWorks.length > 0 && (
            <section id="books-list" className="mt-10 scroll-mt-24">
              <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-stone-50 border-b border-stone-200 dark:border-zinc-800 pb-1.5 mb-4">
                <span className="font-mono-tabular text-base text-stone-400 mr-2">
                  {booksSectionNumber}.
                </span>
                Major Books &amp; Works{' '}
                <span className="font-bengali text-xl">(উল্লেখযোগ্য গ্রন্থাবলি)</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-stone-800 dark:text-stone-200">
                {thinker.notableWorks.map((book, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <BookOpen
                      className="w-4 h-4 mt-0.5 shrink-0 text-[#9A3412] dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <span className="italic font-bengali">{book}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* References */}
          {topic.references.length > 0 && (
            <section id="references" className="mt-10 scroll-mt-24">
              <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-stone-50 border-b border-stone-200 dark:border-zinc-800 pb-1.5 mb-4">
                <span className="font-mono-tabular text-base text-stone-400 mr-2">
                  {refsSectionNumber}.
                </span>
                References
              </h2>
              <ol className="space-y-2 text-sm text-stone-700 dark:text-stone-300">
                {topic.references.map((ref, idx) => (
                  <li key={idx} className="flex items-baseline gap-2.5">
                    <span className="font-mono-tabular text-xs text-stone-500 dark:text-stone-400 shrink-0">
                      [{idx + 1}]
                    </span>
                    <span>
                      <strong className="font-semibold text-stone-900 dark:text-stone-100">
                        {ref.label}:
                      </strong>{' '}
                      {ref.citation}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* See Also */}
          <section id="see-also" className="mt-10 scroll-mt-24">
            <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-stone-50 border-b border-stone-200 dark:border-zinc-800 pb-1.5 mb-4">
              <span className="font-mono-tabular text-base text-stone-400 mr-2">
                {seeAlsoNumber}.
              </span>
              See also
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {thinker.topics
                .filter((t) => t.slug !== topic.slug)
                .map((otherTopic) => (
                  <Link
                    key={otherTopic.slug}
                    to={`/thinkers/${thinker.slug}/topics/${otherTopic.slug}`}
                    className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] hover:border-[#1E3A8A] dark:hover:border-blue-500 transition-colors"
                  >
                    <div className="text-sm font-semibold text-[#1E3A8A] dark:text-blue-400">
                      {otherTopic.title}
                      {otherTopic.titleBn && (
                        <span className="block font-bengali text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                          {otherTopic.titleBn}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-stone-600 dark:text-stone-400 line-clamp-2 font-bengali">
                      {langMode === 'bn' && otherTopic.summaryBn
                        ? otherTopic.summaryBn
                        : otherTopic.summary}
                    </p>
                  </Link>
                ))}
              <Link
                to="/"
                className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900/50 hover:border-stone-400 dark:hover:border-zinc-600 transition-colors"
              >
                <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  Browse All Classical Thinkers
                </div>
                <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                  Return to the complete classical sociology directory.
                </p>
              </Link>
            </div>

            {(prevTopic || nextTopic) && (
              <div className="mt-6 pt-6 border-t border-stone-200 dark:border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {prevTopic ? (
                  <Link
                    to={`/thinkers/${thinker.slug}/topics/${prevTopic.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#1E3A8A]"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      Previous: {langMode === 'bn' && prevTopic.titleBn ? prevTopic.titleBn : prevTopic.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
                {nextTopic && (
                  <Link
                    to={`/thinkers/${thinker.slug}/topics/${nextTopic.slug}`}
                    className="inline-flex items-center justify-end gap-2 px-4 py-3 min-h-[48px] rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#1A1C21] text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-[#1E3A8A]"
                  >
                    <span className="truncate">
                      Next: {langMode === 'bn' && nextTopic.titleBn ? nextTopic.titleBn : nextTopic.title}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </Link>
                )}
              </div>
            )}
          </section>
        </main>

        {/* Right Wikipedia Infobox (Desktop XL) */}
        <div className="hidden xl:block sticky top-24">{renderInfobox()}</div>
      </div>

      {editorMode && (
        <TopicEditorModal
          open={Boolean(editorMode)}
          mode={editorMode}
          thinker={thinker}
          initialTopic={editorMode === 'edit' ? topic : undefined}
          onClose={() => setEditorMode(null)}
          onSaved={(updatedThinker, savedTopic) => {
            setThinker(updatedThinker);
            setTopic(savedTopic);
            setPlateImageFailed(false);
            if (savedTopic.slug !== topic.slug) {
              navigate(`/thinkers/${updatedThinker.slug}/topics/${savedTopic.slug}`, {
                replace: true,
              });
            }
          }}
        />
      )}

      {portraitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wiki-portrait-title"
        >
          <div className="w-full max-w-lg rounded-t-3xl sm:rounded-xl border border-stone-200 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-[#181A20] text-stone-900 dark:text-stone-100 shadow-2xl overflow-hidden">
            <div className="sm:hidden w-10 h-1.5 bg-stone-300 dark:bg-zinc-700 rounded-full mx-auto mt-2.5 shrink-0" aria-hidden="true" />
            <div className="px-5 py-3.5 sm:py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-[#1E2027]">
              <div>
                <h2 id="wiki-portrait-title" className="font-editorial text-lg font-bold">
                  Portrait Image · {thinker.name}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Stored securely via ImageKit CDN
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPortraitOpen(false)}
                aria-label="Close portrait dialog"
                className="w-11 h-11 rounded-lg flex items-center justify-center text-stone-500 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-5 space-y-5">
              <ImageUploadField
                label="Thinker Portrait (ImageKit)"
                value={draftPortraitUrl}
                folder="sociology-thinkers"
                onChange={(url, fileId) => {
                  setDraftPortraitUrl(url);
                  setDraftPortraitFileId(fileId || '');
                }}
              />
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setPortraitOpen(false)}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-medium border border-stone-300 dark:border-zinc-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={savingPortrait}
                  onClick={handleSavePortrait}
                  className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium bg-[#1E3A8A] text-white hover:bg-[#172554] disabled:opacity-60 cursor-pointer"
                >
                  {savingPortrait ? 'Saving...' : 'Save Portrait'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
