'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Users, Mail, Trophy, Activity, CheckCircle, Clock, Trash2,
  ExternalLink, Search, Filter, Download, Plus, RefreshCw, Eye,
  AlertTriangle, Lock, Unlock, Radio, Terminal, Cpu, ArrowUpRight, ArrowLeft,
  Crosshair, Video, X, Edit3, Save, UserPlus, Settings, Gamepad2,
  Layers, Database, Sparkles, Check, ShoppingBag, Package, MessageCircle
} from 'lucide-react';
import { AdminApplication, AdminTransmission, ShopOrder } from '@/lib/storage';
import { invalidateClientCache } from '@/lib/clientCache';
import { useAudio } from '@/components/common/AudioEngine';
import { CyberAvatar } from '@/components/common/CyberAvatar';
import { DIVISIONS as STATIC_DIVISIONS } from '@/data/divisions';

// ─── Types ──────────────────────────────────────────────────────────
interface PlayerData {
  id: string;
  ign: string;
  fullName: string;
  role: string;
  lineup?: 'BOYS' | 'GIRLS';
  bio?: string;
  journey?: string;
  quote?: string;
  gear?: {
    device?: string;
    headset?: string;
    controls?: string;
    gyroscope?: string;
    refreshRate?: string;
    sensitivity?: string;
  };
  division: string;
  divisionName: string;
  stats: {
    kd: number;
    matches: number;
    winRate: string;
    headshotRate?: string;
    avgDamage?: number;
    clutchRate?: string;
    mvpTitles?: number;
    totalKills?: number;
  };
  status: 'ACTIVE' | 'BENCH' | 'CAPTAIN' | 'MVP';
  image: string;
  device: string;
  origin: string;
  signatureWeapon: string;
  achievements: string[];
  socials: { instagram?: string; twitter?: string; youtube?: string; };
}

interface CreatorData {
  id: string;
  name: string;
  handle: string;
  category: string;
  role?: string;
  avatar: string;
  banner: string;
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
  };
  highlights?: string[];
  status?: string;
}

interface DivisionData {
  id: string;
  name: string;
  gameTitle: string;
  status: string;
  tier: string;
  winRate: string;
  ranking: string;
  trophies: number;
  description: string;
  bannerImage: string;
}

interface WorkData {
  id: string;
  title: string;
  category: string;
  year: string;
  client?: string;
  description: string;
  metric?: string;
  tags?: string[];
  deliverables?: string[];
  image: string;
}

interface SiteSettingsData {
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
  corePillars?: Array<{
    id: string;
    num: string;
    title: string;
    description: string;
  }>;
  timelineEvents?: Array<{
    year: string;
    phase: string;
    title: string;
    subtitle: string;
    description: string;
  }>;
  testimonials?: Array<{
    id: string;
    quote: string;
    author: string;
    role: string;
    organization: string;
  }>;
  motionItems?: Array<{
    id: string;
    title: string;
    category: string;
    duration: string;
    year: string;
    director: string;
    description: string;
  }>;
  socialLinks: {
    instagram: string;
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

type TabId =
  | 'overview'
  | 'achievements'
  | 'players'
  | 'creators'
  | 'divisions'
  | 'works'
  | 'applications'
  | 'transmissions'
  | 'settings';

// ─── Helper: Glass Input ────────────────────────────────────────────
const GlassInput: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
}> = ({ label, value, onChange, placeholder, type = 'text', textarea }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider font-bold">
      {label}
    </label>
    {textarea ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-[#E5B842] focus:ring-1 focus:ring-[#E5B842]/30 resize-none h-20"
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-[#E5B842] focus:ring-1 focus:ring-[#E5B842]/30"
      />
    )}
  </div>
);

// ─── Helper: Glass Select ───────────────────────────────────────────
const GlassSelect: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}> = ({ label, value, onChange, options }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider font-bold">
      {label}
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-[#E5B842] focus:ring-1 focus:ring-[#E5B842]/30 appearance-none"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value} className="bg-zinc-900">
          {o.label}
        </option>
      ))}
    </select>
  </div>
);

