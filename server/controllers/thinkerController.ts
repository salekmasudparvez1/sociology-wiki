import type { FastifyReply, FastifyRequest } from 'fastify';
import type {
  BilingualTerm,
  CreateThinkerInput,
  CreateTopicInput,
  MonogramMotif,
  ThinkerCategory,
  TopicReference,
  TopicSection,
} from '../../shared/types.ts';
import { isMongoReady } from '../config/database.ts';
import { ThinkerRepository } from '../models/Thinker.ts';

function sanitizeString(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function sanitizeImageUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim().slice(0, 1000);
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return '';
    }
    return parsed.toString();
  } catch {
    return '';
  }
}

function sanitizeStringArray(value: unknown, maxItems = 15, maxLen = 180): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function sanitizeBilingualTerms(value: unknown): BilingualTerm[] {
  if (!Array.isArray(value)) return [];
  const cleaned: BilingualTerm[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const en = sanitizeString(rec.en, 140);
    const bn = sanitizeString(rec.bn, 180);
    const explanationBn = sanitizeString(rec.explanationBn, 400);
    if (en && bn) {
      cleaned.push(explanationBn ? { en, bn, explanationBn } : { en, bn });
    }
  }
  return cleaned.slice(0, 15);
}

function sanitizeSections(value: unknown): TopicSection[] {
  if (!Array.isArray(value)) return [];
  const cleaned: TopicSection[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const heading = sanitizeString(rec.heading, 180);
    const headingBn = sanitizeString(rec.headingBn, 200);
    const content = sanitizeString(rec.content, 8000);
    const contentBn = sanitizeString(rec.contentBn, 8000);
    if (!heading || !content) continue;

    let quote: TopicSection['quote'] | undefined;
    if (rec.quote && typeof rec.quote === 'object') {
      const qRec = rec.quote as Record<string, unknown>;
      const text = sanitizeString(qRec.text, 600);
      const attribution = sanitizeString(qRec.attribution, 180);
      if (text) {
        quote = attribution ? { text, attribution } : { text };
      }
    }
    const sec: TopicSection = { heading, content };
    if (headingBn) sec.headingBn = headingBn;
    if (contentBn) sec.contentBn = contentBn;
    if (quote) sec.quote = quote;
    cleaned.push(sec);
  }
  return cleaned.slice(0, 12);
}

function sanitizeReferences(value: unknown): TopicReference[] {
  if (!Array.isArray(value)) return [];
  const cleaned: TopicReference[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const label = sanitizeString(rec.label, 120);
    const citation = sanitizeString(rec.citation, 600);
    if (label && citation) {
      cleaned.push({ label, citation });
    }
  }
  return cleaned.slice(0, 20);
}

const VALID_MOTIFS = new Set<MonogramMotif>([
  'dialectic',
  'solidarity',
  'rationality',
  'positivism',
  'metropolis',
  'double-vision',
  'structure',
  'ethnography',
  'habitus',
]);

