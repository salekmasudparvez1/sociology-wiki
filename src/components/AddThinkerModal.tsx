import { useState, type FormEvent } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import type {
  CreateThinkerInput,
  CreateTopicInput,
  MonogramMotif,
  Thinker,
  ThinkerCategory,
} from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { usePortal } from '../context/PortalContext.tsx';
import { thinkersApi } from '../services/api.ts';
import { ImageUploadField } from './ImageUploadField.tsx';

interface AddThinkerModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: (thinker: Thinker) => void;
}

interface DraftTopic {
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  category: string;
  publishedYear: string;
  summary: string;
  summaryBn: string;
  keyConceptsText: string;
  keyConceptsBnText: string;
  overviewContent: string;
  impactHeading: string;
  impactContent: string;
  citationLabel: string;
  citationText: string;
  imageUrl: string;
  imageFileId: string;
}

function createEmptyDraftTopic(): DraftTopic {
  return {
    title: '',
    titleBn: '',
    subtitle: '',
    subtitleBn: '',
    category: '',
    publishedYear: '',
    summary: '',
    summaryBn: '',
    keyConceptsText: '',
    keyConceptsBnText: '',
    overviewContent: '',
    impactHeading: 'Theoretical Significance & Legacy',
    impactContent: '',
    citationLabel: '',
    citationText: '',
    imageUrl: '',
    imageFileId: '',
  };
}

const MOTIFS: { value: MonogramMotif; label: string }[] = [
  { value: 'dialectic', label: 'Dialectic' },
  { value: 'solidarity', label: 'Solidarity' },
  { value: 'rationality', label: 'Rationality' },
  { value: 'positivism', label: 'Positivism' },
  { value: 'metropolis', label: 'Metropolis' },
  { value: 'double-vision', label: 'Double Vision' },
  { value: 'structure', label: 'Structure' },
  { value: 'ethnography', label: 'Ethnography' },
  { value: 'habitus', label: 'Habitus' },
];

