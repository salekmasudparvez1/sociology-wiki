import type { FastifyReply, FastifyRequest } from 'fastify';
import {
  ALL_USER_PERMISSIONS,
  DEFAULT_USER_PERMISSIONS,
  type UserPermission,
} from '../../shared/types.ts';
import { toPublicUser, UserRepository } from '../models/User.ts';
import {
  hashPassword,
  signAccessToken,
  signRefreshToken,
  timingSafeEqualString,
  verifyPassword,
  verifyRefreshToken,
} from '../utils/jwt.ts';

const OWNER_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'salekmasudparvz@gmail.com')
  .trim()
  .toLowerCase();

const REFRESH_COOKIE_NAME = 'st_refresh_token';
const VALID_PERMISSIONS_SET = new Set<string>(ALL_USER_PERMISSIONS);

function cleanText(val: unknown, maxLen = 180): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function parseCookies(headerValue: string | undefined): Record<string, string> {
  if (!headerValue) return {};
  const result: Record<string, string> = {};
  for (const part of headerValue.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = part.slice(0, eqIndex).trim();
    const rawVal = part.slice(eqIndex + 1).trim();
    try {
      result[key] = decodeURIComponent(rawVal);
    } catch {
      result[key] = rawVal;
    }
  }
  return result;
}

function parseRefreshMaxAgeSeconds(): number {
  const raw = (process.env.JWT_REFRESH_EXPIRES_IN || '7d').trim();
  const match = /^(\d+)([smhd])$/i.exec(raw);
  if (!match) return 7 * 24 * 60 * 60;
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multiplier =
    unit === 's' ? 1 : unit === 'm' ? 60 : unit === 'h' ? 3600 : 86400;
  return amount * multiplier;
}

function isSecureRequest(request: FastifyRequest): boolean {
  const forwardedProto = request.headers['x-forwarded-proto'];
  return (
    request.protocol === 'https' ||
    (typeof forwardedProto === 'string' && forwardedProto.split(',')[0].trim() === 'https')
  );
}

function setRefreshCookie(request: FastifyRequest, reply: FastifyReply, refreshToken: string) {
  const maxAge = parseRefreshMaxAgeSeconds();
  const parts = [
    `${REFRESH_COOKIE_NAME}=${encodeURIComponent(refreshToken)}`,
    'Path=/api/auth',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ];
  if (isSecureRequest(request)) {
    parts.push('Secure');
  }
  reply.header('Set-Cookie', parts.join('; '));
}

function clearRefreshCookie(request: FastifyRequest, reply: FastifyReply) {
  const parts = [
    `${REFRESH_COOKIE_NAME}=`,
    'Path=/api/auth',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isSecureRequest(request)) {
    parts.push('Secure');
  }
  reply.header('Set-Cookie', parts.join('; '));
}

