import 'dotenv/config';
import type { IncomingMessage, ServerResponse } from 'node:http';
import Fastify from 'fastify';
import { connectDatabase } from '../server/config/database.ts';
import { SEED_THINKERS } from '../server/data/seedThinkers.ts';
import { NotificationRepository } from '../server/models/Notification.ts';
import { PortalConfigRepository } from '../server/models/PortalConfig.ts';
import { ThinkerRepository } from '../server/models/Thinker.ts';
import { authRoutes } from '../server/routes/authRoutes.ts';
import { imageRoutes } from '../server/routes/imageRoutes.ts';
import { notificationRoutes } from '../server/routes/notificationRoutes.ts';
import { portalRoutes } from '../server/routes/portalRoutes.ts';
import { thinkerRoutes } from '../server/routes/thinkerRoutes.ts';

const fastify = Fastify({
  logger: false,
  bodyLimit: 8 * 1024 * 1024,
});

let initPromise: Promise<void> | null = null;

async function ensureAppReady(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDatabase();
      await ThinkerRepository.ensureSeeded(SEED_THINKERS);
      await PortalConfigRepository.ensureSeeded();
      await NotificationRepository.ensureSeeded();
      await fastify.register(authRoutes, { prefix: '/api' });
      await fastify.register(imageRoutes, { prefix: '/api' });
      await fastify.register(notificationRoutes, { prefix: '/api' });
      await fastify.register(portalRoutes, { prefix: '/api' });
      await fastify.register(thinkerRoutes, { prefix: '/api' });
      await fastify.ready();
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  await initPromise;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  await ensureAppReady();
  fastify.server.emit('request', req, res);
}
