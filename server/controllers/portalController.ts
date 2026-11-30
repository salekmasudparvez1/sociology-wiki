import type { FastifyReply, FastifyRequest } from 'fastify';
import { NotificationRepository } from '../models/Notification.ts';
import { PortalConfigRepository } from '../models/PortalConfig.ts';
import { notificationHub } from '../utils/notificationHub.ts';

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeSafeLink(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim().slice(0, 500);
  if (!trimmed) return '';
  // Allow safe internal SPA routes
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  // Allow explicit https:// URLs only
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export const portalController = {
  async getConfig(_request: FastifyRequest, reply: FastifyReply) {
    const config = await PortalConfigRepository.getConfig();
    return reply.send(config);
  },

  async createMenu(request: FastifyRequest, reply: FastifyReply) {
    const body = (request.body || {}) as Record<string, unknown>;
    const label = sanitizeString(body.label, 60);
    const labelBn = sanitizeString(body.labelBn, 80);
    const slug = sanitizeString(body.slug, 80);
    const order = typeof body.order === 'number' && Number.isFinite(body.order) ? body.order : undefined;
    const isActive = typeof body.isActive === 'boolean' ? body.isActive : true;

    if (!label) {
      return reply.code(400).send({ error: 'Menu label is required.' });
    }

    const config = await PortalConfigRepository.addMenuItem({
      label,
      labelBn,
      slug,
      order,
      isActive,
    });
    return reply.code(201).send(config);
  },

  async updateMenu(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const id = sanitizeString(request.params.id, 80);
    const body = (request.body || {}) as Record<string, unknown>;

    const patch: {
      label?: string;
      labelBn?: string;
      order?: number;
      isActive?: boolean;
    } = {};

    if (typeof body.label === 'string' && body.label.trim()) {
      patch.label = sanitizeString(body.label, 60);
    }
    if (typeof body.labelBn === 'string') {
      patch.labelBn = sanitizeString(body.labelBn, 80);
    }
    if (typeof body.order === 'number' && Number.isFinite(body.order)) {
      patch.order = body.order;
    }
    if (typeof body.isActive === 'boolean') {
      patch.isActive = body.isActive;
    }

    const config = await PortalConfigRepository.updateMenuItem(id, patch);
    if (!config) {
      return reply.code(404).send({ error: 'Menu item not found.' });
    }
    return reply.send(config);
  },

  async deleteMenu(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const id = sanitizeString(request.params.id, 80);
    const config = await PortalConfigRepository.deleteMenuItem(id);
    if (!config) {
      return reply.code(404).send({ error: 'Menu item not found.' });
    }
    return reply.send(config);
  },

  async createNews(request: FastifyRequest, reply: FastifyReply) {
    const body = (request.body || {}) as Record<string, unknown>;
    const title = sanitizeString(body.title, 220);
    const titleBn = sanitizeString(body.titleBn, 260);
    const tag = sanitizeString(body.tag, 40) || 'Notice';
    const rawLink = typeof body.linkUrl === 'string' ? body.linkUrl.trim() : '';
    const linkUrl = rawLink ? sanitizeSafeLink(rawLink) : '';
    const isActive = typeof body.isActive === 'boolean' ? body.isActive : true;
    const broadcastNotification = Boolean(body.broadcastNotification);

    if (!title) {
      return reply.code(400).send({ error: 'News headline is required.' });
    }
    if (rawLink && !linkUrl) {
      return reply.code(400).send({
        error: 'Link must be a relative route (starting with /) or a valid https:// URL.',
      });
    }

    const config = await PortalConfigRepository.addNewsItem({
      title,
      titleBn,
      tag,
      linkUrl,
      isActive,
    });

    if (broadcastNotification && isActive) {
      const notif = await NotificationRepository.create({
        title,
        titleBn,
        tag,
        url: linkUrl || '/',
        announceVoice: true,
        createdBy: request.authUser?.id || 'admin',
      });
      notificationHub.broadcast('notification', notif);
    }

    return reply.code(201).send(config);
  },

  async updateNews(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const id = sanitizeString(request.params.id, 80);
    const body = (request.body || {}) as Record<string, unknown>;

    const patch: {
      title?: string;
      titleBn?: string;
      tag?: string;
      linkUrl?: string;
      isActive?: boolean;
    } = {};

    if (typeof body.title === 'string' && body.title.trim()) {
      patch.title = sanitizeString(body.title, 220);
    }
    if (typeof body.titleBn === 'string') {
      patch.titleBn = sanitizeString(body.titleBn, 260);
    }
    if (typeof body.tag === 'string') {
      patch.tag = sanitizeString(body.tag, 40);
    }
    if (typeof body.linkUrl === 'string') {
      const rawLink = body.linkUrl.trim();
      const safe = rawLink ? sanitizeSafeLink(rawLink) : '';
      if (rawLink && !safe) {
        return reply.code(400).send({
          error: 'Link must be a relative route (starting with /) or a valid https:// URL.',
        });
      }
      patch.linkUrl = safe;
    }
    if (typeof body.isActive === 'boolean') {
      patch.isActive = body.isActive;
    }

    const config = await PortalConfigRepository.updateNewsItem(id, patch);
    if (!config) {
      return reply.code(404).send({ error: 'News item not found.' });
    }
    return reply.send(config);
  },

  async deleteNews(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const id = sanitizeString(request.params.id, 80);
    const config = await PortalConfigRepository.deleteNewsItem(id);
    if (!config) {
      return reply.code(404).send({ error: 'News item not found.' });
    }
    return reply.send(config);
  },
};
