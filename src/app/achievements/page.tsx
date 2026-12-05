'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { OrgAchievement } from '@/types';
import { useAudio } from '@/components/common/AudioEngine';
import { cachedFetch } from '@/lib/clientCache';
import { ScrollReveal, HorizonCard } from '@/components/common/ScrollReveal';

export default function AchievementsPage() {
  const { playClick, playHover } = useAudio();
  const [achievements, setAchievements] = useState<OrgAchievement[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    cachedFetch<OrgAchievement[]>('/api/admin/achievements')
      .then((data) => {
        if (Array.isArray(data)) {
          setAchievements(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="pt-24 sm:pt-32 pb-20 sm:pb-28 min-h-screen bg-[#060403] relative overflow-x-clip">
      {/* Soft Sunset Amber & Champagne Backdrop Spotlights */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.075)_0%,rgba(229,184,66,0.04)_45%,transparent_75%)] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(234,88,12,0.035)_0%,transparent_70%)] pointer-events-none" />

      {/* Subtle organic geometric trail lines drawn dynamically */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.1]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M-100,200 Q400,100 800,400 T1800,300"
          fill="none"
          stroke="url(#warmGrad)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M-50,500 Q500,300 900,700 T1900,600"
          fill="none"
          stroke="url(#warmGrad)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
        <defs>
          <linearGradient id="warmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D061" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        {/* PAGE HEADER */}
        <ScrollReveal direction="clip" className="space-y-3 sm:space-y-4 max-w-3xl">
          <h1 className="text-3xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-[0.95]">
            CHAMPIONSHIP <br />
            <span className="gold-gradient-text">ACHIEVEMENTS.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
            Official record of tournament podiums, regional championships, and competitive accolades earned by KYRO ESPORTS rosters.
          </p>
        </ScrollReveal>

        {/* LOADING STATE */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="glass-card p-8 rounded-[28px] h-64 animate-pulse bg-white/[0.02]"
              />
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && achievements.length === 0 && (
          <HorizonCard className="max-w-2xl mx-auto">
            <div className="glass-card p-10 sm:p-16 rounded-[36px] text-center space-y-6 relative overflow-hidden">
              {/* Ambient champagne radial glow inside card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(229,184,66,0.085)_0%,transparent_70%)] pointer-events-none" />

              <div className="relative z-10 space-y-2">
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                  COMPETITIVE RECORDS IN PROGRESS
                </h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed max-w-md mx-auto">
                  Official tournament finishes, championship trophies, and match milestones will be logged here as our rosters compete in upcoming tournaments.
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  href="/teams"
                  onClick={() => playClick()}
                  onMouseEnter={() => playHover()}
                  className="w-full sm:w-auto px-7 py-3.5 liquid-btn-primary flex items-center justify-center gap-2 text-xs"
                >
                  <span>VIEW COMPETITIVE TEAMS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/recruit"
                  onClick={() => playClick()}
                  onMouseEnter={() => playHover()}
                  className="w-full sm:w-auto px-7 py-3.5 glass-pill text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:text-[#F5D061]"
                >
                  <span>APPLY FOR TRIALS</span>
                </Link>
              </div>
            </div>
          </HorizonCard>
        )}

        {/* LIST OF ACHIEVEMENTS WHEN ADDED BY ADMIN */}
        {!loading && achievements.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((ach, idx) => (
              <HorizonCard key={ach.id} delay={idx * 0.08} className="h-full">
                <div
                  onMouseEnter={() => playHover()}
                  className="glass-card p-7 sm:p-8 rounded-[28px] h-full flex flex-col justify-between space-y-6 group transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-3 py-1 rounded-full glass-inset text-[10px] font-mono font-bold text-[#E5B842] uppercase tracking-wider">
                        {ach.game || 'ESPORTS'}
                      </span>
                      <span className="text-xs font-mono text-zinc-400 font-semibold">{ach.year}</span>
                    </div>

                    <div>
                      <div className="text-xs font-mono text-[#E5B842] uppercase font-bold tracking-wider mb-1">
                        {ach.placement}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#FFF1CC] transition-colors">
                        {ach.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-mono mt-1">{ach.tournament}</p>
                    </div>

                    {ach.description && (
                      <p className="text-xs text-zinc-300 font-light leading-relaxed">
                        {ach.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span>{ach.division || 'KYRO SQUAD'}</span>
                    {ach.prize && (
                      <span className="font-bold text-[#E5B842]">{ach.prize}</span>
                    )}
                  </div>
                </div>
              </HorizonCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
