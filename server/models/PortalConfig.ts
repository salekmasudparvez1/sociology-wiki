import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import type { MarqueeNewsItem, NavMenuItem, PortalConfigResponse } from '../../shared/types.ts';
import { isMongoReady } from '../config/database.ts';
import { slugify } from './Thinker.ts';

const { Schema } = mongoose;

const NavMenuItemSchema = new Schema(
  {
    id: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true, maxlength: 60 },
    labelBn: { type: String, trim: true, maxlength: 80, default: '' },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 80 },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { _id: false }
);

const MarqueeNewsItemSchema = new Schema(
  {
    id: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 220 },
    titleBn: { type: String, trim: true, maxlength: 260, default: '' },
    tag: { type: String, trim: true, maxlength: 40, default: '' },
    linkUrl: { type: String, trim: true, maxlength: 500, default: '' },
    isActive: { type: Boolean, default: true },
    createdAt: { type: String, default: () => new Date().toISOString() },
  },
  { _id: false }
);

const PortalConfigSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: 'default' },
    menuItems: { type: [NavMenuItemSchema], default: [] },
    newsItems: { type: [MarqueeNewsItemSchema], default: [] },
  },
  { timestamps: true }
);

const PortalConfigModel =
  (mongoose.models.PortalConfig as mongoose.Model<{
    key: string;
    menuItems: NavMenuItem[];
    newsItems: MarqueeNewsItem[];
  }>) || mongoose.model('PortalConfig', PortalConfigSchema);

const STORE_BASE_DIR = process.env.VERCEL
  ? path.join('/tmp', 'sociology-thinkers-data')
  : path.resolve(process.cwd(), 'server', 'data');
const LOCAL_PORTAL_PATH = path.join(STORE_BASE_DIR, 'portal-config.json');

export const SEED_PORTAL_CONFIG: PortalConfigResponse = {
  menuItems: [
    { id: 'menu-classical', label: 'Classical', labelBn: 'ক্লাসিক্যাল', slug: 'classical', order: 1, isActive: true },
    { id: 'menu-religion', label: 'Religion', labelBn: 'ধর্ম ও সমাজ', slug: 'religion', order: 2, isActive: true },
    { id: 'menu-political-economy', label: 'Political Economy', labelBn: 'রাজনৈতিক অর্থনীতি', slug: 'political-economy', order: 3, isActive: true },
    { id: 'menu-urban', label: 'Urban & Race', labelBn: 'নগর ও বর্ণ', slug: 'urban', order: 4, isActive: true },
    { id: 'menu-methodology', label: 'Methodology', labelBn: 'গবেষণা পদ্ধতি', slug: 'methodology', order: 5, isActive: true },
  ],
  newsItems: [
    {
      id: 'news-1',
      tag: 'Archive',
      title: 'Full English & বাংলা Wikipedia-style guides now live for all 6 Classical Thinkers',
      titleBn: '৬ জন ক্লাসিক্যাল সমাজবিজ্ঞানীর পূর্ণাঙ্গ ইংরেজি ও বাংলা প্রবন্ধ এখন অনলাইনে পড়ুন',
      linkUrl: '/thinkers/karl-marx/topics/historical-materialism',
      isActive: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'news-2',
      tag: 'Religion',
      title: 'Explore Max Weber’s Sociology of Religion & The Protestant Ethic study guide',
      titleBn: 'ম্যাক্স ওয়েবারের ধর্মের সমাজবিজ্ঞান ও প্রোটেস্ট্যান্ট নৈতিকতা অধ্যায় পড়ুন',
      linkUrl: '/thinkers/max-weber/topics/the-protestant-ethic',
      isActive: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'news-3',
      tag: 'Study',
      title: 'W. E. B. Du Bois on Double Consciousness, The Veil & Racial Capitalism added',
      titleBn: 'ডব্লিউ. ই. বি. ডু বোয়াসের দ্বৈত চেতনা ও বর্ণভিত্তিক পুঁজিবাদ তত্ত্ব যুক্ত হয়েছে',
      linkUrl: '/thinkers/web-du-bois/topics/racial-capitalism-and-public-wage',
      isActive: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'news-4',
      tag: 'Books',
      title: 'Every thinker card includes verified major book lists & ImageKit archival portraits',
      titleBn: 'প্রতিটি চিন্তাবিদের কার্ডে মূল বইয়ের তালিকা ও ImageKit সংরক্ষিত ছবি যুক্ত করা হয়েছে',
      linkUrl: '/thinkers/emile-durkheim/topics/social-facts-and-method',
      isActive: true,
      createdAt: new Date().toISOString(),
    },
  ],
};

