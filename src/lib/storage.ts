import fs from 'fs';
import path from 'path';
import { hasDatabaseConfig, query } from './db';
import { Player, Creator, Division, WorkOperation, OrgAchievement } from '@/types';
import { DIVISIONS } from '@/data/divisions';
import { TIMELINE_MILESTONES } from '@/data/timeline';
import { TESTIMONIALS } from '@/data/testimonials';
import { MOTION_ITEMS } from '@/data/motion';
import { MERCH_ITEMS, MerchItem } from '@/data/merch';

export interface AdminApplication {
  id: string;
  name: string;
  email: string;
  handleOrIgn: string;
  type: 'PLAYER' | 'CREATOR';
  divisionOrCategory: string;
  portfolioOrVod: string;
  experience: string;
  status: 'PENDING' | 'SHORTLISTED' | 'TRIAL_INVITED' | 'REJECTED';
  createdAt: string;
}

export interface AdminTransmission {
  id: string;
  name: string;
  email: string;
  category: string;
  message: string;
  status: 'UNREAD' | 'IN_REVIEW' | 'REPLIED' | 'ARCHIVED';
  createdAt: string;
}

export interface CorePillar {
  id: string;
  num: string;
  title: string;
  description: string;
}

export interface SiteSettings {
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  announcementBanner: string;
  founderName?: string;
  founderRole?: string;
  founderBio?: string;
  founderQuote?: string;
  coFounderName?: string;
  coFounderRole?: string;
  coFounderBio?: string;
  coFounderQuote?: string;
  visionStatement?: string;
  missionStatement?: string;
  contactEmail?: string;
  razorpayKeyId?: string;
  razorpayKeySecret?: string;
  orderWhatsApp?: string;
  marqueeItems?: string[];
  corePillars?: CorePillar[];
  timelineEvents?: any[];
  testimonials?: any[];
  motionItems?: any[];
  socialLinks: {
    instagram: string;
    teamInstagram?: string;
    twitter: string;
    youtube: string;
    discord: string;
  };
  quickStats?: {
    nationalTrophies?: string;
    winRate?: string;
    activeAthletes?: string;
    totalReach?: string;
    hqLocation?: string;
  };
}

export interface ShopOrder {
  id: string;
  orderId: string;
  itemId: string;
  itemName: string;
  size?: string;
  quantity?: number;
  customIgn?: string;
  customerName: string;
  phone: string;
  address?: string;
  city?: string;
  pincode?: string;
  totalAmount: number;
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  paymentId?: string;
  createdAt: string;
}

export interface ShopSettings {
  storeStatus: 'COMING_SOON' | 'LIVE';
  dropName: string;
  dropSubtitle: string;
  whatsappMerchDesk: string;
  supportEmail: string;
  upiId: string;
  currency: string;
  freeShippingAbove: number;
  shippingCharge: number;
  bannerAnnouncement: string;
}

const defaultCorePillars: CorePillar[] = [
  { id: '1', num: 'VICTORY', title: 'VICTORY', description: 'Relentless competitive execution across BGMI and Free Fire tournaments.' },
  { id: '2', num: 'CINEMA', title: 'CINEMA', description: 'High-caliber digital craftsmanship, 4K production, and modern liquid glass aesthetics.' },
  { id: '3', num: 'COMMUNITY', title: 'COMMUNITY', description: 'Direct creator collective, collaborative SMP worlds, and an authentic gaming fanbase.' },
];

const defaultSettings: SiteSettings = {
  tagline: 'KYRO FOREVER',
  heroTitle: 'KYRO',
  heroSubtitle: 'ESPORTS',
  heroDescription: "WE DON'T FOLLOW THE META. WE HUNT IT.",
  announcementBanner: '',
  founderName: 'KRRISH SAINI',
  founderRole: 'FOUNDER & OWNER',
  founderBio:
    "Building Rajasthan's premier competitive esports powerhouse. Merging disciplined gameplay with high-end digital lifestyle and dedicated player development.",
  founderQuote:
    'We did not enter esports to participate. We entered to set our own benchmark for South Asian gaming.',
  coFounderName: 'HARSH VARDHAN SAINI',
  coFounderRole: 'CO-FOUNDER',
  coFounderBio:
    'Driving strategic expansion, talent scouting, and high-performance esports operations across South Asia.',
  coFounderQuote:
    'Every match is won long before the players enter the arena. It is won in the discipline, preparation, and mindset we build every single day.',
  visionStatement:
    'To build an authentic, championship-caliber esports franchise from India, competing at the highest levels and redefining digital gaming culture.',
  missionStatement:
    'Uncompromising competitive excellence, passionate talent incubation, and raw cultural swagger across Battlegrounds Mobile India and Free Fire Max.',
  contactEmail: 'kyroesports.gg@gmail.com',
  marqueeItems: [
    'KYRO ESPORTS',
    'KYRO FOREVER',
    'THE PACK',
    'COMPETE',
    'CREATE',
    'CONNECT',
    'JAIPUR RAJASTHAN',
    'CHAMPIONSHIP CULTURE',
  ],
  corePillars: defaultCorePillars,
  timelineEvents: TIMELINE_MILESTONES,
  testimonials: TESTIMONIALS,
  motionItems: MOTION_ITEMS,
  socialLinks: {
    instagram: 'https://instagram.com/kyroesports.hq',
    teamInstagram: 'https://instagram.com/kyroesports.gg',
    twitter: '',
    youtube: '',
    discord: '',
  },
  quickStats: {
    nationalTrophies: '14+',
    winRate: '51.2%',
    activeAthletes: '16',
    totalReach: '1.2M+',
    hqLocation: 'JAIPUR, RAJASTHAN HQ',
  },
};

const defaultShopSettings: ShopSettings = {
  storeStatus: 'COMING_SOON',
  dropName: 'DROP 01',
  dropSubtitle: 'APPAREL & PRO GEAR',
  whatsappMerchDesk: '919876543210',
  supportEmail: 'kyroesports.gg@gmail.com',
  upiId: 'kyroesports@upi',
  currency: 'INR',
  freeShippingAbove: 1999,
  shippingCharge: 99,
  bannerAnnouncement: 'DROP 01 APPAREL & TOURNAMENT GEAR LAUNCHING SOON • EARLY ACCESS NOTIFICATIONS ACTIVE',
};

// ─── JSON File Helper with Mtime Memory Cache ──────────────────
const DATA_DIR = path.join(process.cwd(), 'data_store');
const jsonMemoryCache = new Map<string, { mtimeMs: number; data: unknown }>();
let dataDirVerified = false;

function ensureDataDir() {
  if (dataDirVerified) return;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  dataDirVerified = true;
}

function cloneCached<T>(value: T): T {
  if (Array.isArray(value)) return [...value] as unknown as T;
  if (value && typeof value === 'object') return { ...value };
  return value;
}

function readJsonFile<T>(filename: string, fallback: T): T {
  try {
    ensureDataDir();
    const filePath = path.join(DATA_DIR, filename);
    const stat = fs.statSync(filePath);
    const cached = jsonMemoryCache.get(filename);
    if (cached && cached.mtimeMs === stat.mtimeMs) {
      return cloneCached(cached.data as T);
    }

    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw) as T;
    jsonMemoryCache.set(filename, { mtimeMs: stat.mtimeMs, data: parsed });
    return cloneCached(parsed);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') {
      writeJsonFile(filename, fallback);
      return cloneCached(fallback);
    }
    console.error(`Error reading ${filename}:`, err);
    return cloneCached(fallback);
  }
}

