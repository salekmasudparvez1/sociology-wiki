import type { FastifyInstance } from 'fastify';
import { thinkerController } from '../controllers/thinkerController.ts';
import { requireAuth, requirePermission } from '../middleware/authMiddleware.ts';

export async function thinkerRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/health', thinkerController.health);
  fastify.get<{ Querystring: { category?: string; q?: string } }>(
    '/thinkers',
    thinkerController.listThinkers
  );
  fastify.get<{ Params: { slug: string } }>('/thinkers/:slug', thinkerController.getThinker);
  fastify.get<{ Params: { slug: string; topicSlug: string } }>(
    '/thinkers/:slug/topics/:topicSlug',
    thinkerController.getTopic
  );

  fastify.post(
    '/thinkers',
    { preHandler: [requireAuth, requirePermission('create_thinker')] },
    thinkerController.createThinker
  );
  fastify.post<{ Params: { slug: string } }>(
    '/thinkers/:slug/topics',
    { preHandler: [requireAuth, requirePermission('add_topic')] },
    thinkerController.addTopic
  );
  fastify.put<{ Params: { slug: string; topicSlug: string } }>(
    '/thinkers/:slug/topics/:topicSlug',
    { preHandler: [requireAuth] },
    thinkerController.updateTopic
  );
  fastify.patch<{ Params: { slug: string } }>(
    '/thinkers/:slug/image',
    { preHandler: [requireAuth] },
    thinkerController.updateThinkerImage
  );
  fastify.delete<{ Params: { slug: string } }>(
    '/thinkers/:slug',
    { preHandler: [requireAuth] },
    thinkerController.removeThinker
  );
}