async function readLocalPortal(): Promise<PortalConfigResponse | null> {
  try {
    const raw = await fs.readFile(LOCAL_PORTAL_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as PortalConfigResponse;
    if (Array.isArray(parsed.menuItems) && Array.isArray(parsed.newsItems)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

async function writeLocalPortal(config: PortalConfigResponse): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_PORTAL_PATH), { recursive: true });
  await fs.writeFile(LOCAL_PORTAL_PATH, JSON.stringify(config, null, 2), 'utf-8');
}

function sortMenus(items: NavMenuItem[]): NavMenuItem[] {
  return [...items].sort((a, b) => a.order - b.order);
}

export const PortalConfigRepository = {
  async ensureSeeded(): Promise<PortalConfigResponse> {
    if (isMongoReady()) {
      let doc = await PortalConfigModel.findOne({ key: 'default' });
      if (!doc) {
        doc = await PortalConfigModel.create({
          key: 'default',
          menuItems: SEED_PORTAL_CONFIG.menuItems,
          newsItems: SEED_PORTAL_CONFIG.newsItems,
        });
      }
      return {
        menuItems: sortMenus(doc.menuItems || []),
        newsItems: doc.newsItems || [],
      };
    }

    const existing = await readLocalPortal();
    if (existing) {
      return {
        menuItems: sortMenus(existing.menuItems),
        newsItems: existing.newsItems,
      };
    }
    await writeLocalPortal(SEED_PORTAL_CONFIG);
    return {
      menuItems: sortMenus(SEED_PORTAL_CONFIG.menuItems),
      newsItems: SEED_PORTAL_CONFIG.newsItems,
    };
  },

  async getConfig(): Promise<PortalConfigResponse> {
    return await this.ensureSeeded();
  },

  async addMenuItem(input: {
    label: string;
    labelBn?: string;
    slug?: string;
    order?: number;
    isActive?: boolean;
  }): Promise<PortalConfigResponse> {
    const cfg = await this.ensureSeeded();
    const baseSlug = slugify(input.slug || input.label);
    let uniqueSlug = baseSlug;
    if (cfg.menuItems.some((m) => m.slug === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-3)}`;
    }

    const maxOrder = cfg.menuItems.reduce((max, m) => Math.max(max, m.order), 0);
    const nextItem: NavMenuItem = {
      id: `menu-${crypto.randomUUID().slice(0, 8)}`,
      label: input.label,
      labelBn: input.labelBn || '',
      slug: uniqueSlug,
      order: typeof input.order === 'number' ? input.order : maxOrder + 1,
      isActive: input.isActive !== false,
    };

    const nextMenus = sortMenus([...cfg.menuItems, nextItem]);
    return await this.saveMenus(nextMenus);
  },

  async updateMenuItem(
    id: string,
    patch: Partial<Pick<NavMenuItem, 'label' | 'labelBn' | 'order' | 'isActive'>>
  ): Promise<PortalConfigResponse | null> {
    const cfg = await this.ensureSeeded();
    const idx = cfg.menuItems.findIndex((m) => m.id === id);
    if (idx === -1) return null;

    const current = cfg.menuItems[idx];
    const updated: NavMenuItem = {
      ...current,
      label: patch.label !== undefined ? patch.label : current.label,
      labelBn: patch.labelBn !== undefined ? patch.labelBn : current.labelBn,
      order: patch.order !== undefined ? patch.order : current.order,
      isActive: patch.isActive !== undefined ? patch.isActive : current.isActive,
    };

    const nextMenus = cfg.menuItems.map((m) => (m.id === id ? updated : m));
    return await this.saveMenus(sortMenus(nextMenus));
  },

  async deleteMenuItem(id: string): Promise<PortalConfigResponse | null> {
    const cfg = await this.ensureSeeded();
    const filtered = cfg.menuItems.filter((m) => m.id !== id);
    if (filtered.length === cfg.menuItems.length) return null;
    return await this.saveMenus(sortMenus(filtered));
  },

  async saveMenus(menuItems: NavMenuItem[]): Promise<PortalConfigResponse> {
    if (isMongoReady()) {
      const updated = await PortalConfigModel.findOneAndUpdate(
        { key: 'default' },
        { $set: { menuItems } },
        { new: true, upsert: true }
      ).lean();
      return {
        menuItems: sortMenus(updated?.menuItems || menuItems),
        newsItems: updated?.newsItems || [],
      };
    }

    const current = (await readLocalPortal()) || SEED_PORTAL_CONFIG;
    const next: PortalConfigResponse = {
      menuItems: sortMenus(menuItems),
      newsItems: current.newsItems,
    };
    await writeLocalPortal(next);
    return next;
  },

  async addNewsItem(input: {
    title: string;
    titleBn?: string;
    tag?: string;
    linkUrl?: string;
    isActive?: boolean;
  }): Promise<PortalConfigResponse> {
    const cfg = await this.ensureSeeded();
    const nextItem: MarqueeNewsItem = {
      id: `news-${crypto.randomUUID().slice(0, 8)}`,
      title: input.title,
      titleBn: input.titleBn || '',
      tag: input.tag || 'Update',
      linkUrl: input.linkUrl || '',
      isActive: input.isActive !== false,
      createdAt: new Date().toISOString(),
    };

    const nextNews = [nextItem, ...cfg.newsItems];
    return await this.saveNews(nextNews);
  },

  async updateNewsItem(
    id: string,
    patch: Partial<Pick<MarqueeNewsItem, 'title' | 'titleBn' | 'tag' | 'linkUrl' | 'isActive'>>
  ): Promise<PortalConfigResponse | null> {
    const cfg = await this.ensureSeeded();
    const idx = cfg.newsItems.findIndex((n) => n.id === id);
    if (idx === -1) return null;

    const current = cfg.newsItems[idx];
    const updated: MarqueeNewsItem = {
      ...current,
      title: patch.title !== undefined ? patch.title : current.title,
      titleBn: patch.titleBn !== undefined ? patch.titleBn : current.titleBn,
      tag: patch.tag !== undefined ? patch.tag : current.tag,
      linkUrl: patch.linkUrl !== undefined ? patch.linkUrl : current.linkUrl,
      isActive: patch.isActive !== undefined ? patch.isActive : current.isActive,
    };

    const nextNews = cfg.newsItems.map((n) => (n.id === id ? updated : n));
    return await this.saveNews(nextNews);
  },

  async deleteNewsItem(id: string): Promise<PortalConfigResponse | null> {
    const cfg = await this.ensureSeeded();
    const filtered = cfg.newsItems.filter((n) => n.id !== id);
    if (filtered.length === cfg.newsItems.length) return null;
    return await this.saveNews(filtered);
  },

  async saveNews(newsItems: MarqueeNewsItem[]): Promise<PortalConfigResponse> {
    if (isMongoReady()) {
      const updated = await PortalConfigModel.findOneAndUpdate(
        { key: 'default' },
        { $set: { newsItems } },
        { new: true, upsert: true }
      ).lean();
      return {
        menuItems: sortMenus(updated?.menuItems || []),
        newsItems: updated?.newsItems || newsItems,
      };
    }

    const current = (await readLocalPortal()) || SEED_PORTAL_CONFIG;
    const next: PortalConfigResponse = {
      menuItems: sortMenus(current.menuItems),
      newsItems,
    };
    await writeLocalPortal(next);
    return next;
  },
};
