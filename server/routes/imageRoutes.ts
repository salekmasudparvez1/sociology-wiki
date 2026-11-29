import type { FastifyInstance } from 'fastify';
import { imageController } from '../controllers/imageController.ts';
import { requireAuth } from '../middleware/authMiddleware.ts';

export async function imageRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/images/status', imageController.status);
  fastify.get('/images/auth', { preHandler: [requireAuth] }, imageController.auth);
  fastify.post('/images/upload', { preHandler: [requireAuth] }, imageController.upload);
}
