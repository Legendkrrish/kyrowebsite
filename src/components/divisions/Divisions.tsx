'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { DIVISIONS as STATIC_DIVISIONS } from '@/data/divisions';
import { Player, Division, DivisionId } from '@/types';
import { DivisionCard } from './DivisionCard';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';
import { useAudio } from '../common/AudioEngine';
import { cachedFetch } from '@/lib/clientCache';

export const Divisions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | DivisionId>('all');
  const [dynamicPlayers, setDynamicPlayers] = useState<Player[] | null>(null);
  const [dynamicDivisions, setDynamicDivisions] = useState<Division[] | null>(null);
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
  const divisionsWithPlayers = divisionsList.map((div) => {
    const playersSource = dynamicPlayers !== null ? dynamicPlayers : (div.players || []);
    return {
      ...div,
      players: playersSource.filter((p) => {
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
    };
  });

  const filteredDivisions =
    activeTab === 'all'
      ? divisionsWithPlayers
      : divisionsWithPlayers.filter((d) => d.id === activeTab);

  return (
    <section id="teams-section" className="relative py-28 md:py-36 bg-[#050505] overflow-x-clip border-t border-white/5">
      {/* Background ambient gold glow */}
      <div className="absolute top-1/2 right-0 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(229,184,66,0.035)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* SECTION HEADER & FILTER PILLS */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              THE <span className="gold-gradient-text">PACK.</span>
            </h2>
          </div>

          {/* Division Filter Tabs */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-x-auto no-scrollbar">
            {[
              { id: 'all', label: 'ALL LINEUPS' },
              { id: 'bgmi', label: 'BGMI' },
              { id: 'freefire', label: 'FREE FIRE' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    playClick();
                    setActiveTab(tab.id as 'all' | DivisionId);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F5D061] via-[#E5B842] to-[#C99726] text-black font-black shadow-[0_0_20px_rgba(229,184,66,0.4)]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* DIVISIONS LIST */}
        <div className="space-y-20">
          {filteredDivisions.map((div) => (
            <DivisionCard key={div.id} division={div} />
          ))}
        </div>

        {/* BOTTOM RECRUITMENT CTA */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-gradient-to-r from-zinc-950 via-[#0a0a0f] to-zinc-950 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="text-xs font-mono text-[#E5B842] uppercase tracking-widest font-bold">
              ROSTER RECRUITMENT OPEN
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              PROVE YOUR WORTH IN THE ARENA.
            </h3>
            <p className="text-sm text-zinc-300 max-w-lg">
              Competitive trials are currently active. Submit your match highlights and tournament achievements to apply for KYRO rosters.
            </p>
          </div>

          <Link href="/recruit" prefetch={true}>
            <MagneticButton className="px-8 py-4 rounded-2xl bg-[#E5B842] text-black font-black text-xs uppercase tracking-widest hover:bg-[#F3D079] transition-all flex items-center gap-2 shrink-0">
              SUBMIT APPLICATION <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </Link>
        </div>
      </div>
    </section>
  );
};