function writeJsonFile<T>(filename: string, data: T): void {
  try {
    ensureDataDir();
    const filePath = path.join(DATA_DIR, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    const stat = fs.statSync(filePath);
    jsonMemoryCache.set(filename, { mtimeMs: stat.mtimeMs, data: cloneCached(data) });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    // Serverless platforms like Vercel mount the project filesystem read-only.
    if (code === 'EROFS' || code === 'EACCES' || code === 'EPERM') {
      return;
    }
    console.error(`Error writing ${filename}:`, err);
  }
}

// ─── PostgreSQL Schema Initialization & Helpers ────────────────
let schemaPromise: Promise<void> | null = null;

async function initializeSchema(): Promise<void> {
  await query(`
    CREATE TABLE IF NOT EXISTS kyro_settings (
      id VARCHAR(50) PRIMARY KEY,
      tagline TEXT,
      hero_title TEXT,
      hero_subtitle TEXT,
      hero_description TEXT,
      announcement_banner TEXT,
      founder_name TEXT,
      founder_role TEXT,
      founder_bio TEXT,
      founder_quote TEXT,
      co_founder_name TEXT,
      co_founder_role TEXT,
      co_founder_bio TEXT,
      co_founder_quote TEXT,
      vision_statement TEXT,
      mission_statement TEXT,
      contact_email TEXT,
      razorpay_key_id TEXT,
      razorpay_key_secret TEXT,
      order_whatsapp TEXT,
      marquee_items JSONB,
      core_pillars JSONB,
      timeline_events JSONB,
      testimonials JSONB,
      motion_items JSONB,
      social_links JSONB,
      quick_stats JSONB,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    ALTER TABLE kyro_settings ADD COLUMN IF NOT EXISTS co_founder_name TEXT;
    ALTER TABLE kyro_settings ADD COLUMN IF NOT EXISTS co_founder_role TEXT;
    ALTER TABLE kyro_settings ADD COLUMN IF NOT EXISTS co_founder_bio TEXT;
    ALTER TABLE kyro_settings ADD COLUMN IF NOT EXISTS co_founder_quote TEXT;
    ALTER TABLE kyro_settings ADD COLUMN IF NOT EXISTS razorpay_key_id TEXT;
    ALTER TABLE kyro_settings ADD COLUMN IF NOT EXISTS razorpay_key_secret TEXT;
    ALTER TABLE kyro_settings ADD COLUMN IF NOT EXISTS order_whatsapp TEXT;

    CREATE TABLE IF NOT EXISTS kyro_players (
      id VARCHAR(100) PRIMARY KEY,
      ign VARCHAR(100) NOT NULL,
      full_name VARCHAR(150) NOT NULL,
      name TEXT,
      role VARCHAR(100) NOT NULL,
      lineup TEXT,
      division VARCHAR(50) NOT NULL,
      division_name VARCHAR(100) NOT NULL,
      stats JSONB DEFAULT '{}'::jsonb,
      status VARCHAR(50) DEFAULT 'ACTIVE',
      image TEXT DEFAULT '',
      device TEXT DEFAULT '',
      sensitivity TEXT DEFAULT '',
      origin TEXT DEFAULT '',
      signature_weapon TEXT DEFAULT '',
      achievements JSONB DEFAULT '[]'::jsonb,
      socials JSONB DEFAULT '{}'::jsonb,
      journey TEXT DEFAULT '',
      quote TEXT DEFAULT '',
      milestones JSONB DEFAULT '[]'::jsonb,
      gear JSONB DEFAULT '{}'::jsonb,
      bio TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    ALTER TABLE kyro_players ADD COLUMN IF NOT EXISTS name TEXT;
    ALTER TABLE kyro_players ADD COLUMN IF NOT EXISTS lineup TEXT;
    ALTER TABLE kyro_players ADD COLUMN IF NOT EXISTS sensitivity TEXT;

    CREATE TABLE IF NOT EXISTS kyro_creators (
      id VARCHAR(100) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      handle VARCHAR(100) NOT NULL,
      role VARCHAR(100) DEFAULT 'CREATOR',
      category VARCHAR(100) NOT NULL,
      subscribers TEXT,
      views TEXT,
      platform TEXT,
      avatar TEXT DEFAULT '',
      banner TEXT DEFAULT '',
      bio TEXT DEFAULT '',
      featured_video TEXT DEFAULT '',
      recent_drops JSONB DEFAULT '[]'::jsonb,
      metrics JSONB DEFAULT '{}'::jsonb,
      platforms JSONB DEFAULT '{}'::jsonb,
      highlights JSONB DEFAULT '[]'::jsonb,
      socials JSONB DEFAULT '{}'::jsonb,
      status VARCHAR(50) DEFAULT 'ACTIVE',
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    ALTER TABLE kyro_creators ADD COLUMN IF NOT EXISTS subscribers TEXT;
    ALTER TABLE kyro_creators ADD COLUMN IF NOT EXISTS views TEXT;
    ALTER TABLE kyro_creators ADD COLUMN IF NOT EXISTS platform TEXT;
    ALTER TABLE kyro_creators ADD COLUMN IF NOT EXISTS bio TEXT;
    ALTER TABLE kyro_creators ADD COLUMN IF NOT EXISTS featured_video TEXT;
    ALTER TABLE kyro_creators ADD COLUMN IF NOT EXISTS recent_drops JSONB DEFAULT '[]'::jsonb;
    ALTER TABLE kyro_creators ADD COLUMN IF NOT EXISTS socials JSONB DEFAULT '{}'::jsonb;

    CREATE TABLE IF NOT EXISTS kyro_divisions (
      id VARCHAR(50) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      game_title VARCHAR(100) NOT NULL,
      status VARCHAR(50) DEFAULT 'TRIALS ACTIVE',
      tier VARCHAR(100) DEFAULT 'PRO CIRCUIT',
      win_rate VARCHAR(50) DEFAULT '0%',
      ranking VARCHAR(100) DEFAULT '',
      trophies INTEGER DEFAULT 0,
      description TEXT DEFAULT '',
      banner_image TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS kyro_works (
      id VARCHAR(100) PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      category VARCHAR(100) NOT NULL,
      year VARCHAR(50) NOT NULL,
      client TEXT DEFAULT '',
      aspect_ratio TEXT DEFAULT '16/10',
      description TEXT DEFAULT '',
      deliverables JSONB DEFAULT '[]'::jsonb,
      tags JSONB DEFAULT '[]'::jsonb,
      metric VARCHAR(100) DEFAULT '',
      image TEXT DEFAULT '',
      featured BOOLEAN DEFAULT true,
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    ALTER TABLE kyro_works ADD COLUMN IF NOT EXISTS client TEXT DEFAULT '';
    ALTER TABLE kyro_works ADD COLUMN IF NOT EXISTS aspect_ratio TEXT DEFAULT '16/10';
    ALTER TABLE kyro_works ADD COLUMN IF NOT EXISTS deliverables JSONB DEFAULT '[]'::jsonb;
    ALTER TABLE kyro_works ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT true;

    CREATE TABLE IF NOT EXISTS kyro_applications (
      id VARCHAR(100) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(150) NOT NULL,
      handle_or_ign VARCHAR(100) NOT NULL,
      type VARCHAR(50) NOT NULL,
      division_or_category VARCHAR(100) DEFAULT 'BGMI',
      portfolio_or_vod TEXT DEFAULT '',
      experience TEXT DEFAULT '',
      status VARCHAR(50) DEFAULT 'PENDING',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS kyro_transmissions (
      id VARCHAR(100) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(150) NOT NULL,
      category VARCHAR(100) DEFAULT 'SPONSORSHIP',
      message TEXT NOT NULL,
      status VARCHAR(50) DEFAULT 'UNREAD',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS kyro_achievements (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      tournament TEXT NOT NULL,
      placement TEXT DEFAULT '',
      division TEXT DEFAULT '',
      game TEXT DEFAULT '',
      year TEXT DEFAULT '',
      prize TEXT DEFAULT '',
      stats TEXT DEFAULT '',
      badge TEXT DEFAULT '',
      description TEXT DEFAULT '',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS kyro_shop_products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      original_price INTEGER,
      tag TEXT DEFAULT '',
      description TEXT DEFAULT '',
      features JSONB DEFAULT '[]'::jsonb,
      sizes JSONB DEFAULT '[]'::jsonb,
      in_stock BOOLEAN DEFAULT true,
      is_customizable BOOLEAN DEFAULT false,
      image TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS kyro_shop_orders (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      item_id TEXT DEFAULT '',
      item_name TEXT NOT NULL,
      size TEXT DEFAULT '',
      quantity INTEGER DEFAULT 1,
      custom_ign TEXT DEFAULT '',
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT DEFAULT '',
      city TEXT DEFAULT '',
      pincode TEXT DEFAULT '',
      total_amount INTEGER DEFAULT 0,
      status TEXT DEFAULT 'PENDING',
      payment_id TEXT DEFAULT '',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS kyro_shop_settings (
      id TEXT PRIMARY KEY,
      store_status TEXT DEFAULT 'COMING_SOON',
      drop_name TEXT DEFAULT 'DROP 01',
      drop_subtitle TEXT DEFAULT 'APPAREL & PRO GEAR',
      whatsapp_merch_desk TEXT DEFAULT '',
      support_email TEXT DEFAULT '',
      upi_id TEXT DEFAULT '',
      currency TEXT DEFAULT 'INR',
      free_shipping_above INTEGER DEFAULT 1999,
      shipping_charge INTEGER DEFAULT 99,
      banner_announcement TEXT DEFAULT '',
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

async function ensureSchema(): Promise<void> {
  if (!hasDatabaseConfig()) return;
  if (!schemaPromise) {
    schemaPromise = initializeSchema().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}

async function runDbRead<T>(dbFn: () => Promise<T>, jsonFallback: () => T): Promise<T> {
  if (!hasDatabaseConfig()) return jsonFallback();
  try {
    await ensureSchema();
    return await dbFn();
  } catch (err) {
    console.warn('Database read failed, falling back to JSON store:', (err as Error).message);
    return jsonFallback();
  }
}

function parseJsonField<T>(val: unknown, fallback: T): T {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'string') {
    try {
      return JSON.parse(val) as T;
    } catch {
      return fallback;
    }
  }
  return val as T;
}

function mapSettingsRow(row: Record<string, any>): SiteSettings {
  return {
    ...defaultSettings,
    tagline: row.tagline ?? defaultSettings.tagline,
    heroTitle: row.hero_title ?? defaultSettings.heroTitle,
    heroSubtitle: row.hero_subtitle ?? defaultSettings.heroSubtitle,
    heroDescription: row.hero_description ?? defaultSettings.heroDescription,
    announcementBanner: row.announcement_banner ?? defaultSettings.announcementBanner,
    founderName: row.founder_name ?? defaultSettings.founderName,
    founderRole: row.founder_role ?? defaultSettings.founderRole,
    founderBio: row.founder_bio ?? defaultSettings.founderBio,
    founderQuote: row.founder_quote ?? defaultSettings.founderQuote,
    coFounderName: row.co_founder_name ?? defaultSettings.coFounderName,
    coFounderRole: row.co_founder_role ?? defaultSettings.coFounderRole,
    coFounderBio: row.co_founder_bio ?? defaultSettings.coFounderBio,
    coFounderQuote: row.co_founder_quote ?? defaultSettings.coFounderQuote,
    visionStatement: row.vision_statement ?? defaultSettings.visionStatement,
    missionStatement: row.mission_statement ?? defaultSettings.missionStatement,
    contactEmail: row.contact_email ?? defaultSettings.contactEmail,
    razorpayKeyId: row.razorpay_key_id ?? undefined,
    razorpayKeySecret: row.razorpay_key_secret ?? undefined,
    orderWhatsApp: row.order_whatsapp ?? undefined,
    marqueeItems: parseJsonField(row.marquee_items, defaultSettings.marqueeItems),
    corePillars: parseJsonField(row.core_pillars, defaultSettings.corePillars),
    timelineEvents: parseJsonField(row.timeline_events, defaultSettings.timelineEvents),
    testimonials: parseJsonField(row.testimonials, defaultSettings.testimonials),
    motionItems: parseJsonField(row.motion_items, defaultSettings.motionItems),
    socialLinks: {
      ...defaultSettings.socialLinks,
      ...parseJsonField(row.social_links, defaultSettings.socialLinks),
    },
    quickStats: {
      ...defaultSettings.quickStats,
      ...parseJsonField(row.quick_stats, defaultSettings.quickStats || {}),
    },
  };
}

function mapPlayerRow(row: Record<string, any>): Player {
  return {
    id: row.id,
    ign: row.ign,
    fullName: row.full_name,
    ...(row.name ? { name: row.name } : {}),
    role: row.role,
    ...(row.lineup ? { lineup: row.lineup } : {}),
    division: row.division,
    divisionName: row.division_name,
    stats: parseJsonField(row.stats, { kd: 0, matches: 0, winRate: '0%' }),
    status: row.status || 'ACTIVE',
    image: row.image || '',
    device: row.device || '',
    ...(row.sensitivity ? { sensitivity: row.sensitivity } : {}),
    origin: row.origin || '',
    signatureWeapon: row.signature_weapon || '',
    achievements: parseJsonField(row.achievements, []),
    socials: parseJsonField(row.socials, {}),
    ...(row.journey ? { journey: row.journey } : {}),
    ...(row.quote ? { quote: row.quote } : {}),
    ...(row.milestones ? { milestones: parseJsonField(row.milestones, []) } : {}),
    ...(row.gear ? { gear: parseJsonField(row.gear, {}) } : {}),
    ...(row.bio ? { bio: row.bio } : {}),
  };
}

function mapCreatorRow(row: Record<string, any>): Creator {
  return {
    id: row.id,
    name: row.name,
    handle: row.handle,
    role: row.role || 'CREATOR',
    category: row.category,
    subscribers: row.subscribers || '100K+',
    views: row.views || '10M+',
    platform: row.platform || 'YOUTUBE',
    avatar: row.avatar || '',
    banner: row.banner || '',
    ...(row.bio ? { bio: row.bio } : {}),
    ...(row.featured_video ? { featuredVideo: row.featured_video } : {}),
    recentDrops: parseJsonField(row.recent_drops, []),
    metrics: parseJsonField(row.metrics, {}),
    platforms: parseJsonField(row.platforms, {}),
    highlights: parseJsonField(row.highlights, []),
    socials: parseJsonField(row.socials, {}),
    status: row.status || 'ACTIVE',
  };
}

function mapDivisionRow(row: Record<string, any>): Division {
  return {
    id: row.id,
    name: row.name,
    gameTitle: row.game_title,
    status: row.status || 'TRIALS ACTIVE',
    tier: row.tier || 'PRO CIRCUIT',
    winRate: row.win_rate || '0%',
    ranking: row.ranking || '',
    trophies: Number(row.trophies ?? 0),
    description: row.description || '',
    bannerImage: row.banner_image || '',
    players: [],
  };
}

function mapWorkRow(row: Record<string, any>): WorkOperation {
  const deliverables = parseJsonField<string[]>(row.deliverables, []);
  const tags = parseJsonField<string[]>(row.tags, deliverables);
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    aspectRatio: row.aspect_ratio || '16/10',
    year: row.year,
    ...(row.client ? { client: row.client } : {}),
    description: row.description || '',
    deliverables: deliverables.length > 0 ? deliverables : tags,
    tags: tags.length > 0 ? tags : deliverables,
    ...(row.metric ? { metric: row.metric } : {}),
    image: row.image || '',
    featured: row.featured ?? true,
  };
}

function mapApplicationRow(row: Record<string, any>): AdminApplication {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    handleOrIgn: row.handle_or_ign,
    type: row.type,
    divisionOrCategory: row.division_or_category,
    portfolioOrVod: row.portfolio_or_vod || '',
    experience: row.experience || '',
    status: row.status || 'PENDING',
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
  };
}

function mapTransmissionRow(row: Record<string, any>): AdminTransmission {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    category: row.category || 'SPONSORSHIP',
    message: row.message,
    status: row.status || 'UNREAD',
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
  };
}

function mapAchievementRow(row: Record<string, any>): OrgAchievement {
  return {
    id: row.id,
    title: row.title,
    tournament: row.tournament,
    placement: row.placement || '',
    ...(row.division ? { division: row.division } : {}),
    ...(row.game ? { game: row.game } : {}),
    year: row.year || '',
    ...(row.prize ? { prize: row.prize } : {}),
    ...(row.stats ? { stats: row.stats } : {}),
    ...(row.badge ? { badge: row.badge } : {}),
    description: row.description || '',
    created_at: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
  };
}

function mapShopProductRow(row: Record<string, any>): MerchItem {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    ...(row.original_price != null ? { originalPrice: Number(row.original_price) } : {}),
    ...(row.tag ? { tag: row.tag } : {}),
    description: row.description || '',
    features: parseJsonField(row.features, []),
    sizes: parseJsonField(row.sizes, []),
    inStock: Boolean(row.in_stock),
    isCustomizable: Boolean(row.is_customizable),
    image: row.image || '',
  };
}

function mapShopOrderRow(row: Record<string, any>): ShopOrder {
  return {
    id: row.id,
    orderId: row.order_id,
    itemId: row.item_id || '',
    itemName: row.item_name,
    size: row.size || '',
    quantity: Number(row.quantity ?? 1),
    customIgn: row.custom_ign || '',
    customerName: row.customer_name,
    phone: row.phone,
    address: row.address || '',
    city: row.city || '',
    pincode: row.pincode || '',
    totalAmount: Number(row.total_amount ?? 0),
    status: row.status || 'PENDING',
    paymentId: row.payment_id || '',
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
  };
}

function mapShopSettingsRow(row: Record<string, any>): ShopSettings {
  return {
    ...defaultShopSettings,
    storeStatus: row.store_status || defaultShopSettings.storeStatus,
    dropName: row.drop_name ?? defaultShopSettings.dropName,
    dropSubtitle: row.drop_subtitle ?? defaultShopSettings.dropSubtitle,
    whatsappMerchDesk: row.whatsapp_merch_desk ?? defaultShopSettings.whatsappMerchDesk,
    supportEmail: row.support_email ?? defaultShopSettings.supportEmail,
    upiId: row.upi_id ?? defaultShopSettings.upiId,
    currency: row.currency ?? defaultShopSettings.currency,
    freeShippingAbove: Number(row.free_shipping_above ?? defaultShopSettings.freeShippingAbove),
    shippingCharge: Number(row.shipping_charge ?? defaultShopSettings.shippingCharge),
    bannerAnnouncement: row.banner_announcement ?? defaultShopSettings.bannerAnnouncement,
  };
}

async function upsertSettingsRow(merged: SiteSettings): Promise<void> {
  await query(
    `
    INSERT INTO kyro_settings (
      id, tagline, hero_title, hero_subtitle, hero_description,
      announcement_banner, founder_name, founder_role, founder_bio,
      founder_quote, co_founder_name, co_founder_role, co_founder_bio,
      co_founder_quote, vision_statement, mission_statement, contact_email,
      razorpay_key_id, razorpay_key_secret, order_whatsapp,
      marquee_items, core_pillars, timeline_events, testimonials, motion_items,
      social_links, quick_stats, updated_at
    )
    VALUES (
      $1, $2, $3, $4, $5,
      $6, $7, $8, $9,
      $10, $11, $12, $13,
      $14, $15, $16, $17,
      $18, $19, $20,
      $21, $22, $23, $24, $25,
      $26, $27, NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
      tagline = EXCLUDED.tagline,
      hero_title = EXCLUDED.hero_title,
      hero_subtitle = EXCLUDED.hero_subtitle,
      hero_description = EXCLUDED.hero_description,
      announcement_banner = EXCLUDED.announcement_banner,
      founder_name = EXCLUDED.founder_name,
      founder_role = EXCLUDED.founder_role,
      founder_bio = EXCLUDED.founder_bio,
      founder_quote = EXCLUDED.founder_quote,
      co_founder_name = EXCLUDED.co_founder_name,
      co_founder_role = EXCLUDED.co_founder_role,
      co_founder_bio = EXCLUDED.co_founder_bio,
      co_founder_quote = EXCLUDED.co_founder_quote,
      vision_statement = EXCLUDED.vision_statement,
      mission_statement = EXCLUDED.mission_statement,
      contact_email = EXCLUDED.contact_email,
      razorpay_key_id = EXCLUDED.razorpay_key_id,
      razorpay_key_secret = EXCLUDED.razorpay_key_secret,
      order_whatsapp = EXCLUDED.order_whatsapp,
      marquee_items = EXCLUDED.marquee_items,
      core_pillars = EXCLUDED.core_pillars,
      timeline_events = EXCLUDED.timeline_events,
      testimonials = EXCLUDED.testimonials,
      motion_items = EXCLUDED.motion_items,
      social_links = EXCLUDED.social_links,
      quick_stats = EXCLUDED.quick_stats,
      updated_at = NOW();
    `,
    [
      'main',
      merged.tagline,
      merged.heroTitle,
      merged.heroSubtitle,
      merged.heroDescription,
      merged.announcementBanner,
      merged.founderName || '',
      merged.founderRole || '',
      merged.founderBio || '',
      merged.founderQuote || '',
      merged.coFounderName || '',
      merged.coFounderRole || '',
      merged.coFounderBio || '',
      merged.coFounderQuote || '',
      merged.visionStatement || '',
      merged.missionStatement || '',
      merged.contactEmail || 'kyroesports.gg@gmail.com',
      merged.razorpayKeyId || null,
      merged.razorpayKeySecret || null,
      merged.orderWhatsApp || null,
      JSON.stringify(merged.marqueeItems || defaultSettings.marqueeItems),
      JSON.stringify(merged.corePillars || defaultSettings.corePillars),
      JSON.stringify(merged.timelineEvents || defaultSettings.timelineEvents),
      JSON.stringify(merged.testimonials || defaultSettings.testimonials),
      JSON.stringify(merged.motionItems || defaultSettings.motionItems),
      JSON.stringify(merged.socialLinks || defaultSettings.socialLinks),
      JSON.stringify(merged.quickStats || defaultSettings.quickStats),
    ]
  );
}

async function upsertShopSettingsRow(updated: ShopSettings): Promise<void> {
  await query(
    `
    INSERT INTO kyro_shop_settings (
      id, store_status, drop_name, drop_subtitle, whatsapp_merch_desk,
      support_email, upi_id, currency, free_shipping_above, shipping_charge,
      banner_announcement, updated_at
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW())
    ON CONFLICT (id) DO UPDATE SET
      store_status = EXCLUDED.store_status,
      drop_name = EXCLUDED.drop_name,
      drop_subtitle = EXCLUDED.drop_subtitle,
      whatsapp_merch_desk = EXCLUDED.whatsapp_merch_desk,
      support_email = EXCLUDED.support_email,
      upi_id = EXCLUDED.upi_id,
      currency = EXCLUDED.currency,
      free_shipping_above = EXCLUDED.free_shipping_above,
      shipping_charge = EXCLUDED.shipping_charge,
      banner_announcement = EXCLUDED.banner_announcement,
      updated_at = NOW();
    `,
    [
      'main',
      updated.storeStatus,
      updated.dropName,
      updated.dropSubtitle,
      updated.whatsappMerchDesk,
      updated.supportEmail,
      updated.upiId,
      updated.currency,
      updated.freeShippingAbove,
      updated.shippingCharge,
      updated.bannerAnnouncement,
    ]
  );
}

async function upsertDivisionRow(div: Division, sortOrder = 0): Promise<void> {
  await query(
    `
    INSERT INTO kyro_divisions (
      id, name, game_title, status, tier, win_rate, ranking,
      trophies, description, banner_image, sort_order, updated_at
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW())
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name,
      game_title = EXCLUDED.game_title,
      status = EXCLUDED.status,
      tier = EXCLUDED.tier,
      win_rate = EXCLUDED.win_rate,
      ranking = EXCLUDED.ranking,
      trophies = EXCLUDED.trophies,
      description = EXCLUDED.description,
      banner_image = EXCLUDED.banner_image,
      updated_at = NOW();
    `,
    [
      div.id,
      div.name,
      div.gameTitle,
      div.status,
      div.tier,
      div.winRate,
      div.ranking,
      Number(div.trophies ?? 0),
      div.description || '',
      div.bannerImage || '',
      sortOrder,
    ]
  );
}

function belongsToDivision(playerDivision: string, divisionId: string): boolean {
  if (divisionId === 'bgmi') {
    return (
      playerDivision === 'bgmi' ||
      playerDivision === 'bgmi-boys' ||
      playerDivision === 'bgmi-girls' ||
      playerDivision === 'boys' ||
      playerDivision === 'girls'
    );
  }
  if (divisionId === 'freefire') {
    return (
      playerDivision === 'freefire' ||
      playerDivision === 'ff-boys' ||
      playerDivision === 'ff-girls'
    );
  }
  return playerDivision === divisionId;
}

// ==========================================
// SITE SETTINGS
// ==========================================
export async function getSettings(): Promise<SiteSettings> {
  return runDbRead(
    async () => {
      const res = await query('SELECT * FROM kyro_settings WHERE id = $1 LIMIT 1', ['main']);
      if (res.rows.length > 0) {
        return mapSettingsRow(res.rows[0]);
      }
      const seeded = {
        ...defaultSettings,
        ...readJsonFile<SiteSettings>('settings.json', defaultSettings),
      };
      await upsertSettingsRow(seeded);
      return seeded;
    },
    () => ({ ...defaultSettings, ...readJsonFile<SiteSettings>('settings.json', defaultSettings) })
  );
}

export async function updateSettings(updates: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await getSettings();
  const merged: SiteSettings = {
    ...current,
    ...updates,
    socialLinks: {
      ...current.socialLinks,
      ...(updates.socialLinks || {}),
    },
    quickStats: {
      ...current.quickStats,
      ...(updates.quickStats || {}),
    },
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await upsertSettingsRow(merged);
  }

  writeJsonFile('settings.json', merged);
  return merged;
}

// ==========================================
// PLAYERS
// ==========================================
export async function getPlayers(): Promise<Player[]> {
  return runDbRead(
    async () => {
      const res = await query(
        'SELECT * FROM kyro_players ORDER BY sort_order ASC, created_at DESC'
      );
      return res.rows.map(mapPlayerRow);
    },
    () => readJsonFile<Player[]>('players.json', [])
  );
}

export async function savePlayer(player: Omit<Player, 'id'>): Promise<Player> {
  const newId = `player-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const newPlayer: Player = {
    ...player,
    id: newId,
    image: player.image || '',
    stats: player.stats || { kd: 0, matches: 0, winRate: '0%' },
    achievements: player.achievements || [],
    socials: player.socials || {},
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      INSERT INTO kyro_players (
        id, ign, full_name, name, role, lineup, division, division_name,
        stats, status, image, device, sensitivity, origin, signature_weapon,
        achievements, socials, sort_order, journey, quote, milestones, gear, bio
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10, $11, $12, $13, $14, $15,
        $16, $17, -1, $18, $19, $20, $21, $22
      )
      `,
      [
        newPlayer.id,
        newPlayer.ign,
        newPlayer.fullName,
        newPlayer.name || null,
        newPlayer.role,
        newPlayer.lineup || null,
        newPlayer.division,
        newPlayer.divisionName,
        JSON.stringify(newPlayer.stats || {}),
        newPlayer.status || 'ACTIVE',
        newPlayer.image || '',
        newPlayer.device || '',
        newPlayer.sensitivity || '',
        newPlayer.origin || '',
        newPlayer.signatureWeapon || '',
        JSON.stringify(newPlayer.achievements || []),
        JSON.stringify(newPlayer.socials || {}),
        newPlayer.journey || '',
        newPlayer.quote || '',
        JSON.stringify(newPlayer.milestones || []),
        JSON.stringify(newPlayer.gear || {}),
        newPlayer.bio || '',
      ]
    );
  }

  const current = readJsonFile<Player[]>('players.json', []);
  current.unshift(newPlayer);
  writeJsonFile('players.json', current);

  return newPlayer;
}

export async function updatePlayer(id: string, updates: Partial<Player>): Promise<boolean> {
  const current = await getPlayers();
  const index = current.findIndex((p) => p.id === id);
  if (index === -1) return false;

  const updated: Player = { ...current[index], ...updates, id };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      UPDATE kyro_players SET
        ign = $2,
        full_name = $3,
        name = $4,
        role = $5,
        lineup = $6,
        division = $7,
        division_name = $8,
        stats = $9,
        status = $10,
        image = $11,
        device = $12,
        sensitivity = $13,
        origin = $14,
        signature_weapon = $15,
        achievements = $16,
        socials = $17,
        journey = $18,
        quote = $19,
        milestones = $20,
        gear = $21,
        bio = $22,
        updated_at = NOW()
      WHERE id = $1
      `,
      [
        updated.id,
        updated.ign,
        updated.fullName,
        updated.name || null,
        updated.role,
        updated.lineup || null,
        updated.division,
        updated.divisionName,
        JSON.stringify(updated.stats || {}),
        updated.status || 'ACTIVE',
        updated.image || '',
        updated.device || '',
        updated.sensitivity || '',
        updated.origin || '',
        updated.signatureWeapon || '',
        JSON.stringify(updated.achievements || []),
        JSON.stringify(updated.socials || {}),
        updated.journey || '',
        updated.quote || '',
        JSON.stringify(updated.milestones || []),
        JSON.stringify(updated.gear || {}),
        updated.bio || '',
      ]
    );
  }

  current[index] = updated;
  writeJsonFile('players.json', current);
  return true;
}

export async function deletePlayer(id: string): Promise<boolean> {
  let deleted = true;
  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query('DELETE FROM kyro_players WHERE id = $1 RETURNING id', [id]);
    deleted = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<Player[]>('players.json', []);
  const filtered = current.filter((p) => p.id !== id);
  writeJsonFile('players.json', filtered);
  return deleted;
}

// ==========================================
// CREATORS
// ==========================================
export async function getCreators(): Promise<Creator[]> {
  return runDbRead(
    async () => {
      const res = await query(
        'SELECT * FROM kyro_creators ORDER BY sort_order ASC, created_at DESC'
      );
      return res.rows.map(mapCreatorRow);
    },
    () => readJsonFile<Creator[]>('creators.json', [])
  );
}

export async function saveCreator(creator: Omit<Creator, 'id'>): Promise<Creator> {
  const newId = `creator-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const newCreator: Creator = {
    ...creator,
    id: newId,
    avatar: creator.avatar || '',
    banner: creator.banner || '',
    subscribers: creator.subscribers || '100K+',
    views: creator.views || '10M+',
    platform: creator.platform || 'YOUTUBE',
    recentDrops: creator.recentDrops || [],
    metrics: creator.metrics || {},
    platforms: creator.platforms || {},
    highlights: creator.highlights || [],
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      INSERT INTO kyro_creators (
        id, name, handle, role, category, subscribers, views, platform,
        avatar, banner, bio, featured_video, recent_drops,
        metrics, platforms, highlights, socials, status, sort_order
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, -1)
      `,
      [
        newCreator.id,
        newCreator.name,
        newCreator.handle,
        newCreator.role || 'CREATOR',
        newCreator.category,
        newCreator.subscribers || '100K+',
        newCreator.views || '10M+',
        newCreator.platform || 'YOUTUBE',
        newCreator.avatar || '',
        newCreator.banner || '',
        newCreator.bio || '',
        newCreator.featuredVideo || '',
        JSON.stringify(newCreator.recentDrops || []),
        JSON.stringify(newCreator.metrics || {}),
        JSON.stringify(newCreator.platforms || {}),
        JSON.stringify(newCreator.highlights || []),
        JSON.stringify(newCreator.socials || {}),
        newCreator.status || 'ACTIVE',
      ]
    );
  }

  const current = readJsonFile<Creator[]>('creators.json', []);
  current.unshift(newCreator);
  writeJsonFile('creators.json', current);

  return newCreator;
}