// ═══════════════════════════════════════════════════════════════════
// MAIN ADMIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════
export default function AdminPage() {
  const { playClick, playWarp } = useAudio();

  // Auth
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Tab
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  // Live Data
  const [applications, setApplications] = useState<AdminApplication[]>([]);
  const [transmissions, setTransmissions] = useState<AdminTransmission[]>([]);
  const [players, setPlayers] = useState<PlayerData[]>([]);
  const [creators, setCreators] = useState<CreatorData[]>([]);
  const [divisions, setDivisions] = useState<DivisionData[]>([]);
  const [works, setWorks] = useState<WorkData[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [orders, setOrders] = useState<ShopOrder[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettingsData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Filters & Selected Modals
  const [appFilter, setAppFilter] = useState('ALL');
  const [appTypeFilter, setAppTypeFilter] = useState('ALL');
  const [orderFilter, setOrderFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [playerLineupFilter, setPlayerLineupFilter] = useState<'ALL' | 'BGMI' | 'FREEFIRE' | 'BGMI_BOYS' | 'BGMI_GIRLS' | 'FF_BOYS' | 'FF_GIRLS' | 'BOYS' | 'GIRLS'>('ALL');
  const [selectedApp, setSelectedApp] = useState<AdminApplication | null>(null);

  // Form Modals
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState<any | null>(null);
  const [showPlayerModal, setShowPlayerModal] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<PlayerData | null>(null);
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [editingCreator, setEditingCreator] = useState<CreatorData | null>(null);
  const [showDivisionModal, setShowDivisionModal] = useState(false);
  const [editingDivision, setEditingDivision] = useState<DivisionData | null>(null);
  const [showWorkModal, setShowWorkModal] = useState(false);
  const [editingWork, setEditingWork] = useState<WorkData | null>(null);

  const showNotification = (msg: string) => {
    invalidateClientCache();
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3000);
  };

  // ─── Auth ───────────────────────────────────────────────────────
  useEffect(() => {
    const saved = sessionStorage.getItem('kyro_admin_auth');
    if (saved === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [appRes, transRes, playerRes, creatorRes, divRes, worksRes, settingsRes, achRes, ordersRes] =
        await Promise.all([
          fetch('/api/admin/applications'),
          fetch('/api/admin/transmissions'),
          fetch('/api/admin/players'),
          fetch('/api/admin/creators'),
          fetch('/api/admin/divisions'),
          fetch('/api/admin/works'),
          fetch('/api/admin/settings'),
          fetch('/api/admin/achievements'),
          fetch('/api/admin/orders'),
        ]);

      if (appRes.ok) {
        const d = await appRes.json();
        setApplications(d.applications || []);
      }
      if (transRes.ok) {
        const d = await transRes.json();
        setTransmissions(d.transmissions || []);
      }
      if (playerRes.ok) {
        const d = await playerRes.json();
        setPlayers(Array.isArray(d) ? d : []);
      }
      if (creatorRes.ok) {
        const d = await creatorRes.json();
        setCreators(Array.isArray(d) ? d : []);
      }
      if (divRes.ok) {
        const d = await divRes.json();
        setDivisions(Array.isArray(d) && d.length > 0 ? d : STATIC_DIVISIONS);
      }
      if (worksRes.ok) {
        const d = await worksRes.json();
        setWorks(Array.isArray(d) ? d : []);
      }
      if (achRes.ok) {
        const d = await achRes.json();
        setAchievements(Array.isArray(d) ? d : []);
      }
      if (ordersRes.ok) {
        const d = await ordersRes.json();
        setOrders(Array.isArray(d) ? d : []);
      }
      if (settingsRes.ok) {
        const d = await settingsRes.json();
        setSiteSettings(d);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) fetchData();
  }, [isAuthenticated, fetchData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    playWarp();
    if (passcode.toUpperCase() === 'KYRO2026' || passcode === 'admin') {
      setIsAuthenticated(true);
      sessionStorage.setItem('kyro_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('INVALID ACCESS CODE. (HINT: KYRO2026)');
    }
  };

  const handleLogout = () => {
    playClick();
    setIsAuthenticated(false);
    sessionStorage.removeItem('kyro_admin_auth');
    setPasscode('');
  };

  // ─── Application Handlers ──────────────────────────────────────
  const handleUpdateAppStatus = async (id: string, status: AdminApplication['status']) => {
    playClick();
    const res = await fetch('/api/admin/applications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
      if (selectedApp?.id === id) setSelectedApp({ ...selectedApp, status });
      showNotification('Candidate status updated');
    }
  };

  const handleDeleteApp = async (id: string) => {
    if (!confirm('Delete this application permanently?')) return;
    playClick();
    const res = await fetch(`/api/admin/applications?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setApplications((prev) => prev.filter((a) => a.id !== id));
      if (selectedApp?.id === id) setSelectedApp(null);
      showNotification('Application removed');
    }
  };

  const handleUpdateTransStatus = async (id: string, status: AdminTransmission['status']) => {
    playClick();
    const res = await fetch('/api/admin/transmissions', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setTransmissions((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
      showNotification('Signal status updated');
    }
  };

  const handleDeleteTrans = async (id: string) => {
    if (!confirm('Delete this transmission?')) return;
    playClick();
    const res = await fetch(`/api/admin/transmissions?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTransmissions((prev) => prev.filter((t) => t.id !== id));
      showNotification('Transmission signal removed');
    }
  };

  // ─── Player Handlers ───────────────────────────────────────────
  const handleSavePlayer = async (playerForm: PlayerData) => {
    playWarp();
    if (editingPlayer) {
      const res = await fetch('/api/admin/players', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(playerForm),
      });
      if (res.ok) {
        setPlayers((prev) => prev.map((p) => (p.id === playerForm.id ? playerForm : p)));
        showNotification('Player updated in Supabase');
      }
    } else {
      const res = await fetch('/api/admin/players', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(playerForm),
      });
      if (res.ok) {
        const newPlayer = await res.json();
        setPlayers((prev) => [newPlayer, ...prev]);
        showNotification('New player added to Supabase');
      }
    }
    setShowPlayerModal(false);
    setEditingPlayer(null);
  };

  const handleDeletePlayer = async (id: string) => {
    if (!confirm('Remove this player from the roster permanently?')) return;
    playClick();
    const res = await fetch('/api/admin/players', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setPlayers((prev) => prev.filter((p) => p.id !== id));
      showNotification('Player removed from roster');
    }
  };

  // ─── Creator Handlers ──────────────────────────────────────────
  const handleSaveCreator = async (creatorForm: CreatorData) => {
    playWarp();
    if (editingCreator) {
      const res = await fetch('/api/admin/creators', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(creatorForm),
      });
      if (res.ok) {
        setCreators((prev) => prev.map((c) => (c.id === creatorForm.id ? creatorForm : c)));
        showNotification('Creator profile updated');
      }
    } else {
      const res = await fetch('/api/admin/creators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(creatorForm),
      });
      if (res.ok) {
        const newCreator = await res.json();
        setCreators((prev) => [newCreator, ...prev]);
        showNotification('New creator added');
      }
    }
    setShowCreatorModal(false);
    setEditingCreator(null);
  };

  const handleDeleteCreator = async (id: string) => {
    if (!confirm('Remove this creator permanently?')) return;
    playClick();
    const res = await fetch('/api/admin/creators', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setCreators((prev) => prev.filter((c) => c.id !== id));
      showNotification('Creator profile removed');
    }
  };

  // ─── Division Handlers ─────────────────────────────────────────
  const handleSaveDivision = async (divForm: DivisionData) => {
    playWarp();
    const res = await fetch('/api/admin/divisions', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(divForm),
    });
    if (res.ok) {
      setDivisions((prev) => prev.map((d) => (d.id === divForm.id ? divForm : d)));
      setShowDivisionModal(false);
      setEditingDivision(null);
      showNotification('Division updated in Supabase');
    }
  };

  // ─── Works Handlers ────────────────────────────────────────────
  const handleSaveWork = async (workForm: WorkData) => {
    playWarp();
    if (editingWork) {
      const res = await fetch('/api/admin/works', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(workForm),
      });
      if (res.ok) {
        setWorks((prev) => prev.map((w) => (w.id === workForm.id ? workForm : w)));
        showNotification('Operation updated');
      }
    } else {
      const res = await fetch('/api/admin/works', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(workForm),
      });
      if (res.ok) {
        const newWork = await res.json();
        setWorks((prev) => [newWork, ...prev]);
        showNotification('Operation added to archive');
      }
    }
    setShowWorkModal(false);
    setEditingWork(null);
  };

  const handleDeleteWork = async (id: string) => {
    if (!confirm('Delete this operation permanently?')) return;
    playClick();
    const res = await fetch('/api/admin/works', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setWorks((prev) => prev.filter((w) => w.id !== id));
      showNotification('Operation removed');
    }
  };

  // ─── Shop Order Handlers ───────────────────────────────────────
  const handleUpdateOrderStatus = async (id: string, status: ShopOrder['status']) => {
    playClick();
    const res = await fetch('/api/admin/orders', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === id || o.orderId === id ? { ...o, status } : o)));
      showNotification(`Order status updated to ${status}`);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!confirm('Delete this order record permanently?')) return;
    playClick();
    const res = await fetch('/api/admin/orders', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setOrders((prev) => prev.filter((o) => o.id !== id && o.orderId !== id));
      showNotification('Order record removed');
    }
  };

  // ─── Achievement Handlers ─────────────────────────────────────
  const handleSaveAchievement = async (form: any) => {
    playWarp();
    if (editingAchievement) {
      const res = await fetch('/api/admin/achievements', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const updated = await res.json();
        setAchievements((prev) => prev.map((a) => (a.id === form.id ? updated : a)));
        showNotification('Achievement updated');
      }
    } else {
      const res = await fetch('/api/admin/achievements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const newAch = await res.json();
        setAchievements((prev) => [newAch, ...prev]);
        showNotification('Achievement added');
      }
    }
    setShowAchievementModal(false);
    setEditingAchievement(null);
  };

  const handleDeleteAchievement = async (id: string) => {
    if (!confirm('Delete this achievement permanently?')) return;
    playClick();
    const res = await fetch(`/api/admin/achievements?id=${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setAchievements((prev) => prev.filter((a) => a.id !== id));
      showNotification('Achievement deleted');
    }
  };

  // ─── Settings Handler ──────────────────────────────────────────
  const handleSaveSettings = async (settings: SiteSettingsData) => {
    playWarp();
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      const d = await res.json();
      setSiteSettings(d);
      showNotification('Whole website settings saved to Supabase!');
    }
  };

  // ─── Filtered apps ─────────────────────────────────────────────
  const filteredApps = applications.filter((app) => {
    const matchesStatus = appFilter === 'ALL' || app.status === appFilter;
    const matchesType = appTypeFilter === 'ALL' || app.type === appTypeFilter;
    const matchesSearch =
      searchQuery === '' ||
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.handleOrIgn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesType && matchesSearch;
  });

  const exportCSV = () => {
    playClick();
    const headers = ['ID,Name,Email,IGN,Type,Division,Status,Date'];
    const rows = applications.map(
      (a) =>
        `"${a.id}","${a.name}","${a.email}","${a.handleOrIgn}","${a.type}","${a.divisionOrCategory}","${a.status}","${a.createdAt}"`
    );
    const csv = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csv);
    link.download = `kyro_scout_applications_${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ═══════════════════════════════════════════════════════════════
  // AUTH SCREEN
  // ═══════════════════════════════════════════════════════════════
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(229,184,66,0.12)_0%,transparent_70%)] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md glass-card p-8 sm:p-10 rounded-[32px] border-[#E5B842]/20 bg-[#08080C]/90 space-y-6 relative z-10"
        >
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <Image
                src="/images/kyro-logo.png"
                alt="KYRO"
                width={48}
                height={48}
                unoptimized
                className="object-contain"
              />
            </div>
            <div>
              <div className="text-xs font-mono text-[#E5B842] font-bold tracking-widest uppercase">
                HQ COMMAND CENTER
              </div>
              <h1 className="text-2xl font-black text-white uppercase tracking-tight">
                KYRO HQ PORTAL
              </h1>
              <p className="text-xs text-zinc-400 font-mono mt-1">
                SECURE ACCESS • SUPABASE ENGINE
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                ENTER COMMAND PASSCODE
              </label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono focus:outline-none focus:border-[#E5B842] focus:ring-1 focus:ring-[#E5B842]/30 tracking-[0.3em]"
              />
            </div>
            {authError && (
              <div className="text-xs font-mono text-red-400 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                {authError}
              </div>
            )}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black tracking-widest text-sm uppercase shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              AUTHENTICATE
            </button>
          </form>

          <button
            onClick={() => {
              playWarp();
              setIsAuthenticated(true);
              sessionStorage.setItem('kyro_admin_auth', 'true');
              fetchData();
            }}
            className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-zinc-300 font-mono text-xs tracking-wider hover:bg-white/10 transition-colors cursor-pointer"
          >
            QUICK DEMO ACCESS
          </button>
        </motion.div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════
  // AUTHENTICATED DASHBOARD
  // ═══════════════════════════════════════════════════════════════
  const TABS: { id: TabId; label: string; icon: React.ElementType; count?: number }[] = [
    { id: 'overview', label: 'OVERVIEW', icon: Activity },
    { id: 'achievements', label: 'ACHIEVEMENTS', icon: Trophy, count: achievements.length },
    { id: 'players', label: 'ROSTER', icon: Gamepad2, count: players.length },
    { id: 'creators', label: 'CREATORS', icon: Video, count: creators.length },
    { id: 'divisions', label: 'DIVISIONS', icon: Shield, count: divisions.length },
    { id: 'applications', label: 'SCOUTING', icon: Users, count: applications.length },
    { id: 'transmissions', label: 'SIGNALS', icon: Mail, count: transmissions.length },
    { id: 'settings', label: 'SITE SETTINGS', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-8 sm:pt-10 pb-20 relative overflow-x-clip">
      <div className="absolute top-20 right-10 w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(229,184,66,0.045)_0%,transparent_70%)] pointer-events-none" />

      {/* Floating Save Toast */}
      {saveToast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono text-xs font-black shadow-[0_4px_25px_rgba(229,184,66,0.35)]">
          <Check className="w-4 h-4" />
          <span>{saveToast}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        {/* TOP BAR */}
        <div className="glass-card p-5 rounded-2xl border-white/15 bg-[#08080C]/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <Image
                src="/images/kyro-logo.png"
                alt="KYRO"
                width={40}
                height={40}
                unoptimized
                className="object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-black text-white tracking-wider uppercase">
                  KYRO • APEX CMS
                </h1>
                <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] font-mono font-bold flex items-center gap-1">
                  <Database className="w-3 h-3" />
                  <span>SUPABASE ONLINE</span>
                </div>
              </div>
              <div className="text-[10px] font-mono text-zinc-400 flex items-center gap-2">
                <span className="text-[#E5B842] font-bold">
                  FOUNDER: {siteSettings?.founderName || 'KRRISH SAINI'}
                </span>
                <span>•</span>
                <span>KYRO FOREVER</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={fetchData}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 transition-colors flex items-center gap-2 text-xs font-mono cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-[#E5B842]' : ''}`} />
              <span className="hidden sm:inline">SYNC DB</span>
            </button>
            <a
              href="/shopadmin"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 transition-colors text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-white" />
              <span className="hidden sm:inline">SHOP ADMIN</span>
            </a>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 transition-colors text-xs font-mono flex items-center gap-1 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4 text-[#E5B842]" />
              <span className="hidden sm:inline">VIEW SITE</span>
            </a>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-colors text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>LOCK</span>
            </button>
          </div>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playClick();
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-black shadow-[0_0_20px_rgba(229,184,66,0.35)]'
                    : 'bg-white/5 text-zinc-400 border border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[9px] ${
                      isActive ? 'bg-black/30 text-black' : 'bg-white/10 text-zinc-300'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ─── TAB: OVERVIEW ─── */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'ACTIVE ATHLETES', value: players.length, icon: Gamepad2, color: 'text-amber-400' },
                { label: 'CREATORS & STREAMERS', value: creators.length, icon: Video, color: 'text-blue-400' },
                { label: 'SCOUT APPLICATIONS', value: applications.length, icon: Users, color: 'text-emerald-400' },
                { label: 'SIGNALS & MESSAGES', value: transmissions.length, icon: Mail, color: 'text-purple-400' },
              ].map((m) => (
                <div key={m.label} className="p-5 rounded-2xl glass-card border-white/10 bg-[#08080A]/80 space-y-2">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="text-[10px] font-mono tracking-widest">{m.label}</span>
                    <m.icon className={`w-4 h-4 ${m.color}`} />
                  </div>
                  <div className="text-3xl font-black text-white font-mono">{m.value}</div>
                </div>
              ))}
            </div>

            {/* Quick Actions Card */}
            <div className="p-6 rounded-2xl glass-card border-white/10 bg-[#08080C]/80 space-y-4">
              <div className="text-xs font-mono text-[#E5B842] font-bold uppercase tracking-widest">
                CMS CONTROL CENTER • DIRECT SUPABASE POSTGRESQL LINK
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    setEditingPlayer(null);
                    setShowPlayerModal(true);
                  }}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group cursor-pointer"
                >
                  <div className="text-xs font-mono text-[#E5B842] font-bold flex items-center justify-between">
                    <span>ADD ATHLETE</span>
                    <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1 font-mono">
                    Add new pro player to BGMI or Free Fire
                  </p>
                </button>

                <button
                  onClick={() => {
                    setEditingCreator(null);
                    setShowCreatorModal(true);
                  }}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group cursor-pointer"
                >
                  <div className="text-xs font-mono text-[#E5B842] font-bold flex items-center justify-between">
                    <span>ADD CREATOR</span>
                    <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1 font-mono">
                    Add YouTube streamer or SMP talent
                  </p>
                </button>

                <button
                  onClick={() => {
                    setEditingWork(null);
                    setShowWorkModal(true);
                  }}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all group cursor-pointer"
                >
                  <div className="text-xs font-mono text-[#E5B842] font-bold flex items-center justify-between">
                    <span>ADD OPERATION</span>
                    <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1 font-mono">
                    Add tournament, jersey, or brand campaign
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB: ACHIEVEMENTS ─── */}
        {activeTab === 'achievements' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black uppercase flex items-center gap-2">
                  <span>Championship Honors & Records</span>
                  <span className="text-xs font-mono text-[#E5B842] font-bold">
                    ({achievements.length} Entries)
                  </span>
                </h2>
                <p className="text-xs text-zinc-400 font-mono mt-1">
                  Manage official tournament finishes, trophies, and milestones.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingAchievement(null);
                  setShowAchievementModal(true);
                }}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-black text-xs font-mono tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(229,184,66,0.35)] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>ADD ACHIEVEMENT</span>
              </button>
            </div>

            {achievements.length === 0 ? (
              <div className="glass-card p-12 rounded-2xl text-center space-y-4">
                <h3 className="text-base font-bold text-white uppercase">No achievements added yet</h3>
                <p className="text-xs text-zinc-400 font-mono max-w-md mx-auto">
                  Click &quot;ADD ACHIEVEMENT&quot; above to log your first championship milestone, tournament placement, or team honor.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((ach) => (
                  <div key={ach.id} className="glass-card p-5 rounded-2xl space-y-3 relative group">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-[9px] font-mono text-[#E5B842] font-bold">
                          {ach.game || 'ESPORTS'}
                        </span>
                        <div className="text-xs font-mono text-zinc-400 mt-1">{ach.year}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setEditingAchievement(ach);
                            setShowAchievementModal(true);
                          }}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteAchievement(ach.id)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-mono text-[#E5B842] font-bold">
                        {ach.placement}
                      </div>
                      <h4 className="text-base font-bold text-white uppercase">{ach.title}</h4>
                      <p className="text-xs text-zinc-400 font-mono">{ach.tournament}</p>
                    </div>

                    {ach.description && (
                      <p className="text-xs text-zinc-300 font-light line-clamp-2">
                        {ach.description}
                      </p>
                    )}

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span>{ach.division || 'KYRO'}</span>
                      {ach.prize && <span className="text-[#E5B842] font-bold">{ach.prize}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── TAB: PLAYERS ─── */}
        {activeTab === 'players' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black uppercase flex items-center gap-2">
                  <span>Roster Management</span>
                  <span className="text-xs font-mono text-[#E5B842] font-bold">
                    ({players.length} Athletes)
                  </span>
                </h2>
                <div className="flex items-center gap-2 mt-2 overflow-x-auto no-scrollbar">
                  {[
                    { id: 'ALL', label: `ALL (${players.length})` },
                    {
                      id: 'BGMI',
                      label: `BGMI (${
                        players.filter(
                          (p) =>
                            p.division === 'bgmi' ||
                            p.division === 'bgmi-boys' ||
                            p.division === 'bgmi-girls' ||
                            p.division === 'boys' ||
                            p.division === 'girls'
                        ).length
                      })`,
                    },
                    {
                      id: 'FREEFIRE',
                      label: `FREE FIRE (${
                        players.filter(
                          (p) =>
                            p.division === 'freefire' ||
                            p.division === 'ff-boys' ||
                            p.division === 'ff-girls'
                        ).length
                      })`,
                    },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setPlayerLineupFilter(tab.id as any)}
                      className={`px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        playerLineupFilter === tab.id
                          ? 'bg-[#E5B842] text-black font-black shadow-[0_0_15px_rgba(229,184,66,0.35)]'
                          : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => {
                  setEditingPlayer(null);
                  setShowPlayerModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 shadow-[0_4px_20px_rgba(229,184,66,0.3)] cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" /> ADD ATHLETE
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {players
                .filter((p) => {
                  if (playerLineupFilter === 'ALL') return true;
                  if (playerLineupFilter === 'BGMI') {
                    return (
                      p.division === 'bgmi' ||
                      p.division === 'bgmi-boys' ||
                      p.division === 'bgmi-girls' ||
                      p.division === 'boys' ||
                      p.division === 'girls'
                    );
                  }
                  if (playerLineupFilter === 'FREEFIRE') {
                    return (
                      p.division === 'freefire' ||
                      p.division === 'ff-boys' ||
                      p.division === 'ff-girls'
                    );
                  }
                  return true;
                })
                .map((p) => {
                  const isGirls = p.division === 'girls';
                  return (
                    <div
                      key={p.id}
                      className="p-4 rounded-2xl glass-card border-white/10 bg-[#08080C]/85 flex flex-col justify-between space-y-4 group hover:border-[#E5B842]/40 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#E5B842]/30 shrink-0">
                          <CyberAvatar image={p.image} name={p.ign} className="w-full h-full" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-base font-black text-white uppercase truncate group-hover:text-[#E5B842] transition-colors">
                            {p.ign}
                          </div>
                          <div className="text-[10px] font-mono text-zinc-400 uppercase truncate">
                            {p.role}
                          </div>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span
                              className={`text-[8px] font-mono px-2 py-0.5 rounded-full font-bold uppercase ${
                                isGirls
                                  ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                                  : 'bg-[#E5B842]/15 text-[#E5B842] border border-[#E5B842]/30'
                              }`}
                            >
                              {isGirls ? 'GIRLS' : 'BOYS'}
                            </span>
                            <span className="text-[9px] font-mono text-zinc-400 uppercase font-bold">
                              {p.status}
                            </span>
                          </div>
                        </div>
                      </div>

                  <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[10px] border-t border-white/10 pt-2">
                    <div className="p-1 rounded bg-white/[0.02]">
                      <div className="text-zinc-500">KD</div>
                      <div className="font-bold text-white">{p.stats?.kd}</div>
                    </div>
                    <div className="p-1 rounded bg-white/[0.02]">
                      <div className="text-zinc-500">MATCH</div>
                      <div className="font-bold text-white">{p.stats?.matches}</div>
                    </div>
                    <div className="p-1 rounded bg-white/[0.02]">
                      <div className="text-zinc-500">WIN</div>
                      <div className="font-bold text-[#E5B842]">{p.stats?.winRate}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/5">
                    <button
                      onClick={() => {
                        setEditingPlayer(p);
                        setShowPlayerModal(true);
                      }}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeletePlayer(p.id)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        )}

        {/* ─── TAB: CREATORS ─── */}
        {activeTab === 'creators' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-lg font-black uppercase flex items-center gap-2">
                <span>Creator Network</span>
                <span className="text-xs font-mono text-[#E5B842] font-bold">
                  ({creators.length} Creators)
                </span>
              </h2>
              <button
                onClick={() => {
                  setEditingCreator(null);
                  setShowCreatorModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 shadow-[0_4px_20px_rgba(229,184,66,0.3)] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> ADD CREATOR
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {creators.map((c) => (
                <div
                  key={c.id}
                  className="p-5 rounded-2xl glass-card border-white/10 bg-[#08080C]/85 flex flex-col justify-between space-y-4 group hover:border-[#E5B842]/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-[#E5B842]/30 shrink-0">
                      <CyberAvatar image={c.avatar} name={c.name} className="w-full h-full" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-base font-black text-white uppercase truncate group-hover:text-[#E5B842] transition-colors">
                        {c.name}
                      </div>
                      <div className="text-xs font-mono text-zinc-400 truncate">{c.handle}</div>
                      <div className="text-[10px] font-mono text-[#E5B842] font-bold uppercase">
                        {c.category}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs border-t border-white/10 pt-3">
                    <div className="p-2 rounded-lg bg-white/[0.02]">
                      <div className="text-[9px] text-zinc-500 uppercase">AUDIENCE</div>
                      <div className="font-bold text-white">
                        {c.metrics?.followers || c.metrics?.subscribers || '250K+'}
                      </div>
                    </div>
                    <div className="p-2 rounded-lg bg-white/[0.02]">
                      <div className="text-[9px] text-zinc-500 uppercase">IMPRESSIONS</div>
                      <div className="font-bold text-[#E5B842]">
                        {c.metrics?.views || '15M+'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/5">
                    <button
                      onClick={() => {
                        setEditingCreator(c);
                        setShowCreatorModal(true);
                      }}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteCreator(c.id)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB: DIVISIONS ─── */}
        {activeTab === 'divisions' && (
          <div className="space-y-4">
            <h2 className="text-lg font-black uppercase">Competitive Lineups Management (Boys & Girls)</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(divisions.length > 0 ? divisions : STATIC_DIVISIONS).map((d) => (
                <div
                  key={d.id}
                  className="p-6 rounded-[24px] glass-card border-white/10 bg-[#08080A]/90 space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#E5B842] font-bold tracking-widest uppercase">
                        {d.tier}
                      </span>
                      <h3 className="text-2xl font-black text-white uppercase">{d.name}</h3>
                      <div className="text-xs font-mono text-zinc-400">{d.gameTitle}</div>
                    </div>
                    <button
                      onClick={() => {
                        setEditingDivision(d);
                        setShowDivisionModal(true);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono text-xs font-bold uppercase flex items-center gap-1 shadow-sm cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" /> EDIT
                    </button>
                  </div>

                  <p className="text-xs text-zinc-300 font-light leading-relaxed">
                    {d.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs pt-3 border-t border-white/10">
                    <div className="p-2 rounded-xl bg-white/[0.02]">
                      <div className="text-[10px] text-zinc-400">WIN RATE</div>
                      <div className="font-bold text-white">{d.winRate}</div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/[0.02]">
                      <div className="text-[10px] text-zinc-400">TROPHIES</div>
                      <div className="font-bold text-[#E5B842]">{d.trophies}</div>
                    </div>
                    <div className="p-2 rounded-xl bg-white/[0.02]">
                      <div className="text-[10px] text-zinc-400">RANKING</div>
                      <div className="font-bold text-emerald-400 truncate">{d.ranking}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}



        {/* ─── TAB: WORKS & OPERATIONS ─── */}
        {activeTab === 'works' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-lg font-black uppercase flex items-center gap-2">
                <span>Operations & Creative Archive</span>
                <span className="text-xs font-mono text-[#E5B842] font-bold">
                  ({works.length} Items)
                </span>
              </h2>
              <button
                onClick={() => {
                  setEditingWork(null);
                  setShowWorkModal(true);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5 shadow-[0_4px_20px_rgba(229,184,66,0.3)] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> ADD OPERATION
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {works.map((w) => (
                <div
                  key={w.id}
                  className="p-5 rounded-2xl glass-card border-white/10 bg-[#08080C]/85 flex flex-col justify-between space-y-4 group hover:border-[#E5B842]/40 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E5B842]/10 border border-[#E5B842]/30 text-[#E5B842] font-bold">
                        {w.category}
                      </span>
                      <span className="text-zinc-500">{w.year}</span>
                    </div>
                    <h4 className="text-base font-black text-white uppercase group-hover:text-[#E5B842] transition-colors">
                      {w.title}
                    </h4>
                    <p className="text-xs text-zinc-400 line-clamp-2 font-light">
                      {w.description}
                    </p>
                    {w.metric && (
                      <div className="text-[10px] font-mono text-zinc-300">
                        IMPACT: <strong className="text-white">{w.metric}</strong>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/5">
                    <button
                      onClick={() => {
                        setEditingWork(w);
                        setShowWorkModal(true);
                      }}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteWork(w.id)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB: APPLICATIONS ─── */}
        {activeTab === 'applications' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-lg font-black uppercase">Scouting Matrix Applications</h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={exportCSV}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs flex items-center gap-1.5 border border-white/10 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> EXPORT CSV
                </button>
              </div>
            </div>

            {/* Mobile Candidate Cards */}
            <div className="md:hidden space-y-3">
              {filteredApps.map((a) => (
                <div
                  key={a.id}
                  className="p-4 rounded-2xl glass-card border-white/10 bg-[#08080C]/85 space-y-3 font-mono text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-black text-sm text-white truncate">{a.name}</div>
                      <div className="text-[#E5B842] font-bold mt-0.5 truncate">{a.handleOrIgn}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] shrink-0">
                      {a.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="text-zinc-400 text-[11px] truncate">{a.divisionOrCategory}</span>
                    <button
                      onClick={() => setSelectedApp(a)}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer shrink-0"
                    >
                      REVIEW
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Scouting Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-zinc-400">
                    <th className="p-3">CANDIDATE</th>
                    <th className="p-3">IGN / HANDLE</th>
                    <th className="p-3">DIVISION</th>
                    <th className="p-3">STATUS</th>
                    <th className="p-3 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredApps.map((a) => (
                    <tr key={a.id} className="hover:bg-white/[0.02]">
                      <td className="p-3 font-bold text-white">{a.name}</td>
                      <td className="p-3 text-[#E5B842]">{a.handleOrIgn}</td>
                      <td className="p-3">{a.divisionOrCategory}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px]">
                          {a.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => setSelectedApp(a)}
                          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-white text-[11px] cursor-pointer"
                        >
                          REVIEW
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB: TRANSMISSIONS ─── */}
        {activeTab === 'transmissions' && (
          <div className="space-y-4">
            <h2 className="text-lg font-black uppercase">Incoming Transmission Signals</h2>

            <div className="space-y-3">
              {transmissions.map((t) => (
                <div
                  key={t.id}
                  className="p-5 rounded-2xl glass-card border-white/10 bg-[#08080C]/85 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-black text-white uppercase">
                        {t.name}
                      </span>
                      <span className="text-[10px] font-mono text-[#E5B842] uppercase">
                        {t.category}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500">
                        {new Date(t.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-zinc-400">{t.email}</div>
                    <p className="text-xs text-zinc-300 font-light mt-2">{t.message}</p>
                  </div>

                  <div className="flex items-center flex-wrap gap-2 shrink-0">
                    {(['UNREAD', 'IN_REVIEW', 'REPLIED', 'ARCHIVED'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => handleUpdateTransStatus(t.id, st)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer ${
                          t.status === st
                            ? 'bg-[#E5B842] text-black font-extrabold shadow-sm'
                            : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                    <button
                      onClick={() => handleDeleteTrans(t.id)}
                      className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB: SETTINGS ─── */}
        {activeTab === 'settings' && siteSettings && (
          <SettingsPanel settings={siteSettings} onSave={handleSaveSettings} />
        )}
      </div>

      {/* ═══ MODALS ═══ */}
      {showPlayerModal && (
        <PlayerFormModal
          player={editingPlayer}
          onClose={() => {
            setShowPlayerModal(false);
            setEditingPlayer(null);
          }}
          onSave={handleSavePlayer}
        />
      )}

      {showCreatorModal && (
        <CreatorFormModal
          creator={editingCreator}
          onClose={() => {
            setShowCreatorModal(false);
            setEditingCreator(null);
          }}
          onSave={handleSaveCreator}
        />
      )}

      {showDivisionModal && editingDivision && (
        <DivisionFormModal
          division={editingDivision}
          onClose={() => {
            setShowDivisionModal(false);
            setEditingDivision(null);
          }}
          onSave={handleSaveDivision}
        />
      )}

      {showAchievementModal && (
        <AchievementFormModal
          achievement={editingAchievement}
          onClose={() => {
            setShowAchievementModal(false);
            setEditingAchievement(null);
          }}
          onSave={handleSaveAchievement}
        />
      )}

      {showWorkModal && (
        <WorkFormModal
          work={editingWork}
          onClose={() => {
            setShowWorkModal(false);
            setEditingWork(null);
          }}
          onSave={handleSaveWork}
        />
      )}

      {selectedApp && (
        <AppDetailModal
          app={selectedApp}
          onClose={() => setSelectedApp(null)}
          onUpdateStatus={handleUpdateAppStatus}
          onDelete={handleDeleteApp}
        />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// ACHIEVEMENT FORM MODAL
// ═══════════════════════════════════════════════════════════════════
function AchievementFormModal({
  achievement,
  onClose,
  onSave,
}: {
  achievement: any | null;
  onClose: () => void;
  onSave: (form: any) => void;
}) {
  const isEdit = !!achievement;
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({
    id: achievement?.id || '',
    title: achievement?.title || '',
    tournament: achievement?.tournament || '',
    placement: achievement?.placement || '',
    division: achievement?.division || 'KYRO BGMI',
    game: achievement?.game || 'BGMI',
    year: achievement?.year || '2026',
    prize: achievement?.prize || '',
    description: achievement?.description || '',
  });

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('kyro-fullscreen-modal-open');
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove('kyro-fullscreen-modal-open');
    };
  }, []);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!form.title || !form.tournament) return;
    onSave(form);
  };

  if (!mounted) return null;

  return createPortal(
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-[99999] bg-[#07070A] overflow-y-auto text-white overscroll-contain"
    >
      <div className="min-h-full flex flex-col pb-20">
        {/* STICKY TOP ACTION HEADER */}
        <div className="sticky top-0 z-30 bg-[#0A0A0E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">CLOSE</span>
            </button>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-xl font-black uppercase text-white tracking-tight flex items-center gap-2 truncate">
                <span className="truncate">{isEdit ? `EDIT ACHIEVEMENT: ${form.title}` : 'ADD ACHIEVEMENT'}</span>
              </h3>
              <p className="text-[10px] sm:text-[11px] font-mono text-[#E5B842] truncate">
                FULL SCREEN DOSSIER &amp; SUPABASE SYNC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onClose}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL
            </button>
            <button
              onClick={() => handleSubmit()}
              className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-[11px] sm:text-xs uppercase flex items-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(229,184,66,0.35)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isEdit ? 'UPDATE' : 'PUBLISH'}</span>
            </button>
          </div>
        </div>

        {/* EXPANSIVE DOSSIER BODY */}
        <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-8 space-y-6">
          <div className="space-y-4">
            <GlassInput
              label="Achievement Title *"
              value={form.title}
              onChange={(v) => setForm({ ...form, title: v })}
              placeholder="e.g. BGIS 2026 Grand Finals"
            />
            <GlassInput
              label="Tournament / League Name *"
              value={form.tournament}
              onChange={(v) => setForm({ ...form, tournament: v })}
              placeholder="e.g. Battlegrounds Mobile India Series"
            />
            <GlassInput
              label="Placement / Finish *"
              value={form.placement}
              onChange={(v) => setForm({ ...form, placement: v })}
              placeholder="e.g. 1st Place • Champions, Finalist, Podium"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <GlassInput
                label="Game / Discipline"
                value={form.game}
                onChange={(v) => setForm({ ...form, game: v })}
                placeholder="e.g. BGMI, Free Fire MAX"
              />
              <GlassInput
                label="Year"
                value={form.year}
                onChange={(v) => setForm({ ...form, year: v })}
                placeholder="2026"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <GlassInput
                label="Division / Lineup"
                value={form.division}
                onChange={(v) => setForm({ ...form, division: v })}
                placeholder="e.g. KYRO BOYS, KYRO GIRLS, KYRO ESPORTS"
              />
              <GlassInput
                label="Prize / Reward (Optional)"
                value={form.prize}
                onChange={(v) => setForm({ ...form, prize: v })}
                placeholder="e.g. ₹50,000 INR"
              />
            </div>

            <GlassInput
              label="Description & Context"
              value={form.description}
              onChange={(v) => setForm({ ...form, description: v })}
              placeholder="Tournament highlights, final clutch moments, or match details"
              textarea
            />
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL &amp; DISCARD
            </button>
            <button
              type="button"
              onClick={() => handleSubmit()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:scale-[1.01] transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" /> {isEdit ? 'UPDATE ACHIEVEMENT' : 'PUBLISH ACHIEVEMENT'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ═══════════════════════════════════════════════════════════════════
// PLAYER FORM MODAL
// ═══════════════════════════════════════════════════════════════════
function PlayerFormModal({
  player,
  onClose,
  onSave,
}: {
  player: PlayerData | null;
  onClose: () => void;
  onSave: (p: PlayerData) => void;
}) {
  const isEdit = !!player;
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<PlayerData>(
    player || {
      id: '',
      ign: '',
      fullName: '',
      role: 'ASSAULT LEAD',
      division: 'boys',
      divisionName: 'BOYS LINEUP',
      stats: { kd: 6.5, matches: 200, winRate: '50%', avgDamage: 1200, clutchRate: '75%', mvpTitles: 10, headshotRate: '45%' },
      status: 'ACTIVE',
      image: '',
      device: 'ROG Phone 8 Pro',
      origin: 'Rajasthan, India',
      signatureWeapon: 'M416 + Spray',
      quote: '',
      journey: '',
      gear: {
        device: 'ROG Phone 8 Pro (165Hz AMOLED)',
        headset: 'HyperX Cloud Alpha Wireless',
        controls: '4-Finger Claw • Full Gyroscope',
        refreshRate: '120 FPS Locked',
        sensitivity: 'Camera: 110% • ADS: 95% • Gyro ADS: 320%',
      },
      achievements: [],
      socials: { instagram: '', twitter: '', youtube: '' },
    }
  );

  const [achievementsText, setAchievementsText] = useState<string>(
    (form.achievements || []).join('\n')
  );

  const updateField = (field: keyof PlayerData, val: any) =>
    setForm((prev) => ({ ...prev, [field]: val }));

  const handleSubmit = () => {
    const parsedAchievements = achievementsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      ...form,
      achievements: parsedAchievements,
    });
  };

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('kyro-fullscreen-modal-open');
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove('kyro-fullscreen-modal-open');
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-[99999] bg-[#07070A] overflow-y-auto text-white overscroll-contain"
    >
      <div className="min-h-full flex flex-col pb-20">
        {/* STICKY TOP ACTION HEADER */}
        <div className="sticky top-0 z-30 bg-[#0A0A0E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">CLOSE</span>
            </button>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-xl font-black uppercase text-white tracking-tight flex items-center gap-2 truncate">
                <span className="truncate">{isEdit ? `EDIT ATHLETE: ${form.ign}` : 'ADD PRO ATHLETE'}</span>
              </h3>
              <p className="text-[10px] sm:text-[11px] font-mono text-[#E5B842] truncate">
                FULL SCREEN DOSSIER &amp; SUPABASE SYNC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onClose}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL
            </button>
            <button
              onClick={handleSubmit}
              className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-[11px] sm:text-xs uppercase flex items-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(229,184,66,0.35)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">SAVE ATHLETE</span>
              <span className="sm:hidden">SAVE</span>
            </button>
          </div>
        </div>

      {/* EXPANSIVE FULL-SCREEN DOSSIER BODY */}
      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-8 space-y-8">

        {/* PRIMARY VITALS */}
        <div className="space-y-3">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase tracking-wider">
            Primary Identity
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <GlassInput
              label="In-Game Name (IGN)"
              value={form.ign}
              onChange={(v) => updateField('ign', v)}
              placeholder="e.g. VORTEX"
            />
            <GlassInput
              label="Full Real Name"
              value={form.fullName}
              onChange={(v) => updateField('fullName', v)}
              placeholder="e.g. Aarav Sharma"
            />
            <GlassSelect
              label="Lineup / Division"
              value={form.division}
              onChange={(v) => {
                updateField('division', v);
                const nameMap: Record<string, string> = {
                  'bgmi': 'KYRO BGMI',
                  'freefire': 'KYRO FREE FIRE',
                  'bgmi-boys': 'KYRO BGMI',
                  'bgmi-girls': 'KYRO BGMI',
                  'ff-boys': 'KYRO FREE FIRE',
                  'ff-girls': 'KYRO FREE FIRE',
                  'boys': 'KYRO BGMI',
                  'girls': 'KYRO BGMI',
                };
                updateField('divisionName', nameMap[v] || v.toUpperCase());
              }}
              options={[
                { value: 'bgmi', label: 'KYRO BGMI (BATTLEGROUNDS MOBILE INDIA)' },
                { value: 'freefire', label: 'KYRO FREE FIRE (FREE FIRE MAX)' },
              ]}
            />
            <GlassSelect
              label="Roster Status"
              value={form.status}
              onChange={(v) => updateField('status', v)}
              options={[
                { value: 'ACTIVE', label: 'ACTIVE' },
                { value: 'CAPTAIN', label: 'CAPTAIN' },
                { value: 'MVP', label: 'MVP' },
                { value: 'BENCH', label: 'BENCH' },
              ]}
            />
            <GlassInput
              label="Combat Role"
              value={form.role}
              onChange={(v) => updateField('role', v)}
              placeholder="e.g. IGL / ASSAULT LEAD"
            />
            <GlassInput
              label="Origin / City"
              value={form.origin}
              onChange={(v) => updateField('origin', v)}
              placeholder="e.g. Jaipur, Rajasthan"
            />
            <GlassInput
              label="Signature Weapon"
              value={form.signatureWeapon}
              onChange={(v) => updateField('signatureWeapon', v)}
              placeholder="e.g. M416 + 6x Spray / AWM"
            />
            <GlassInput
              label="Custom Photo URL (optional)"
              value={form.image}
              onChange={(v) => updateField('image', v)}
              placeholder="Leave empty for cyber badge"
            />
          </div>
        </div>

        {/* NARRATIVE & LORE */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase tracking-wider">
            Dossier Quote & Career Journey
          </div>
          <GlassInput
            label="Personal Quote / Creed"
            value={form.quote || ''}
            onChange={(v) => updateField('quote', v)}
            placeholder="e.g. In the final circle, hesitation is extinction."
          />
          <GlassInput
            label="Player Career Journey & Background (shown in Profile Modal)"
            value={form.journey || ''}
            onChange={(v) => updateField('journey', v)}
            textarea
            placeholder="Full career trajectory and championship origin..."
          />
        </div>

        {/* PERFORMANCE STATS */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase tracking-wider">
            Match Performance Stats
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <GlassInput
              label="K/D Ratio"
              value={form.stats?.kd?.toString() || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  stats: { ...prev.stats, kd: parseFloat(v) || 0 },
                }))
              }
            />
            <GlassInput
              label="Win Rate"
              value={form.stats?.winRate || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  stats: { ...prev.stats, winRate: v },
                }))
              }
              placeholder="51.2%"
            />
            <GlassInput
              label="Matches Played"
              value={form.stats?.matches?.toString() || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  stats: { ...prev.stats, matches: parseInt(v) || 0 },
                }))
              }
            />
            <GlassInput
              label="Average Damage"
              value={form.stats?.avgDamage?.toString() || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  stats: { ...prev.stats, avgDamage: parseInt(v) || 0 },
                }))
              }
            />
            <GlassInput
              label="MVP Titles"
              value={form.stats?.mvpTitles?.toString() || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  stats: { ...prev.stats, mvpTitles: parseInt(v) || 0 },
                }))
              }
            />
            <GlassInput
              label="Clutch Rate"
              value={form.stats?.clutchRate || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  stats: { ...prev.stats, clutchRate: v },
                }))
              }
              placeholder="78%"
            />
            <GlassInput
              label="Headshot Rate"
              value={form.stats?.headshotRate || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  stats: { ...prev.stats, headshotRate: v },
                }))
              }
              placeholder="54.6%"
            />
            <GlassInput
              label="Total Career Kills"
              value={form.stats?.totalKills?.toString() || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  stats: { ...prev.stats, totalKills: parseInt(v) || 0 },
                }))
              }
            />
          </div>
        </div>

        {/* HARDWARE & PRO GEAR */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase tracking-wider">
            Pro Hardware & Ergonomics
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <GlassInput
              label="Primary Phone / Device"
              value={form.device}
              onChange={(v) => {
                updateField('device', v);
                setForm((prev) => ({
                  ...prev,
                  gear: { ...prev.gear, device: v },
                }));
              }}
              placeholder="e.g. ROG Phone 8 Pro (165Hz)"
            />
            <GlassInput
              label="Pro Tournament Headset"
              value={form.gear?.headset || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  gear: { ...prev.gear, headset: v },
                }))
              }
              placeholder="e.g. HyperX Cloud Alpha Wireless"
            />
            <GlassInput
              label="Controls / Grip Style"
              value={form.gear?.controls || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  gear: { ...prev.gear, controls: v },
                }))
              }
              placeholder="e.g. 4-Finger Claw • Full Gyroscope"
            />
            <GlassInput
              label="Sensitivity & Calibration"
              value={form.gear?.sensitivity || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  gear: { ...prev.gear, sensitivity: v },
                }))
              }
              placeholder="e.g. Camera: 110% • Gyro ADS: 320%"
            />
          </div>
        </div>

        {/* ACHIEVEMENTS & HONORS */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase tracking-wider">
            Honors & Achievements (One per line)
          </div>
          <GlassInput
            label="Championship Titles & Awards"
            value={achievementsText}
            onChange={(v) => setAchievementsText(v)}
            textarea
            placeholder="BGIS 2026 Grand Finals MVP&#10;Rajasthan Esports Apex Champion&#10;Highest K/D in BMPS Qualifier"
          />
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 pb-8">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
          >
            CANCEL &amp; DISCARD
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:scale-[1.01] transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" /> {isEdit ? 'UPDATE ATHLETE IN DATABASE' : 'SAVE ATHLETE TO SUPABASE'}
          </button>
        </div>
      </div>
    </div>
  </div>,
  document.body
);
}

// ═══════════════════════════════════════════════════════════════════
// CREATOR FORM MODAL
// ═══════════════════════════════════════════════════════════════════
function CreatorFormModal({
  creator,
  onClose,
  onSave,
}: {
  creator: CreatorData | null;
  onClose: () => void;
  onSave: (c: CreatorData) => void;
}) {
  const isEdit = !!creator;
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<CreatorData>(
    creator || {
      id: '',
      name: '',
      handle: '',
      category: 'STREAMING',
      role: 'LEAD STREAMER',
      avatar: '',
      banner: '',
      metrics: { followers: '350K+', subscribers: '200K', views: '15M+' },
      platforms: { youtube: '', instagram: '', discord: '', twitch: '' },
      highlights: [],
      status: 'VERIFIED CREATOR',
    }
  );

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('kyro-fullscreen-modal-open');
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove('kyro-fullscreen-modal-open');
    };
  }, []);

  const updateField = (field: keyof CreatorData, val: any) =>
    setForm((prev) => ({ ...prev, [field]: val }));

  if (!mounted) return null;

  return createPortal(
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-[99999] bg-[#07070A] overflow-y-auto text-white overscroll-contain"
    >
      <div className="min-h-full flex flex-col pb-20">
        {/* STICKY TOP ACTION HEADER */}
        <div className="sticky top-0 z-30 bg-[#0A0A0E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">CLOSE</span>
            </button>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-xl font-black uppercase text-white tracking-tight flex items-center gap-2 truncate">
                <span className="truncate">{isEdit ? `EDIT CREATOR: ${form.name}` : 'ADD CREATOR'}</span>
              </h3>
              <p className="text-[10px] sm:text-[11px] font-mono text-[#E5B842] truncate">
                CREATOR NETWORK DOSSIER &amp; SUPABASE SYNC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onClose}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL
            </button>
            <button
              onClick={() => onSave(form)}
              className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-[11px] sm:text-xs uppercase flex items-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(229,184,66,0.35)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isEdit ? 'UPDATE CREATOR' : 'ADD TO NETWORK'}</span>
              <span className="sm:hidden">{isEdit ? 'UPDATE' : 'ADD'}</span>
            </button>
          </div>
        </div>

        {/* EXPANSIVE DOSSIER BODY */}
        <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <GlassInput
              label="Name *"
              value={form.name}
              onChange={(v) => updateField('name', v)}
              placeholder="e.g. Valkyrie"
            />
            <GlassInput
              label="Handle *"
              value={form.handle}
              onChange={(v) => updateField('handle', v)}
              placeholder="e.g. @valkyrie_kyro"
            />
            <GlassSelect
              label="Category"
              value={form.category}
              onChange={(v) => updateField('category', v)}
              options={[
                { value: 'STREAMING', label: 'STREAMING' },
                { value: 'YOUTUBE', label: 'YOUTUBE' },
                { value: 'MINECRAFT_SMP', label: 'MINECRAFT SMP' },
              ]}
            />
            <GlassInput
              label="Role / Title"
              value={form.role || ''}
              onChange={(v) => updateField('role', v)}
              placeholder="e.g. PRO VOD ANALYST"
            />
            <GlassInput
              label="Audience Reach / Followers"
              value={form.metrics?.followers || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  metrics: { ...prev.metrics, followers: v },
                }))
              }
              placeholder="e.g. 450K+"
            />
            <GlassInput
              label="Total Views"
              value={form.metrics?.views || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  metrics: { ...prev.metrics, views: v },
                }))
              }
              placeholder="e.g. 25M+"
            />
            <GlassInput
              label="Avatar URL (optional)"
              value={form.avatar}
              onChange={(v) => updateField('avatar', v)}
              placeholder="Leave empty for cyber badge"
            />
            <GlassInput
              label="Banner URL (optional)"
              value={form.banner}
              onChange={(v) => updateField('banner', v)}
              placeholder="Leave empty for carbon pattern"
            />
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL &amp; DISCARD
            </button>
            <button
              type="button"
              onClick={() => onSave(form)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:scale-[1.01] transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" /> {isEdit ? 'UPDATE CREATOR' : 'ADD TO NETWORK'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ═══════════════════════════════════════════════════════════════════
// DIVISION FORM MODAL
// ═══════════════════════════════════════════════════════════════════
function DivisionFormModal({
  division,
  onClose,
  onSave,
}: {
  division: DivisionData;
  onClose: () => void;
  onSave: (d: DivisionData) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<DivisionData>(division);

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('kyro-fullscreen-modal-open');
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove('kyro-fullscreen-modal-open');
    };
  }, []);

  const updateField = (field: keyof DivisionData, val: any) =>
    setForm((prev) => ({ ...prev, [field]: val }));

  if (!mounted) return null;

  return createPortal(
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-[99999] bg-[#07070A] overflow-y-auto text-white overscroll-contain"
    >
      <div className="min-h-full flex flex-col pb-20">
        {/* STICKY TOP ACTION HEADER */}
        <div className="sticky top-0 z-30 bg-[#0A0A0E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">CLOSE</span>
            </button>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-xl font-black uppercase text-white tracking-tight flex items-center gap-2 truncate">
                <span className="truncate">EDIT DIVISION: {form.name}</span>
              </h3>
              <p className="text-[10px] sm:text-[11px] font-mono text-[#E5B842] truncate">
                COMPETITIVE DIVISION DOSSIER &amp; SUPABASE SYNC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onClose}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL
            </button>
            <button
              onClick={() => onSave(form)}
              className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-[11px] sm:text-xs uppercase flex items-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(229,184,66,0.35)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">UPDATE DIVISION</span>
              <span className="sm:hidden">UPDATE</span>
            </button>
          </div>
        </div>

        {/* EXPANSIVE DOSSIER BODY */}
        <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <GlassInput
              label="Division Name"
              value={form.name}
              onChange={(v) => updateField('name', v)}
            />
            <GlassInput
              label="Game Title"
              value={form.gameTitle}
              onChange={(v) => updateField('gameTitle', v)}
            />
            <GlassInput
              label="Tier / Circuit"
              value={form.tier}
              onChange={(v) => updateField('tier', v)}
            />
            <GlassInput
              label="Regional Ranking"
              value={form.ranking}
              onChange={(v) => updateField('ranking', v)}
            />
            <GlassInput
              label="Win Rate"
              value={form.winRate}
              onChange={(v) => updateField('winRate', v)}
            />
            <GlassInput
              label="Trophies / Titles"
              value={form.trophies?.toString() || '0'}
              onChange={(v) => updateField('trophies', parseInt(v) || 0)}
            />
            <div className="sm:col-span-2">
              <GlassInput
                label="Banner Image URL (optional)"
                value={form.bannerImage}
                onChange={(v) => updateField('bannerImage', v)}
                placeholder="Leave empty for cybernetic carbon pattern"
              />
            </div>
            <div className="sm:col-span-2">
              <GlassInput
                label="Description"
                value={form.description}
                onChange={(v) => updateField('description', v)}
                textarea
              />
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL &amp; DISCARD
            </button>
            <button
              type="button"
              onClick={() => onSave(form)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:scale-[1.01] transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" /> UPDATE DIVISION
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ═══════════════════════════════════════════════════════════════════
// WORK FORM MODAL
// ═══════════════════════════════════════════════════════════════════
function WorkFormModal({
  work,
  onClose,
  onSave,
}: {
  work: WorkData | null;
  onClose: () => void;
  onSave: (w: WorkData) => void;
}) {
  const isEdit = !!work;
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<WorkData>(
    work || {
      id: '',
      title: '',
      category: 'ESPORTS',
      year: '2026',
      client: 'KYRO HQ',
      description: '',
      metric: '',
      tags: [],
      image: '',
    }
  );

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('kyro-fullscreen-modal-open');
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove('kyro-fullscreen-modal-open');
    };
  }, []);

  const updateField = (field: keyof WorkData, val: any) =>
    setForm((prev) => ({ ...prev, [field]: val }));

  if (!mounted) return null;

  return createPortal(
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-[99999] bg-[#07070A] overflow-y-auto text-white overscroll-contain"
    >
      <div className="min-h-full flex flex-col pb-20">
        {/* STICKY TOP ACTION HEADER */}
        <div className="sticky top-0 z-30 bg-[#0A0A0E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">CLOSE</span>
            </button>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-xl font-black uppercase text-white tracking-tight flex items-center gap-2 truncate">
                <span className="truncate">{isEdit ? `EDIT OPERATION: ${form.title}` : 'ADD OPERATION'}</span>
              </h3>
              <p className="text-[10px] sm:text-[11px] font-mono text-[#E5B842] truncate">
                CREATIVE OPERATION DOSSIER &amp; SUPABASE SYNC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onClose}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL
            </button>
            <button
              onClick={() => onSave(form)}
              className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-[11px] sm:text-xs uppercase flex items-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(229,184,66,0.35)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isEdit ? 'UPDATE OPERATION' : 'ADD OPERATION'}</span>
              <span className="sm:hidden">{isEdit ? 'UPDATE' : 'ADD'}</span>
            </button>
          </div>
        </div>

        {/* EXPANSIVE DOSSIER BODY */}
        <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <GlassInput
              label="Title *"
              value={form.title}
              onChange={(v) => updateField('title', v)}
              placeholder="e.g. BGIS FINALS BROADCAST"
            />
            <GlassSelect
              label="Category"
              value={form.category}
              onChange={(v) => updateField('category', v)}
              options={[
                { value: 'ESPORTS', label: 'ESPORTS' },
                { value: 'JERSEY', label: 'JERSEY' },
                { value: 'TOURNAMENT', label: 'TOURNAMENT' },
                { value: 'BRAND', label: 'BRAND' },
                { value: 'MOTION', label: 'MOTION' },
              ]}
            />
            <GlassInput
              label="Year"
              value={form.year}
              onChange={(v) => updateField('year', v)}
              placeholder="e.g. 2026"
            />
            <GlassInput
              label="Impact Metric"
              value={form.metric || ''}
              onChange={(v) => updateField('metric', v)}
              placeholder="e.g. 2.4M VIEWS"
            />
            <div className="sm:col-span-2">
              <GlassInput
                label="Custom Image URL (optional)"
                value={form.image}
                onChange={(v) => updateField('image', v)}
                placeholder="Leave empty for cybernetic blueprint"
              />
            </div>
            <div className="sm:col-span-2">
              <GlassInput
                label="Description"
                value={form.description}
                onChange={(v) => updateField('description', v)}
                textarea
              />
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL &amp; DISCARD
            </button>
            <button
              type="button"
              onClick={() => onSave(form)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:scale-[1.01] transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" /> {isEdit ? 'UPDATE OPERATION' : 'ADD OPERATION'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ═══════════════════════════════════════════════════════════════════
// APP DETAIL MODAL
// ═══════════════════════════════════════════════════════════════════
function AppDetailModal({
  app,
  onClose,
  onUpdateStatus,
  onDelete,
}: {
  app: AdminApplication;
  onClose: () => void;
  onUpdateStatus: (id: string, status: AdminApplication['status']) => void;
  onDelete: (id: string) => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('kyro-fullscreen-modal-open');
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove('kyro-fullscreen-modal-open');
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-[99999] bg-[#07070A] overflow-y-auto text-white overscroll-contain"
    >
      <div className="min-h-full flex flex-col pb-20">
        {/* STICKY TOP ACTION HEADER */}
        <div className="sticky top-0 z-30 bg-[#0A0A0E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">CLOSE</span>
            </button>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-xl font-black uppercase text-white tracking-tight flex items-center gap-2 truncate">
                <span className="truncate">DOSSIER: {app.name}</span>
              </h3>
              <p className="text-[10px] sm:text-[11px] font-mono text-[#E5B842] truncate">
                KYRO SCOUT RECRUITMENT EVALUATION
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => {
                onDelete(app.id);
                onClose();
              }}
              className="px-3 sm:px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 font-mono text-[11px] sm:text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">DELETE</span>
            </button>
            <button
              onClick={onClose}
              className="px-3.5 sm:px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-mono text-[11px] sm:text-xs font-bold cursor-pointer"
            >
              DONE
            </button>
          </div>
        </div>

        {/* EXPANSIVE DOSSIER BODY */}
        <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-zinc-500 text-[10px] uppercase font-bold">In-Game Name (IGN)</div>
              <div className="text-white font-black text-base mt-1">{app.handleOrIgn}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-zinc-500 text-[10px] uppercase font-bold">Category</div>
              <div className="text-white font-black text-base mt-1">{app.type}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-zinc-500 text-[10px] uppercase font-bold">Division / Spec</div>
              <div className="text-white font-black text-base mt-1">{app.divisionOrCategory}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-zinc-500 text-[10px] uppercase font-bold">Candidate Email</div>
              <div className="text-white font-bold text-xs mt-1 break-all">{app.email}</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 font-mono text-xs space-y-2">
            <div className="text-zinc-400 uppercase font-bold text-[11px] tracking-wider">
              Tournament Record &amp; Competitive Experience
            </div>
            <div className="text-zinc-200 leading-relaxed whitespace-pre-line text-sm">
              {app.experience}
            </div>
          </div>

          {app.portfolioOrVod && (
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <a
                href={app.portfolioOrVod}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#E5B842] hover:underline"
              >
                <ExternalLink className="w-4 h-4" /> VIEW APPLICANT VOD / HIGHLIGHT PORTFOLIO
              </a>
            </div>
          )}

          <div className="pt-4 space-y-3">
            <div className="text-xs font-mono text-zinc-400 uppercase font-bold">
              Update Candidate Scouting Status:
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {(['PENDING', 'SHORTLISTED', 'TRIAL_INVITED', 'REJECTED'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => onUpdateStatus(app.id, s)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-mono uppercase font-bold transition-all cursor-pointer ${
                    app.status === s
                      ? 'bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-black shadow-[0_0_15px_rgba(229,184,66,0.35)]'
                      : 'bg-white/5 text-zinc-400 border border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {s.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ═══════════════════════════════════════════════════════════════════
// SETTINGS PANEL
// ═══════════════════════════════════════════════════════════════════
function SettingsPanel({
  settings,
  onSave,
}: {
  settings: SiteSettingsData;
  onSave: (s: SiteSettingsData) => void;
}) {
  const [form, setForm] = useState<SiteSettingsData>(settings);
  const [marqueeText, setMarqueeText] = useState<string>(
    (settings.marqueeItems || [
      'KYRO ESPORTS',
      'KYRO FOREVER',
      'THE PACK',
      'COMPETE',
      'CREATE',
      'CONNECT',
      'JAIPUR RAJASTHAN',
      'CHAMPIONSHIP CULTURE',
    ]).join(', ')
  );

  useEffect(() => {
    setForm(settings);
    if (settings.marqueeItems) {
      setMarqueeText(settings.marqueeItems.join(', '));
    }
  }, [settings]);

  const pillars = form.corePillars && form.corePillars.length === 3
    ? form.corePillars
    : [
        { id: '1', num: '', title: 'VICTORY', description: 'Relentless competitive execution in BGMI and Free Fire tournaments.' },
        { id: '2', num: '', title: 'CINEMA', description: 'High-caliber digital craftsmanship, 4K production, and modern liquid glass aesthetics.' },
        { id: '3', num: '', title: 'COMMUNITY', description: 'Direct creator collective, collaborative SMP worlds, and an authentic gaming fanbase.' },
      ];

  const handlePillarChange = (index: number, field: 'num' | 'title' | 'description', val: string) => {
    const updated = [...pillars];
    updated[index] = { ...updated[index], [field]: val };
    setForm((prev) => ({ ...prev, corePillars: updated }));
  };

  const timelineList = form.timelineEvents && form.timelineEvents.length >= 4
    ? form.timelineEvents
    : [
        {
          year: '2026',
          phase: 'PHASE 01 • GENESIS',
          title: 'KYRO IS BORN',
          subtitle: 'THE APEX PREDATOR AWAKENS IN RAJASTHAN',
          description: 'Kyro Esports is established as a futuristic digital laboratory and competitive powerhouse in Western India.',
        },
        {
          year: 'NEXT',
          phase: 'PHASE 02 • DOMINANCE',
          title: 'COMPETITIVE EXPANSION',
          subtitle: 'NATIONAL TROPHIES & UNCHARTED AGGRESSION',
          description: 'Dominating national qualifiers, securing podium finishes across South Asian majors.',
        },
        {
          year: 'NEXT',
          phase: 'PHASE 03 • CULTURE',
          title: 'CREATOR ECOSYSTEM',
          subtitle: 'EXPANDING BEYOND ARENAS INTO DIGITAL WORLDS',
          description: 'Unleashing the Kyro Creator Network: exclusive streaming talent, SMP servers, and high-production content.',
        },
        {
          year: 'NEXT',
          phase: 'PHASE 04 • SUPREMACY',
          title: 'GLOBAL EXPANSION',
          subtitle: 'THE HUNT GOES INTERNATIONAL',
          description: 'Representing the Indian subcontinent on the global esports stage at international invitationals.',
        },
      ];

  const handleTimelineChange = (index: number, field: string, val: string) => {
    const updated = [...timelineList];
    updated[index] = { ...updated[index], [field]: val };
    setForm((prev) => ({ ...prev, timelineEvents: updated }));
  };

  const testimonialsList = form.testimonials && form.testimonials.length >= 3
    ? form.testimonials
    : [
        {
          id: 'test-1',
          quote: 'KYRO DOESN\'T LOOK LIKE ANOTHER ESPORTS ORG. IT FEELS LIKE A BRAND BUILT FOR THE NEXT GENERATION — PHYSICAL GLASS, OBSIDIAN ARCHITECTURE, AND SURGICAL PRECISION.',
          author: 'VIKRAM MALHOTRA',
          role: 'HEAD OF ESPORTS STRATEGY',
          organization: 'SOUTH ASIA GAMING ALLIANCE',
        },
        {
          id: 'test-2',
          quote: 'THE SPEED AT WHICH KYRO DOMINATES BOTH COMPETITIVE ARENAS AND DIGITAL CULTURE IS UNPRECEDENTED. THEIR PRODUCTION STANDARD SETS A GLOBAL BENCHMARK.',
          author: 'ELENA ROSTOVA',
          role: 'CREATIVE DIRECTOR',
          organization: 'CYBER WEAR LABS',
        },
        {
          id: 'test-3',
          quote: 'FACING THE KYRO WOLF PACK IN GRAND FINALS IS LIKE RUNNING INTO A TACTICAL BRICK WALL. THEY DON\'T REACT TO THE META — THEY DICTATE IT.',
          author: 'SAM "STRIKER" CHEN',
          role: 'HEAD COACH',
          organization: 'PRO LEAGUE FINALIST',
        },
      ];

  const handleTestimonialChange = (index: number, field: string, val: string) => {
    const updated = [...testimonialsList];
    updated[index] = { ...updated[index], [field]: val };
    setForm((prev) => ({ ...prev, testimonials: updated }));
  };

  const handleSubmit = () => {
    const parsedMarquee = marqueeText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      ...form,
      marqueeItems: parsedMarquee,
      corePillars: pillars,
      timelineEvents: timelineList,
      testimonials: testimonialsList,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-black uppercase">Whole Website Configuration</h2>
          <p className="text-xs text-zinc-400 font-mono">
            EVERY HERO, STAT, QUOTE, PILLAR, TIMELINE & SOCIAL SIGNAL IS FULLY EDITABLE
          </p>
        </div>
        <span className="text-xs font-mono text-[#E5B842] font-bold">
          LIVE DATABASE SYNC
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* HERO SECTION */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">Hero Section & Headings</div>
          <GlassInput
            label="Tagline"
            value={form.tagline}
            onChange={(v) => setForm((prev) => ({ ...prev, tagline: v }))}
          />
          <GlassInput
            label="Hero Title"
            value={form.heroTitle}
            onChange={(v) => setForm((prev) => ({ ...prev, heroTitle: v }))}
          />
          <GlassInput
            label="Hero Subtitle"
            value={form.heroSubtitle}
            onChange={(v) => setForm((prev) => ({ ...prev, heroSubtitle: v }))}
          />
          <GlassInput
            label="Hero Description"
            value={form.heroDescription}
            onChange={(v) => setForm((prev) => ({ ...prev, heroDescription: v }))}
          />
        </div>

        {/* SOCIAL CHANNELS */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Official Social Signals
          </div>
          <GlassInput
            label="Instagram URL"
            value={form.socialLinks.instagram}
            onChange={(v) =>
              setForm((prev) => ({
                ...prev,
                socialLinks: { ...prev.socialLinks, instagram: v },
              }))
            }
            placeholder="https://instagram.com/..."
          />
          <GlassInput
            label="Twitter / X URL"
            value={form.socialLinks.twitter}
            onChange={(v) =>
              setForm((prev) => ({
                ...prev,
                socialLinks: { ...prev.socialLinks, twitter: v },
              }))
            }
            placeholder="https://x.com/..."
          />
          <GlassInput
            label="YouTube Channel URL"
            value={form.socialLinks.youtube}
            onChange={(v) =>
              setForm((prev) => ({
                ...prev,
                socialLinks: { ...prev.socialLinks, youtube: v },
              }))
            }
            placeholder="https://youtube.com/@..."
          />
          <GlassInput
            label="Discord Server URL"
            value={form.socialLinks.discord}
            onChange={(v) =>
              setForm((prev) => ({
                ...prev,
                socialLinks: { ...prev.socialLinks, discord: v },
              }))
            }
            placeholder="https://discord.gg/..."
          />
        </div>

        {/* ANNOUNCEMENT BANNER */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Global Announcement Banner
          </div>
          <GlassInput
            label="Banner Message (displayed across homepage header)"
            value={form.announcementBanner}
            onChange={(v) => setForm((prev) => ({ ...prev, announcementBanner: v }))}
            placeholder="Leave empty or enter critical broadcast alert..."
          />
        </div>

        {/* MARQUEE TICKER TEXT */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Infinite Running Marquee Ticker (Separated by commas)
          </div>
          <GlassInput
            label="Marquee Ticker Phrases"
            value={marqueeText}
            onChange={(v) => setMarqueeText(v)}
            textarea
            placeholder="KYRO ESPORTS, KYRO FOREVER, THE PACK, COMPETE, CREATE, CONNECT, JAIPUR RAJASTHAN, CHAMPIONSHIP CULTURE"
          />
        </div>

        {/* FOUNDER & LEADERSHIP PROFILE */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Founder & Executive Leadership Profile
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <GlassInput
              label="Founder / Owner Name"
              value={form.founderName || ''}
              onChange={(v) => setForm((prev) => ({ ...prev, founderName: v }))}
              placeholder="e.g. KRRISH SAINI"
            />
            <GlassInput
              label="Executive Title / Role"
              value={form.founderRole || ''}
              onChange={(v) => setForm((prev) => ({ ...prev, founderRole: v }))}
              placeholder="e.g. FOUNDER & OWNER"
            />
          </div>
          <GlassInput
            label="Founder Vision / Bio"
            value={form.founderBio || ''}
            onChange={(v) => setForm((prev) => ({ ...prev, founderBio: v }))}
            textarea
            placeholder="Founder vision for Kyro Esports..."
          />
          <GlassInput
            label="Signature Quote"
            value={form.founderQuote || ''}
            onChange={(v) => setForm((prev) => ({ ...prev, founderQuote: v }))}
            placeholder="e.g. We did not enter esports to participate. We entered to set our own benchmark on the global stage."
          />
          <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <GlassInput
              label="Co-Founder Name"
              value={form.coFounderName || ''}
              onChange={(v) => setForm((prev) => ({ ...prev, coFounderName: v }))}
              placeholder="e.g. HARSH VARDHAN SAINI"
            />
            <GlassInput
              label="Co-Founder Role"
              value={form.coFounderRole || ''}
              onChange={(v) => setForm((prev) => ({ ...prev, coFounderRole: v }))}
              placeholder="e.g. CO-FOUNDER"
            />
          </div>
        </div>

        {/* VISION & MISSION */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            2030 Vision & Mission Statement
          </div>
          <GlassInput
            label="Vision 2030 Statement"
            value={form.visionStatement || ''}
            onChange={(v) => setForm((prev) => ({ ...prev, visionStatement: v }))}
            textarea
            placeholder="Vision statement for 2030..."
          />
          <GlassInput
            label="Mission Statement"
            value={form.missionStatement || ''}
            onChange={(v) => setForm((prev) => ({ ...prev, missionStatement: v }))}
            textarea
            placeholder="Mission statement..."
          />
        </div>

        {/* QUICK STATS RIBBON */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Homepage Quick Stats
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <GlassInput
              label="National Titles"
              value={form.quickStats?.nationalTrophies || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  quickStats: { ...prev.quickStats, nationalTrophies: v },
                }))
              }
              placeholder="e.g. 14+"
            />
            <GlassInput
              label="Tournament Win Rate"
              value={form.quickStats?.winRate || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  quickStats: { ...prev.quickStats, winRate: v },
                }))
              }
              placeholder="e.g. 51.2%"
            />
            <GlassInput
              label="Active Pro Athletes"
              value={form.quickStats?.activeAthletes || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  quickStats: { ...prev.quickStats, activeAthletes: v },
                }))
              }
              placeholder="e.g. 16"
            />
            <GlassInput
              label="Total Audience Reach"
              value={form.quickStats?.totalReach || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  quickStats: { ...prev.quickStats, totalReach: v },
                }))
              }
              placeholder="e.g. 1.2M+"
            />
            <GlassInput
              label="HQ Location"
              value={form.quickStats?.hqLocation || ''}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  quickStats: { ...prev.quickStats, hqLocation: v },
                }))
              }
              placeholder="e.g. JAIPUR HQ"
            />
          </div>
        </div>

        {/* CORE VALUES */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Manifesto Core Values (3 Values)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <GlassInput
                  label={`Pillar 0${idx + 1} Code`}
                  value={pillar.num}
                  onChange={(v) => handlePillarChange(idx, 'num', v)}
                  placeholder="e.g. VICTORY"
                />
                <GlassInput
                  label="Title"
                  value={pillar.title}
                  onChange={(v) => handlePillarChange(idx, 'title', v)}
                  placeholder="e.g. VICTORY"
                />
                <GlassInput
                  label="Description"
                  value={pillar.description}
                  onChange={(v) => handlePillarChange(idx, 'description', v)}
                  textarea
                  placeholder="Pillar explanation..."
                />
              </div>
            ))}
          </div>
        </div>

        {/* TIMELINE / EVOLUTION PHASES */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Roadmap & Evolution Timeline (4 Strategic Phases)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {timelineList.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <GlassInput
                    label="Phase Tag"
                    value={item.phase}
                    onChange={(v) => handleTimelineChange(idx, 'phase', v)}
                    placeholder="PHASE 01 • GENESIS"
                  />
                  <GlassInput
                    label="Year / Target"
                    value={item.year}
                    onChange={(v) => handleTimelineChange(idx, 'year', v)}
                    placeholder="2026 / NEXT"
                  />
                </div>
                <GlassInput
                  label="Phase Title"
                  value={item.title}
                  onChange={(v) => handleTimelineChange(idx, 'title', v)}
                  placeholder="KYRO IS BORN"
                />
                <GlassInput
                  label="Phase Subtitle"
                  value={item.subtitle}
                  onChange={(v) => handleTimelineChange(idx, 'subtitle', v)}
                  placeholder="THE APEX PREDATOR AWAKENS"
                />
                <GlassInput
                  label="Description"
                  value={item.description}
                  onChange={(v) => handleTimelineChange(idx, 'description', v)}
                  textarea
                />
              </div>
            ))}
          </div>
        </div>

        {/* ARENA ECHOES / TESTIMONIALS */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Arena Echoes & Testimonials (3 Industry Quotes)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {testimonialsList.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <GlassInput
                  label="Author Name"
                  value={item.author}
                  onChange={(v) => handleTestimonialChange(idx, 'author', v)}
                  placeholder="VIKRAM MALHOTRA"
                />
                <GlassInput
                  label="Executive Role"
                  value={item.role}
                  onChange={(v) => handleTestimonialChange(idx, 'role', v)}
                  placeholder="HEAD OF ESPORTS"
                />
                <GlassInput
                  label="Organization"
                  value={item.organization}
                  onChange={(v) => handleTestimonialChange(idx, 'organization', v)}
                  placeholder="GAMING ALLIANCE"
                />
                <GlassInput
                  label="Quote Text"
                  value={item.quote}
                  onChange={(v) => handleTestimonialChange(idx, 'quote', v)}
                  textarea
                />
              </div>
            ))}
          </div>
        </div>

        {/* OFFICIAL BUSINESS TRANSMISSION & CONTACT */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 md:col-span-2">
          <div className="text-xs font-mono text-[#E5B842] font-bold uppercase">
            Official Business Transmission Email
          </div>
          <GlassInput
            label="Inquiries & Partnerships Email"
            value={form.contactEmail || ''}
            onChange={(v) => setForm((prev) => ({ ...prev, contactEmail: v }))}
            placeholder="e.g. kyroesports.gg@gmail.com"
          />
        </div>

        {/* RAZORPAY PAYMENT GATEWAY & MERCH DESK CONFIGURATION */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-[#E5B842]/25 space-y-4 md:col-span-2">
          <div className="flex items-center justify-between">
            <div className="text-xs font-mono text-[#E5B842] font-bold uppercase flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#E5B842]" />
              Razorpay Payment Gateway & Official Merch Desk
            </div>
            <span className="text-[10px] font-mono text-zinc-500">
              KYRO STORE COMMERCE ENGINE
            </span>
          </div>

          <p className="text-xs text-zinc-400 font-light leading-relaxed">
            Enter your Razorpay API keys to activate live online payments (UPI, Cards, Netbanking) for the official shop. You can get these keys in seconds from your Razorpay Dashboard &rarr; Settings &rarr; API Keys.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <GlassInput
              label="Razorpay Key ID (rzp_live_... or rzp_test_...)"
              value={form.razorpayKeyId || ''}
              onChange={(v) => setForm((prev) => ({ ...prev, razorpayKeyId: v }))}
              placeholder="rzp_test_XXXXXXXXXXXX"
            />
            <GlassInput
              label="Razorpay Key Secret"
              value={form.razorpayKeySecret || ''}
              onChange={(v) => setForm((prev) => ({ ...prev, razorpayKeySecret: v }))}
              placeholder="Your Razorpay Key Secret"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <GlassInput
              label="Official WhatsApp Merch Desk Number (for manual orders)"
              value={form.orderWhatsApp || ''}
              onChange={(v) => setForm((prev) => ({ ...prev, orderWhatsApp: v }))}
              placeholder="e.g. 919876543210 (with country code)"
            />
            <div className="flex flex-col justify-end">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-[11px] font-mono text-zinc-400">
                <span className="text-emerald-400 font-bold">STATUS: </span>
                {form.razorpayKeyId && !form.razorpayKeyId.includes('XXXX')
                  ? 'Razorpay Keys Connected'
                  : 'WhatsApp Direct Orders Active (Fallback Ready)'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-sm uppercase flex items-center gap-2 shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:opacity-95 transition-opacity cursor-pointer"
      >
        <Save className="w-4 h-4" /> SAVE ALL SETTINGS & CONTENT TO SUPABASE
      </button>
    </div>
  );
}
