import type { FastifyInstance } from 'fastify';
import { authController } from '../controllers/authController.ts';
import { requireAuth, requireRole } from '../middleware/authMiddleware.ts';

export async function authRoutes(fastify: FastifyInstance): Promise<void> {
  const adminOnly = [requireAuth, requireRole(['admin'])];

  fastify.get('/auth/status', authController.getStatus);
  fastify.post('/auth/register', authController.register);
  fastify.post('/auth/login', authController.login);
  fastify.post('/auth/claim-admin', authController.claimAdmin);
  fastify.post('/auth/admin-passcode', authController.adminPasscodeLogin);
  fastify.post('/auth/refresh', authController.refresh);
  fastify.post('/auth/logout', authController.logout);

  fastify.get('/auth/me', { preHandler: [requireAuth] }, authController.me);
  fastify.get('/auth/users', { preHandler: adminOnly }, authController.listUsers);
  fastify.patch<{ Params: { id: string } }>(
    '/auth/users/:id/permissions',
    { preHandler: adminOnly },
    authController.updateUserPermissions
  );
  fastify.patch<{ Params: { id: string } }>(
    '/auth/users/:id/block',
    { preHandler: adminOnly },
    authController.setUserBlocked
  );
  fastify.delete<{ Params: { id: string } }>(
    '/auth/users/:id',
    { preHandler: adminOnly },
    authController.deleteUser
  );
}