export async function updateCreator(id: string, updates: Partial<Creator>): Promise<boolean> {
  const current = await getCreators();
  const index = current.findIndex((c) => c.id === id);
  if (index === -1) return false;

  const updated: Creator = { ...current[index], ...updates, id };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      UPDATE kyro_creators SET
        name = $2,
        handle = $3,
        role = $4,
        category = $5,
        subscribers = $6,
        views = $7,
        platform = $8,
        avatar = $9,
        banner = $10,
        bio = $11,
        featured_video = $12,
        recent_drops = $13,
        metrics = $14,
        platforms = $15,
        highlights = $16,
        socials = $17,
        status = $18,
        updated_at = NOW()
      WHERE id = $1
      `,
      [
        updated.id,
        updated.name,
        updated.handle,
        updated.role || 'CREATOR',
        updated.category,
        updated.subscribers || '100K+',
        updated.views || '10M+',
        updated.platform || 'YOUTUBE',
        updated.avatar || '',
        updated.banner || '',
        updated.bio || '',
        updated.featuredVideo || '',
        JSON.stringify(updated.recentDrops || []),
        JSON.stringify(updated.metrics || {}),
        JSON.stringify(updated.platforms || {}),
        JSON.stringify(updated.highlights || []),
        JSON.stringify(updated.socials || {}),
        updated.status || 'ACTIVE',
      ]
    );
  }

  current[index] = updated;
  writeJsonFile('creators.json', current);
  return true;
}

export async function deleteCreator(id: string): Promise<boolean> {
  let deleted = true;
  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query('DELETE FROM kyro_creators WHERE id = $1 RETURNING id', [id]);
    deleted = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<Creator[]>('creators.json', []);
  const filtered = current.filter((c) => c.id !== id);
  writeJsonFile('creators.json', filtered);
  return deleted;
}

// ==========================================
// DIVISIONS
// ==========================================
export async function getDivisions(): Promise<Division[]> {
  const base = await runDbRead(
    async () => {
      const res = await query('SELECT * FROM kyro_divisions ORDER BY sort_order ASC, id ASC');
      if (res.rows.length > 0) {
        return res.rows.map(mapDivisionRow);
      }
      const fallbackDivs = readJsonFile<Division[]>('divisions.json', DIVISIONS);
      for (let i = 0; i < fallbackDivs.length; i++) {
        await upsertDivisionRow(fallbackDivs[i], i);
      }
      return fallbackDivs;
    },
    () => readJsonFile<Division[]>('divisions.json', DIVISIONS)
  );

  const players = await getPlayers();
  return base.map((div) => ({
    ...div,
    players: players.filter((p) => belongsToDivision(p.division, div.id)),
  }));
}

export async function updateDivision(id: string, updates: Partial<Division>): Promise<boolean> {
  const divisions = await getDivisions();
  const index = divisions.findIndex((d) => d.id === id);
  if (index === -1) return false;

  const updated: Division = { ...divisions[index], ...updates, id: divisions[index].id };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await upsertDivisionRow(updated, index);
  }

  const fileList = readJsonFile<Division[]>('divisions.json', DIVISIONS);
  const fileIndex = fileList.findIndex((d) => d.id === id);
  if (fileIndex !== -1) {
    fileList[fileIndex] = updated;
    writeJsonFile('divisions.json', fileList);
  }
  return true;
}

// ==========================================
// WORKS / OPERATIONS
// ==========================================
export async function getWorks(): Promise<WorkOperation[]> {
  return runDbRead(
    async () => {
      const res = await query('SELECT * FROM kyro_works ORDER BY sort_order ASC, created_at DESC');
      return res.rows.map(mapWorkRow);
    },
    () => readJsonFile<WorkOperation[]>('works.json', [])
  );
}

export async function saveWork(work: Omit<WorkOperation, 'id'>): Promise<WorkOperation> {
  const newId = `op-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const newWork: WorkOperation = {
    ...work,
    id: newId,
    image: work.image || '',
    deliverables: work.deliverables || work.tags || [],
    tags: work.tags || work.deliverables || [],
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      INSERT INTO kyro_works (
        id, title, category, year, client, aspect_ratio, description,
        deliverables, tags, metric, image, featured, sort_order
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, -1)
      `,
      [
        newWork.id,
        newWork.title,
        newWork.category,
        newWork.year,
        newWork.client || '',
        newWork.aspectRatio || '16/10',
        newWork.description || '',
        JSON.stringify(newWork.deliverables || []),
        JSON.stringify(newWork.tags || []),
        newWork.metric || '',
        newWork.image || '',
        newWork.featured ?? true,
      ]
    );
  }

  const current = readJsonFile<WorkOperation[]>('works.json', []);
  current.unshift(newWork);
  writeJsonFile('works.json', current);

  return newWork;
}

export async function updateWork(id: string, updates: Partial<WorkOperation>): Promise<boolean> {
  const current = await getWorks();
  const index = current.findIndex((w) => w.id === id);
  if (index === -1) return false;

  const updated: WorkOperation = { ...current[index], ...updates, id };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      UPDATE kyro_works SET
        title = $2,
        category = $3,
        year = $4,
        client = $5,
        aspect_ratio = $6,
        description = $7,
        deliverables = $8,
        tags = $9,
        metric = $10,
        image = $11,
        featured = $12
      WHERE id = $1
      `,
      [
        updated.id,
        updated.title,
        updated.category,
        updated.year,
        updated.client || '',
        updated.aspectRatio || '16/10',
        updated.description || '',
        JSON.stringify(updated.deliverables || updated.tags || []),
        JSON.stringify(updated.tags || updated.deliverables || []),
        updated.metric || '',
        updated.image || '',
        updated.featured ?? true,
      ]
    );
  }

  current[index] = updated;
  writeJsonFile('works.json', current);
  return true;
}

