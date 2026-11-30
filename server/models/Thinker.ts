import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import type {
  BilingualTerm,
  CreateThinkerInput,
  CreateTopicInput,
  Thinker,
  ThinkerCategory,
  Topic,
} from '../../shared/types.ts';
import { isMongoReady } from '../config/database.ts';

const { Schema } = mongoose;

const BilingualTermSchema = new Schema(
  {
    en: { type: String, required: true, trim: true, maxlength: 140 },
    bn: { type: String, required: true, trim: true, maxlength: 180 },
    explanationBn: { type: String, trim: true, maxlength: 400 },
  },
  { _id: false }
);

const TopicSectionQuoteSchema = new Schema(
  {
    text: { type: String, required: true, trim: true },
    attribution: { type: String, trim: true },
  },
  { _id: false }
);

const TopicSectionSchema = new Schema(
  {
    heading: { type: String, required: true, trim: true, maxlength: 180 },
    headingBn: { type: String, trim: true, maxlength: 200 },
    content: { type: String, required: true, trim: true },
    contentBn: { type: String, trim: true },
    quote: { type: TopicSectionQuoteSchema, required: false },
  },
  { _id: false }
);

const TopicReferenceSchema = new Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 120 },
    citation: { type: String, required: true, trim: true, maxlength: 600 },
  },
  { _id: false }
);

const TopicSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  titleBn: { type: String, trim: true, maxlength: 220, default: '' },
  slug: { type: String, required: true, trim: true, lowercase: true },
  subtitle: { type: String, trim: true, maxlength: 240, default: '' },
  subtitleBn: { type: String, trim: true, maxlength: 260, default: '' },
  category: { type: String, trim: true, maxlength: 120, default: 'Sociological Theory' },
  summary: { type: String, required: true, trim: true, maxlength: 2000 },
  summaryBn: { type: String, trim: true, maxlength: 2500, default: '' },
  keyConcepts: { type: [String], default: [] },
  keyConceptsBn: { type: [String], default: [] },
  keyTerms: { type: [BilingualTermSchema], default: [] },
  sections: { type: [TopicSectionSchema], default: [] },
  references: { type: [TopicReferenceSchema], default: [] },
  publishedYear: { type: String, trim: true, default: '' },
  readingMinutes: { type: Number, min: 1, max: 60, default: 4 },
  imageUrl: { type: String, trim: true, maxlength: 1000, default: '' },
  imageFileId: { type: String, trim: true, maxlength: 200, default: '' },
  createdBy: { type: String, trim: true, default: '' },
});

const ThinkerSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 140 },
    nameBn: { type: String, trim: true, maxlength: 160, default: '' },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    lifespan: { type: String, required: true, trim: true, maxlength: 80 },
    nationality: { type: String, required: true, trim: true, maxlength: 100 },
    category: {
      type: String,
      required: true,
      enum: ['classical', 'others'],
      default: 'classical',
    },
    tradition: { type: String, required: true, trim: true, maxlength: 160 },
    traditionBn: { type: String, trim: true, maxlength: 200, default: '' },
    eraLabel: { type: String, trim: true, maxlength: 100, default: 'Sociological Tradition' },
    summary: { type: String, required: true, trim: true, maxlength: 2000 },
    summaryBn: { type: String, trim: true, maxlength: 2500, default: '' },
    notableWorks: { type: [String], default: [] },
    influencedBy: { type: [String], default: [] },
    keyQuote: { type: String, trim: true, maxlength: 600, default: '' },
    monogramMotif: {
      type: String,
      enum: [
        'dialectic',
        'solidarity',
        'rationality',
        'positivism',
        'metropolis',
        'double-vision',
        'structure',
        'ethnography',
        'habitus',
      ],
      default: 'dialectic',
    },
    imageUrl: { type: String, trim: true, maxlength: 1000, default: '' },
    imageFileId: { type: String, trim: true, maxlength: 200, default: '' },
    isCustom: { type: Boolean, default: false },
    createdBy: { type: String, trim: true, default: '' },
    topics: { type: [TopicSchema], default: [] },
  },
  { timestamps: true }
);

export const ThinkerModel =
  (mongoose.models.Thinker as mongoose.Model<Thinker>) ||
  mongoose.model<Thinker>('Thinker', ThinkerSchema);

const STORE_BASE_DIR = process.env.VERCEL
  ? path.join('/tmp', 'sociology-thinkers-data')
  : path.resolve(process.cwd(), 'server', 'data');
const LOCAL_STORE_PATH = path.join(STORE_BASE_DIR, 'thinkers-store.json');

