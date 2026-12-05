'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '@/types';
import {
  X,
  Target,
  Shield,
  Crosshair,
  MapPin,
  Flame,
  Zap,
  ArrowUpRight,
  Smartphone,
  Headphones,
  Gamepad2,
  Quote,
} from 'lucide-react';
import { IconYoutube, IconInstagram, IconTwitter } from '../common/Icons';
import { useAudio } from '../common/AudioEngine';
import { CyberAvatar } from '../common/CyberAvatar';

interface PlayerModalProps {
  player: Player | null;
  onClose: () => void;
}

type TabType = 'journey' | 'stats' | 'gear' | 'honors';

export const PlayerModal: React.FC<PlayerModalProps> = ({ player, onClose }) => {
  const { playClick, playHover } = useAudio();
  const [activeTab, setActiveTab] = useState<TabType>('journey');

  // Reset tab when player changes
  useEffect(() => {
    if (player) {
      setActiveTab('journey');
    }
  }, [player]);

  // Handle escape key & body scroll lock
  useEffect(() => {
    if (!player) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [player, onClose]);

  return (
    <AnimatePresence>
      {player && (
        <div
          data-lenis-prevent="true"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-2.5 sm:p-5 md:p-8 overflow-y-auto overscroll-contain"
        >
          {/* Backdrop with true liquid frosted glass blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => {
              playClick();
              onClose();
            }}
            className="fixed inset-0 z-0 bg-black/85 backdrop-blur-md"
          />

          {/* Liquid Glass Modal Container: Opaque solid background so zero page text can bleed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="relative w-full max-w-5xl max-h-[94dvh] rounded-[24px] sm:rounded-[38px] bg-[#09080E] border border-white/20 overflow-hidden shadow-[0_35px_120px_rgba(0,0,0,0.98),inset_0_1.5px_1px_rgba(255,255,255,0.22)] z-10 flex flex-col my-auto"
          >
            {/* Top Close Button */}
            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              aria-label="Close dossier modal"
              className="absolute top-3.5 right-3.5 sm:top-6 sm:right-6 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 hover:border-[#E5B842]/50 transition-all active:scale-95 cursor-pointer shadow-lg"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* MAIN MODAL GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto overscroll-contain no-scrollbar flex-1">
              {/* ════════════════════════════════════════════════════
                  LEFT COLUMN: ATHLETE IDENTITY & HERO SPOTLIGHT
                  ════════════════════════════════════════════════════ */}
              <div className="lg:col-span-5 relative p-5 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 bg-gradient-to-b from-white/[0.04] via-black/30 to-black/50">
                {/* Ambient gold glow */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-[radial-gradient(circle,rgba(229,184,66,0.1)_0%,transparent_70%)] pointer-events-none" />

                <div className="relative z-10 space-y-5 sm:space-y-6">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center gap-2 pr-10 sm:pr-0">
                    <span className="px-3 py-1 rounded-full bg-[#E5B842]/15 border border-[#E5B842]/40 text-[10px] font-mono font-bold tracking-widest text-[#E5B842] uppercase shadow-[0_0_15px_rgba(229,184,66,0.25)]">
                      {player.division === 'girls' ? 'GIRLS LINEUP • VALKYRIE' : 'BOYS LINEUP • APEX'}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase border ${
                        player.status === 'MVP'
                          ? 'bg-amber-400/20 border-amber-400/50 text-amber-300'
                          : player.status === 'CAPTAIN'
                          ? 'bg-white/10 border-white/30 text-white'
                          : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      }`}
                    >
                      {player.status === 'MVP' && '✦ '}
                      {player.status}
                    </span>
                  </div>

                  {/* Athlete Avatar Card */}
                  <div className="relative aspect-[4/4.5] w-full max-w-[280px] mx-auto rounded-3xl overflow-hidden border border-white/15 bg-black shadow-[0_15px_45px_rgba(0,0,0,0.9)]">
                    <CyberAvatar
                      image={player.image}
                      name={player.ign}
                      role={player.role}
                      badge={player.divisionName || player.division}
                      className="w-full h-full"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none" />

                    {/* Quick Origin Badge */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono">
                      <span className="flex items-center gap-1.5 text-zinc-300 bg-black/70 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-md">
                        <MapPin className="w-3 h-3 text-[#E5B842]" />
                        {player.origin}
                      </span>
                    </div>
                  </div>

                  {/* Name & Title */}
                  <div className="text-center sm:text-left space-y-1">
                    <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                      {player.ign}
                    </h2>
                    <div className="text-sm font-mono text-zinc-400 font-medium">
                      {player.fullName || player.name}
                    </div>
                    <div className="text-xs font-mono text-[#E5B842] font-semibold uppercase tracking-wider">
                      {player.role}
                    </div>
                  </div>

                  {/* Competitor Quote */}
                  {player.quote && (
                    <div className="relative p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs italic text-zinc-300 font-light leading-relaxed">
                      <Quote className="w-4 h-4 text-[#E5B842] mb-1 opacity-70" />
                      &ldquo;{player.quote}&rdquo;
                    </div>
                  )}
                </div>

                {/* Social Connect & Foothold */}
                <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                    SOCIAL PROFILES
                  </div>
                  <div className="flex items-center gap-2">
                    {player.socials?.instagram && (
                      <a
                        href={player.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram profile"
                        className="p-2 rounded-full bg-white/5 hover:bg-[#E5B842]/20 text-zinc-400 hover:text-[#E5B842] border border-white/10 hover:border-[#E5B842]/40 transition-all"
                      >
                        <IconInstagram className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {player.socials?.youtube && (
                      <a
                        href={player.socials.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YouTube channel"
                        className="p-2 rounded-full bg-white/5 hover:bg-[#E5B842]/20 text-zinc-400 hover:text-[#E5B842] border border-white/10 hover:border-[#E5B842]/40 transition-all"
                      >
                        <IconYoutube className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {player.socials?.twitter && (
                      <a
                        href={player.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Twitter profile"
                        className="p-2 rounded-full bg-white/5 hover:bg-[#E5B842]/20 text-zinc-400 hover:text-[#E5B842] border border-white/10 hover:border-[#E5B842]/40 transition-all"
                      >
                        <IconTwitter className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* ════════════════════════════════════════════════════
                  RIGHT COLUMN: DOSSIER TABS & DEEP CONTENT
                  ════════════════════════════════════════════════════ */}
              <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-6">
                  {/* Top Navigation Tabs */}
                  <div className="flex items-center gap-2 border-b border-white/10 pb-4 overflow-x-auto no-scrollbar">
                    {[
                      { id: 'journey' as TabType, label: 'PROFILE' },
                      { id: 'stats' as TabType, label: 'STATS' },
                      { id: 'gear' as TabType, label: 'GEAR' },
                      { id: 'honors' as TabType, label: 'ACHIEVEMENTS' },
                    ].map((tab) => {
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => {
                            playClick();
                            setActiveTab(tab.id);
                          }}
                          className={`relative px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 whitespace-nowrap cursor-pointer ${
                            isActive
                              ? 'text-black font-black'
                              : 'text-zinc-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="activeModalTab"
                              className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] shadow-[0_0_20px_rgba(229,184,66,0.4)]"
                              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            />
                          )}
                          <span className="relative z-10">
                            {tab.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* ───────────────────────────────────────────────
                      TAB 1: THE JOURNEY & CAREER CHRONICLES
                      ─────────────────────────────────────────────── */}
                  {activeTab === 'journey' && (
                    <motion.div
                      key="journey"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {/* Detailed Origin & Narrative */}
                      <div className="space-y-2">
                        <div className="text-[11px] font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                          PLAYER PROFILE
                        </div>
                        <p className="text-sm text-zinc-300 font-light leading-relaxed">
                          {player.journey || player.bio ||
                            `${player.ign} is a competitive athlete from ${player.origin}, representing KYRO Esports in tournament play.`}
                        </p>
                      </div>

                      {/* Career Chronology Milestones */}
                      <div className="space-y-3">
                        <div className="text-[11px] font-mono text-[#E5B842] tracking-widest uppercase font-bold flex items-center gap-2">
                          <Zap className="w-3.5 h-3.5" />
                          CAREER MILESTONES
                        </div>

                        {player.milestones && player.milestones.length > 0 ? (
                          <div className="space-y-3 relative pl-6 border-l border-white/15">
                            {player.milestones.map((ms, idx) => (
                              <div key={idx} className="relative space-y-1">
                                <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[#E5B842] border-2 border-black shadow-[0_0_8px_#E5B842]" />
                                <div className="flex items-center gap-2 font-mono">
                                  <span className="text-xs font-bold text-white px-2 py-0.5 rounded bg-white/10">
                                    {ms.year}
                                  </span>
                                  <span className="text-xs font-bold text-[#E5B842]">
                                    {ms.title}
                                  </span>
                                </div>
                                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                                  {ms.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-xs text-zinc-400 font-mono">
                            Active roster member representing KYRO Esports.
                          </div>
                        )}
                      </div>

                      {/* Tactical Role Profile */}
                      <div className="p-4 rounded-2xl bg-gradient-to-r from-white/[0.03] to-[#E5B842]/[0.05] border border-white/10 flex items-center justify-between gap-4">
                        <div className="space-y-1 font-mono">
                          <div className="text-[10px] text-zinc-400 uppercase tracking-widest">
                            IN-GAME ROLE
                          </div>
                          <div className="text-sm font-bold text-white">
                            {player.role}
                          </div>
                          <div className="text-xs text-zinc-400">
                            Signature Weapon: <strong className="text-[#E5B842]">{player.signatureWeapon}</strong>
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-right font-mono">
                          <div className="text-[9px] text-zinc-400">DIVISION</div>
                          <div className="text-xs font-bold text-[#E5B842]">
                            {player.division.toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ───────────────────────────────────────────────
                      TAB 2: COMBAT STATS & PERFORMANCE
                      ─────────────────────────────────────────────── */}
                  {activeTab === 'stats' && (
                    <motion.div
                      key="stats"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="text-[11px] font-mono text-[#E5B842] tracking-widest uppercase font-bold flex items-center gap-2">
                        <Crosshair className="w-3.5 h-3.5" />
                        TOURNAMENT STATS & PERFORMANCE
                      </div>

                      {/* 8-Grid Metric Cards */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center hover:border-[#E5B842]/40 transition-colors">
                          <div className="text-[10px] text-zinc-400 uppercase">K/D RATIO</div>
                          <div className="text-2xl font-black text-white mt-1">{player.stats.kd}</div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center hover:border-[#E5B842]/40 transition-colors">
                          <div className="text-[10px] text-zinc-400 uppercase">WIN RATE</div>
                          <div className="text-2xl font-black text-[#E5B842] mt-1">{player.stats.winRate}</div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center hover:border-[#E5B842]/40 transition-colors">
                          <div className="text-[10px] text-zinc-400 uppercase">MATCHES</div>
                          <div className="text-2xl font-black text-white mt-1">{player.stats.matches}</div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center hover:border-[#E5B842]/40 transition-colors">
                          <div className="text-[10px] text-zinc-400 uppercase">HEADSHOT %</div>
                          <div className="text-2xl font-black text-white mt-1">
                            {player.stats.headshotRate || '52.4%'}
                          </div>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center hover:border-[#E5B842]/40 transition-colors">
                          <div className="text-[10px] text-zinc-400 uppercase">AVG DAMAGE</div>
                          <div className="text-2xl font-black text-white mt-1">
                            {player.stats.avgDamage || 1540}
                          </div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center hover:border-[#E5B842]/40 transition-colors">
                          <div className="text-[10px] text-zinc-400 uppercase">CLUTCH RATE</div>
                          <div className="text-2xl font-black text-[#E5B842] mt-1">
                            {player.stats.clutchRate || '76%'}
                          </div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center hover:border-[#E5B842]/40 transition-colors">
                          <div className="text-[10px] text-zinc-400 uppercase">MVP TITLES</div>
                          <div className="text-2xl font-black text-white mt-1">
                            {player.stats.mvpTitles || 12}
                          </div>
                        </div>
                        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-center hover:border-[#E5B842]/40 transition-colors">
                          <div className="text-[10px] text-zinc-400 uppercase">TOTAL KILLS</div>
                          <div className="text-2xl font-black text-[#FFF3CC] mt-1">
                            {player.stats.totalKills || '2,100+'}
                          </div>
                        </div>
                      </div>

                      {/* Performance Bar Indexes */}
                      <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4 font-mono text-xs">
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-zinc-400">
                            <span>COMBAT PRECISION & IMPACT</span>
                            <span className="text-[#E5B842] font-bold">94.8 / 100</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '94.8%' }}
                              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full bg-gradient-to-r from-white via-[#E5B842] to-[#FFF3CC]"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-zinc-400">
                            <span>PRESSURE CLUTCH EXECUTION</span>
                            <span className="text-[#E5B842] font-bold">88.5 / 100</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '88.5%' }}
                              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full bg-[#E5B842]"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ───────────────────────────────────────────────
                      TAB 3: BATTLE RIG & SENSITIVITY
                      ─────────────────────────────────────────────── */}
                  {activeTab === 'gear' && (
                    <motion.div
                      key="gear"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="text-[11px] font-mono text-[#E5B842] tracking-widest uppercase font-bold flex items-center gap-2">
                        <Smartphone className="w-3.5 h-3.5" />
                        GAMING DEVICE & SENSITIVITY
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono">
                        {/* Device Card */}
                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                          <div className="flex items-center gap-2 text-xs text-[#E5B842] font-bold">
                            <Smartphone className="w-4 h-4" />
                            PRIMARY DEVICE
                          </div>
                          <div className="text-sm font-bold text-white">
                            {player.gear?.device || player.device || 'Pro Gaming Device'}
                          </div>
                          <div className="text-xs text-zinc-400">
                            Refresh Rate: <strong className="text-white">{player.gear?.refreshRate || '120 FPS Locked'}</strong>
                          </div>
                        </div>

                        {/* Controls Card */}
                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                          <div className="flex items-center gap-2 text-xs text-[#E5B842] font-bold">
                            <Gamepad2 className="w-4 h-4" />
                            CONTROL SCHEME & GRIP
                          </div>
                          <div className="text-sm font-bold text-white">
                            {player.gear?.controls || '4-Finger Claw Setup'}
                          </div>
                          <div className="text-xs text-zinc-400">
                            Gyroscope: <strong className="text-white">{player.gear?.gyroscope || 'Full Gyro Active'}</strong>
                          </div>
                        </div>

                        {/* Audio / Headset */}
                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                          <div className="flex items-center gap-2 text-xs text-[#E5B842] font-bold">
                            <Headphones className="w-4 h-4" />
                            HEADSET & AUDIO
                          </div>
                          <div className="text-sm font-bold text-white">
                            {player.gear?.headset || 'Gaming Headset'}
                          </div>
                          <div className="text-xs text-zinc-400">
                            Clear game audio and comms
                          </div>
                        </div>

                        {/* Signature Loadout */}
                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                          <div className="flex items-center gap-2 text-xs text-[#E5B842] font-bold">
                            <Shield className="w-4 h-4" />
                            SIGNATURE WEAPON
                          </div>
                          <div className="text-sm font-bold text-white">
                            {player.signatureWeapon}
                          </div>
                          <div className="text-xs text-zinc-400">
                            Primary weapon of choice
                          </div>
                        </div>
                      </div>

                      {/* Sensitivity details */}
                      {player.gear?.sensitivity && (
                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1 font-mono text-xs">
                          <div className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                            SENSITIVITY & SETTINGS
                          </div>
                          <div className="text-zinc-300">
                            {player.gear.sensitivity}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* ───────────────────────────────────────────────
                      TAB 4: MAJOR HONORS & TROPHIES
                      ─────────────────────────────────────────────── */}
                  {activeTab === 'honors' && (
                    <motion.div
                      key="honors"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="text-[11px] font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                        TOURNAMENT ACHIEVEMENTS
                      </div>

                      <div className="space-y-3 font-mono">
                        {player.achievements && player.achievements.length > 0 ? (
                          player.achievements.map((ach, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between hover:border-[#E5B842]/40 transition-colors"
                            >
                              <div>
                                <div className="text-sm font-bold text-white uppercase">
                                  {ach}
                                </div>
                                <div className="text-[10px] text-zinc-400 mt-0.5">
                                  OFFICIAL COMPETITIVE RECORD
                                </div>
                              </div>
                              <span className="text-[10px] font-mono text-[#E5B842] font-black uppercase px-2.5 py-1 rounded-full bg-[#E5B842]/10 border border-[#E5B842]/20">
                                #{(idx + 1).toString().padStart(2, '0')}
                              </span>
                            </div>
                          ))
                        ) : (
                          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center text-sm text-zinc-400">
                            Active Competitor • Tournament records updated regularly.
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* ════════════════════════════════════════════════════
                    MODAL BOTTOM ACTION BAR
                    ════════════════════════════════════════════════════ */}
                <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
                    <span>KYRO ESPORTS OFFICIAL ROSTER</span>
                  </div>

                  <a
                    href="/recruit"
                    onClick={() => {
                      playClick();
                      onClose();
                    }}
                    className="w-full sm:w-auto"
                  >
                    <button className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(229,184,66,0.35)] hover:shadow-[0_0_30px_rgba(229,184,66,0.5)] transition-all cursor-pointer">
                      <span>APPLY FOR TRIALS</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
