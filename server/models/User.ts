import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import {
  ALL_USER_PERMISSIONS,
  DEFAULT_USER_PERMISSIONS,
  type AuthUser,
  type UserPermission,
  type UserRole,
} from '../../shared/types.ts';
import { isMongoReady } from '../config/database.ts';

const { Schema } = mongoose;

export interface StoredUserRecord {
  _id?: string;
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  permissions: UserPermission[];
  isBlocked: boolean;
  blockedReason?: string;
  createdAt?: string;
  updatedAt?: string;
}

const VALID_PERMISSIONS_SET = new Set<string>(ALL_USER_PERMISSIONS);

export function normalizePermissions(raw: unknown, role: UserRole): UserPermission[] {
  if (role === 'admin') {
    return [...ALL_USER_PERMISSIONS];
  }
  if (!Array.isArray(raw)) {
    return [...DEFAULT_USER_PERMISSIONS];
  }
  return Array.from(
    new Set(
      raw.filter((item): item is UserPermission => typeof item === 'string' && VALID_PERMISSIONS_SET.has(item))
    )
  );
}

const UserSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 180 },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, enum: ['admin', 'user'], default: 'user' },
    permissions: {
      type: [String],
      default: () => [...DEFAULT_USER_PERMISSIONS],
    },
    isBlocked: { type: Boolean, default: false },
    blockedReason: { type: String, trim: true, maxlength: 240, default: '' },
  },
  { timestamps: true }
);

export const UserModel =
  (mongoose.models.User as mongoose.Model<StoredUserRecord>) ||
  mongoose.model<StoredUserRecord>('User', UserSchema);

const USERS_BASE_DIR = process.env.VERCEL
  ? path.join('/tmp', 'sociology-thinkers-data')
  : path.resolve(process.cwd(), 'server', 'data');
const LOCAL_USERS_PATH = path.join(USERS_BASE_DIR, 'users-store.json');

async function readLocalUsers(): Promise<StoredUserRecord[]> {
  try {
    const raw = await fs.readFile(LOCAL_USERS_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredUserRecord[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalUsers(users: StoredUserRecord[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_USERS_PATH), { recursive: true });
  await fs.writeFile(LOCAL_USERS_PATH, JSON.stringify(users, null, 2), 'utf-8');
}

function validateUserWithMongoose(record: StoredUserRecord): StoredUserRecord {
  const doc = new UserModel(record);
  const err = doc.validateSync();
  if (err) {
    throw new Error(err.message);
  }
  return doc.toObject() as StoredUserRecord;
}

const OWNER_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'salekmasudparvz@gmail.com')
  .trim()
  .toLowerCase();

export function toPublicUser(record: StoredUserRecord): AuthUser {
  const isOwner = record.email?.trim().toLowerCase() === OWNER_ADMIN_EMAIL;
  const role: UserRole = isOwner ? 'admin' : 'user';
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    role,
    permissions: normalizePermissions(record.permissions, role),
    isBlocked: isOwner ? false : Boolean(record.isBlocked),
    blockedReason: isOwner ? '' : record.blockedReason || '',
    createdAt: record.createdAt,
  };
}

export const UserRepository = {
  async hasAnyAdmin(): Promise<boolean> {
    if (isMongoReady()) {
      const count = await UserModel.countDocuments({ email: OWNER_ADMIN_EMAIL });
      return count > 0;
    }
    const users = await readLocalUsers();
    return users.some((u) => u.email?.trim().toLowerCase() === OWNER_ADMIN_EMAIL);
  },

  async findByEmail(email: string): Promise<StoredUserRecord | null> {
    const normalized = email.trim().toLowerCase();
    if (isMongoReady()) {
      return await UserModel.findOne({ email: normalized }).lean();
    }
    const users = await readLocalUsers();
    return users.find((u) => u.email === normalized) || null;
  },

  async findById(id: string): Promise<StoredUserRecord | null> {
    if (isMongoReady()) {
      return await UserModel.findOne({ id }).lean();
    }
    const users = await readLocalUsers();
    return users.find((u) => u.id === id) || null;
  },

  async listPublicUsers(): Promise<AuthUser[]> {
    if (isMongoReady()) {
      const users = await UserModel.find({}).sort({ createdAt: -1 }).lean();
      return users.map(toPublicUser);
    }
    const users = await readLocalUsers();
    return [...users]
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
      .map(toPublicUser);
  },

  async createUser(input: {
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    permissions?: UserPermission[];
  }): Promise<StoredUserRecord> {
    const normalizedEmail = input.email.trim().toLowerCase();
    const existing = await this.findByEmail(normalizedEmail);
    if (existing) {
      throw new Error('An account with this email already exists.');
    }

    const now = new Date().toISOString();
    const permissions = normalizePermissions(input.permissions, input.role);
    const record: StoredUserRecord = {
      id: crypto.randomUUID(),
      name: input.name.trim(),
      email: normalizedEmail,
      passwordHash: input.passwordHash,
      role: input.role,
      permissions,
      isBlocked: false,
      blockedReason: '',
      createdAt: now,
      updatedAt: now,
    };

    if (isMongoReady()) {
      const created = await UserModel.create(record);
      return created.toObject() as StoredUserRecord;
    }

    const validated = validateUserWithMongoose(record);
    const users = await readLocalUsers();
    users.push(validated);
    await writeLocalUsers(users);
    return validated;
  },

  async updatePermissions(id: string, permissions: UserPermission[]): Promise<AuthUser | null> {
    const cleaned = Array.from(
      new Set(permissions.filter((p) => VALID_PERMISSIONS_SET.has(p)))
    );

    if (isMongoReady()) {
      const updated = await UserModel.findOneAndUpdate(
        { id },
        { $set: { permissions: cleaned } },
        { new: true, runValidators: true }
      ).lean();
      return updated ? toPublicUser(updated) : null;
    }

    const users = await readLocalUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return null;

    const updatedRecord = validateUserWithMongoose({
      ...users[idx],
      permissions: cleaned,
      updatedAt: new Date().toISOString(),
    });
    users[idx] = updatedRecord;
    await writeLocalUsers(users);
    return toPublicUser(updatedRecord);
  },

  async setBlocked(
    id: string,
    isBlocked: boolean,
    blockedReason = ''
  ): Promise<AuthUser | null> {
    const reason = isBlocked ? blockedReason.trim().slice(0, 240) : '';

    if (isMongoReady()) {
      const updated = await UserModel.findOneAndUpdate(
        { id },
        { $set: { isBlocked, blockedReason: reason } },
        { new: true, runValidators: true }
      ).lean();
      return updated ? toPublicUser(updated) : null;
    }

    const users = await readLocalUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return null;

    const updatedRecord = validateUserWithMongoose({
      ...users[idx],
      isBlocked,
      blockedReason: reason,
      updatedAt: new Date().toISOString(),
    });
    users[idx] = updatedRecord;
    await writeLocalUsers(users);
    return toPublicUser(updatedRecord);
  },

  async deleteUser(id: string): Promise<boolean> {
    if (isMongoReady()) {
      const res = await UserModel.deleteOne({ id });
      return res.deletedCount > 0;
    }

    const users = await readLocalUsers();
    const filtered = users.filter((u) => u.id !== id);
    if (filtered.length === users.length) return false;
    await writeLocalUsers(filtered);
    return true;
  },
};
