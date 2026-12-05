'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useAudio } from '../common/AudioEngine';
import { ScrollReveal, HorizonCard } from '../common/ScrollReveal';

interface PortalCard {
  category: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  linkText: string;
  href: string;
  badge: string;
}

const PORTAL_SECTIONS: PortalCard[] = [
  {
    category: 'COMPETITIVE ARENA',
    title: 'ROSTERS & DIVISIONS',
    description:
      'Official competitive lineups in Battlegrounds Mobile India (KYRO BGMI) and Free Fire MAX (KYRO FREE FIRE). Active player rosters, stats, and tactical roles.',
    metricLabel: 'ACTIVE DIVISIONS',
    metricValue: 'BGMI & FREE FIRE',
    linkText: 'EXPLORE ROSTERS',
    href: '/teams',
    badge: 'LINEUPS',
  },
  {
    category: 'TOURNAMENT RECORD',
    title: 'HONORS & ACHIEVEMENTS',
    description:
      'Official documentation of competitive tournaments, regional match placements, and team accolades. Follow our journey across competitive seasons.',
    metricLabel: 'OFFICIAL RECORD',
    metricValue: 'TOURNAMENT PODIUMS',
    linkText: 'VIEW ACHIEVEMENTS',
    href: '/achievements',
    badge: 'HONORS',
  },
  {
    category: 'COMMUNITY & STREAMERS',
    title: 'CREATOR NETWORK',
    description:
      'A network of gaming creators and competitive streamers creating daily content, live match watch parties, and community gaming sessions.',
    metricLabel: 'COMMUNITY',
    metricValue: 'STREAMERS & FANS',
    linkText: 'EXPLORE CREATORS',
    href: '/content',
    badge: 'COMMUNITY',
  },
  {
    category: 'OFFICIAL MERCHANDISE',
    title: 'KYRO GEAR & SHOP',
    description:
      'Official pro player jerseys with free custom IGN printing, oversized heavyweight hoodies, precision gaming deskmats, and team streetwear. Drop 01 launching soon.',
    metricLabel: 'OFFICIAL STORE',
    metricValue: 'DROP 01 SOON',
    linkText: 'VIEW PREVIEW',
    href: '/shop',
    badge: 'COMING SOON',
  },
];

export const HomePortalPreview: React.FC = () => {
  const { playClick, playHover } = useAudio();

  return (
    <section className="relative py-16 sm:py-24 md:py-32 bg-[#060403] overflow-x-clip">
      {/* Background balanced sunset glow */}
      <div className="absolute top-1/2 right-1/4 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(234,88,12,0.045)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-14">
        {/* Header */}
        <ScrollReveal direction="clip" className="space-y-3 sm:space-y-4 max-w-3xl">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight">
            EXPLORE <span className="gold-gradient-text">KYRO ESPORTS.</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-light max-w-2xl">
            Select a section below to explore our competitive lineups, official achievements record, creator community, or grab official team merchandise.
          </p>
        </ScrollReveal>

        {/* 2x2 Portal Grid with Warm Liquid Glass */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {PORTAL_SECTIONS.map((portal, idx) => {
            const isShop = portal.href === '/shop';

            return (
              <HorizonCard
                key={portal.title}
                delay={idx * 0.08}
                className="h-full"
              >
                <div
                  onMouseEnter={() => playHover()}
                  className={`relative p-6 sm:p-10 rounded-[28px] sm:rounded-[32px] h-full flex flex-col justify-between space-y-6 group cursor-pointer transition-all duration-500 ${
                    isShop
                      ? 'border border-white/20 bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-[#0d0d12]/90 backdrop-blur-md shadow-[0_24px_60px_-15px_rgba(0,0,0,0.95),inset_0_1.5px_1px_rgba(255,255,255,0.35)]'
                      : 'liquid-glass'
                  }`}
                >
                  {/* Top Bar */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-mono font-bold tracking-widest uppercase ${
                        isShop ? 'text-white' : 'text-[#F97316]'
                      }`}>
                        {portal.category}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[9px] font-mono font-bold tracking-wider text-zinc-400 uppercase">
                          {portal.badge}
                        </span>
                        <span className="text-xs font-mono font-black text-white/15 group-hover:text-[#F59E0B]/50 transition-colors">
                          0{idx + 1}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className={`text-2xl sm:text-3xl font-black uppercase tracking-tight text-white transition-colors ${
                        isShop ? 'group-hover:text-zinc-200' : 'group-hover:text-[#FBBF24]'
                      }`}>
                        {portal.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mt-2">
                        {portal.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Bar: Metric & Button */}
                  <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="font-mono">
                      <div className="text-[9px] text-zinc-400 uppercase tracking-wider">{portal.metricLabel}</div>
                      <div className="text-xs sm:text-sm font-black text-white">{portal.metricValue}</div>
                    </div>

                    <Link
                      href={portal.href}
                      prefetch={true}
                      onClick={() => playClick()}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-black tracking-wider transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${
                        isShop
                          ? 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                          : 'liquid-btn-primary'
                      }`}
                    >
                      <span>{portal.linkText}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </HorizonCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
