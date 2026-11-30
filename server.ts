import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import Fastify from 'fastify';
import middie from '@fastify/middie';
import fastifyStatic from '@fastify/static';
import { connectDatabase } from './server/config/database.ts';
import { SEED_THINKERS } from './server/data/seedThinkers.ts';
import { NotificationRepository } from './server/models/Notification.ts';
import { PortalConfigRepository } from './server/models/PortalConfig.ts';
import { ThinkerRepository } from './server/models/Thinker.ts';
import { authRoutes } from './server/routes/authRoutes.ts';
import { imageRoutes } from './server/routes/imageRoutes.ts';
import { notificationRoutes } from './server/routes/notificationRoutes.ts';
import { portalRoutes } from './server/routes/portalRoutes.ts';
import { thinkerRoutes } from './server/routes/thinkerRoutes.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

async function bootstrap() {
  const dbStatus = await connectDatabase();
  await ThinkerRepository.ensureSeeded(SEED_THINKERS);
  await PortalConfigRepository.ensureSeeded();
  await NotificationRepository.ensureSeeded();

  const fastify = Fastify({
    logger: false,
    bodyLimit: 8 * 1024 * 1024,
  });

  await fastify.register(authRoutes, { prefix: '/api' });
  await fastify.register(imageRoutes, { prefix: '/api' });
  await fastify.register(notificationRoutes, { prefix: '/api' });
  await fastify.register(portalRoutes, { prefix: '/api' });
  await fastify.register(thinkerRoutes, { prefix: '/api' });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    await fastify.register(middie);
    fastify.use((req, res, next) => {
      if (req.url && req.url.startsWith('/api/')) {
        next();
        return;
      }
      vite.middlewares(req, res, next);
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    await fastify.register(fastifyStatic, {
      root: distDir,
      prefix: '/',
      wildcard: false,
    });

    fastify.setNotFoundHandler(async (request, reply) => {
      if (request.url.startsWith('/api/')) {
        return reply.code(404).send({ error: 'API route not found.' });
      }
      const indexHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');
      return reply.type('text/html').send(indexHtml);
    });
  }

  await fastify.listen({ port: PORT, host: '0.0.0.0' });
  console.log(`Sociology Thinkers Fastify server listening on http://0.0.0.0:${PORT} (${dbStatus.mode})`);
}

bootstrap().catch((err) => {
  console.error('Failed to start Fastify server:', err);
  process.exit(1);
});