export const authController = {
  async getStatus(_request: FastifyRequest, reply: FastifyReply) {
    const adminClaimed = await UserRepository.hasAnyAdmin();
    const hasEnvAdminPasscode = Boolean(process.env.ADMIN_PASSCODE?.trim());
    return reply.send({
      adminClaimed,
      hasEnvAdminPasscode,
      ownerAdminEmail: OWNER_ADMIN_EMAIL,
    });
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
      const isOwner = email === OWNER_ADMIN_EMAIL;

      const created = await UserRepository.createUser({
        name,
        email,
        passwordHash: hashPassword(password),
        role: isOwner ? 'admin' : 'user',
        permissions: isOwner
          ? [...ALL_USER_PERMISSIONS]
          : [...DEFAULT_USER_PERMISSIONS],
      });

      const user = toPublicUser(created);
      const token = await signAccessToken(user);
      const refreshToken = await signRefreshToken(user);
      setRefreshCookie(request, reply, refreshToken);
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
    if (user.isBlocked) {
      clearRefreshCookie(request, reply);
      return reply.code(403).send({
        error: user.blockedReason
          ? `Account blocked: ${user.blockedReason}`
          : 'Your account has been blocked by the administrator.',
      });
    }

    const token = await signAccessToken(user);
    const refreshToken = await signRefreshToken(user);
    setRefreshCookie(request, reply, refreshToken);
    return reply.send({ token, user });
  },

  async claimAdmin(request: FastifyRequest, reply: FastifyReply) {
    if (process.env.ADMIN_PASSCODE?.trim()) {
      return reply.code(403).send({
        error: 'Admin passcode is configured on the server. Use Admin Passcode sign-in.',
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

    if (email !== OWNER_ADMIN_EMAIL) {
      return reply.code(403).send({
        error: `Only the designated owner (${OWNER_ADMIN_EMAIL}) can claim Administrator access. Register as a regular user instead.`,
      });
    }

    const alreadyClaimed = await UserRepository.hasAnyAdmin();
    if (alreadyClaimed) {
      return reply.code(403).send({
        error: 'Owner Administrator account has already been claimed. Sign in with your password.',
      });
    }

    try {
      const created = await UserRepository.createUser({
        name,
        email,
        passwordHash: hashPassword(password),
        role: 'admin',
        permissions: [...ALL_USER_PERMISSIONS],
      });
      const user = toPublicUser(created);
      const token = await signAccessToken(user);
      const refreshToken = await signRefreshToken(user);
      setRefreshCookie(request, reply, refreshToken);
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
    const email = cleanText(body.email, 180).toLowerCase() || OWNER_ADMIN_EMAIL;

    if (!passcode || !timingSafeEqualString(passcode, envPasscode)) {
      return reply.code(401).send({ error: 'Invalid admin passcode.' });
    }

    const user = {
      id: 'env-admin',
      name,
      email,
      role: 'admin' as const,
      permissions: [...ALL_USER_PERMISSIONS],
      isBlocked: false,
    };
    const token = await signAccessToken(user);
    const refreshToken = await signRefreshToken(user);
    setRefreshCookie(request, reply, refreshToken);
    return reply.send({ token, user });
  },

  async refresh(request: FastifyRequest, reply: FastifyReply) {
    const cookies = parseCookies(request.headers.cookie);
    const rawRefresh = cookies[REFRESH_COOKIE_NAME];
    if (!rawRefresh) {
      return reply.code(401).send({ error: 'No active refresh session.' });
    }

    const decoded = await verifyRefreshToken(rawRefresh);
    if (!decoded) {
      clearRefreshCookie(request, reply);
      return reply.code(401).send({ error: 'Refresh session expired. Please sign in again.' });
    }

    if (decoded.id === 'env-admin') {
      const user = {
        id: 'env-admin',
        name: 'Archive Administrator',
        email: decoded.email || OWNER_ADMIN_EMAIL,
        role: 'admin' as const,
        permissions: [...ALL_USER_PERMISSIONS],
        isBlocked: false,
      };
      const token = await signAccessToken(user);
      const nextRefresh = await signRefreshToken(user);
      setRefreshCookie(request, reply, nextRefresh);
      return reply.send({ token, user });
    }

    const record = await UserRepository.findById(decoded.id);
    if (!record) {
      clearRefreshCookie(request, reply);
      return reply.code(401).send({ error: 'Account no longer exists.' });
    }

    if (record.isBlocked) {
      clearRefreshCookie(request, reply);
      return reply.code(403).send({
        error: record.blockedReason
          ? `Account blocked: ${record.blockedReason}`
          : 'Your account has been blocked by the administrator.',
      });
    }

    const user = toPublicUser(record);
    const token = await signAccessToken(user);
    const nextRefresh = await signRefreshToken(user);
    setRefreshCookie(request, reply, nextRefresh);
    return reply.send({ token, user });
  },

  async logout(request: FastifyRequest, reply: FastifyReply) {
    clearRefreshCookie(request, reply);
    return reply.send({ loggedOut: true });
  },

  async me(request: FastifyRequest, reply: FastifyReply) {
    return reply.send({ user: request.authUser });
  },

  async listUsers(_request: FastifyRequest, reply: FastifyReply) {
    const users = await UserRepository.listPublicUsers();
    return reply.send({ users });
  },

  async updateUserPermissions(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const targetId = cleanText(request.params.id, 120);
    const body = (request.body || {}) as Record<string, unknown>;

    if (!targetId || !Array.isArray(body.permissions)) {
      return reply.code(400).send({ error: 'Valid user ID and permissions array are required.' });
    }

    const target = await UserRepository.findById(targetId);
    if (!target) {
      return reply.code(404).send({ error: 'User not found.' });
    }

    if (toPublicUser(target).role === 'admin') {
      return reply.code(400).send({
        error: 'Owner administrator holds full permissions and cannot be modified.',
      });
    }

    const cleanedPermissions = Array.from(
      new Set(
        body.permissions.filter(
          (p): p is UserPermission => typeof p === 'string' && VALID_PERMISSIONS_SET.has(p)
        )
      )
    );

    const updated = await UserRepository.updatePermissions(targetId, cleanedPermissions);
    return reply.send({ user: updated });
  },

  async setUserBlocked(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const targetId = cleanText(request.params.id, 120);
    const body = (request.body || {}) as Record<string, unknown>;

    if (!targetId || typeof body.isBlocked !== 'boolean') {
      return reply.code(400).send({ error: 'Valid user ID and isBlocked boolean are required.' });
    }

    const target = await UserRepository.findById(targetId);
    if (!target) {
      return reply.code(404).send({ error: 'User not found.' });
    }

    if (toPublicUser(target).role === 'admin' || target.id === request.authUser?.id) {
      return reply.code(400).send({ error: 'Cannot block the Owner Administrator account.' });
    }

    const reason = cleanText(body.blockedReason, 240);
    const updated = await UserRepository.setBlocked(targetId, body.isBlocked, reason);
    return reply.send({ user: updated });
  },

  async deleteUser(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const targetId = cleanText(request.params.id, 120);
    if (!targetId) {
      return reply.code(400).send({ error: 'Valid user ID is required.' });
    }

    const target = await UserRepository.findById(targetId);
    if (!target) {
      return reply.code(404).send({ error: 'User not found.' });
    }

    if (toPublicUser(target).role === 'admin' || target.id === request.authUser?.id) {
      return reply.code(400).send({ error: 'Cannot delete the Owner Administrator account.' });
    }

    const deleted = await UserRepository.deleteUser(targetId);
    return reply.send({ deleted, id: targetId });
  },
};
