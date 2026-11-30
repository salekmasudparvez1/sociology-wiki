import type { FastifyInstance } from 'fastify';
import { notificationController } from '../controllers/notificationController.ts';
import { requireAuth, requirePermission } from '../middleware/authMiddleware.ts';

export async function notificationRoutes(fastify: FastifyInstance): Promise<void> {
  const notifGuard = [requireAuth, requirePermission('send_notifications')];

  fastify.get('/notifications', notificationController.list);
  fastify.get('/notifications/stream', notificationController.stream);
  fastify.post('/notifications', { preHandler: notifGuard }, notificationController.create);
  fastify.delete<{ Params: { id: string } }>(
    '/notifications/:id',
    { preHandler: notifGuard },
    notificationController.remove
  );
}
