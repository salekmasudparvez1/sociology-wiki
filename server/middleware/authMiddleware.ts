import type { FastifyReply, FastifyRequest } from 'fastify';
import type { AuthUser, UserRole } from '../../shared/types.ts';
import { verifyAuthToken } from '../utils/jwt.ts';

declare module 'fastify' {
  interface FastifyRequest {
    authUser?: AuthUser;
  }
}

export async function requireAuth(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  const authHeader = request.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    reply.code(401).send({ error: 'Authentication required. Please sign in.' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    reply.code(401).send({ error: 'Invalid authentication token.' });
    return;
  }

  const user = await verifyAuthToken(token);
  if (!user) {
    reply.code(401).send({ error: 'Session expired or invalid token. Please sign in again.' });
    return;
  }

  request.authUser = user;
}

export function requireRole(allowedRoles: UserRole[]) {
  return async function roleGuard(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    if (!request.authUser) {
      await requireAuth(request, reply);
      if (reply.sent) return;
    }

    if (!request.authUser || !allowedRoles.includes(request.authUser.role)) {
      reply.code(403).send({
        error: 'Insufficient permissions for this action.',
      });
      return;
    }
  };
}
