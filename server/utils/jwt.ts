import crypto from 'node:crypto';
import { SignJWT, jwtVerify } from 'jose';
import {
  ALL_USER_PERMISSIONS,
  type AuthUser,
  type UserPermission,
  type UserRole,
} from '../../shared/types.ts';

const fallbackAccessSecret = crypto.randomBytes(32);
const fallbackRefreshSecret = crypto.randomBytes(32);

function getAccessSigningKey(): Uint8Array {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return new TextEncoder().encode(envSecret);
  }
  return fallbackAccessSecret;
}

function getRefreshSigningKey(): Uint8Array {
  const envSecret = process.env.JWT_REFRESH_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return new TextEncoder().encode(envSecret);
  }
  return fallbackRefreshSecret;
}

function getAccessExpiresIn(): string {
  const val = process.env.JWT_EXPIRES_IN?.trim();
  return val || '1d';
}

function getRefreshExpiresIn(): string {
  const val = process.env.JWT_REFRESH_EXPIRES_IN?.trim();
  return val || '7d';
}

const VALID_PERM_SET = new Set<string>(ALL_USER_PERMISSIONS);

function sanitizePermissions(raw: unknown): UserPermission[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((p): p is UserPermission => typeof p === 'string' && VALID_PERM_SET.has(p));
}

export async function signAccessToken(user: AuthUser): Promise<string> {
  return await new SignJWT({
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    permissions: user.role === 'admin' ? ALL_USER_PERMISSIONS : user.permissions,
    tokenType: 'access',
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(getAccessExpiresIn())
    .sign(getAccessSigningKey());
}

export async function signRefreshToken(user: AuthUser): Promise<string> {
  return await new SignJWT({
    sub: user.id,
    email: user.email,
    role: user.role,
    tokenType: 'refresh',
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(getRefreshExpiresIn())
    .sign(getRefreshSigningKey());
}

export async function verifyAccessToken(token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, getAccessSigningKey(), {
      algorithms: ['HS256'],
    });
    if (payload.tokenType !== 'access') return null;
    const id = typeof payload.sub === 'string' ? payload.sub : '';
    const name = typeof payload.name === 'string' ? payload.name : '';
    const email = typeof payload.email === 'string' ? payload.email : '';
    const role: UserRole = payload.role === 'admin' ? 'admin' : 'user';
    const permissions =
      role === 'admin' ? ALL_USER_PERMISSIONS : sanitizePermissions(payload.permissions);
    if (!id || !email) return null;
    return { id, name, email, role, permissions };
  } catch {
    return null;
  }
}

export async function verifyRefreshToken(
  token: string
): Promise<{ id: string; email: string; role: UserRole } | null> {
  try {
    const { payload } = await jwtVerify(token, getRefreshSigningKey(), {
      algorithms: ['HS256'],
    });
    if (payload.tokenType !== 'refresh') return null;
    const id = typeof payload.sub === 'string' ? payload.sub : '';
    const email = typeof payload.email === 'string' ? payload.email : '';
    const role: UserRole = payload.role === 'admin' ? 'admin' : 'user';
    if (!id || !email) return null;
    return { id, email, role };
  } catch {
    return null;
  }
}

// Backward-compatible aliases
export const signAuthToken = signAccessToken;
export const verifyAuthToken = verifyAccessToken;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

export function timingSafeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}
