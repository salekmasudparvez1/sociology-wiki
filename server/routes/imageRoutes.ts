import type { FastifyInstance } from 'fastify';
import { imageController } from '../controllers/imageController.ts';
import { requireAuth, requirePermission } from '../middleware/authMiddleware.ts';

export async function imageRoutes(fastify: FastifyInstance): Promise<void> {
  const uploadGuard = [requireAuth, requirePermission('upload_image')];

  fastify.get('/images/status', imageController.status);
  fastify.get('/images/auth', { preHandler: uploadGuard }, imageController.auth);
  fastify.post('/images/upload', { preHandler: uploadGuard }, imageController.upload);
}
