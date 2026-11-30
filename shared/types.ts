export type ThinkerCategory = string;

export type UserRole = 'admin' | 'user';

export type LanguageMode = 'bilingual' | 'en' | 'bn';

export type MonogramMotif =
  | 'dialectic'
  | 'solidarity'
  | 'rationality'
  | 'positivism'
  | 'metropolis'
  | 'double-vision'
  | 'structure'
  | 'ethnography'
  | 'habitus';

export interface BilingualTerm {
  en: string;
  bn: string;
  explanationBn?: string;
}

export interface TopicSectionQuote {
  text: string;
  attribution?: string;
}

export interface TopicSection {
  heading: string;
  headingBn?: string;
  content: string;
  contentBn?: string;
  quote?: TopicSectionQuote;
}

export interface TopicReference {
  label: string;
  citation: string;
}

export interface Topic {
  _id?: string;
  title: string;
  titleBn?: string;
  slug: string;
  subtitle: string;
  subtitleBn?: string;
  category: string;
  summary: string;
  summaryBn?: string;
  keyConcepts: string[];
  keyConceptsBn?: string[];
  keyTerms?: BilingualTerm[];
  sections: TopicSection[];
  references: TopicReference[];
  publishedYear?: string;
  readingMinutes?: number;
  imageUrl?: string;
  imageFileId?: string;
  createdBy?: string;
}

export interface Thinker {
  _id?: string;
  name: string;
  nameBn?: string;
  slug: string;
  lifespan: string;
  nationality: string;
  category: ThinkerCategory;
  tradition: string;
  traditionBn?: string;
  eraLabel: string;
  summary: string;
  summaryBn?: string;
  notableWorks: string[];
  influencedBy: string[];
  keyQuote: string;
  monogramMotif: MonogramMotif;
  imageUrl?: string;
  imageFileId?: string;
  isCustom?: boolean;
  createdBy?: string;
  topics: Topic[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateTopicInput {
  title: string;
  titleBn?: string;
  subtitle?: string;
  subtitleBn?: string;
  category?: string;
  summary: string;
  summaryBn?: string;
  keyConcepts?: string[];
  keyConceptsBn?: string[];
  keyTerms?: BilingualTerm[];
  publishedYear?: string;
  imageUrl?: string;
  imageFileId?: string;
  sections: TopicSection[];
  references?: TopicReference[];
}

export interface CreateThinkerInput {
  name: string;
  nameBn?: string;
  lifespan: string;
  nationality: string;
  category: ThinkerCategory;
  tradition: string;
  traditionBn?: string;
  eraLabel?: string;
  summary: string;
  summaryBn?: string;
  notableWorks?: string[];
  influencedBy?: string[];
  keyQuote?: string;
  monogramMotif?: MonogramMotif;
  imageUrl?: string;
  imageFileId?: string;
  topics: CreateTopicInput[];
}

export interface NavMenuItem {
  id: string;
  label: string;
  labelBn?: string;
  slug: string;
  order: number;
  isActive: boolean;
}

export interface MarqueeNewsItem {
  id: string;
  title: string;
  titleBn?: string;
  tag?: string;
  linkUrl?: string;
  isActive: boolean;
  createdAt?: string;
}

export interface PortalConfigResponse {
  menuItems: NavMenuItem[];
  newsItems: MarqueeNewsItem[];
}

export interface AppNotification {
  id: string;
  title: string;
  titleBn?: string;
  message?: string;
  messageBn?: string;
  tag?: string;
  url: string;
  announceVoice?: boolean;
  createdBy?: string;
  createdAt: string;
}

export interface CreateNotificationInput {
  title: string;
  titleBn?: string;
  message?: string;
  messageBn?: string;
  tag?: string;
  url: string;
  announceVoice?: boolean;
  alsoAddToNews?: boolean;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}

export interface AuthStatusResponse {
  adminClaimed: boolean;
  hasEnvAdminPasscode: boolean;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface ImageKitStatusResponse {
  configured: boolean;
  provider: 'imagekit';
  urlEndpoint?: string;
}

export interface ImageUploadResponse {
  url: string;
  thumbnailUrl?: string;
  fileId: string;
  name: string;
  width?: number;
  height?: number;
}
