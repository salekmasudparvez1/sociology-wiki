import type { FastifyReply, FastifyRequest } from 'fastify';
import {
  ALL_USER_PERMISSIONS,
  type AuthUser,
  type UserPermission,
  type UserRole,
} from '../../shared/types.ts';
import { toPublicUser, UserRepository } from '../models/User.ts';
import { verifyAccessToken } from '../utils/jwt.ts';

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

  const jwtUser = await verifyAccessToken(token);
  if (!jwtUser) {
    reply.code(401).send({ error: 'Session expired or invalid token. Please sign in again.' });
    return;
  }

  if (jwtUser.id === 'env-admin') {
    request.authUser = {
      ...jwtUser,
      role: 'admin',
      permissions: [...ALL_USER_PERMISSIONS],
      isBlocked: false,
    };
    return;
  }

  const record = await UserRepository.findById(jwtUser.id);
  if (!record) {
    reply.code(401).send({ error: 'This account is no longer active. Please sign in again.' });
    return;
  }

  const publicUser = toPublicUser(record);
  if (publicUser.isBlocked) {
    reply.code(403).send({
      error: publicUser.blockedReason
        ? `Account blocked: ${publicUser.blockedReason}`
        : 'Your account has been blocked by the administrator.',
    });
    return;
  }

  request.authUser = publicUser;
}

export function requireRole(allowedRoles: UserRole[]) {
  return async function roleGuard(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    if (!request.authUser) {
      await requireAuth(request, reply);
      if (reply.sent) return;
    }

    if (!request.authUser || !allowedRoles.includes(request.authUser.role)) {
      reply.code(403).send({
        error: 'Administrator access required for this action.',
      });
      return;
    }
  };
}

export function requirePermission(permission: UserPermission) {
  return async function permissionGuard(
    request: FastifyRequest,
    reply: FastifyReply
  ): Promise<void> {
    if (!request.authUser) {
      await requireAuth(request, reply);
      if (reply.sent) return;
    }

    const authUser = request.authUser;
    if (!authUser) {
      reply.code(401).send({ error: 'Authentication required.' });
      return;
    }

    if (authUser.role === 'admin' || authUser.permissions.includes(permission)) {
      return;
    }

    reply.code(403).send({
      error: `Missing permission "${permission}". Ask the administrator to grant this capability.`,
    });
  };
}
