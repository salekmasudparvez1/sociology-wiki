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
import { REMOVED_SEED_SLUGS } from '../data/seedThinkers.ts';
import { getImageKitStatus } from '../utils/imagekit.ts';
import { seedPortraitToImageKit } from '../utils/portraitSeeder.ts';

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
      trim: true,
      lowercase: true,
      default: 'classical',
      maxlength: 80,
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

function mergeTopicsWithSeed(existingTopics: Topic[], seedTopics: Topic[]): Topic[] {
  const merged = seedTopics.map((seedTopic) => {
    const existing = existingTopics.find((t) => t.slug === seedTopic.slug);
    if (!existing) return seedTopic;
    return {
      ...seedTopic,
      imageUrl: existing.imageUrl || seedTopic.imageUrl || '',
      imageFileId: existing.imageFileId || seedTopic.imageFileId || '',
      createdBy: existing.createdBy || seedTopic.createdBy || '',
    };
  });

  // Preserve any custom user-added topics attached to a seeded thinker
  for (const existingTopic of existingTopics) {
    if (!seedTopics.some((st) => st.slug === existingTopic.slug)) {
      merged.push(existingTopic);
    }
  }
  return merged;
}

function needsSeedSync(existing: Thinker, seed: Thinker): boolean {
  if (!existing.nameBn || !existing.traditionBn || !existing.summaryBn || !existing.keyQuote) {
    return true;
  }
  if (existing.notableWorks.length < seed.notableWorks.length) return true;
  if (existing.influencedBy.length < seed.influencedBy.length) return true;
  if (existing.topics.length < seed.topics.length) return true;
  for (const seedTopic of seed.topics) {
    const match = existing.topics.find((t) => t.slug === seedTopic.slug);
    if (!match) return true;
    const hasAllBnSections = seedTopic.sections.every((ss, idx) =>
      Boolean(match.sections?.[idx]?.headingBn && match.sections?.[idx]?.contentBn)
    );
    if (!hasAllBnSections) return true;
  }
  return false;
}

let portraitSeedAttempted = false;

