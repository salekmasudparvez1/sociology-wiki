import type { FastifyInstance } from 'fastify';
import { authController } from '../controllers/authController.ts';
import { requireAuth, requireRole } from '../middleware/authMiddleware.ts';

export async function authRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/auth/status', authController.getStatus);
  fastify.post('/auth/register', authController.register);
  fastify.post('/auth/login', authController.login);
  fastify.post('/auth/claim-admin', authController.claimAdmin);
  fastify.post('/auth/admin-passcode', authController.adminPasscodeLogin);
  fastify.get('/auth/me', { preHandler: [requireAuth] }, authController.me);
  fastify.get('/auth/users', { preHandler: [requireRole(['admin'])] }, authController.listUsers);
  fastify.patch<{ Params: { id: string } }>(
    '/auth/users/:id/role',
    { preHandler: [requireRole(['admin'])] },
    authController.updateUserRole
  );
}