export function AddThinkerModal({ open, onClose, onCreated }: AddThinkerModalProps) {
  const { token, openAuthModal } = useAuth();
  const { activeMenuItems } = usePortal();

  const [name, setName] = useState('');
  const [nameBn, setNameBn] = useState('');
  const [lifespan, setLifespan] = useState('');
  const [nationality, setNationality] = useState('');
  const [category, setCategory] = useState<ThinkerCategory>(
    activeMenuItems[0]?.slug || 'classical'
  );
  const [tradition, setTradition] = useState('');
  const [traditionBn, setTraditionBn] = useState('');
  const [summary, setSummary] = useState('');
  const [summaryBn, setSummaryBn] = useState('');
  const [notableWorksText, setNotableWorksText] = useState('');
  const [influencedByText, setInfluencedByText] = useState('');
  const [keyQuote, setKeyQuote] = useState('');
  const [monogramMotif, setMonogramMotif] = useState<MonogramMotif>('dialectic');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFileId, setImageFileId] = useState('');
  const [topics, setTopics] = useState<DraftTopic[]>([createEmptyDraftTopic()]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const updateTopic = (index: number, patch: Partial<DraftTopic>) => {
    setTopics((prev) => prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)));
  };

  const addDraftTopic = () => {
    setTopics((prev) => [...prev, createEmptyDraftTopic()]);
  };

  const removeDraftTopic = (index: number) => {
    if (topics.length <= 1) return;
    setTopics((prev) => prev.filter((_, idx) => idx !== index));
  };

  const resetForm = () => {
    setName('');
    setNameBn('');
    setLifespan('');
    setNationality('');
    setCategory('classical');
    setTradition('');
    setTraditionBn('');
    setSummary('');
    setSummaryBn('');
    setNotableWorksText('');
    setInfluencedByText('');
    setKeyQuote('');
    setMonogramMotif('dialectic');
    setImageUrl('');
    setImageFileId('');
    setTopics([createEmptyDraftTopic()]);
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      openAuthModal('Please sign in to save a new sociology thinker.');
      return;
    }

    const parsedTopics: CreateTopicInput[] = topics
      .filter((t) => t.title.trim() && t.summary.trim())
      .map((t) => {
        const sections = [
          {
            heading: 'Overview & Core Premise',
            content: t.overviewContent.trim() || t.summary.trim(),
          },
        ];
        if (t.impactContent.trim()) {
          sections.push({
            heading: t.impactHeading.trim() || 'Theoretical Significance & Legacy',
            content: t.impactContent.trim(),
          });
        }
        const references =
          t.citationLabel.trim() && t.citationText.trim()
            ? [{ label: t.citationLabel.trim(), citation: t.citationText.trim() }]
            : [];

        const keyConcepts = t.keyConceptsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const keyConceptsBn = t.keyConceptsBnText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

        return {
          title: t.title.trim(),
          titleBn: t.titleBn.trim() || undefined,
          subtitle: t.subtitle.trim() || undefined,
          subtitleBn: t.subtitleBn.trim() || undefined,
          category: t.category.trim() || tradition.trim(),
          publishedYear: t.publishedYear.trim() || undefined,
          summary: t.summary.trim(),
          summaryBn: t.summaryBn.trim() || undefined,
          keyConcepts,
          keyConceptsBn,
          imageUrl: t.imageUrl.trim() || undefined,
          imageFileId: t.imageFileId.trim() || undefined,
          sections,
          references,
        };
      });

    if (!name.trim() || !lifespan.trim() || !nationality.trim() || !tradition.trim() || !summary.trim()) {
      setError('Please fill in all required thinker details.');
      return;
    }

    if (parsedTopics.length === 0) {
      setError('Add at least one topic card with a title and summary.');
      return;
    }

    const payload: CreateThinkerInput = {
      name: name.trim(),
      nameBn: nameBn.trim() || undefined,
      lifespan: lifespan.trim(),
      nationality: nationality.trim(),
      category,
      tradition: tradition.trim(),
      traditionBn: traditionBn.trim() || undefined,
      summary: summary.trim(),
      summaryBn: summaryBn.trim() || undefined,
      notableWorks: notableWorksText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      influencedBy: influencedByText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      keyQuote: keyQuote.trim(),
      monogramMotif,
      imageUrl: imageUrl.trim() || undefined,
      imageFileId: imageFileId.trim() || undefined,
      topics: parsedTopics,
    };

    try {
      setSubmitting(true);
      const created = await thinkersApi.createThinker(payload, token);
      onCreated(created);
      resetForm();
      onClose();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-thinker-title"
    >
      <div className="w-full max-w-3xl max-h-[92vh] sm:max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-xl border border-stone-200 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-[#181A20] text-stone-900 dark:text-stone-100 shadow-2xl overflow-hidden">
        <div className="sm:hidden w-10 h-1.5 bg-stone-300 dark:bg-zinc-700 rounded-full mx-auto mt-2.5 shrink-0" aria-hidden="true" />
        <div className="px-5 sm:px-6 py-3.5 sm:py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between gap-4 bg-white dark:bg-[#1E2027]">
          <div>
            <h2 id="add-thinker-title" className="font-editorial text-xl font-bold">
              Add Sociology Thinker
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 font-bengali">
              ইংরেজি ও বাংলা পরিভাষাসহ নতুন সমাজবিজ্ঞানী ও টপিক কার্ড যোগ করুন
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-11 h-11 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto overscroll-y-contain px-5 sm:px-6 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-6">
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 text-sm text-red-800 dark:text-red-200"
            >
              {error}
            </div>
          )}

          {/* Section 1: Thinker Profile */}
          <fieldset className="space-y-4">
            <legend className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 pb-2 border-b border-stone-200 dark:border-zinc-800 w-full">
              1. Thinker Profile (English &amp; বাংলা)
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  Full Name (English) *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Michel Foucault"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5 font-bengali">
                  নাম (বাংলা)
                </label>
                <input
                  type="text"
                  value={nameBn}
                  onChange={(e) => setNameBn(e.target.value)}
                  placeholder="যেমন: মিশেল ফুকো"
                  className="w-full px-3.5 py-2.5 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  Lifespan *
                </label>
                <input
                  type="text"
                  required
                  value={lifespan}
                  onChange={(e) => setLifespan(e.target.value)}
                  placeholder="e.g., 1926–1984"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  Nationality *
                </label>
                <input
                  type="text"
                  required
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  placeholder="e.g., French"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  School / Tradition (English) *
                </label>
                <input
                  type="text"
                  required
                  value={tradition}
                  onChange={(e) => setTradition(e.target.value)}
                  placeholder="e.g., Post-Structuralism & Discourse Theory"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5 font-bengali">
                  তাত্ত্বিক ধারা (বাংলা)
                </label>
                <input
                  type="text"
                  value={traditionBn}
                  onChange={(e) => setTraditionBn(e.target.value)}
                  placeholder="যেমন: উত্তর-কাঠামোবাদ ও ক্ষমতা তত্ত্ব"
                  className="w-full px-3.5 py-2.5 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ThinkerCategory)}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                >
                  {activeMenuItems.length > 0 ? (
                    activeMenuItems.map((item) => (
                      <option key={item.id} value={item.slug}>
                        {item.label}
                        {item.labelBn ? ` (${item.labelBn})` : ''}
                      </option>
                    ))
                  ) : (
                    <option value="classical">Classical Sociology</option>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  Archival Emblem Motif
                </label>
                <select
                  value={monogramMotif}
                  onChange={(e) => setMonogramMotif(e.target.value as MonogramMotif)}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                >
                  {MOTIFS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  Biographical Summary (English) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Brief academic overview in English..."
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5 font-bengali">
                  সংক্ষিপ্ত পরিচিতি (বাংলা)
                </label>
                <textarea
                  rows={3}
                  value={summaryBn}
                  onChange={(e) => setSummaryBn(e.target.value)}
                  placeholder="বাংলায় সংক্ষিপ্ত জীবনী ও অবদান..."
                  className="w-full px-3.5 py-2.5 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  Major Books Name List · <span className="font-bengali">উল্লেখযোগ্য গ্রন্থাবলি</span> (comma-separated)
                </label>
                <input
                  type="text"
                  value={notableWorksText}
                  onChange={(e) => setNotableWorksText(e.target.value)}
                  placeholder="Discipline and Punish (1975), The Archaeology of Knowledge (1969)"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                  Influenced By (comma-separated)
                </label>
                <input
                  type="text"
                  value={influencedByText}
                  onChange={(e) => setInfluencedByText(e.target.value)}
                  placeholder="Friedrich Nietzsche, Georges Canguilhem"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1.5">
                Key Quotation (optional)
              </label>
              <input
                type="text"
                value={keyQuote}
                onChange={(e) => setKeyQuote(e.target.value)}
                placeholder="Where there is power, there is resistance."
                className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>

            <ImageUploadField
              label="Thinker Portrait Image · চিন্তাবিদের ছবি (ImageKit)"
              value={imageUrl}
              folder="sociology-thinkers"
              onChange={(url, fileId) => {
                setImageUrl(url);
                setImageFileId(fileId || '');
              }}
            />
          </fieldset>

          {/* Section 2: Topic Cards */}
          <fieldset className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-stone-200 dark:border-zinc-800">
              <legend className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                2. Topic Cards (Clickable Encyclopedia Pages)
              </legend>
              <button
                type="button"
                onClick={addDraftTopic}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] dark:text-blue-400 hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Another Topic</span>
              </button>
            </div>

            <div className="space-y-5">
              {topics.map((topic, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900/60 space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                      Topic Card #{idx + 1}
                    </span>
                    {topics.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeDraftTopic(idx)}
                        className="inline-flex items-center gap-1 text-xs text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                        Topic Title (English) *
                      </label>
                      <input
                        type="text"
                        required
                        value={topic.title}
                        onChange={(e) => updateTopic(idx, { title: e.target.value })}
                        placeholder="e.g., Panopticism & Disciplinary Power"
                        className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                        টপিক শিরোনাম (বাংলা পরিভাষা)
                      </label>
                      <input
                        type="text"
                        value={topic.titleBn}
                        onChange={(e) => updateTopic(idx, { titleBn: e.target.value })}
                        placeholder="যেমন: প্যানঅপ্টিসিজম ও শৃঙ্খলামূলক ক্ষমতা"
                        className="w-full px-3 py-2 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                        Subtitle (English)
                      </label>
                      <input
                        type="text"
                        value={topic.subtitle}
                        onChange={(e) => updateTopic(idx, { subtitle: e.target.value })}
                        placeholder="Surveillance and modern institutions"
                        className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                        Key Year
                      </label>
                      <input
                        type="text"
                        value={topic.publishedYear}
                        onChange={(e) => updateTopic(idx, { publishedYear: e.target.value })}
                        placeholder="e.g., 1975"
                        className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                        Lead Summary (English) *
                      </label>
                      <textarea
                        required
                        rows={2}
                        value={topic.summary}
                        onChange={(e) => updateTopic(idx, { summary: e.target.value })}
                        placeholder="Concise introduction in English..."
                        className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                        সংক্ষিপ্তসার (বাংলা)
                      </label>
                      <textarea
                        rows={2}
                        value={topic.summaryBn}
                        onChange={(e) => updateTopic(idx, { summaryBn: e.target.value })}
                        placeholder="বাংলায় মূল বক্তব্য..."
                        className="w-full px-3 py-2 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                        Key Terms — English (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={topic.keyConceptsText}
                        onChange={(e) => updateTopic(idx, { keyConceptsText: e.target.value })}
                        placeholder="Panopticon, Biopower, Surveillance"
                        className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                        মূল পরিভাষা — বাংলা (কমা দিয়ে)
                      </label>
                      <input
                        type="text"
                        value={topic.keyConceptsBnText}
                        onChange={(e) => updateTopic(idx, { keyConceptsBnText: e.target.value })}
                        placeholder="প্যানঅপ্টিকন, জৈবক্ষমতা, নজরদারি"
                        className="w-full px-3 py-2 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                      Article Section 1: Overview &amp; Core Premise
                    </label>
                    <textarea
                      rows={3}
                      value={topic.overviewContent}
                      onChange={(e) => updateTopic(idx, { overviewContent: e.target.value })}
                      placeholder="Detailed explanation for the Wikipedia article body..."
                      className="w-full px-3 py-2 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                    />
                  </div>

                  <ImageUploadField
                    label="Topic Diagram / Photo (Optional · ImageKit)"
                    value={topic.imageUrl}
                    folder="sociology-topics"
                    onChange={(url, fileId) =>
                      updateTopic(idx, { imageUrl: url, imageFileId: fileId || '' })
                    }
                  />
                </div>
              ))}
            </div>
          </fieldset>

          <div className="pt-4 pb-2 border-t border-stone-200 dark:border-zinc-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-medium border border-stone-300 dark:border-zinc-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium bg-[#1E3A8A] hover:bg-[#172554] dark:bg-blue-600 dark:hover:bg-blue-500 text-white disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Saving...' : 'Save Thinker'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