export async function deleteWork(id: string): Promise<boolean> {
  let deleted = true;
  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query('DELETE FROM kyro_works WHERE id = $1 RETURNING id', [id]);
    deleted = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<WorkOperation[]>('works.json', []);
  const filtered = current.filter((w) => w.id !== id);
  writeJsonFile('works.json', filtered);
  return deleted;
}

// ==========================================
// APPLICATIONS (SCOUTING)
// ==========================================
export async function getApplications(): Promise<AdminApplication[]> {
  return runDbRead(
    async () => {
      const res = await query('SELECT * FROM kyro_applications ORDER BY created_at DESC');
      return res.rows.map(mapApplicationRow);
    },
    () => readJsonFile<AdminApplication[]>('applications.json', [])
  );
}

export async function saveApplication(
  app: Omit<AdminApplication, 'id' | 'createdAt' | 'status'>
): Promise<AdminApplication> {
  const newApp: AdminApplication = {
    ...app,
    id: `app-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      INSERT INTO kyro_applications (
        id, name, email, handle_or_ign, type, division_or_category,
        portfolio_or_vod, experience, status, created_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      `,
      [
        newApp.id,
        newApp.name,
        newApp.email,
        newApp.handleOrIgn,
        newApp.type,
        newApp.divisionOrCategory,
        newApp.portfolioOrVod,
        newApp.experience,
        newApp.status,
        newApp.createdAt,
      ]
    );
  }

  const current = readJsonFile<AdminApplication[]>('applications.json', []);
  current.unshift(newApp);
  writeJsonFile('applications.json', current);

  return newApp;
}

