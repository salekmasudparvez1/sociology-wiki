import type { FastifyInstance } from 'fastify';
import { notificationController } from '../controllers/notificationController.ts';
import { requireAuth, requireRole } from '../middleware/authMiddleware.ts';

export async function notificationRoutes(fastify: FastifyInstance): Promise<void> {
  const adminGuard = [requireAuth, requireRole(['admin'])];

  fastify.get('/notifications', notificationController.list);
  fastify.get('/notifications/stream', notificationController.stream);
  fastify.post('/notifications', { preHandler: adminGuard }, notificationController.create);
  fastify.delete<{ Params: { id: string } }>(
    '/notifications/:id',
    { preHandler: adminGuard },
    notificationController.remove
  );
}
