'use client';

import React from 'react';
import Link from 'next/link';
import { KineticText } from '../common/KineticText';
import { GlassStack } from './GlassStack';
import { ArrowUpRight } from 'lucide-react';
import { useAudio } from '../common/AudioEngine';
import { cachedFetch } from '@/lib/clientCache';
import { ScrollReveal, HorizonCard } from '../common/ScrollReveal';

export const Manifesto: React.FC = () => {
  const { playClick } = useAudio();
  const [settings, setSettings] = React.useState<{
    founderName?: string;
    founderRole?: string;
    founderQuote?: string;
    corePillars?: Array<{ id: string; num: string; title: string; description: string }>;
    quickStats?: {
      hqLocation?: string;
    };
  } | null>(null);

  React.useEffect(() => {
    cachedFetch<Record<string, unknown>>('/api/admin/settings')
      .then((data) => {
        if (data && typeof data === 'object') setSettings(data as typeof settings);
      })
      .catch(() => {});
  }, []);

  return (
    <section
      id="manifesto-section"
      className="relative py-16 sm:py-24 md:py-36 bg-[#060403] overflow-x-clip"
    >
      {/* Background soft sunset amber & gold glow */}
      <div className="absolute top-1/3 left-0 w-[750px] h-[750px] bg-[radial-gradient(circle,rgba(234,88,12,0.045)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* EDITORIAL SPLIT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT: MASSIVE KINETIC TYPOGRAPHY & COPY */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <ScrollReveal direction="clip">
              <h2 className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-black uppercase tracking-tight text-white leading-[0.95]">
                BUILT FOR <span className="gold-gradient-text">THE HUNT.</span>
              </h2>
            </ScrollReveal>

            {/* Kinetic Text Manifesto */}
            <div className="text-lg sm:text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-zinc-300 leading-snug">
              <KineticText
                text="KYRO ISN'T JUST A TEAM. IT'S A MOVEMENT BUILT AROUND COMPETITION, CREATIVITY AND COMMUNITY."
                highlightWords={['TEAM.', 'MOVEMENT', 'COMPETITION,', 'CREATIVITY', 'COMMUNITY.']}
                highlightClass="gold-gradient-text font-black"
                stagger={0.03}
              />
            </div>

            <ScrollReveal delay={0.08}>
              <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-2xl">
                Founded in 2026 in Jaipur, Rajasthan, KYRO is India&apos;s rising competitive esports organization. We scout grassroots talent, run dedicated bootcamps, and build winning rosters for major national championships. KYRO FOREVER.
              </p>
            </ScrollReveal>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {(settings?.corePillars || [
                { id: '1', num: '', title: 'COMPETITION', description: 'Dedicated grind, tactical discipline, and tournament consistency in BGMI and Free Fire.' },
                { id: '2', num: '', title: 'TALENT', description: 'Grassroots scouting trials discovering promising young gamers across Rajasthan and India.' },
                { id: '3', num: '', title: 'COMMUNITY', description: 'An authentic gaming family united through Discord, watch parties, scrims, and team merch.' },
              ]).map((pillar, idx) => (
                <HorizonCard key={pillar.id || idx} delay={idx * 0.09} className="h-full">
                  <div className="glass-card p-6 rounded-2xl group h-full transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[10px] font-mono text-[#E5B842]/80 font-bold tracking-widest">
                          {pillar.num || `0${idx + 1}`}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-white/15 group-hover:bg-[#E5B842] transition-colors" />
                      </div>
                      <div className="text-base font-black text-white uppercase group-hover:text-[#F5D061] transition-colors">{pillar.title}</div>
                      <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                </HorizonCard>
              ))}
            </div>

            {/* Executive Founder Origin Badge */}
            <ScrollReveal direction="scale" delay={0.1}>
              <div className="glass-card p-6 sm:p-7 rounded-2xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5">
                  <div>
                    <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                      {settings?.founderRole || 'FOUNDER & OWNER'}
                    </div>
                    <div className="text-lg font-black text-white tracking-wider mt-0.5">
                      {settings?.founderName || 'KRRISH SAINI'}
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-full glass-inset text-[10px] font-mono text-zinc-300 w-fit">
                    {settings?.quickStats?.hqLocation || 'JAIPUR, RAJASTHAN'}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-zinc-200 italic pt-3.5 border-t border-white/[0.08] font-light leading-relaxed">
                  &ldquo;{settings?.founderQuote || 'We started KYRO to build a platform where raw gaming talent gets the support, stage, and respect it deserves.'}&rdquo;
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.14} className="pt-2">
              <Link
                href="/about"
                prefetch={true}
                onClick={() => playClick()}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full glass-pill text-xs font-mono font-bold uppercase text-white hover:text-[#F5D061] transition-colors"
              >
                <span>EXPLORE PACK HERITAGE</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </ScrollReveal>
          </div>

          {/* RIGHT: 3D ANIMATED GLASS STACK */}
          <div className="lg:col-span-5">
            <GlassStack />
          </div>
        </div>
      </div>
    </section>
  );
};
