import type { FastifyInstance } from 'fastify';
import { portalController } from '../controllers/portalController.ts';
import { requireAuth, requirePermission } from '../middleware/authMiddleware.ts';

export async function portalRoutes(fastify: FastifyInstance): Promise<void> {
  const menuGuard = [requireAuth, requirePermission('manage_menus')];
  const newsGuard = [requireAuth, requirePermission('manage_news')];

  fastify.get('/portal', portalController.getConfig);

  fastify.post('/portal/menus', { preHandler: menuGuard }, portalController.createMenu);
  fastify.patch<{ Params: { id: string } }>(
    '/portal/menus/:id',
    { preHandler: menuGuard },
    portalController.updateMenu
  );
  fastify.delete<{ Params: { id: string } }>(
    '/portal/menus/:id',
    { preHandler: menuGuard },
    portalController.deleteMenu
  );

  fastify.post('/portal/news', { preHandler: newsGuard }, portalController.createNews);
  fastify.patch<{ Params: { id: string } }>(
    '/portal/news/:id',
    { preHandler: newsGuard },
    portalController.updateNews
  );
  fastify.delete<{ Params: { id: string } }>(
    '/portal/news/:id',
    { preHandler: newsGuard },
    portalController.deleteNews
  );
}
