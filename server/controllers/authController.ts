import type { FastifyReply, FastifyRequest } from 'fastify';
import type { UserRole } from '../../shared/types.ts';
import { toPublicUser, UserRepository } from '../models/User.ts';
import {
  hashPassword,
  signAuthToken,
  timingSafeEqualString,
  verifyPassword,
} from '../utils/jwt.ts';

function cleanText(val: unknown, maxLen = 180): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const authController = {
  async getStatus(_request: FastifyRequest, reply: FastifyReply) {
    const adminClaimed = await UserRepository.hasAnyAdmin();
    const hasEnvAdminPasscode = Boolean(process.env.ADMIN_PASSCODE?.trim());
    return reply.send({ adminClaimed, hasEnvAdminPasscode });
  },

  async register(request: FastifyRequest, reply: FastifyReply) {
    const body = (request.body || {}) as Record<string, unknown>;
    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 180).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!name || !isValidEmail(email) || password.length < 6) {
      return reply.code(400).send({
        error: 'Valid name, email, and password (at least 6 characters) are required.',
      });
    }

    try {
      const created = await UserRepository.createUser({
        name,
        email,
        passwordHash: hashPassword(password),
        role: 'user',
      });
      const user = toPublicUser(created);
      const token = await signAuthToken(user);
      return reply.code(201).send({ token, user });
    } catch (err) {
      return reply.code(409).send({ error: (err as Error).message });
    }
  },

  async login(request: FastifyRequest, reply: FastifyReply) {
    const body = (request.body || {}) as Record<string, unknown>;
    const email = cleanText(body.email, 180).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isValidEmail(email) || !password) {
      return reply.code(400).send({ error: 'Email and password are required.' });
    }

    const record = await UserRepository.findByEmail(email);
    if (!record || !verifyPassword(password, record.passwordHash)) {
      return reply.code(401).send({ error: 'Invalid email or password.' });
    }

    const user = toPublicUser(record);
    const token = await signAuthToken(user);
    return reply.send({ token, user });
  },

  async claimAdmin(request: FastifyRequest, reply: FastifyReply) {
    if (process.env.ADMIN_PASSCODE?.trim()) {
      return reply.code(403).send({
        error: 'Admin passcode is configured on the server. Use Admin Passcode sign-in.',
      });
    }

    const alreadyClaimed = await UserRepository.hasAnyAdmin();
    if (alreadyClaimed) {
      return reply.code(403).send({
        error: 'Admin account has already been claimed. Sign in with your admin email and password.',
      });
    }

    const body = (request.body || {}) as Record<string, unknown>;
    const name = cleanText(body.name, 120) || 'Archive Administrator';
    const email = cleanText(body.email, 180).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isValidEmail(email) || password.length < 6) {
      return reply.code(400).send({
        error: 'Valid admin email and password (at least 6 characters) are required.',
      });
    }

    try {
      const created = await UserRepository.createUser({
        name,
        email,
        passwordHash: hashPassword(password),
        role: 'admin',
      });
      const user = toPublicUser(created);
      const token = await signAuthToken(user);
      return reply.code(201).send({ token, user });
    } catch (err) {
      return reply.code(409).send({ error: (err as Error).message });
    }
  },

  async adminPasscodeLogin(request: FastifyRequest, reply: FastifyReply) {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (!envPasscode) {
      return reply.code(400).send({ error: 'Server ADMIN_PASSCODE is not configured.' });
    }

    const body = (request.body || {}) as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    const name = cleanText(body.name, 120) || 'Archive Administrator';
    const email = cleanText(body.email, 180).toLowerCase() || 'admin@sociology-archive.local';

    if (!passcode || !timingSafeEqualString(passcode, envPasscode)) {
      return reply.code(401).send({ error: 'Invalid admin passcode.' });
    }

    const user = {
      id: 'env-admin',
      name,
      email,
      role: 'admin' as const,
    };
    const token = await signAuthToken(user);
    return reply.send({ token, user });
  },

  async me(request: FastifyRequest, reply: FastifyReply) {
    return reply.send({ user: request.authUser });
  },

  async listUsers(_request: FastifyRequest, reply: FastifyReply) {
    const users = await UserRepository.listPublicUsers();
    return reply.send({ users });
  },

  async updateUserRole(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const targetId = cleanText(request.params.id, 120);
    const body = (request.body || {}) as Record<string, unknown>;
    const nextRole: UserRole | null =
      body.role === 'admin' ? 'admin' : body.role === 'user' ? 'user' : null;

    if (!targetId || !nextRole) {
      return reply.code(400).send({ error: 'Valid user ID and role (admin or user) are required.' });
    }

    const target = await UserRepository.findById(targetId);
    if (!target) {
      return reply.code(404).send({ error: 'User not found.' });
    }

    if (target.role === 'admin' && nextRole === 'user') {
      const adminCount = await UserRepository.countAdmins();
      if (adminCount <= 1) {
        return reply.code(400).send({ error: 'Cannot demote the last remaining administrator.' });
      }
    }

    const updated = await UserRepository.updateRole(targetId, nextRole);
    return reply.send({ user: updated });
  },
};
