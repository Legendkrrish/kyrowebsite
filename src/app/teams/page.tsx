'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { DIVISIONS as STATIC_DIVISIONS } from '@/data/divisions';
import { Player, Division, DivisionId } from '@/types';
import { PlayerCard } from '@/components/divisions/PlayerCard';
import { AnimatePresence } from 'framer-motion';
import { useAudio } from '@/components/common/AudioEngine';
import { cachedFetch } from '@/lib/clientCache';
import { ScrollReveal, HorizonCard } from '@/components/common/ScrollReveal';

export default function TeamsPage() {
  const [activeDivision, setActiveDivision] = useState<DivisionId>('bgmi');
  const [expandedPlayerId, setExpandedPlayerId] = useState<string | null>(null);
  const [hoveredPlayerId, setHoveredPlayerId] = useState<string | null>(null);
  const [dynamicPlayers, setDynamicPlayers] = useState<Player[] | null>(null);
  const [dynamicDivisions, setDynamicDivisions] = useState<Division[]>(STATIC_DIVISIONS);
  const { playClick } = useAudio();

  useEffect(() => {
    cachedFetch<Player[]>('/api/admin/players')
      .then((data) => {
        if (Array.isArray(data)) {
          setDynamicPlayers(data);
        }
      })
      .catch(() => {});

    cachedFetch<Division[]>('/api/admin/divisions')
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDynamicDivisions(data);
        }
      })
      .catch(() => {});
  }, []);

  const divisionsList = dynamicDivisions && dynamicDivisions.length > 0 ? dynamicDivisions : STATIC_DIVISIONS;
  const baseDivision = divisionsList.find((d) => d.id === activeDivision) || divisionsList[0];
  const playersList = dynamicPlayers !== null
    ? dynamicPlayers.filter((p) => {
        if (activeDivision === 'bgmi') {
          return (
            p.division === 'bgmi' ||
            p.division === 'bgmi-boys' ||
            p.division === 'bgmi-girls' ||
            p.division === 'boys' ||
            p.division === 'girls'
          );
        }
        if (activeDivision === 'freefire') {
          return (
            p.division === 'freefire' ||
            p.division === 'ff-boys' ||
            p.division === 'ff-girls'
          );
        }
        return p.division === activeDivision;
      })
    : (baseDivision.players || []);

  const division = {
    ...baseDivision,
    players: playersList,
  };

  const hasBanner = division.bannerImage && !division.bannerImage.includes('unsplash');

  return (
    <div className="pt-24 sm:pt-32 pb-20 sm:pb-28 min-h-screen bg-[#050505] relative overflow-x-clip">
      {/* Background ambient lighting */}
      <div className="absolute top-40 right-20 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(229,184,66,0.045)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        {/* PAGE HEADER */}
        <ScrollReveal direction="clip" className="space-y-3 sm:space-y-4">
          <h1 className="text-3xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white">
            COMPETITIVE <span className="gold-gradient-text">LINEUPS.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl font-light">
            Engineered for disciplined tactical execution across Battlegrounds Mobile India and Free Fire MAX. The official competitive divisions of KYRO ESPORTS.
          </p>
        </ScrollReveal>

        {/* DIVISION SELECTOR TABS */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 overflow-x-auto no-scrollbar">
          {divisionsList.map((div) => {
            const isActive = activeDivision === div.id;
            return (
              <button
                key={div.id}
                onClick={() => {
                  playClick();
                  setActiveDivision(div.id as DivisionId);
                  setExpandedPlayerId(null);
                }}
                className={`flex items-center gap-3 px-6 py-3 rounded-full text-xs font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-black shadow-[0_0_25px_rgba(229,184,66,0.35)]'
                    : 'bg-white/5 text-zinc-400 border border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-black' : 'bg-zinc-600'}`} />
                <span>{div.name}</span>
              </button>
            );
          })}
        </div>

        {division.players.length === 0 ? (
          /* PURE COMING SOON VIEW FOR DIVISION WITH NO LOCKED PLAYERS */
          <div className="relative rounded-[28px] sm:rounded-[32px] glass-card p-6 sm:p-16 border-white/15 overflow-hidden text-center space-y-6 sm:space-y-8">
            <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
              <div className="text-xs font-mono text-[#E5B842] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E5B842] animate-pulse" />
                <span>{division.gameTitle}</span>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <h2 className="text-3xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white">
                  {division.name}
                </h2>
                <div className="text-xl sm:text-4xl font-black uppercase tracking-tight gold-gradient-text">
                  ROSTER COMING SOON
                </div>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed max-w-xl mx-auto">
                The official competitive tournament lineup for {division.name} is currently in scouting &amp; trials. Starting 4 roster reveal will drop upon official tournament lock.
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/recruit"
                  prefetch={true}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black text-xs font-mono font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_4px_25px_rgba(229,184,66,0.35)]"
                >
                  APPLY FOR SQUAD TRIALS
                </Link>
                <a
                  href="https://youtube.com/@kyroesports_gg?si=4ujNHFsSNMsWqupi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-white/[0.04] text-white hover:text-[#FFF3CC] text-xs font-mono uppercase tracking-widest hover:bg-white/[0.08] border border-white/10 transition-all backdrop-blur-xl"
                >
                  WATCH ON YOUTUBE
                </a>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* DIVISION BANNER CARD */}
            <HorizonCard>
              <div className="relative rounded-[28px] glass-card p-8 sm:p-12 border-white/15 overflow-hidden">
                <div className="absolute inset-0 z-0">
                  {hasBanner ? (
                    <Image
                      src={division.bannerImage}
                      alt={division.name}
                      fill
                      sizes="100vw"
                      className="object-cover opacity-20"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d14] via-[#07070b] to-[#030306]">
                      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/[0.04] pointer-events-none" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent pointer-events-none" />
                </div>

                <div className="relative z-10 space-y-6 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono text-[#E5B842] font-black uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5B842]" />
                      {division.tier}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                      {division.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
                      {division.name}
                    </h2>
                    <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                      {division.gameTitle}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                    {division.description}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 font-mono text-xs">
                    <div className="p-3 rounded-xl bg-white/[0.03]">
                      <div className="text-zinc-400">WIN RATE</div>
                      <div className="text-lg font-black text-[#E5B842]">{division.winRate}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03]">
                      <div className="text-zinc-400">TROPHIES</div>
                      <div className="text-lg font-black text-white">
                        <span>{division.trophies}</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03]">
                      <div className="text-zinc-400">REGIONAL RANK</div>
                      <div className="text-lg font-black text-[#E5B842]">{division.ranking.replace('//', '•')}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03]">
                      <div className="text-zinc-400">SQUAD FORM</div>
                      <div className="text-lg font-black text-white">LAN READY</div>
                    </div>
                  </div>
                </div>
              </div>
            </HorizonCard>

            {/* ACTIVE ROSTER PLAYERS */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                  ACTIVE STARTING LINEUP ({division.players.length} PLAYERS)
                </div>
                <span className="text-xs font-mono text-zinc-400">CLICK CARD FOR DETAILS</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
                <AnimatePresence>
                  {division.players.map((player, idx) => {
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
            </div>
          </>
        )}

        {/* RECRUITMENT CALLOUT */}
        <HorizonCard>
          <div className="rounded-[28px] border border-[#E5B842]/30 bg-gradient-to-r from-[#E5B842]/10 via-black to-[#E5B842]/5 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                TRYOUTS &amp; ROSTER SCOUTING
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
                THINK YOU BELONG IN THE PACK?
              </h3>
              <p className="text-sm text-zinc-400 font-light max-w-xl">
                We scout high-tier KD, LAN finalists, and aggressive mechanical prodigies across South Asia.
              </p>
            </div>
            <Link
              href="/recruit"
              prefetch={true}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase tracking-widest transition-transform shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:scale-105 shrink-0"
            >
              SUBMIT SCOUT DOSSIER
            </Link>
          </div>
        </HorizonCard>
      </div>
    </div>
  );
}
