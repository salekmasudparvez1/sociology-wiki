import type { FastifyInstance } from 'fastify';
import { portalController } from '../controllers/portalController.ts';
import { requireAuth, requireRole } from '../middleware/authMiddleware.ts';

export async function portalRoutes(fastify: FastifyInstance): Promise<void> {
  const adminGuard = [requireAuth, requireRole(['admin'])];

  fastify.get('/portal', portalController.getConfig);

  fastify.post('/portal/menus', { preHandler: adminGuard }, portalController.createMenu);
  fastify.patch<{ Params: { id: string } }>(
    '/portal/menus/:id',
    { preHandler: adminGuard },
    portalController.updateMenu
  );
  fastify.delete<{ Params: { id: string } }>(
    '/portal/menus/:id',
    { preHandler: adminGuard },
    portalController.deleteMenu
  );

  fastify.post('/portal/news', { preHandler: adminGuard }, portalController.createNews);
  fastify.patch<{ Params: { id: string } }>(
    '/portal/news/:id',
    { preHandler: adminGuard },
    portalController.updateNews
  );
  fastify.delete<{ Params: { id: string } }>(
    '/portal/news/:id',
    { preHandler: adminGuard },
    portalController.deleteNews
  );
}
