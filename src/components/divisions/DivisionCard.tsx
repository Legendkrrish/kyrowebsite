'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Division } from '@/types';
import { AnimatePresence } from 'framer-motion';
import { PlayerCard } from './PlayerCard';

interface DivisionCardProps {
  division: Division;
}

export const DivisionCard: React.FC<DivisionCardProps> = ({ division }) => {
  const hasBanner = division.bannerImage && !division.bannerImage.includes('unsplash');
  const [expandedPlayerId, setExpandedPlayerId] = useState<string | null>(null);
  const [hoveredPlayerId, setHoveredPlayerId] = useState<string | null>(null);

  const playersList = division.players || [];

  return (
    <div className="space-y-8">
      {playersList.length === 0 ? (
        /* PURE COMING SOON CARD WHEN NO PLAYERS LOCKED */
        <div className="relative rounded-[32px] glass-card p-10 sm:p-14 border-white/15 overflow-hidden text-center space-y-6">
          <div className="relative z-10 max-w-xl mx-auto space-y-5">
            <div className="text-xs font-mono text-[#E5B842] font-black uppercase tracking-widest flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E5B842] animate-pulse" />
              <span>{division.gameTitle}</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                {division.name}
              </h3>
              <div className="text-xl sm:text-2xl font-black uppercase tracking-wider gold-gradient-text">
                ROSTER COMING SOON
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
              Official starting lineup for {division.name} is currently in recruitment &amp; scouting. Tournament roster announcement will drop soon.
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/recruit"
                prefetch={true}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black text-xs font-mono font-black uppercase tracking-wider hover:scale-105 transition-transform shadow-[0_4px_25px_rgba(229,184,66,0.35)]"
              >
                APPLY FOR TRIALS
              </Link>
              <a
                href="https://youtube.com/@kyroesports_gg?si=4ujNHFsSNMsWqupi"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full bg-white/[0.04] text-white hover:text-[#FFF3CC] text-xs font-mono uppercase tracking-wider hover:bg-white/[0.08] border border-white/10 transition-all backdrop-blur-xl"
              >
                WATCH ON YOUTUBE
              </a>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* DIVISION HERO BANNER CARD */}
          <div className="relative rounded-[28px] glass-card p-6 sm:p-10 border-white/15 overflow-hidden group">
            {/* Background Image with Gradient Mask */}
            <div className="absolute inset-0 z-0">
              {hasBanner ? (
                <Image
                  src={division.bannerImage}
                  alt={division.name}
                  fill
                  sizes="100vw"
                  className="object-cover opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d14] via-[#07070b] to-[#030306]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/[0.04] pointer-events-none" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Banner Content */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 xl:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] font-mono text-[#E5B842] font-black tracking-widest uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B842]" />
                    {division.tier} PRO CIRCUIT
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 font-bold tracking-wider uppercase">
                    SOUTH ASIAN CHAMPIONSHIP UNIT
                  </span>
                </div>

                <h3 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
                  {division.name}
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 max-w-2xl font-light leading-relaxed">
                  {division.description}
                </p>

                {/* Division KPI Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="text-[10px] text-zinc-400 uppercase">WIN RATE</div>
                    <div className="text-base font-black text-[#E5B842] mt-0.5">{division.winRate}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="text-[10px] text-zinc-400 uppercase">MAJOR TITLES</div>
                    <div className="text-base font-black text-white mt-0.5">{division.trophies} TITLES</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="text-[10px] text-zinc-400 uppercase">CIRCUIT RANK</div>
                    <div className="text-base font-black text-emerald-400 mt-0.5 truncate">{division.ranking}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="text-[10px] text-zinc-400 uppercase">BASE HQ</div>
                    <div className="text-base font-black text-[#FFF3CC] mt-0.5">JAIPUR APEX</div>
                  </div>
                </div>
              </div>

              {/* RIGHT ROSTER STATUS CONSOLE */}
              <div className="lg:col-span-5 xl:col-span-4 flex justify-end">
                <div className="w-full sm:max-w-xs p-6 rounded-2xl bg-[#09090E]/90 border border-white/15 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.18)] space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399] animate-pulse" />
                      <span className="text-[10px] font-mono text-zinc-200 uppercase tracking-widest font-black">
                        ROSTER STATUS
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#E5B842] font-black uppercase tracking-wider">
                      TIER 1
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                      {playersList.length.toString().padStart(2, '0')}
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono text-white font-black uppercase tracking-wider">
                        PRO ATHLETES
                      </div>
                      <div className="text-[10px] font-mono text-[#E5B842] font-bold">
                        LOCKED FOR MAJORS
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PLAYERS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            <AnimatePresence>
              {playersList.map((player, idx) => {
                const isExpanded = expandedPlayerId === player.id;
                const isHovered = !expandedPlayerId && hoveredPlayerId === player.id;
                const isSquished =
                  expandedPlayerId !== null
                    ? expandedPlayerId !== player.id
                    : hoveredPlayerId !== null && hoveredPlayerId !== player.id;

                return (
                  <PlayerCard
                    key={player.id}
                    player={player}
                    index={idx}
                    isExpanded={isExpanded}
                    isHovered={isHovered}
                    isSquished={isSquished}
                    onHover={() => setHoveredPlayerId(player.id)}
                    onHoverLeave={() => setHoveredPlayerId(null)}
                    onExpand={() => {
                      setExpandedPlayerId(player.id);
                      setHoveredPlayerId(null);
                    }}
                    onCollapse={() => setExpandedPlayerId(null)}
                  />
                );
              })}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
};