export function slugify(value: string): string {
  return (
    value
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `entry-${Date.now()}`
  );
}

function estimateReadingMinutes(topic: Pick<Topic, 'summary' | 'sections'>): number {
  const words = [topic.summary, ...topic.sections.map((s) => `${s.heading} ${s.content}`)]
    .join(' ')
    .trim()
    .split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 180));
}

async function readLocalStore(): Promise<Thinker[]> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Thinker[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalStore(thinkers: Thinker[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(thinkers, null, 2), 'utf-8');
}

function validateWithMongooseSchema(doc: Thinker): Thinker {
  const modelInstance = new ThinkerModel(doc);
  const validationError = modelInstance.validateSync();
  if (validationError) {
    throw new Error(validationError.message);
  }
  return modelInstance.toObject() as Thinker;
}

function buildAutoTerms(enConcepts: string[], bnConcepts: string[]): BilingualTerm[] {
  return enConcepts.map((en, idx) => ({
    en,
    bn: bnConcepts[idx] || en,
  }));
}

export const ThinkerRepository = {
  async ensureSeeded(seedData: Thinker[]): Promise<void> {
    if (isMongoReady()) {
      const existingCount = await ThinkerModel.countDocuments();
      if (existingCount === 0) {
        await ThinkerModel.insertMany(seedData);
      } else {
        for (const seed of seedData) {
          const existing = await ThinkerModel.findOne({ slug: seed.slug });
          if (existing && (!existing.nameBn || existing.notableWorks.length < seed.notableWorks.length)) {
            existing.nameBn = existing.nameBn || seed.nameBn;
            existing.traditionBn = existing.traditionBn || seed.traditionBn;
            existing.summaryBn = existing.summaryBn || seed.summaryBn;
            if (existing.notableWorks.length < seed.notableWorks.length) {
              existing.notableWorks = seed.notableWorks;
            }
            existing.topics = existing.topics.map((t) => {
              const seedTopic = seed.topics.find((st) => st.slug === t.slug);
              if (!seedTopic) return t;
              return {
                ...t,
                titleBn: t.titleBn || seedTopic.titleBn,
                subtitleBn: t.subtitleBn || seedTopic.subtitleBn,
                summaryBn: t.summaryBn || seedTopic.summaryBn,
                keyConceptsBn: t.keyConceptsBn?.length ? t.keyConceptsBn : seedTopic.keyConceptsBn,
                keyTerms: t.keyTerms?.length ? t.keyTerms : seedTopic.keyTerms,
              };
            });
            await existing.save();
          }
        }
      }
      return;
    }

    const existing = await readLocalStore();
    if (existing.length === 0) {
      const validated = seedData.map((entry) => {
        const now = new Date().toISOString();
        return validateWithMongooseSchema({
          ...entry,
          createdAt: entry.createdAt || now,
          updatedAt: entry.updatedAt || now,
        });
      });
      await writeLocalStore(validated);
      return;
    }

    // Enrich existing seeded records with bilingual Bangla fields without removing custom entries
    let changed = false;
    const enriched = existing.map((item) => {
      const seedMatch = seedData.find((s) => s.slug === item.slug);
      if (!seedMatch || (item.nameBn && item.notableWorks.length >= seedMatch.notableWorks.length)) {
        return item;
      }
      changed = true;
      return validateWithMongooseSchema({
        ...item,
        nameBn: item.nameBn || seedMatch.nameBn,
        traditionBn: item.traditionBn || seedMatch.traditionBn,
        summaryBn: item.summaryBn || seedMatch.summaryBn,
        notableWorks:
          item.notableWorks.length < seedMatch.notableWorks.length
            ? seedMatch.notableWorks
            : item.notableWorks,
        topics: item.topics.map((t) => {
          const st = seedMatch.topics.find((x) => x.slug === t.slug);
          if (!st) return t;
          return {
            ...t,
            titleBn: t.titleBn || st.titleBn,
            subtitleBn: t.subtitleBn || st.subtitleBn,
            summaryBn: t.summaryBn || st.summaryBn,
            keyConceptsBn: t.keyConceptsBn?.length ? t.keyConceptsBn : st.keyConceptsBn,
            keyTerms: t.keyTerms?.length ? t.keyTerms : st.keyTerms,
          };
        }),
      });
    });

    if (changed) {
      await writeLocalStore(enriched);
    }
  },

  async findAll(filters: { category?: string; q?: string }): Promise<Thinker[]> {
    const category = filters.category && filters.category !== 'all' ? filters.category : undefined;
    const queryText = filters.q?.trim().toLowerCase() || '';

    let thinkers: Thinker[];
    if (isMongoReady()) {
      const mongoQuery: Record<string, unknown> = {};
      if (category === 'classical' || category === 'others') {
        mongoQuery.category = category;
      }
      thinkers = await ThinkerModel.find(mongoQuery).sort({ isCustom: -1, createdAt: 1 }).lean();
    } else {
      const all = await readLocalStore();
      thinkers = all.filter((item) => {
        if (category === 'classical' || category === 'others') {
          return item.category === category;
        }
        return true;
      });
    }

    if (!queryText) {
      return thinkers;
    }

    return thinkers.filter((thinker) => {
      const inThinker =
        thinker.name.toLowerCase().includes(queryText) ||
        (thinker.nameBn && thinker.nameBn.toLowerCase().includes(queryText)) ||
        thinker.tradition.toLowerCase().includes(queryText) ||
        (thinker.traditionBn && thinker.traditionBn.toLowerCase().includes(queryText)) ||
        thinker.nationality.toLowerCase().includes(queryText) ||
        thinker.summary.toLowerCase().includes(queryText) ||
        (thinker.summaryBn && thinker.summaryBn.toLowerCase().includes(queryText)) ||
        thinker.notableWorks.some((w) => w.toLowerCase().includes(queryText));

      const inTopics = thinker.topics.some(
        (topic) =>
          topic.title.toLowerCase().includes(queryText) ||
          (topic.titleBn && topic.titleBn.toLowerCase().includes(queryText)) ||
          topic.summary.toLowerCase().includes(queryText) ||
          (topic.summaryBn && topic.summaryBn.toLowerCase().includes(queryText)) ||
          topic.keyConcepts.some((c) => c.toLowerCase().includes(queryText)) ||
          (topic.keyConceptsBn && topic.keyConceptsBn.some((c) => c.toLowerCase().includes(queryText)))
      );

      return inThinker || inTopics;
    });
  },

  async findBySlug(slug: string): Promise<Thinker | null> {
    const cleanSlug = slug.trim().toLowerCase();
    if (isMongoReady()) {
      return await ThinkerModel.findOne({ slug: cleanSlug }).lean();
    }
    const all = await readLocalStore();
    return all.find((item) => item.slug === cleanSlug) || null;
  },

  async findTopic(
    thinkerSlug: string,
    topicSlug: string
  ): Promise<{ thinker: Thinker; topic: Topic } | null> {
    const thinker = await this.findBySlug(thinkerSlug);
    if (!thinker) return null;
    const cleanTopicSlug = topicSlug.trim().toLowerCase();
    const topic = thinker.topics.find((item) => item.slug === cleanTopicSlug);
    if (!topic) return null;
    return { thinker, topic };
  },

  async createThinker(input: CreateThinkerInput, userId: string): Promise<Thinker> {
    const baseSlug = slugify(input.name);
    let uniqueSlug = baseSlug;

    const existing = await this.findBySlug(uniqueSlug);
    if (existing) {
      uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }

    const topics: Topic[] = input.topics.map((t, index) => {
      const topicSlug = slugify(t.title) || `topic-${index + 1}`;
      const sections = t.sections.length
        ? t.sections
        : [{ heading: 'Overview', content: t.summary }];
      const keyConcepts = t.keyConcepts || [];
      const keyConceptsBn = t.keyConceptsBn || [];
      const keyTerms =
        t.keyTerms && t.keyTerms.length > 0
          ? t.keyTerms
          : buildAutoTerms(keyConcepts, keyConceptsBn);

      return {
        title: t.title,
        titleBn: t.titleBn || '',
        slug: topicSlug,
        subtitle: t.subtitle || `${input.name} · Conceptual Study`,
        subtitleBn: t.subtitleBn || '',
        category: t.category || input.tradition,
        summary: t.summary,
        summaryBn: t.summaryBn || '',
        keyConcepts,
        keyConceptsBn,
        keyTerms,
        sections,
        references: t.references || [],
        publishedYear: t.publishedYear || input.lifespan,
        readingMinutes: estimateReadingMinutes({ summary: t.summary, sections }),
        imageUrl: t.imageUrl || '',
        imageFileId: t.imageFileId || '',
        createdBy: userId,
      };
    });

    const category: ThinkerCategory = input.category === 'others' ? 'others' : 'classical';
    const now = new Date().toISOString();

    const doc: Thinker = {
      name: input.name,
      nameBn: input.nameBn || '',
      slug: uniqueSlug,
      lifespan: input.lifespan,
      nationality: input.nationality,
      category,
      tradition: input.tradition,
      traditionBn: input.traditionBn || '',
      eraLabel:
        input.eraLabel ||
        (category === 'classical' ? 'Classical Sociology' : 'Anthropology & Contemporary Thought'),
      summary: input.summary,
      summaryBn: input.summaryBn || '',
      notableWorks: input.notableWorks || [],
      influencedBy: input.influencedBy || [],
      keyQuote: input.keyQuote || '',
      monogramMotif: input.monogramMotif || (category === 'classical' ? 'dialectic' : 'structure'),
      imageUrl: input.imageUrl || '',
      imageFileId: input.imageFileId || '',
      isCustom: true,
      createdBy: userId,
      topics,
      createdAt: now,
      updatedAt: now,
    };

    if (isMongoReady()) {
      const created = await ThinkerModel.create(doc);
      return created.toObject() as Thinker;
    }

    const validated = validateWithMongooseSchema(doc);
    const all = await readLocalStore();
    all.unshift(validated);
    await writeLocalStore(all);
    return validated;
  },

  async addTopic(
    thinkerSlug: string,
    input: CreateTopicInput,
    userId: string
  ): Promise<{ thinker: Thinker; topic: Topic } | null> {
    const thinker = await this.findBySlug(thinkerSlug);
    if (!thinker) return null;

    let topicSlug = slugify(input.title);
    if (thinker.topics.some((t) => t.slug === topicSlug)) {
      topicSlug = `${topicSlug}-${Date.now().toString().slice(-4)}`;
    }

    const sections = input.sections.length
      ? input.sections
      : [{ heading: 'Overview', content: input.summary }];
    const keyConcepts = input.keyConcepts || [];
    const keyConceptsBn = input.keyConceptsBn || [];
    const keyTerms =
      input.keyTerms && input.keyTerms.length > 0
        ? input.keyTerms
        : buildAutoTerms(keyConcepts, keyConceptsBn);

    const newTopic: Topic = {
      title: input.title,
      titleBn: input.titleBn || '',
      slug: topicSlug,
      subtitle: input.subtitle || `${thinker.name} · Theoretical Contribution`,
      subtitleBn: input.subtitleBn || '',
      category: input.category || thinker.tradition,
      summary: input.summary,
      summaryBn: input.summaryBn || '',
      keyConcepts,
      keyConceptsBn,
      keyTerms,
      sections,
      references: input.references || [],
      publishedYear: input.publishedYear || thinker.lifespan,
      readingMinutes: estimateReadingMinutes({ summary: input.summary, sections }),
      imageUrl: input.imageUrl || '',
      imageFileId: input.imageFileId || '',
      createdBy: userId,
    };

    if (isMongoReady()) {
      const updated = await ThinkerModel.findOneAndUpdate(
        { slug: thinker.slug },
        { $push: { topics: newTopic } },
        { new: true, runValidators: true }
      ).lean();
      if (!updated) return null;
      return { thinker: updated, topic: newTopic };
    }

    const all = await readLocalStore();
    const index = all.findIndex((item) => item.slug === thinker.slug);
    if (index === -1) return null;

    const updatedThinker = validateWithMongooseSchema({
      ...all[index],
      topics: [...all[index].topics, newTopic],
      updatedAt: new Date().toISOString(),
    });
    all[index] = updatedThinker;
    await writeLocalStore(all);
    return { thinker: updatedThinker, topic: newTopic };
  },

  async updateTopic(
    thinkerSlug: string,
    topicSlug: string,
    input: Partial<CreateTopicInput>
  ): Promise<{ thinker: Thinker; topic: Topic } | null> {
    const cleanThinkerSlug = thinkerSlug.trim().toLowerCase();
    const cleanTopicSlug = topicSlug.trim().toLowerCase();

    if (isMongoReady()) {
      const doc = await ThinkerModel.findOne({ slug: cleanThinkerSlug });
      if (!doc) return null;
      const target = doc.topics.find((t) => t.slug === cleanTopicSlug);
      if (!target) return null;

      if (input.title) target.title = input.title;
      if (input.titleBn !== undefined) target.titleBn = input.titleBn;
      if (input.subtitle !== undefined) target.subtitle = input.subtitle;
      if (input.subtitleBn !== undefined) target.subtitleBn = input.subtitleBn;
      if (input.category !== undefined) target.category = input.category;
      if (input.summary) target.summary = input.summary;
      if (input.summaryBn !== undefined) target.summaryBn = input.summaryBn;
      if (input.keyConcepts) target.keyConcepts = input.keyConcepts;
      if (input.keyConceptsBn) target.keyConceptsBn = input.keyConceptsBn;
      if (input.keyTerms) target.keyTerms = input.keyTerms;
      if (input.sections && input.sections.length > 0) target.sections = input.sections;
      if (input.references) target.references = input.references;
      if (input.publishedYear !== undefined) target.publishedYear = input.publishedYear;
      if (input.imageUrl !== undefined) target.imageUrl = input.imageUrl;
      if (input.imageFileId !== undefined) target.imageFileId = input.imageFileId;
      target.readingMinutes = estimateReadingMinutes({
        summary: target.summary,
        sections: target.sections,
      });

      await doc.save();
      return { thinker: doc.toObject() as Thinker, topic: target };
    }

    const all = await readLocalStore();
    const thinkerIdx = all.findIndex((t) => t.slug === cleanThinkerSlug);
    if (thinkerIdx === -1) return null;

    const topicIdx = all[thinkerIdx].topics.findIndex((t) => t.slug === cleanTopicSlug);
    if (topicIdx === -1) return null;

    const existingTopic = all[thinkerIdx].topics[topicIdx];
    const nextConcepts = input.keyConcepts ?? existingTopic.keyConcepts;
    const nextConceptsBn = input.keyConceptsBn ?? existingTopic.keyConceptsBn ?? [];

    const updatedTopic: Topic = {
      ...existingTopic,
      title: input.title ?? existingTopic.title,
      titleBn: input.titleBn ?? existingTopic.titleBn ?? '',
      subtitle: input.subtitle ?? existingTopic.subtitle,
      subtitleBn: input.subtitleBn ?? existingTopic.subtitleBn ?? '',
      category: input.category ?? existingTopic.category,
      summary: input.summary ?? existingTopic.summary,
      summaryBn: input.summaryBn ?? existingTopic.summaryBn ?? '',
      keyConcepts: nextConcepts,
      keyConceptsBn: nextConceptsBn,
      keyTerms:
        input.keyTerms ??
        (input.keyConcepts || input.keyConceptsBn
          ? buildAutoTerms(nextConcepts, nextConceptsBn)
          : existingTopic.keyTerms ?? []),
      sections: input.sections && input.sections.length > 0 ? input.sections : existingTopic.sections,
      references: input.references ?? existingTopic.references,
      publishedYear: input.publishedYear ?? existingTopic.publishedYear,
      imageUrl: input.imageUrl ?? existingTopic.imageUrl ?? '',
      imageFileId: input.imageFileId ?? existingTopic.imageFileId ?? '',
    };
    updatedTopic.readingMinutes = estimateReadingMinutes(updatedTopic);

    const updatedTopics = [...all[thinkerIdx].topics];
    updatedTopics[topicIdx] = updatedTopic;

    const updatedThinker = validateWithMongooseSchema({
      ...all[thinkerIdx],
      topics: updatedTopics,
      updatedAt: new Date().toISOString(),
    });
    all[thinkerIdx] = updatedThinker;
    await writeLocalStore(all);
    return { thinker: updatedThinker, topic: updatedTopic };
  },

  async updateThinkerImage(
    thinkerSlug: string,
    imageUrl: string,
    imageFileId?: string
  ): Promise<Thinker | null> {
    const cleanSlug = thinkerSlug.trim().toLowerCase();
    if (isMongoReady()) {
      const updated = await ThinkerModel.findOneAndUpdate(
        { slug: cleanSlug },
        { imageUrl, imageFileId: imageFileId || '' },
        { new: true, runValidators: true }
      ).lean();
      return updated;
    }

    const all = await readLocalStore();
    const idx = all.findIndex((item) => item.slug === cleanSlug);
    if (idx === -1) return null;

    const updated = validateWithMongooseSchema({
      ...all[idx],
      imageUrl,
      imageFileId: imageFileId || '',
      updatedAt: new Date().toISOString(),
    });
    all[idx] = updated;
    await writeLocalStore(all);
    return updated;
  },

  async deleteThinker(thinkerSlug: string): Promise<boolean> {
    const cleanSlug = thinkerSlug.trim().toLowerCase();
    if (isMongoReady()) {
      const result = await ThinkerModel.deleteOne({ slug: cleanSlug });
      return result.deletedCount > 0;
    }

    const all = await readLocalStore();
    const filtered = all.filter((item) => item.slug !== cleanSlug);
    if (filtered.length === all.length) return false;
    await writeLocalStore(filtered);
    return true;
  },
};