export async function updateApplicationStatus(
  id: string,
  status: AdminApplication['status']
): Promise<boolean> {
  let updated = false;

  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query(
      'UPDATE kyro_applications SET status = $2 WHERE id = $1 RETURNING id',
      [id, status]
    );
    updated = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<AdminApplication[]>('applications.json', []);
  const index = current.findIndex((a) => a.id === id);
  if (index !== -1) {
    current[index].status = status;
    writeJsonFile('applications.json', current);
    if (!hasDatabaseConfig()) updated = true;
  }

  return updated;
}

export async function deleteApplication(id: string): Promise<boolean> {
  let deleted = false;

  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query('DELETE FROM kyro_applications WHERE id = $1 RETURNING id', [id]);
    deleted = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<AdminApplication[]>('applications.json', []);
  const filtered = current.filter((a) => a.id !== id);
  if (!hasDatabaseConfig()) deleted = filtered.length < current.length;
  writeJsonFile('applications.json', filtered);

  return deleted;
}

// ==========================================
// TRANSMISSIONS (CONTACT MESSAGES)
// ==========================================
export async function getTransmissions(): Promise<AdminTransmission[]> {
  return runDbRead(
    async () => {
      const res = await query('SELECT * FROM kyro_transmissions ORDER BY created_at DESC');
      return res.rows.map(mapTransmissionRow);
    },
    () => readJsonFile<AdminTransmission[]>('transmissions.json', [])
  );
}