export const thinkerController = {
  async health(_request: FastifyRequest, reply: FastifyReply) {
    return reply.send({
      status: 'ok',
      engine: 'fastify',
      orm: 'mongoose-mvc',
      persistence: isMongoReady() ? 'mongodb' : 'local-mongoose-store',
    });
  },

  async listThinkers(
    request: FastifyRequest<{ Querystring: { category?: string; q?: string } }>,
    reply: FastifyReply
  ) {
    const rawCategory = request.query?.category;
    const rawQuery = request.query?.q;
    const cleanCategory =
      typeof rawCategory === 'string'
        ? rawCategory
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, '')
            .slice(0, 80)
        : 'all';
    const category = cleanCategory || 'all';
    const q = typeof rawQuery === 'string' ? rawQuery.slice(0, 120) : '';

    const thinkers = await ThinkerRepository.findAll({ category, q });
    return reply.send({ thinkers, count: thinkers.length });
  },

  async getThinker(
    request: FastifyRequest<{ Params: { slug: string } }>,
    reply: FastifyReply
  ) {
    const slug = sanitizeString(request.params.slug, 140);
    if (!slug) {
      return reply.code(400).send({ error: 'Thinker slug is required.' });
    }
    const thinker = await ThinkerRepository.findBySlug(slug);
    if (!thinker) {
      return reply.code(404).send({ error: 'Thinker not found.' });
    }
    return reply.send({ thinker });
  },

  async getTopic(
    request: FastifyRequest<{ Params: { slug: string; topicSlug: string } }>,
    reply: FastifyReply
  ) {
    const slug = sanitizeString(request.params.slug, 140);
    const topicSlug = sanitizeString(request.params.topicSlug, 160);
    if (!slug || !topicSlug) {
      return reply.code(400).send({ error: 'Thinker slug and topic slug are required.' });
    }

    const result = await ThinkerRepository.findTopic(slug, topicSlug);
    if (!result) {
      return reply.code(404).send({ error: 'Topic not found.' });
    }
    return reply.send(result);
  },

  async createThinker(request: FastifyRequest, reply: FastifyReply) {
    const authUser = request.authUser;
    if (!authUser) {
      return reply.code(401).send({ error: 'Sign in required to add thinkers.' });
    }

    const body = (request.body || {}) as Record<string, unknown>;
    const name = sanitizeString(body.name, 140);
    const lifespan = sanitizeString(body.lifespan, 80);
    const nationality = sanitizeString(body.nationality, 100);
    const tradition = sanitizeString(body.tradition, 160);
    const summary = sanitizeString(body.summary, 2000);

    if (!name || !lifespan || !nationality || !tradition || !summary) {
      return reply.code(400).send({
        error: 'Name, lifespan, nationality, tradition, and summary are required.',
      });
    }

    const rawCategorySlug =
      typeof body.category === 'string'
        ? body.category
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 80)
        : '';
    const category: ThinkerCategory = rawCategorySlug || 'classical';
    const rawTopics = Array.isArray(body.topics) ? body.topics : [];
    const topics: CreateTopicInput[] = rawTopics
      .filter((t): t is Record<string, unknown> => Boolean(t && typeof t === 'object'))
      .map((t) => {
        const title = sanitizeString(t.title, 180);
        const topicSummary = sanitizeString(t.summary, 2000);
        const sections = sanitizeSections(t.sections);
        return {
          title,
          titleBn: sanitizeString(t.titleBn, 220),
          subtitle: sanitizeString(t.subtitle, 240),
          subtitleBn: sanitizeString(t.subtitleBn, 260),
          category: sanitizeString(t.category, 120) || tradition,
          summary: topicSummary,
          summaryBn: sanitizeString(t.summaryBn, 2500),
          keyConcepts: sanitizeStringArray(t.keyConcepts, 10, 80),
          keyConceptsBn: sanitizeStringArray(t.keyConceptsBn, 10, 120),
          keyTerms: sanitizeBilingualTerms(t.keyTerms),
          publishedYear: sanitizeString(t.publishedYear, 40),
          imageUrl: sanitizeImageUrl(t.imageUrl),
          imageFileId: sanitizeString(t.imageFileId, 200),
          sections:
            sections.length > 0
              ? sections
              : topicSummary
                ? [{ heading: 'Overview', content: topicSummary }]
                : [],
          references: sanitizeReferences(t.references),
        };
      })
      .filter((t) => Boolean(t.title && t.summary));

    if (topics.length === 0) {
      return reply.code(400).send({
        error: 'Please include at least one topic card with a title and summary.',
      });
    }

    const motifRaw = sanitizeString(body.monogramMotif, 40) as MonogramMotif;
    const monogramMotif: MonogramMotif = VALID_MOTIFS.has(motifRaw)
      ? motifRaw
      : category === 'classical'
        ? 'dialectic'
        : 'structure';

    const payload: CreateThinkerInput = {
      name,
      nameBn: sanitizeString(body.nameBn, 160),
      lifespan,
      nationality,
      category,
      tradition,
      traditionBn: sanitizeString(body.traditionBn, 200),
      eraLabel: sanitizeString(body.eraLabel, 100),
      summary,
      summaryBn: sanitizeString(body.summaryBn, 2500),
      notableWorks: sanitizeStringArray(body.notableWorks, 12, 160),
      influencedBy: sanitizeStringArray(body.influencedBy, 12, 120),
      keyQuote: sanitizeString(body.keyQuote, 600),
      monogramMotif,
      imageUrl: sanitizeImageUrl(body.imageUrl),
      imageFileId: sanitizeString(body.imageFileId, 200),
      topics,
    };

    try {
      const thinker = await ThinkerRepository.createThinker(payload, authUser.id);
      return reply.code(201).send({ thinker });
    } catch (err) {
      return reply.code(400).send({ error: (err as Error).message });
    }
  },

  async addTopic(
    request: FastifyRequest<{ Params: { slug: string } }>,
    reply: FastifyReply
  ) {
    const authUser = request.authUser;
    if (!authUser) {
      return reply.code(401).send({ error: 'Sign in required to add topics.' });
    }

    const slug = sanitizeString(request.params.slug, 140);
    const body = (request.body || {}) as Record<string, unknown>;
    const title = sanitizeString(body.title, 180);
    const summary = sanitizeString(body.summary, 2000);

    if (!slug || !title || !summary) {
      return reply.code(400).send({ error: 'Thinker slug, topic title, and summary are required.' });
    }

    const sections = sanitizeSections(body.sections);
    const topicInput: CreateTopicInput = {
      title,
      titleBn: sanitizeString(body.titleBn, 220),
      subtitle: sanitizeString(body.subtitle, 240),
      subtitleBn: sanitizeString(body.subtitleBn, 260),
      category: sanitizeString(body.category, 120),
      summary,
      summaryBn: sanitizeString(body.summaryBn, 2500),
      keyConcepts: sanitizeStringArray(body.keyConcepts, 10, 80),
      keyConceptsBn: sanitizeStringArray(body.keyConceptsBn, 10, 120),
      keyTerms: sanitizeBilingualTerms(body.keyTerms),
      publishedYear: sanitizeString(body.publishedYear, 40),
      imageUrl: sanitizeImageUrl(body.imageUrl),
      imageFileId: sanitizeString(body.imageFileId, 200),
      sections:
        sections.length > 0 ? sections : [{ heading: 'Overview', content: summary }],
      references: sanitizeReferences(body.references),
    };

    try {
      const updated = await ThinkerRepository.addTopic(slug, topicInput, authUser.id);
      if (!updated) {
        return reply.code(404).send({ error: 'Thinker not found.' });
      }
      return reply.code(201).send(updated);
    } catch (err) {
      return reply.code(400).send({ error: (err as Error).message });
    }
  },

  async updateTopic(
    request: FastifyRequest<{ Params: { slug: string; topicSlug: string } }>,
    reply: FastifyReply
  ) {
    const authUser = request.authUser;
    if (!authUser) {
      return reply.code(401).send({ error: 'Sign in required to edit topics.' });
    }

    const slug = sanitizeString(request.params.slug, 140);
    const topicSlug = sanitizeString(request.params.topicSlug, 160);
    const body = (request.body || {}) as Record<string, unknown>;

    if (!slug || !topicSlug) {
      return reply.code(400).send({ error: 'Thinker slug and topic slug are required.' });
    }

    const found = await ThinkerRepository.findTopic(slug, topicSlug);
    if (!found) {
      return reply.code(404).send({ error: 'Thinker or topic not found.' });
    }

    const isOwner =
      Boolean(found.topic.createdBy && found.topic.createdBy === authUser.id) ||
      Boolean(found.thinker.createdBy && found.thinker.createdBy === authUser.id);

    const canEditAny =
      authUser.role === 'admin' || authUser.permissions.includes('edit_any_topic');
    if (!canEditAny && !isOwner) {
      return reply.code(403).send({
        error: 'Only the administrator, delegated editors, or the topic author can edit this article.',
      });
    }

    const patch: Partial<CreateTopicInput> = {};
    if (typeof body.title === 'string' && body.title.trim()) {
      patch.title = sanitizeString(body.title, 180);
    }
    if (typeof body.titleBn === 'string') {
      patch.titleBn = sanitizeString(body.titleBn, 220);
    }
    if (typeof body.subtitle === 'string') {
      patch.subtitle = sanitizeString(body.subtitle, 240);
    }
    if (typeof body.subtitleBn === 'string') {
      patch.subtitleBn = sanitizeString(body.subtitleBn, 260);
    }
    if (typeof body.category === 'string') {
      patch.category = sanitizeString(body.category, 120);
    }
    if (typeof body.summary === 'string' && body.summary.trim()) {
      patch.summary = sanitizeString(body.summary, 2000);
    }
    if (typeof body.summaryBn === 'string') {
      patch.summaryBn = sanitizeString(body.summaryBn, 2500);
    }
    if (Array.isArray(body.keyConcepts)) {
      patch.keyConcepts = sanitizeStringArray(body.keyConcepts, 10, 80);
    }
    if (Array.isArray(body.keyConceptsBn)) {
      patch.keyConceptsBn = sanitizeStringArray(body.keyConceptsBn, 10, 120);
    }
    if (Array.isArray(body.keyTerms)) {
      patch.keyTerms = sanitizeBilingualTerms(body.keyTerms);
    }
    if (Array.isArray(body.sections)) {
      const cleanedSections = sanitizeSections(body.sections);
      if (cleanedSections.length > 0) patch.sections = cleanedSections;
    }
    if (Array.isArray(body.references)) {
      patch.references = sanitizeReferences(body.references);
    }
    if (typeof body.publishedYear === 'string') {
      patch.publishedYear = sanitizeString(body.publishedYear, 40);
    }
    if (typeof body.imageUrl === 'string') {
      patch.imageUrl = sanitizeImageUrl(body.imageUrl);
    }
    if (typeof body.imageFileId === 'string') {
      patch.imageFileId = sanitizeString(body.imageFileId, 200);
    }

    try {
      const updated = await ThinkerRepository.updateTopic(slug, topicSlug, patch);
      if (!updated) {
        return reply.code(404).send({ error: 'Thinker or topic not found.' });
      }
      return reply.send(updated);
    } catch (err) {
      return reply.code(400).send({ error: (err as Error).message });
    }
  },

  async updateThinkerImage(
    request: FastifyRequest<{ Params: { slug: string } }>,
    reply: FastifyReply
  ) {
    const authUser = request.authUser;
    if (!authUser) {
      return reply.code(401).send({ error: 'Sign in required.' });
    }

    const slug = sanitizeString(request.params.slug, 140);
    if (!slug) {
      return reply.code(400).send({ error: 'Thinker slug is required.' });
    }

    const existing = await ThinkerRepository.findBySlug(slug);
    if (!existing) {
      return reply.code(404).send({ error: 'Thinker not found.' });
    }

    const isOwner = Boolean(existing.createdBy && existing.createdBy === authUser.id);
    const canEditAny =
      authUser.role === 'admin' || authUser.permissions.includes('edit_any_topic');
    if (!canEditAny && !isOwner) {
      return reply.code(403).send({
        error: 'Only the administrator, delegated editors, or the creator can update this thinker image.',
      });
    }

    const body = (request.body || {}) as Record<string, unknown>;
    const rawUrl = typeof body.imageUrl === 'string' ? body.imageUrl.trim() : '';
    const cleanUrl = rawUrl ? sanitizeImageUrl(rawUrl) : '';
    if (rawUrl && !cleanUrl) {
      return reply.code(400).send({ error: 'Image URL must be a valid public HTTPS URL.' });
    }
    const imageFileId = sanitizeString(body.imageFileId, 200);

    const updated = await ThinkerRepository.updateThinkerImage(slug, cleanUrl, imageFileId);
    if (!updated) {
      return reply.code(404).send({ error: 'Thinker not found.' });
    }
    return reply.send({ thinker: updated });
  },

  async removeThinker(
    request: FastifyRequest<{ Params: { slug: string } }>,
    reply: FastifyReply
  ) {
    const authUser = request.authUser;
    if (!authUser) {
      return reply.code(401).send({ error: 'Sign in required.' });
    }

    const slug = sanitizeString(request.params.slug, 140);
    if (!slug) {
      return reply.code(400).send({ error: 'Thinker slug is required.' });
    }

    const existing = await ThinkerRepository.findBySlug(slug);
    if (!existing) {
      return reply.code(404).send({ error: 'Thinker not found.' });
    }

    const isOwner = Boolean(existing.createdBy && existing.createdBy === authUser.id);
    const canDeleteAny =
      authUser.role === 'admin' || authUser.permissions.includes('delete_thinker');
    if (!canDeleteAny && !isOwner) {
      return reply.code(403).send({
        error: 'Only the administrator, delegated moderators, or the creator can remove this thinker.',
      });
    }

    const deleted = await ThinkerRepository.deleteThinker(slug);
    if (!deleted) {
      return reply.code(404).send({ error: 'Thinker not found.' });
    }
    return reply.send({ deleted: true, slug });
  },
};
