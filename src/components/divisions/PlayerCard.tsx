'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '@/types';
import { X, MapPin, Zap, Shield, Smartphone, Headphones, Quote, ArrowUpRight } from 'lucide-react';
import { useAudio } from '../common/AudioEngine';
import { CyberAvatar } from '../common/CyberAvatar';
import { IconYoutube, IconInstagram, IconTwitter } from '../common/Icons';

interface PlayerCardProps {
  player: Player;
  index: number;
  isExpanded: boolean;
  isSquished: boolean;
  isHovered?: boolean;
  onHover?: () => void;
  onHoverLeave?: () => void;
  onExpand: () => void;
  onCollapse: () => void;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({
  player,
  index,
  isExpanded,
  isSquished,
  isHovered = false,
  onHover,
  onHoverLeave,
  onExpand,
  onCollapse,
}) => {
  const { playHover, playClick } = useAudio();
  const [activeTab, setActiveTab] = useState<'stats' | 'gear' | 'bio'>('stats');

  const isGirls = player.division === 'girls';
  const lineupLabel = isGirls ? 'GIRLS' : 'BOYS';
  const lineupColor = isGirls ? 'text-rose-300' : 'text-[#E5B842]';

  const statusColors: Record<string, string> = {
    MVP: 'bg-amber-400/20 border-amber-400/50 text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.3)]',
    CAPTAIN: 'bg-white/10 border-white/30 text-white',
    ACTIVE: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
    BENCH: 'bg-zinc-700/30 border-zinc-600/30 text-zinc-400',
  };

  return (
    <motion.div
      layout
      transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 0.85 }}
      className={`relative rounded-[24px] overflow-hidden cursor-pointer select-none ${
        isExpanded
          ? 'col-span-full z-30 shadow-[0_35px_90px_rgba(0,0,0,0.98),inset_0_2px_1.5px_rgba(255,255,255,0.5),inset_0_-2px_1.5px_rgba(0,0,0,0.7),inset_0_0_35px_rgba(229,184,66,0.15)]'
          : isHovered
          ? 'z-20 shadow-[0_30px_70px_rgba(0,0,0,0.95),inset_0_2px_1.5px_rgba(255,255,255,0.45),inset_0_-2px_1.5px_rgba(0,0,0,0.7),inset_0_0_25px_rgba(229,184,66,0.1)]'
          : isSquished
          ? 'opacity-40 shadow-none'
          : 'shadow-[0_18px_45px_rgba(0,0,0,0.85),inset_0_1.5px_1px_rgba(255,255,255,0.25),inset_0_-1.5px_1px_rgba(0,0,0,0.5)]'
      }`}
      style={{
        background: isExpanded
          ? 'linear-gradient(135deg, rgba(22,18,32,0.94) 0%, rgba(8,8,12,0.98) 100%)'
          : isHovered
          ? 'linear-gradient(160deg, rgba(28,24,38,0.88) 0%, rgba(12,12,18,0.94) 100%)'
          : 'linear-gradient(160deg, rgba(18,16,26,0.72) 0%, rgba(8,8,12,0.88) 100%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        transform: isSquished ? 'scale(0.95)' : isHovered ? 'scale(1.025)' : 'scale(1)',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease',
      }}
      onClick={() => {
        if (!isExpanded) {
          playClick();
          onExpand();
        }
      }}
      onMouseEnter={() => {
        if (!isExpanded) {
          playHover();
          onHover?.();
        }
      }}
      onMouseLeave={() => {
        if (!isExpanded) {
          onHoverLeave?.();
        }
      }}
    >
      <AnimatePresence mode="wait">
        {/* ── COLLAPSED VIEW ── */}
        {!isExpanded && (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="p-4 flex flex-col justify-between aspect-[3/4.2] sm:aspect-[3/4.5] group"
          >
            {/* Gold top sheen */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E5B842]/0 group-hover:via-[#E5B842]/60 to-transparent transition-all duration-500 pointer-events-none" />
            {/* Liquid sheen sweep */}
            <div className="absolute -inset-x-full inset-y-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-1000 ease-out pointer-events-none" />

            {/* Top bar */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-mono tracking-widest font-black ${lineupColor}`}>KYRO 0{index + 1}</span>
                <span className="text-[10px] font-mono text-zinc-600">•</span>
                <span className={`text-[10px] font-mono font-bold uppercase ${lineupColor}`}>{lineupLabel}</span>
              </div>
              <div className={`px-2.5 py-0.5 rounded-full border text-[9px] font-mono font-bold tracking-widest uppercase backdrop-blur-md ${statusColors[player.status] || statusColors.ACTIVE}`}>
                {player.status === 'MVP' && '✦ '}
                {player.status}
              </div>
            </div>

            {/* Avatar */}
            <div className="relative z-10 my-2 w-full aspect-[4/3.2] rounded-2xl overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.6)] bg-zinc-950">
              <CyberAvatar image={player.image} name={player.ign} role={player.role} badge={lineupLabel} className="w-full h-full" />
            </div>

            {/* Identity */}
            <div className="relative z-10 space-y-1 my-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-wider uppercase group-hover:text-[#FFF3CC] transition-colors">
                  {player.ign}
                </h3>
                <span className="text-[10px] font-mono text-zinc-500 truncate max-w-[100px]">{player.fullName || player.name}</span>
              </div>
              <div className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/[0.04] text-[10px] font-mono font-bold text-[#E5B842] tracking-wider uppercase shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                {player.role}
              </div>
            </div>

            {/* Stats mini */}
            <div className="relative z-10 pt-2">
              <div className="grid grid-cols-3 gap-2 text-center font-mono mb-3">
                <div className="p-2 rounded-xl bg-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-1px_1px_rgba(0,0,0,0.4)]">
                  <div className="text-[9px] text-zinc-500 uppercase">K/D</div>
                  <div className="text-base font-black text-[#E5B842] mt-0.5">{player.stats.kd}</div>
                </div>
                <div className="p-2 rounded-xl bg-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-1px_1px_rgba(0,0,0,0.4)]">
                  <div className="text-[9px] text-zinc-500 uppercase">MATCH</div>
                  <div className="text-base font-black text-white mt-0.5">{player.stats.matches}</div>
                </div>
                <div className="p-2 rounded-xl bg-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-1px_1px_rgba(0,0,0,0.4)]">
                  <div className="text-[9px] text-zinc-500 uppercase">WIN%</div>
                  <div className="text-base font-black text-white mt-0.5">{player.stats.winRate}</div>
                </div>
              </div>
              <div className="w-full py-2.5 px-3 rounded-xl bg-white/[0.04] group-hover:bg-gradient-to-r group-hover:from-[#FFF3CC] group-hover:via-[#E5B842] group-hover:to-[#C99726] group-hover:text-black text-zinc-300 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] group-hover:shadow-[0_8px_20px_rgba(229,184,66,0.35)]">
                <span>VIEW PROFILE</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.div>
        )}

        {/* ── EXPANDED INLINE DOSSIER VIEW ── */}
        {isExpanded && (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="cursor-default"
          >
            {/* Gold top line */}
            <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E5B842]/80 to-transparent pointer-events-none z-10" />

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* LEFT: Avatar + identity */}
              <div className="md:col-span-4 relative p-5 sm:p-8 flex flex-col gap-4 border-b md:border-b-0 md:border-r border-white/10 bg-gradient-to-b from-white/[0.04] via-transparent to-black/40">
                {/* ambient glow */}
                <div className={`absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 ${isGirls ? 'bg-[radial-gradient(circle,rgba(251,113,133,0.1)_0%,transparent_70%)]' : 'bg-[radial-gradient(circle,rgba(229,184,66,0.1)_0%,transparent_70%)]'} pointer-events-none`} />

                {/* Close button */}
                <button
                  onClick={(e) => { e.stopPropagation(); playClick(); onCollapse(); }}
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 hover:border-[#E5B842]/50 transition-all active:scale-95 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Status + lineup badges */}
                <div className="flex flex-wrap items-center gap-2 relative z-10 pr-10 sm:pr-0">
                  <span className={`px-3 py-1 rounded-full border text-[10px] font-mono font-bold tracking-widest uppercase ${statusColors[player.status] || statusColors.ACTIVE}`}>
                    {player.status === 'MVP' && '✦ '}{player.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase border ${
                    isGirls ? 'bg-rose-500/15 border-rose-500/40 text-rose-300' : 'bg-[#E5B842]/15 border-[#E5B842]/40 text-[#E5B842]'
                  }`}>
                    {lineupLabel} LINEUP
                  </span>
                </div>

                {/* Avatar */}
                <div className="relative z-10 w-full aspect-square max-w-[220px] mx-auto rounded-3xl overflow-hidden border border-white/15 bg-black shadow-[0_15px_45px_rgba(0,0,0,0.9)]">
                  <CyberAvatar image={player.image} name={player.ign} role={player.role} badge={lineupLabel} className="w-full h-full" />
                </div>

                {/* Name + role */}
                <div className="relative z-10 text-center space-y-1.5">
                  <h3 className="text-3xl sm:text-4xl font-black text-white tracking-wider uppercase">{player.ign}</h3>
                  <div className="text-sm text-zinc-400 font-mono">{player.fullName || player.name}</div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/[0.04] border border-white/10 text-[11px] font-mono font-bold text-[#E5B842] tracking-wider uppercase">
                    {player.role}
                  </div>
                </div>

                {/* Origin + weapon */}
                <div className="relative z-10 space-y-2">
                  {player.origin && (
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <MapPin className="w-3.5 h-3.5 text-[#E5B842] shrink-0" />
                      <span>{player.origin}</span>
                    </div>
                  )}
                  {player.signatureWeapon && (
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <Zap className="w-3.5 h-3.5 text-[#E5B842] shrink-0" />
                      <span>{player.signatureWeapon}</span>
                    </div>
                  )}
                </div>

                {/* Socials */}
                {player.socials && (
                  <div className="relative z-10 flex items-center gap-3 pt-1">
                    {player.socials.instagram && (
                      <a href={player.socials.instagram} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="p-2 rounded-full bg-white/5 hover:bg-[#E5B842]/20 text-zinc-400 hover:text-[#E5B842] border border-white/10 hover:border-[#E5B842]/40 transition-all">
                        <IconInstagram className="w-4 h-4" />
                      </a>
                    )}
                    {player.socials.youtube && (
                      <a href={player.socials.youtube} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="p-2 rounded-full bg-white/5 hover:bg-[#E5B842]/20 text-zinc-400 hover:text-[#E5B842] border border-white/10 hover:border-[#E5B842]/40 transition-all">
                        <IconYoutube className="w-4 h-4" />
                      </a>
                    )}
                    {player.socials.twitter && (
                      <a href={player.socials.twitter} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="p-2 rounded-full bg-white/5 hover:bg-[#E5B842]/20 text-zinc-400 hover:text-[#E5B842] border border-white/10 hover:border-[#E5B842]/40 transition-all">
                        <IconTwitter className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* RIGHT: Tabs content */}
              <div className="md:col-span-8 p-5 sm:p-8 flex flex-col gap-5 md:overflow-y-auto md:max-h-[75vh] no-scrollbar" onClick={(e) => e.stopPropagation()}>
                {/* Quote */}
                {player.quote && (
                  <div className="flex gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                    <Quote className="w-5 h-5 text-[#E5B842] shrink-0 mt-0.5" />
                    <p className="text-sm text-zinc-300 font-light italic leading-relaxed">&ldquo;{player.quote}&rdquo;</p>
                  </div>
                )}

                {/* Tab switcher */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10 w-fit">
                  {(['stats', 'gear', 'bio'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-1.5 rounded-lg text-[11px] font-mono font-bold tracking-widest uppercase transition-all cursor-pointer ${
                        activeTab === tab
                          ? 'bg-gradient-to-r from-[#F5D061] via-[#E5B842] to-[#C99726] text-black shadow-[0_0_15px_rgba(229,184,66,0.35)]'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* STATS tab */}
                {activeTab === 'stats' && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: 'K/D RATIO', val: player.stats.kd, gold: true },
                        { label: 'WIN RATE', val: player.stats.winRate, gold: false },
                        { label: 'MATCHES', val: player.stats.matches, gold: false },
                        { label: 'HEADSHOT %', val: player.stats.headshotRate || '-', gold: false },
                      ].map((s) => (
                        <div key={s.label} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                          <div className="text-[10px] text-zinc-500 uppercase font-mono mb-1">{s.label}</div>
                          <div className={`text-2xl font-black font-mono ${s.gold ? 'text-[#E5B842]' : 'text-white'}`}>{s.val}</div>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {[
                        { label: 'AVG DMG', val: player.stats.avgDamage ? `${player.stats.avgDamage}` : '-' },
                        { label: 'CLUTCH', val: player.stats.clutchRate || '-' },
                        { label: 'MVPs', val: player.stats.mvpTitles !== undefined ? player.stats.mvpTitles : '-' },
                      ].map((s) => (
                        <div key={s.label} className="p-3 sm:p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                          <div className="text-[9px] sm:text-[10px] text-zinc-500 uppercase font-mono mb-1">{s.label}</div>
                          <div className="text-lg sm:text-xl font-black text-white font-mono">{s.val}</div>
                        </div>
                      ))}
                    </div>
                    {player.achievements && player.achievements.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-[11px] font-mono text-[#E5B842] font-bold uppercase tracking-widest">Honors & Titles</div>
                        <div className="flex flex-wrap gap-2">
                          {player.achievements.map((a, i) => (
                            <span key={i} className="px-3 py-1.5 rounded-xl bg-[#E5B842]/10 border border-[#E5B842]/25 text-[11px] font-mono text-[#E5B842] font-bold">
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* GEAR tab */}
                {activeTab === 'gear' && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-3">
                    {player.gear ? (
                      <>
                        {player.gear.device && (
                          <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                            <Smartphone className="w-5 h-5 text-[#E5B842] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Primary Device</div>
                              <div className="text-sm font-bold text-white mt-0.5">{player.gear.device}</div>
                            </div>
                          </div>
                        )}
                        {player.gear.headset && (
                          <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                            <Headphones className="w-5 h-5 text-[#E5B842] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Pro Headset</div>
                              <div className="text-sm font-bold text-white mt-0.5">{player.gear.headset}</div>
                            </div>
                          </div>
                        )}
                        {player.gear.controls && (
                          <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                            <Shield className="w-5 h-5 text-[#E5B842] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Control Style</div>
                              <div className="text-sm font-bold text-white mt-0.5">{player.gear.controls}</div>
                            </div>
                          </div>
                        )}
                        {player.gear.sensitivity && (
                          <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                            <Zap className="w-5 h-5 text-[#E5B842] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Sensitivity Setup</div>
                              <div className="text-sm font-bold text-white mt-0.5">{player.gear.sensitivity}</div>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-sm text-zinc-500 font-mono text-center py-8">Gear data classified.</div>
                    )}
                  </motion.div>
                )}

                {/* BIO tab */}
                {activeTab === 'bio' && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="space-y-4">
                    {player.bio && (
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                        <div className="text-[10px] font-mono text-[#E5B842] font-bold uppercase tracking-widest mb-2">Profile</div>
                        <p className="text-sm text-zinc-300 font-light leading-relaxed">{player.bio}</p>
                      </div>
                    )}
                    {player.journey && (
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                        <div className="text-[10px] font-mono text-[#E5B842] font-bold uppercase tracking-widest mb-2">The Journey</div>
                        <p className="text-sm text-zinc-300 font-light leading-relaxed">{player.journey}</p>
                      </div>
                    )}
                    {player.milestones && player.milestones.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-[11px] font-mono text-[#E5B842] font-bold uppercase tracking-widest">Milestones</div>
                        <div className="relative pl-5 border-l border-white/10 space-y-4">
                          {player.milestones.map((m, i) => (
                            <div key={i} className="relative">
                              <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-[#E5B842] border-2 border-black shadow-[0_0_8px_#E5B842]" />
                              <div className="text-[10px] font-mono text-[#E5B842] font-bold">{m.year}</div>
                              <div className="text-sm font-bold text-white">{m.title}</div>
                              <div className="text-xs text-zinc-400 font-light leading-relaxed">{m.description}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
