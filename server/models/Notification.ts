import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import type { AppNotification } from '../../shared/types.ts';
import { isMongoReady } from '../config/database.ts';

const { Schema } = mongoose;

const NotificationSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    titleBn: { type: String, trim: true, maxlength: 240, default: '' },
    message: { type: String, trim: true, maxlength: 500, default: '' },
    messageBn: { type: String, trim: true, maxlength: 500, default: '' },
    tag: { type: String, trim: true, maxlength: 40, default: 'Announcement' },
    url: { type: String, required: true, trim: true, maxlength: 500 },
    announceVoice: { type: Boolean, default: true },
    createdBy: { type: String, trim: true, default: '' },
    createdAt: { type: String, default: () => new Date().toISOString() },
  },
  { timestamps: true }
);

const NotificationModel =
  (mongoose.models.Notification as mongoose.Model<AppNotification>) ||
  mongoose.model<AppNotification>('Notification', NotificationSchema);

const STORE_BASE_DIR = process.env.VERCEL
  ? path.join('/tmp', 'sociology-thinkers-data')
  : path.resolve(process.cwd(), 'server', 'data');
const LOCAL_NOTIFICATIONS_PATH = path.join(STORE_BASE_DIR, 'notifications.json');

export const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-welcome-1',
    tag: 'Study Guide',
    title: 'New Bilingual Encyclopedia Notes Live for Classical Thinkers',
    titleBn: 'ক্লাসিক্যাল সমাজবিজ্ঞানীদের নতুন বাংলা ও ইংরেজি প্রবন্ধ প্রকাশিত হয়েছে',
    message:
      'Open Karl Marx’s Historical Materialism topic page with full English and Bangla terminology.',
    messageBn: 'কার্ল মার্কসের ঐতিহাসিক বস্তুবাদ অধ্যায়ের সম্পূর্ণ নোট পড়ুন।',
    url: '/thinkers/karl-marx/topics/historical-materialism',
    announceVoice: false,
    createdAt: new Date().toISOString(),
  },
];

async function readLocalNotifications(): Promise<AppNotification[] | null> {
  try {
    const raw = await fs.readFile(LOCAL_NOTIFICATIONS_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as AppNotification[];
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function writeLocalNotifications(items: AppNotification[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_NOTIFICATIONS_PATH), { recursive: true });
  await fs.writeFile(LOCAL_NOTIFICATIONS_PATH, JSON.stringify(items.slice(0, 60), null, 2), 'utf-8');
}

function toPlain(doc: AppNotification): AppNotification {
  return {
    id: doc.id,
    title: doc.title,
    titleBn: doc.titleBn || '',
    message: doc.message || '',
    messageBn: doc.messageBn || '',
    tag: doc.tag || 'Announcement',
    url: doc.url,
    announceVoice: Boolean(doc.announceVoice),
    createdBy: doc.createdBy || '',
    createdAt: doc.createdAt || new Date().toISOString(),
  };
}

export const NotificationRepository = {
  async ensureSeeded(): Promise<void> {
    if (isMongoReady()) {
      const count = await NotificationModel.countDocuments();
      if (count === 0) {
        await NotificationModel.insertMany(SEED_NOTIFICATIONS);
      }
      return;
    }

    const existing = await readLocalNotifications();
    if (!existing || existing.length === 0) {
      await writeLocalNotifications(SEED_NOTIFICATIONS);
    }
  },

  async list(limit = 30): Promise<AppNotification[]> {
    if (isMongoReady()) {
      const docs = await NotificationModel.find({})
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();
      return docs.map((d) => toPlain(d as AppNotification));
    }

    const items = (await readLocalNotifications()) || SEED_NOTIFICATIONS;
    return [...items]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  },

  async create(input: Omit<AppNotification, 'id' | 'createdAt'>): Promise<AppNotification> {
    const item: AppNotification = {
      id: `notif-${crypto.randomUUID().slice(0, 10)}`,
      title: input.title,
      titleBn: input.titleBn || '',
      message: input.message || '',
      messageBn: input.messageBn || '',
      tag: input.tag || 'Announcement',
      url: input.url,
      announceVoice: input.announceVoice !== false,
      createdBy: input.createdBy || '',
      createdAt: new Date().toISOString(),
    };

    if (isMongoReady()) {
      const doc = await NotificationModel.create(item);
      return toPlain(doc.toObject() as AppNotification);
    }

    const existing = (await readLocalNotifications()) || [];
    const next = [item, ...existing];
    await writeLocalNotifications(next);
    return item;
  },

  async deleteById(id: string): Promise<boolean> {
    if (isMongoReady()) {
      const result = await NotificationModel.deleteOne({ id });
      return result.deletedCount > 0;
    }

    const existing = (await readLocalNotifications()) || [];
    const filtered = existing.filter((n) => n.id !== id);
    if (filtered.length === existing.length) return false;
    await writeLocalNotifications(filtered);
    return true;
  },
};