export const ThinkerRepository = {
  async ensureSeeded(seedData: Thinker[]): Promise<void> {
    const removedSet = new Set<string>(REMOVED_SEED_SLUGS);

    if (isMongoReady()) {
      // Remove deprecated seeded 'others' thinkers while preserving any user-created custom thinkers
      await ThinkerModel.deleteMany({
        isCustom: false,
        $or: [{ category: 'others' }, { slug: { $in: [...removedSet] } }],
      });

      const existingCount = await ThinkerModel.countDocuments();
      if (existingCount === 0) {
        await ThinkerModel.insertMany(seedData);
      } else {
        for (const seed of seedData) {
          const existing = await ThinkerModel.findOne({ slug: seed.slug });
          if (!existing) {
            await ThinkerModel.create(seed);
            continue;
          }
          if (needsSeedSync(existing.toObject() as Thinker, seed)) {
            existing.nameBn = seed.nameBn || existing.nameBn;
            existing.tradition = seed.tradition;
            existing.traditionBn = seed.traditionBn || existing.traditionBn;
            existing.summary = seed.summary;
            existing.summaryBn = seed.summaryBn || existing.summaryBn;
            existing.notableWorks = seed.notableWorks;
            existing.influencedBy = seed.influencedBy;
            existing.keyQuote = seed.keyQuote || existing.keyQuote;
            existing.topics = mergeTopicsWithSeed(existing.topics, seed.topics);
            await existing.save();
          }
        }
      }

      if (!portraitSeedAttempted && getImageKitStatus().configured) {
        portraitSeedAttempted = true;
        const missingPortraits = await ThinkerModel.find({
          slug: { $in: seedData.map((s) => s.slug) },
          $or: [
            { imageUrl: { $exists: false } },
            { imageUrl: '' },
            { imageUrl: { $not: /ik\.imagekit\.io/ } },
          ],
        }).select('slug');

        if (missingPortraits.length > 0) {
          await Promise.allSettled(
            missingPortraits.map(async (doc) => {
              const uploaded = await seedPortraitToImageKit(doc.slug);
              if (uploaded) {
                await ThinkerModel.updateOne(
                  { slug: doc.slug },
                  { $set: { imageUrl: uploaded.url, imageFileId: uploaded.fileId } }
                );
              }
            })
          );
        }
      }
      return;
    }

    const existing = await readLocalStore();
    if (existing.length === 0) {
      let seededList = seedData.map((entry) => {
        const now = new Date().toISOString();
        return validateWithMongooseSchema({
          ...entry,
          createdAt: entry.createdAt || now,
          updatedAt: entry.updatedAt || now,
        });
      });

      if (!portraitSeedAttempted && getImageKitStatus().configured) {
        portraitSeedAttempted = true;
        const uploads = await Promise.allSettled(
          seededList.map(async (entry) => ({
            slug: entry.slug,
            uploaded: await seedPortraitToImageKit(entry.slug),
          }))
        );
        seededList = seededList.map((entry) => {
          const hit = uploads.find(
            (u) => u.status === 'fulfilled' && u.value.slug === entry.slug && u.value.uploaded
          );
          if (hit && hit.status === 'fulfilled' && hit.value.uploaded) {
            return validateWithMongooseSchema({
              ...entry,
              imageUrl: hit.value.uploaded.url,
              imageFileId: hit.value.uploaded.fileId,
            });
          }
          return entry;
        });
      }

      await writeLocalStore(seededList);
      return;
    }

    let changed = false;
    // Purge non-custom 'others' thinkers while keeping user-created thinkers
    let nextList = existing.filter((item) => {
      const shouldRemove =
        !item.isCustom && (item.category === 'others' || removedSet.has(item.slug));
      if (shouldRemove) changed = true;
      return !shouldRemove;
    });

    // Ensure all 6 classical thinkers exist and have enriched bilingual topics
    for (const seed of seedData) {
      const idx = nextList.findIndex((item) => item.slug === seed.slug);
      if (idx === -1) {
        changed = true;
        const now = new Date().toISOString();
        nextList.push(validateWithMongooseSchema({ ...seed, createdAt: now, updatedAt: now }));
      } else if (needsSeedSync(nextList[idx], seed)) {
        changed = true;
        nextList[idx] = validateWithMongooseSchema({
          ...nextList[idx],
          nameBn: seed.nameBn || nextList[idx].nameBn,
          tradition: seed.tradition,
          traditionBn: seed.traditionBn || nextList[idx].traditionBn,
          summary: seed.summary,
          summaryBn: seed.summaryBn || nextList[idx].summaryBn,
          notableWorks: seed.notableWorks,
          influencedBy: seed.influencedBy,
          keyQuote: seed.keyQuote || nextList[idx].keyQuote,
          topics: mergeTopicsWithSeed(nextList[idx].topics, seed.topics),
          updatedAt: new Date().toISOString(),
        });
      }
    }

    if (!portraitSeedAttempted && getImageKitStatus().configured) {
      portraitSeedAttempted = true;
      const targets = nextList.filter(
        (item) =>
          seedData.some((s) => s.slug === item.slug) &&
          (!item.imageUrl || !item.imageUrl.includes('ik.imagekit.io'))
      );
      if (targets.length > 0) {
        const results = await Promise.allSettled(
          targets.map(async (item) => ({
            slug: item.slug,
            uploaded: await seedPortraitToImageKit(item.slug),
          }))
        );
        for (const res of results) {
          if (res.status === 'fulfilled' && res.value.uploaded) {
            const targetIdx = nextList.findIndex((item) => item.slug === res.value.slug);
            if (targetIdx !== -1) {
              changed = true;
              nextList[targetIdx] = validateWithMongooseSchema({
                ...nextList[targetIdx],
                imageUrl: res.value.uploaded.url,
                imageFileId: res.value.uploaded.fileId,
              });
            }
          }
        }
      }
    }

    if (changed) {
      await writeLocalStore(nextList);
    }
  },

  async findAll(filters: { category?: string; q?: string }): Promise<Thinker[]> {
    const rawCat = filters.category?.trim().toLowerCase();
    const category = rawCat && rawCat !== 'all' ? rawCat : undefined;
    const queryText = filters.q?.trim().toLowerCase() || '';

    let thinkers: Thinker[];
    if (isMongoReady()) {
      thinkers = await ThinkerModel.find().sort({ isCustom: -1, createdAt: 1 }).lean();
    } else {
      thinkers = await readLocalStore();
    }

    if (category) {
      const catKeyword = category.replace(/-/g, ' ');
      thinkers = thinkers.filter((item) => {
        if (item.category.toLowerCase() === category) return true;
        if (item.tradition.toLowerCase().includes(catKeyword)) return true;
        if (item.eraLabel.toLowerCase().includes(catKeyword)) return true;
        return item.topics.some(
          (t) =>
            t.category.toLowerCase().includes(catKeyword) ||
            t.title.toLowerCase().includes(catKeyword)
        );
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

    const category: ThinkerCategory = slugify(input.category || 'classical') || 'classical';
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
        (category === 'classical'
          ? 'Classical Sociology'
          : `${category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}`),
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