export async function saveTransmission(
  trans: Omit<AdminTransmission, 'id' | 'createdAt' | 'status'>
): Promise<AdminTransmission> {
  const newTrans: AdminTransmission = {
    ...trans,
    id: `trans-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    status: 'UNREAD',
    createdAt: new Date().toISOString(),
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      INSERT INTO kyro_transmissions (id, name, email, category, message, status, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      `,
      [
        newTrans.id,
        newTrans.name,
        newTrans.email,
        newTrans.category,
        newTrans.message,
        newTrans.status,
        newTrans.createdAt,
      ]
    );
  }

  const current = readJsonFile<AdminTransmission[]>('transmissions.json', []);
  current.unshift(newTrans);
  writeJsonFile('transmissions.json', current);

  return newTrans;
}

export async function updateTransmissionStatus(
  id: string,
  status: AdminTransmission['status']
): Promise<boolean> {
  let updated = false;

  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query(
      'UPDATE kyro_transmissions SET status = $2 WHERE id = $1 RETURNING id',
      [id, status]
    );
    updated = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<AdminTransmission[]>('transmissions.json', []);
  const index = current.findIndex((t) => t.id === id);
  if (index !== -1) {
    current[index].status = status;
    writeJsonFile('transmissions.json', current);
    if (!hasDatabaseConfig()) updated = true;
  }

  return updated;
}

