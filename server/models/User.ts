import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import type { AuthUser, UserRole } from '../../shared/types.ts';
import { isMongoReady } from '../config/database.ts';

const { Schema } = mongoose;

export interface StoredUserRecord {
  _id?: string;
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

const UserSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 180 },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, enum: ['admin', 'user'], default: 'user' },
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

export function toPublicUser(record: StoredUserRecord): AuthUser {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    createdAt: record.createdAt,
  };
}

export const UserRepository = {
  async hasAnyAdmin(): Promise<boolean> {
    if (isMongoReady()) {
      const count = await UserModel.countDocuments({ role: 'admin' });
      return count > 0;
    }
    const users = await readLocalUsers();
    return users.some((u) => u.role === 'admin');
  },

  async countAdmins(): Promise<number> {
    if (isMongoReady()) {
      return await UserModel.countDocuments({ role: 'admin' });
    }
    const users = await readLocalUsers();
    return users.filter((u) => u.role === 'admin').length;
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
    return users.map(toPublicUser);
  },

  async createUser(input: {
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
  }): Promise<StoredUserRecord> {
    const normalizedEmail = input.email.trim().toLowerCase();
    const existing = await this.findByEmail(normalizedEmail);
    if (existing) {
      throw new Error('An account with this email already exists.');
    }

    const now = new Date().toISOString();
    const record: StoredUserRecord = {
      id: crypto.randomUUID(),
      name: input.name.trim(),
      email: normalizedEmail,
      passwordHash: input.passwordHash,
      role: input.role,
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

  async updateRole(id: string, role: UserRole): Promise<AuthUser | null> {
    if (isMongoReady()) {
      const updated = await UserModel.findOneAndUpdate(
        { id },
        { role },
        { new: true, runValidators: true }
      ).lean();
      return updated ? toPublicUser(updated) : null;
    }

    const users = await readLocalUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return null;

    const updatedRecord = validateUserWithMongoose({
      ...users[idx],
      role,
      updatedAt: new Date().toISOString(),
    });
    users[idx] = updatedRecord;
    await writeLocalUsers(users);
    return toPublicUser(updatedRecord);
  },
};
