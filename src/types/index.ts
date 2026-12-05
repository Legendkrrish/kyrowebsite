export type DivisionId =
  | 'boys'
  | 'girls'
  | 'bgmi'
  | 'freefire'
  | 'bgmi-boys'
  | 'bgmi-girls'
  | 'ff-boys'
  | 'ff-girls';

export interface PlayerStats {
  kd: number;
  matches: number;
  winRate: string;
  headshotRate?: string;
  avgDamage?: number;
  clutchRate?: string;
  mvpTitles?: number;
  totalKills?: number;
}

export interface PlayerMilestone {
  year: string;
  title: string;
  description: string;
}

export interface PlayerGear {
  device?: string;
  controls?: string;
  gyroscope?: string;
  headset?: string;
  refreshRate?: string;
  sensitivity?: string;
}

export interface Player {
  id: string;
  ign: string;
  fullName: string;
  name?: string;
  role: string;
  lineup?: 'BOYS' | 'GIRLS';
  bio?: string;
  journey?: string;
  quote?: string;
  milestones?: PlayerMilestone[];
  gear?: PlayerGear;
  division: DivisionId;
  divisionName: string;
  stats: PlayerStats;
  status: 'ACTIVE' | 'BENCH' | 'CAPTAIN' | 'MVP';
  image: string;
  device: string;
  sensitivity?: string;
  origin: string;
  signatureWeapon: string;
  achievements: string[];
  socials: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
}

export interface Division {
  id: DivisionId;
  name: string;
  gameTitle: string;
  status: 'COMPETING' | 'BOOTCAMP' | 'PLAYOFFS' | string;
  tier: string;
  winRate: string;
  ranking: string;
  trophies: number;
  description: string;
  bannerImage: string;
  players: Player[];
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  category: string;
  subscribers?: string;
  views?: string;
  role?: string;
  platform?: string;
  avatar: string;
  banner: string;
  bio?: string;
  featuredVideo?: string;
  recentDrops?: string[];
  metrics?: {
    followers?: string;
    subscribers?: string;
    views?: string;
    avgLive?: string;
  };
  platforms?: {
    youtube?: string;
    instagram?: string;
    discord?: string;
    twitch?: string;
    twitter?: string;
  };
  highlights?: string[];
  status?: string;
  socials?: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
}

export interface WorkOperation {
  id: string;
  title: string;
  category: string;
  aspectRatio?: '3/4' | '16/10' | string;
  year: string;
  client?: string;
  description: string;
  deliverables?: string[];
  tags?: string[];
  metric?: string;
  image: string;
  featured?: boolean;
}

export interface MotionArchiveItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  year: string;
  thumbnail: string;
  videoUrl?: string;
  director: string;
  description: string;
}

export interface TimelineMilestone {
  year: string;
  phase: string;
  title: string;
  subtitle?: string;
  coordinates?: string;
  description: string;
  metrics?: string[];
  keyMetrics?: { label: string; value: string }[];
  tags?: string[];
  status?: 'COMPLETED' | 'ACTIVE' | 'PROJECTED' | string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  organization: string;
  quote: string;
}

export interface OrgAchievement {
  id: string;
  title: string;
  tournament: string;
  placement: string;
  division?: string;
  game?: string;
  year: string;
  prize?: string;
  stats?: string;
  badge?: string;
  description: string;
  created_at?: string;
}