export async function deleteTransmission(id: string): Promise<boolean> {
  let deleted = false;

  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query('DELETE FROM kyro_transmissions WHERE id = $1 RETURNING id', [id]);
    deleted = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<AdminTransmission[]>('transmissions.json', []);
  const filtered = current.filter((t) => t.id !== id);
  if (!hasDatabaseConfig()) deleted = filtered.length < current.length;
  writeJsonFile('transmissions.json', filtered);

  return deleted;
}

// ==========================================
// ACHIEVEMENTS
// ==========================================
export async function getAchievements(): Promise<OrgAchievement[]> {
  return runDbRead(
    async () => {
      const res = await query('SELECT * FROM kyro_achievements ORDER BY created_at DESC');
      return res.rows.map(mapAchievementRow);
    },
    () => readJsonFile<OrgAchievement[]>('achievements.json', [])
  );
}

export async function saveAchievement(
  achievement: Omit<OrgAchievement, 'id' | 'created_at'>
): Promise<OrgAchievement> {
  const newAch: OrgAchievement = {
    ...achievement,
    id: `ach-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    created_at: new Date().toISOString(),
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      INSERT INTO kyro_achievements (
        id, title, tournament, placement, division, game,
        year, prize, stats, badge, description, created_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      `,
      [
        newAch.id,
        newAch.title,
        newAch.tournament,
        newAch.placement || '',
        newAch.division || '',
        newAch.game || '',
        newAch.year || '',
        newAch.prize || '',
        newAch.stats || '',
        newAch.badge || '',
        newAch.description || '',
        newAch.created_at,
      ]
    );
  }

  const current = readJsonFile<OrgAchievement[]>('achievements.json', []);
  current.unshift(newAch);
  writeJsonFile('achievements.json', current);

  return newAch;
}

