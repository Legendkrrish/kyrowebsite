import fs from 'fs';
import path from 'path';
import { query } from './db';
import { Player, Creator, Division, WorkOperation, OrgAchievement } from '@/types';
import { PLAYERS } from '@/data/players';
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
    console.error(`Error writing ${filename}:`, err);
  }
}

// ==========================================
// SITE SETTINGS
// ==========================================
export async function getSettings(): Promise<SiteSettings> {
  // Always check local file store first
  const fileSettings = readJsonFile<SiteSettings>('settings.json', defaultSettings);
  return { ...defaultSettings, ...fileSettings };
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

  writeJsonFile('settings.json', merged);

  // Background sync attempt to Postgres if available
  query(
    `
    INSERT INTO kyro_settings (
      id, tagline, hero_title, hero_subtitle, hero_description,
      announcement_banner, founder_name, founder_role, founder_bio,
      founder_quote, vision_statement, mission_statement, contact_email,
      social_links, quick_stats, updated_at
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, NOW())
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
      vision_statement = EXCLUDED.vision_statement,
      mission_statement = EXCLUDED.mission_statement,
      contact_email = EXCLUDED.contact_email,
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
      merged.founderName,
      merged.founderRole,
      merged.founderBio,
      merged.founderQuote,
      merged.visionStatement,
      merged.missionStatement,
      merged.contactEmail || 'kyroesports.gg@gmail.com',
      JSON.stringify(merged.socialLinks),
      JSON.stringify(merged.quickStats),
    ]
  ).catch(() => {});

  return merged;
}

// ==========================================
// PLAYERS
// ==========================================
export async function getPlayers(): Promise<Player[]> {
  const list = readJsonFile<Player[]>('players.json', []);
  return list;
}

export async function savePlayer(player: Omit<Player, 'id'>): Promise<Player> {
  const newId = `player-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const newPlayer: Player = {
    ...player,
    id: newId,
    image: player.image || '',
    stats: player.stats || {
      kd: 0,
      matches: 0,
      winRate: '0%',
    },
    achievements: player.achievements || [],
    socials: player.socials || {},
  };

  const current = await getPlayers();
  current.unshift(newPlayer);
  writeJsonFile('players.json', current);

  // Background Postgres sync if reachable
  query(
    `
    INSERT INTO kyro_players (
      id, ign, full_name, role, division, division_name,
      stats, status, image, device, origin, signature_weapon,
      achievements, socials, sort_order, journey, quote, milestones, gear, bio
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, 99, $15, $16, $17, $18, $19)
    `,
    [
      newPlayer.id,
      newPlayer.ign,
      newPlayer.fullName,
      newPlayer.role,
      newPlayer.division,
      newPlayer.divisionName,
      JSON.stringify(newPlayer.stats || {}),
      newPlayer.status || 'ACTIVE',
      newPlayer.image || '',
      newPlayer.device || '',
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
  ).catch(() => {});

  return newPlayer;
}

export async function updatePlayer(id: string, updates: Partial<Player>): Promise<boolean> {
  const current = await getPlayers();
  const index = current.findIndex((p) => p.id === id);
  if (index === -1) return false;

  current[index] = {
    ...current[index],
    ...updates,
  };

  writeJsonFile('players.json', current);

  // Background Postgres sync
  query('UPDATE kyro_players SET full_name = $1 WHERE id = $2', [updates.fullName || '', id]).catch(() => {});

  return true;
}

export async function deletePlayer(id: string): Promise<boolean> {
  const current = await getPlayers();
  const filtered = current.filter((p) => p.id !== id);
  writeJsonFile('players.json', filtered);

  // Background Postgres delete
  query('DELETE FROM kyro_players WHERE id = $1', [id]).catch(() => {});

  return true;
}

// ==========================================
// CREATORS
// ==========================================
export async function getCreators(): Promise<Creator[]> {
  const list = readJsonFile<Creator[]>('creators.json', []);
  return list;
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

  const current = await getCreators();
  current.unshift(newCreator);
  writeJsonFile('creators.json', current);

  // Background Postgres sync
  query(
    `
    INSERT INTO kyro_creators (
      id, name, handle, role, category, avatar, banner,
      metrics, platforms, highlights, status, sort_order
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 99)
    `,
    [
      newCreator.id,
      newCreator.name,
      newCreator.handle,
      newCreator.role || 'CREATOR',
      newCreator.category,
      newCreator.avatar || '',
      newCreator.banner || '',
      JSON.stringify(newCreator.metrics || {}),
      JSON.stringify(newCreator.platforms || {}),
      JSON.stringify(newCreator.highlights || []),
      newCreator.status || 'ACTIVE',
    ]
  ).catch(() => {});

  return newCreator;
}

export async function updateCreator(id: string, updates: Partial<Creator>): Promise<boolean> {
  const current = await getCreators();
  const index = current.findIndex((c) => c.id === id);
  if (index === -1) return false;

  current[index] = {
    ...current[index],
    ...updates,
  };

  writeJsonFile('creators.json', current);

  query('UPDATE kyro_creators SET name = $1 WHERE id = $2', [updates.name || '', id]).catch(() => {});

  return true;
}

export async function deleteCreator(id: string): Promise<boolean> {
  const current = await getCreators();
  const filtered = current.filter((c) => c.id !== id);
  writeJsonFile('creators.json', filtered);

  query('DELETE FROM kyro_creators WHERE id = $1', [id]).catch(() => {});

  return true;
}

// ==========================================
// DIVISIONS
// ==========================================
export async function getDivisions(): Promise<Division[]> {
  const base = readJsonFile<Division[]>('divisions.json', DIVISIONS);
  const players = await getPlayers();

  return base.map((div) => ({
    ...div,
    players: players.filter((p) => {
      if (div.id === 'bgmi') {
        return (
          p.division === 'bgmi' ||
          p.division === 'bgmi-boys' ||
          p.division === 'bgmi-girls' ||
          p.division === 'boys' ||
          p.division === 'girls'
        );
      }
      if (div.id === 'freefire') {
        return (
          p.division === 'freefire' ||
          p.division === 'ff-boys' ||
          p.division === 'ff-girls'
        );
      }
      return p.division === div.id;
    }),
  }));
}

export async function updateDivision(id: string, updates: Partial<Division>): Promise<boolean> {
  const current = readJsonFile<Division[]>('divisions.json', DIVISIONS);
  const index = current.findIndex((d) => d.id === id);
  if (index === -1) return false;

  current[index] = {
    ...current[index],
    ...updates,
  };

  writeJsonFile('divisions.json', current);
  return true;
}

// ==========================================
// WORKS / OPERATIONS
// ==========================================
export async function getWorks(): Promise<WorkOperation[]> {
  const list = readJsonFile<WorkOperation[]>('works.json', []);
  return list;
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

  const current = await getWorks();
  current.unshift(newWork);
  writeJsonFile('works.json', current);

  return newWork;
}

export async function updateWork(id: string, updates: Partial<WorkOperation>): Promise<boolean> {
  const current = await getWorks();
  const index = current.findIndex((w) => w.id === id);
  if (index === -1) return false;

  current[index] = {
    ...current[index],
    ...updates,
  };

  writeJsonFile('works.json', current);
  return true;
}

export async function deleteWork(id: string): Promise<boolean> {
  const current = await getWorks();
  const filtered = current.filter((w) => w.id !== id);
  writeJsonFile('works.json', filtered);
  return true;
}

// ==========================================
// APPLICATIONS (SCOUTING)
// ==========================================
export async function getApplications(): Promise<AdminApplication[]> {
  const list = readJsonFile<AdminApplication[]>('applications.json', []);
  return list;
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

  const current = await getApplications();
  current.unshift(newApp);
  writeJsonFile('applications.json', current);

  return newApp;
}

export async function updateApplicationStatus(
  id: string,
  status: AdminApplication['status']
): Promise<boolean> {
  const current = await getApplications();
  const index = current.findIndex((a) => a.id === id);
  if (index === -1) return false;

  current[index].status = status;
  writeJsonFile('applications.json', current);
  return true;
}

export async function deleteApplication(id: string): Promise<boolean> {
  const current = await getApplications();
  const filtered = current.filter((a) => a.id !== id);
  writeJsonFile('applications.json', filtered);
  return true;
}

// ==========================================
// TRANSMISSIONS (CONTACT MESSAGES)
// ==========================================
export async function getTransmissions(): Promise<AdminTransmission[]> {
  const list = readJsonFile<AdminTransmission[]>('transmissions.json', []);
  return list;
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

  const current = await getTransmissions();
  current.unshift(newTrans);
  writeJsonFile('transmissions.json', current);

  return newTrans;
}

export async function updateTransmissionStatus(
  id: string,
  status: AdminTransmission['status']
): Promise<boolean> {
  const current = await getTransmissions();
  const index = current.findIndex((t) => t.id === id);
  if (index === -1) return false;

  current[index].status = status;
  writeJsonFile('transmissions.json', current);
  return true;
}

export async function deleteTransmission(id: string): Promise<boolean> {
  const current = await getTransmissions();
  const filtered = current.filter((t) => t.id !== id);
  writeJsonFile('transmissions.json', filtered);
  return true;
}

// ==========================================
// ACHIEVEMENTS
// ==========================================
export async function getAchievements(): Promise<OrgAchievement[]> {
  const list = readJsonFile<OrgAchievement[]>('achievements.json', []);
  return list;
}

export async function saveAchievement(
  achievement: Omit<OrgAchievement, 'id' | 'created_at'>
): Promise<OrgAchievement> {
  const newAch: OrgAchievement = {
    ...achievement,
    id: `ach-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    created_at: new Date().toISOString(),
  };

  const current = await getAchievements();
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

  const updated: OrgAchievement = {
    ...current[index],
    ...updates,
    id,
  };
  current[index] = updated;
  writeJsonFile('achievements.json', current);
  return updated;
}

export async function deleteAchievement(id: string): Promise<boolean> {
  const current = await getAchievements();
  const filtered = current.filter((a) => a.id !== id);
  writeJsonFile('achievements.json', filtered);
  return true;
}

// ─── Shop Orders ───────────────────────────────────────────────
export async function getShopOrders(): Promise<ShopOrder[]> {
  const data = readJsonFile<ShopOrder[]>('shop_orders.json', []);
  return data || [];
}

export async function saveShopOrder(
  order: Omit<ShopOrder, 'id' | 'createdAt'>
): Promise<ShopOrder> {
  const newOrder: ShopOrder = {
    ...order,
    id: `ord-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    createdAt: new Date().toISOString(),
  };

  const current = await getShopOrders();
  current.unshift(newOrder);
  writeJsonFile('shop_orders.json', current);
  return newOrder;
}

export async function updateShopOrderStatus(
  id: string,
  status: ShopOrder['status']
): Promise<boolean> {
  const current = await getShopOrders();
  const index = current.findIndex((o) => o.id === id || o.orderId === id);
  if (index === -1) return false;

  current[index].status = status;
  writeJsonFile('shop_orders.json', current);
  return true;
}

export async function deleteShopOrder(id: string): Promise<boolean> {
  const current = await getShopOrders();
  const filtered = current.filter((o) => o.id !== id && o.orderId !== id);
  writeJsonFile('shop_orders.json', filtered);
  return true;
}

// ─── Shop Products ─────────────────────────────────────────────
export async function getShopProducts(): Promise<MerchItem[]> {
  const list = readJsonFile<MerchItem[]>('products.json', MERCH_ITEMS);
  return list || [];
}

export async function saveShopProduct(
  item: Omit<MerchItem, 'id'>
): Promise<MerchItem> {
  const newProduct: MerchItem = {
    ...item,
    id: `prod-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
  };

  const current = await getShopProducts();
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

  current[index] = {
    ...current[index],
    ...updates,
  };
  writeJsonFile('products.json', current);
  return true;
}

export async function deleteShopProduct(id: string): Promise<boolean> {
  const current = await getShopProducts();
  const filtered = current.filter((p) => p.id !== id);
  writeJsonFile('products.json', filtered);
  return true;
}

// ─── Shop Settings ─────────────────────────────────────────────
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

export async function getShopSettings(): Promise<ShopSettings> {
  const settings = readJsonFile<ShopSettings>('shop_settings.json', defaultShopSettings);
  return { ...defaultShopSettings, ...settings };
}

export async function updateShopSettings(updates: Partial<ShopSettings>): Promise<boolean> {
  const current = await getShopSettings();
  const updated = {
    ...current,
    ...updates,
  };
  writeJsonFile('shop_settings.json', updated);
  return true;
}
