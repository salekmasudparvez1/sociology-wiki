import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import type { CreateTopicInput, Thinker, Topic, TopicReference, TopicSection } from '../../shared/types.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { thinkersApi } from '../services/api.ts';
import { ImageUploadField } from './ImageUploadField.tsx';

interface TopicEditorModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  thinker: Thinker;
  initialTopic?: Topic;
  onClose: () => void;
  onSaved: (thinker: Thinker, topic: Topic) => void;
}

export function TopicEditorModal({
  open,
  mode,
  thinker,
  initialTopic,
  onClose,
  onSaved,
}: TopicEditorModalProps) {
  const { token, openAuthModal } = useAuth();

  const [title, setTitle] = useState('');
  const [titleBn, setTitleBn] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('');
  const [publishedYear, setPublishedYear] = useState('');
  const [summary, setSummary] = useState('');
  const [summaryBn, setSummaryBn] = useState('');
  const [keyConceptsText, setKeyConceptsText] = useState('');
  const [keyConceptsBnText, setKeyConceptsBnText] = useState('');
  const [sections, setSections] = useState<TopicSection[]>([
    { heading: 'Overview & Core Premise', content: '' },
  ]);
  const [references, setReferences] = useState<TopicReference[]>([]);
  const [imageUrl, setImageUrl] = useState('');
  const [imageFileId, setImageFileId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (mode === 'edit' && initialTopic) {
      setTitle(initialTopic.title);
      setTitleBn(initialTopic.titleBn || '');
      setSubtitle(initialTopic.subtitle || '');
      setCategory(initialTopic.category || thinker.tradition);
      setPublishedYear(initialTopic.publishedYear || '');
      setSummary(initialTopic.summary);
      setSummaryBn(initialTopic.summaryBn || '');
      setKeyConceptsText(initialTopic.keyConcepts.join(', '));
      setKeyConceptsBnText((initialTopic.keyConceptsBn || []).join(', '));
      setSections(
        initialTopic.sections.length > 0
          ? initialTopic.sections.map((s) => ({ ...s }))
          : [{ heading: 'Overview', content: initialTopic.summary }]
      );
      setReferences(initialTopic.references.map((r) => ({ ...r })));
      setImageUrl(initialTopic.imageUrl || '');
      setImageFileId(initialTopic.imageFileId || '');
    } else {
      setTitle('');
      setTitleBn('');
      setSubtitle('');
      setCategory(thinker.tradition);
      setPublishedYear('');
      setSummary('');
      setSummaryBn('');
      setKeyConceptsText('');
      setKeyConceptsBnText('');
      setSections([
        { heading: 'Overview & Core Premise', content: '' },
        { heading: 'Historical Context & Legacy', content: '' },
      ]);
      setReferences([]);
      setImageUrl('');
      setImageFileId('');
    }
    setError(null);
  }, [open, mode, initialTopic, thinker]);

  if (!open) return null;

  const updateSection = (idx: number, patch: Partial<TopicSection>) => {
    setSections((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const addSection = () => {
    setSections((prev) => [...prev, { heading: '', content: '' }]);
  };

  const removeSection = (idx: number) => {
    if (sections.length <= 1) return;
    setSections((prev) => prev.filter((_, i) => i !== idx));
  };

  const addReference = () => {
    setReferences((prev) => [...prev, { label: '', citation: '' }]);
  };

  const updateReference = (idx: number, patch: Partial<TopicReference>) => {
    setReferences((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const removeReference = (idx: number) => {
    setReferences((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      openAuthModal('Please sign in to save topic changes.');
      return;
    }

    if (!title.trim() || !summary.trim()) {
      setError('Topic title and lead summary are required.');
      return;
    }

    const cleanedSections = sections
      .map((s) => ({
        heading: s.heading.trim(),
        headingBn: s.headingBn?.trim() || '',
        content: s.content.trim(),
        contentBn: s.contentBn?.trim() || '',
        quote: s.quote,
      }))
      .filter((s) => s.heading && s.content);

    const payload: CreateTopicInput = {
      title: title.trim(),
      titleBn: titleBn.trim(),
      subtitle: subtitle.trim(),
      category: category.trim() || thinker.tradition,
      publishedYear: publishedYear.trim(),
      imageUrl: imageUrl.trim(),
      imageFileId: imageFileId.trim(),
      summary: summary.trim(),
      summaryBn: summaryBn.trim(),
      keyConcepts: keyConceptsText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      keyConceptsBn: keyConceptsBnText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      sections:
        cleanedSections.length > 0
          ? cleanedSections
          : [{ heading: 'Overview', content: summary.trim() }],
      references: references
        .map((r) => ({ label: r.label.trim(), citation: r.citation.trim() }))
        .filter((r) => r.label && r.citation),
    };

    try {
      setSubmitting(true);
      const result =
        mode === 'edit' && initialTopic
          ? await thinkersApi.updateTopic(thinker.slug, initialTopic.slug, payload, token)
          : await thinkersApi.addTopic(thinker.slug, payload, token);
      onSaved(result.thinker, result.topic);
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
      aria-labelledby="topic-editor-title"
    >
      <div className="w-full max-w-3xl max-h-[92vh] sm:max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-xl border border-stone-200 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-[#181A20] text-stone-900 dark:text-stone-100 shadow-2xl overflow-hidden">
        <div className="sm:hidden w-10 h-1.5 bg-stone-300 dark:bg-zinc-700 rounded-full mx-auto mt-2.5 shrink-0" aria-hidden="true" />
        <div className="px-5 sm:px-6 py-3.5 sm:py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between gap-4 bg-white dark:bg-[#1E2027]">
          <div>
            <h2 id="topic-editor-title" className="font-editorial text-xl font-bold">
              {mode === 'edit' ? `Edit Topic · ${initialTopic?.title}` : `Add Topic to ${thinker.name}`}
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 font-bengali">
              ইংরেজি ও বাংলা পরিভাষা Fastify MVC API-তে সংরক্ষিত হবে
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close topic editor"
            className="w-11 h-11 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto overscroll-y-contain px-5 sm:px-6 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-5">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 text-sm text-red-800 dark:text-red-200"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Topic Title (English) *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Symbolic Interactionism"
                className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                টপিক শিরোনাম (বাংলা)
              </label>
              <input
                type="text"
                value={titleBn}
                onChange={(e) => setTitleBn(e.target.value)}
                placeholder="যেমন: প্রতীকী মিথস্ক্রিয়াবাদ"
                className="w-full px-3.5 py-2.5 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Subtitle
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Concise scholarly descriptor"
                className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Year
              </label>
              <input
                type="text"
                value={publishedYear}
                onChange={(e) => setPublishedYear(e.target.value)}
                placeholder="e.g., 1967"
                className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Lead Summary (English) *
              </label>
              <textarea
                required
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                সংক্ষিপ্তসার (বাংলা)
              </label>
              <textarea
                rows={3}
                value={summaryBn}
                onChange={(e) => setSummaryBn(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Key Terms (English, comma-separated)
              </label>
              <input
                type="text"
                value={keyConceptsText}
                onChange={(e) => setKeyConceptsText(e.target.value)}
                placeholder="Concept A, Concept B"
                className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1 font-bengali">
                মূল পরিভাষা (বাংলা, কমা দিয়ে)
              </label>
              <input
                type="text"
                value={keyConceptsBnText}
                onChange={(e) => setKeyConceptsBnText(e.target.value)}
                placeholder="পরিভাষা ১, পরিভাষা ২"
                className="w-full px-3.5 py-2.5 text-sm font-bengali rounded-lg border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
          </div>

          <ImageUploadField
            label="Topic Illustration / Archival Photo · টপিক ছবি (ImageKit)"
            value={imageUrl}
            folder="sociology-topics"
            onChange={(url, fileId) => {
              setImageUrl(url);
              setImageFileId(fileId || '');
            }}
          />

          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-zinc-800 pb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                Encyclopedia Sections
              </span>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] dark:text-blue-400 hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Section</span>
              </button>
            </div>

            {sections.map((section, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900/70 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={section.heading}
                    onChange={(e) => updateSection(idx, { heading: e.target.value })}
                    placeholder={`Section ${idx + 1} Heading (English)`}
                    className="flex-1 px-3 py-1.5 text-sm font-medium rounded-md border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100"
                  />
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSection(idx)}
                      aria-label="Remove section"
                      className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={section.headingBn || ''}
                  onChange={(e) => updateSection(idx, { headingBn: e.target.value })}
                  placeholder={`অনুচ্ছেদ ${idx + 1} শিরোনাম (বাংলা — ঐচ্ছিক)`}
                  className="w-full px-3 py-1.5 text-sm font-bengali rounded-md border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100"
                />
                <textarea
                  rows={3}
                  value={section.content}
                  onChange={(e) => updateSection(idx, { content: e.target.value })}
                  placeholder="Write detailed encyclopedic prose (English)..."
                  className="w-full px-3 py-2 text-sm rounded-md border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100"
                />
                <textarea
                  rows={2}
                  value={section.contentBn || ''}
                  onChange={(e) => updateSection(idx, { contentBn: e.target.value })}
                  placeholder="বাংলায় বিস্তারিত ব্যাখ্যা (ঐচ্ছিক)..."
                  className="w-full px-3 py-2 text-sm font-bengali rounded-md border border-stone-300 dark:border-zinc-700 bg-[#FBF9F5] dark:bg-zinc-950 text-stone-900 dark:text-stone-100"
                />
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-zinc-800 pb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
                References
              </span>
              <button
                type="button"
                onClick={addReference}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] dark:text-blue-400 hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Reference</span>
              </button>
            </div>

            {references.map((ref, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                <input
                  type="text"
                  value={ref.label}
                  onChange={(e) => updateReference(idx, { label: e.target.value })}
                  placeholder="Author (Year)"
                  className="px-3 py-2 text-sm rounded-md border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                />
                <div className="sm:col-span-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={ref.citation}
                    onChange={(e) => updateReference(idx, { citation: e.target.value })}
                    placeholder="Full citation details..."
                    className="flex-1 px-3 py-2 text-sm rounded-md border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />
                  <button
                    type="button"
                    onClick={() => removeReference(idx)}
                    aria-label="Remove reference"
                    className="p-2 text-red-600 dark:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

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
              {submitting ? 'Saving...' : mode === 'edit' ? 'Save Changes' : 'Add Topic'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