export async function updateAchievement(
  id: string,
  updates: Partial<OrgAchievement>
): Promise<OrgAchievement | null> {
  const current = await getAchievements();
  const index = current.findIndex((a) => a.id === id);
  if (index === -1) return null;

  const updated: OrgAchievement = { ...current[index], ...updates, id };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      UPDATE kyro_achievements SET
        title = $2,
        tournament = $3,
        placement = $4,
        division = $5,
        game = $6,
        year = $7,
        prize = $8,
        stats = $9,
        badge = $10,
        description = $11
      WHERE id = $1
      `,
      [
        updated.id,
        updated.title,
        updated.tournament,
        updated.placement || '',
        updated.division || '',
        updated.game || '',
        updated.year || '',
        updated.prize || '',
        updated.stats || '',
        updated.badge || '',
        updated.description || '',
      ]
    );
  }

  current[index] = updated;
  writeJsonFile('achievements.json', current);
  return updated;
}

export async function deleteAchievement(id: string): Promise<boolean> {
  let deleted = true;
  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query('DELETE FROM kyro_achievements WHERE id = $1 RETURNING id', [id]);
    deleted = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<OrgAchievement[]>('achievements.json', []);
  const filtered = current.filter((a) => a.id !== id);
  writeJsonFile('achievements.json', filtered);
  return deleted;
}

// ─── Shop Orders ───────────────────────────────────────────────
export async function getShopOrders(): Promise<ShopOrder[]> {
  return runDbRead(
    async () => {
      const res = await query('SELECT * FROM kyro_shop_orders ORDER BY created_at DESC');
      return res.rows.map(mapShopOrderRow);
    },
    () => readJsonFile<ShopOrder[]>('shop_orders.json', [])
  );
}

export async function saveShopOrder(
  order: Omit<ShopOrder, 'id' | 'createdAt'>
): Promise<ShopOrder> {
  const newOrder: ShopOrder = {
    ...order,
    id: `ord-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    createdAt: new Date().toISOString(),
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      INSERT INTO kyro_shop_orders (
        id, order_id, item_id, item_name, size, quantity, custom_ign,
        customer_name, phone, address, city, pincode, total_amount,
        status, payment_id, created_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
      `,
      [
        newOrder.id,
        newOrder.orderId,
        newOrder.itemId || '',
        newOrder.itemName,
        newOrder.size || '',
        newOrder.quantity ?? 1,
        newOrder.customIgn || '',
        newOrder.customerName,
        newOrder.phone,
        newOrder.address || '',
        newOrder.city || '',
        newOrder.pincode || '',
        newOrder.totalAmount ?? 0,
        newOrder.status || 'PENDING',
        newOrder.paymentId || '',
        newOrder.createdAt,
      ]
    );
  }

  const current = readJsonFile<ShopOrder[]>('shop_orders.json', []);
  current.unshift(newOrder);
  writeJsonFile('shop_orders.json', current);

  return newOrder;
}

export async function updateShopOrderStatus(
  id: string,
  status: ShopOrder['status']
): Promise<boolean> {
  let updated = false;

  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query(
      'UPDATE kyro_shop_orders SET status = $2 WHERE id = $1 OR order_id = $1 RETURNING id',
      [id, status]
    );
    updated = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<ShopOrder[]>('shop_orders.json', []);
  const index = current.findIndex((o) => o.id === id || o.orderId === id);
  if (index !== -1) {
    current[index].status = status;
    writeJsonFile('shop_orders.json', current);
    if (!hasDatabaseConfig()) updated = true;
  }

  return updated;
}

export async function deleteShopOrder(id: string): Promise<boolean> {
  let deleted = true;

  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query(
      'DELETE FROM kyro_shop_orders WHERE id = $1 OR order_id = $1 RETURNING id',
      [id]
    );
    deleted = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<ShopOrder[]>('shop_orders.json', []);
  const filtered = current.filter((o) => o.id !== id && o.orderId !== id);
  writeJsonFile('shop_orders.json', filtered);

  return deleted;
}

// ─── Shop Products ─────────────────────────────────────────────
export async function getShopProducts(): Promise<MerchItem[]> {
  return runDbRead(
    async () => {
      const res = await query(
        'SELECT * FROM kyro_shop_products ORDER BY sort_order ASC, created_at DESC'
      );
      return res.rows.map(mapShopProductRow);
    },
    () => readJsonFile<MerchItem[]>('products.json', MERCH_ITEMS)
  );
}

export async function saveShopProduct(
  item: Omit<MerchItem, 'id'>
): Promise<MerchItem> {
  const newProduct: MerchItem = {
    ...item,
    id: `prod-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      INSERT INTO kyro_shop_products (
        id, name, category, price, original_price, tag, description,
        features, sizes, in_stock, is_customizable, image, sort_order
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, -1)
      `,
      [
        newProduct.id,
        newProduct.name,
        newProduct.category,
        Number(newProduct.price),
        newProduct.originalPrice != null ? Number(newProduct.originalPrice) : null,
        newProduct.tag || '',
        newProduct.description || '',
        JSON.stringify(newProduct.features || []),
        JSON.stringify(newProduct.sizes || []),
        newProduct.inStock ?? true,
        newProduct.isCustomizable ?? false,
        newProduct.image || '',
      ]
    );
  }

  const current = readJsonFile<MerchItem[]>('products.json', MERCH_ITEMS);
  current.unshift(newProduct);
  writeJsonFile('products.json', current);

  return newProduct;
}

export async function updateShopProduct(
  id: string,
  updates: Partial<MerchItem>
): Promise<boolean> {
  const current = await getShopProducts();
  const index = current.findIndex((p) => p.id === id);
  if (index === -1) return false;

  const updated: MerchItem = { ...current[index], ...updates, id };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await query(
      `
      UPDATE kyro_shop_products SET
        name = $2,
        category = $3,
        price = $4,
        original_price = $5,
        tag = $6,
        description = $7,
        features = $8,
        sizes = $9,
        in_stock = $10,
        is_customizable = $11,
        image = $12,
        updated_at = NOW()
      WHERE id = $1
      `,
      [
        updated.id,
        updated.name,
        updated.category,
        Number(updated.price),
        updated.originalPrice != null ? Number(updated.originalPrice) : null,
        updated.tag || '',
        updated.description || '',
        JSON.stringify(updated.features || []),
        JSON.stringify(updated.sizes || []),
        updated.inStock ?? true,
        updated.isCustomizable ?? false,
        updated.image || '',
      ]
    );
  }

  current[index] = updated;
  writeJsonFile('products.json', current);
  return true;
}

export async function deleteShopProduct(id: string): Promise<boolean> {
  let deleted = true;

  if (hasDatabaseConfig()) {
    await ensureSchema();
    const res = await query('DELETE FROM kyro_shop_products WHERE id = $1 RETURNING id', [id]);
    deleted = (res.rowCount ?? 0) > 0;
  }

  const current = readJsonFile<MerchItem[]>('products.json', MERCH_ITEMS);
  const filtered = current.filter((p) => p.id !== id);
  writeJsonFile('products.json', filtered);

  return deleted;
}

// ─── Shop Settings ─────────────────────────────────────────────
export async function getShopSettings(): Promise<ShopSettings> {
  return runDbRead(
    async () => {
      const res = await query('SELECT * FROM kyro_shop_settings WHERE id = $1 LIMIT 1', ['main']);
      if (res.rows.length > 0) {
        return mapShopSettingsRow(res.rows[0]);
      }
      const seeded = {
        ...defaultShopSettings,
        ...readJsonFile<ShopSettings>('shop_settings.json', defaultShopSettings),
      };
      await upsertShopSettingsRow(seeded);
      return seeded;
    },
    () => ({ ...defaultShopSettings, ...readJsonFile<ShopSettings>('shop_settings.json', defaultShopSettings) })
  );
}

export async function updateShopSettings(updates: Partial<ShopSettings>): Promise<boolean> {
  const current = await getShopSettings();
  const updated: ShopSettings = {
    ...current,
    ...updates,
  };

  if (hasDatabaseConfig()) {
    await ensureSchema();
    await upsertShopSettingsRow(updated);
  }

  writeJsonFile('shop_settings.json', updated);
  return true;
}
