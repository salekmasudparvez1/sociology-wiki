import type { FastifyReply, FastifyRequest } from 'fastify';
import { NotificationRepository } from '../models/Notification.ts';
import { PortalConfigRepository } from '../models/PortalConfig.ts';
import { notificationHub } from '../utils/notificationHub.ts';

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function sanitizeSafeNotificationUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim().slice(0, 500);
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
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

export const notificationController = {
  async list(_request: FastifyRequest, reply: FastifyReply) {
    const notifications = await NotificationRepository.list(30);
    return reply.send({ notifications });
  },

  async stream(request: FastifyRequest, reply: FastifyReply) {
    reply.hijack();
    const res = reply.raw;
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });

    const cleanup = notificationHub.addClient(res);
    request.raw.on('close', cleanup);
  },

  async create(request: FastifyRequest, reply: FastifyReply) {
    const body = (request.body || {}) as Record<string, unknown>;
    const title = sanitizeString(body.title, 200);
    const titleBn = sanitizeString(body.titleBn, 240);
    const message = sanitizeString(body.message, 500);
    const messageBn = sanitizeString(body.messageBn, 500);
    const tag = sanitizeString(body.tag, 40) || 'Announcement';
    const rawUrl = sanitizeString(body.url, 500);
    const safeUrl = sanitizeSafeNotificationUrl(rawUrl);
    const announceVoice = typeof body.announceVoice === 'boolean' ? body.announceVoice : true;
    const alsoAddToNews = Boolean(body.alsoAddToNews);

    if (!title) {
      return reply.code(400).send({ error: 'Notification title is required.' });
    }
    if (!rawUrl || !safeUrl) {
      return reply.code(400).send({
        error:
          'Notification URL is required and must be an internal route (starting with /) or an https:// URL.',
      });
    }

    const created = await NotificationRepository.create({
      title,
      titleBn,
      message,
      messageBn,
      tag,
      url: safeUrl,
      announceVoice,
      createdBy: request.authUser?.id || 'admin',
    });

    let portalConfig = undefined;
    if (alsoAddToNews) {
      portalConfig = await PortalConfigRepository.addNewsItem({
        title,
        titleBn,
        tag,
        linkUrl: safeUrl,
        isActive: true,
      });
    }

    notificationHub.broadcast('notification', created);
    return reply.code(201).send({ notification: created, portalConfig });
  },

  async remove(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const id = sanitizeString(request.params.id, 80);
    const deleted = await NotificationRepository.deleteById(id);
    if (!deleted) {
      return reply.code(404).send({ error: 'Notification not found.' });
    }
    notificationHub.broadcast('notification_deleted', { id });
    return reply.send({ deleted: true, id });
  },
};
