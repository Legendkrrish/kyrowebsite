'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Quote, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '@/components/common/MagneticButton';
import { GlassCard } from '@/components/common/GlassCard';
import { useAudio } from '@/components/common/AudioEngine';
import { cachedFetch } from '@/lib/clientCache';
import { ScrollReveal, HorizonCard } from '@/components/common/ScrollReveal';

export default function AboutPage() {
  const { playClick } = useAudio();
  const [settings, setSettings] = useState<{
    founderName?: string;
    founderRole?: string;
    founderBio?: string;
    founderQuote?: string;
    tagline?: string;
    visionStatement?: string;
    missionStatement?: string;
  } | null>(null);

  useEffect(() => {
    cachedFetch<any>('/api/admin/settings')
      .then((data) => {
        if (data && typeof data === 'object') setSettings(data);
      })
      .catch(() => {});
  }, []);

  const founderName = settings?.founderName || 'KRRISH SAINI';
  const founderRole = settings?.founderRole || 'FOUNDER & OWNER';
  const founderBio = settings?.founderBio || "Building Rajasthan and India's rising competitive esports powerhouse. Focused on disciplined gameplay, talent scouting, and authentic esports culture.";
  const founderQuote = settings?.founderQuote || 'We did not enter esports just to participate. We entered to represent Rajasthan and India with pride, discipline, and uncompromising dedication.';

  const coFounderName = (settings as any)?.coFounderName || 'HARSH VARDHAN SAINI';
  const coFounderRole = (settings as any)?.coFounderRole || 'CO-FOUNDER';
  const coFounderBio = (settings as any)?.coFounderBio || 'Driving strategic expansion, talent scouting, and high-performance esports operations across South Asia.';
  const coFounderQuote = (settings as any)?.coFounderQuote || 'Every match is won long before the players enter the arena. It is won in the discipline, preparation, and mindset we build every single day.';

  return (
    <div className="pt-24 sm:pt-32 pb-20 sm:pb-28 min-h-screen bg-[#060403] relative overflow-x-clip">
      {/* Background balanced sunset glow */}
      <div className="absolute top-40 left-10 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(234,88,12,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(229,184,66,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14 sm:space-y-20">
        
        {/* ═══ 1. HERO HEADER ═══ */}
        <ScrollReveal direction="clip" className="space-y-4 sm:space-y-6 max-w-4xl">
          <h1 className="text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.94]">
            FORGED IN JAIPUR. <br />
            <span className="gold-gradient-text">DRIVEN TO WIN.</span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-light leading-relaxed">
            KYRO ESPORTS is an Indian competitive gaming organization founded in 2026 in Jaipur, Rajasthan. 
            We build disciplined rosters in BGMI and Free Fire, scout grassroots gaming prodigies, and give them the professional bootcamp and tournament platform to compete at the national level. KYRO FOREVER.
          </p>
        </ScrollReveal>

        {/* ═══ 2. KEY ORG FACTS STRIP ═══ */}
        <ScrollReveal direction="scale" delay={0.08}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 sm:p-6 rounded-2xl glass-panel font-mono text-center">
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">ORGANIZATION</div>
              <div className="text-lg sm:text-xl font-black text-white">KYRO ESPORTS</div>
              <div className="text-[10px] text-[#E5B842]">ESTD. 2026</div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">HEADQUARTERS</div>
              <div className="text-lg sm:text-xl font-black text-white">JAIPUR, RJ</div>
              <div className="text-[10px] text-zinc-400">RAJASTHAN, INDIA</div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">DIVISIONS</div>
              <div className="text-lg sm:text-xl font-black text-white">BGMI &amp; FF</div>
              <div className="text-[10px] text-emerald-400">BOYS &amp; GIRLS SQUADS</div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">STATUS</div>
              <div className="text-lg sm:text-xl font-black text-[#E5B842]">RISING ORG</div>
              <div className="text-[10px] text-zinc-400">NATIONAL CIRCUIT</div>
            </div>
          </div>
        </ScrollReveal>

        {/* ═══ 3. AIM & GOAL (THE CORE PURPOSE) ═══ */}
        <div className="space-y-6">
          <ScrollReveal direction="clip" className="text-center space-y-2">
            <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase font-bold">
              PURPOSE &amp; DIRECTION
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              OUR AIM &amp; GOAL
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* OUR AIM */}
            <HorizonCard delay={0} className="h-full">
              <div className="p-8 sm:p-10 rounded-[32px] glass-card space-y-6 bg-[#08080C]/90 h-full transition-transform duration-300 hover:-translate-y-1">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#E5B842] font-bold uppercase tracking-widest">
                    DAY-TO-DAY FOCUS
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                    OUR AIM
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                  To identify raw, underdog gaming talent across Rajasthan and India, giving them structured bootcamp infrastructure, tactical coaching, and daily scrim exposure. We bridge the gap between passion and a professional esports career.
                </p>

                <ul className="space-y-2.5 font-mono text-xs text-zinc-300 pt-2 border-t border-white/5">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B842] shrink-0" />
                    <span>Grassroots open scouting trials for aspiring underdog players</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B842] shrink-0" />
                    <span>Daily tier-scrims, VOD reviews, and rotation strategy</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B842] shrink-0" />
                    <span>Dedicated mental and physical player support system</span>
                  </li>
                </ul>
              </div>
            </HorizonCard>

            {/* OUR GOAL */}
            <HorizonCard delay={0.1} className="h-full">
              <div className="p-8 sm:p-10 rounded-[32px] glass-card space-y-6 bg-[#08080C]/90 h-full transition-transform duration-300 hover:-translate-y-1">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#F97316] font-bold uppercase tracking-widest">
                    LONG-TERM TARGET
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                    OUR GOAL
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                  To establish KYRO as a premier household esports brand in Indian gaming, qualifying for major championship LAN finals (BGIS, BMPS, FFWS) and building an authentic, loyal community that stands by our players through every match.
                </p>

                <ul className="space-y-2.5 font-mono text-xs text-zinc-300 pt-2 border-t border-white/5">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0" />
                    <span>Qualifying for Official National Championship Grand Finals</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0" />
                    <span>Representing Rajasthan on India&apos;s biggest competitive stages</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0" />
                    <span>Building an active gaming community via Discord, scrims, and merch</span>
                  </li>
                </ul>
              </div>
            </HorizonCard>
          </div>
        </div>

        {/* ═══ 4. FOUNDERS & EXECUTIVE LEADERSHIP ═══ */}
        <div className="space-y-8">
          <ScrollReveal direction="clip" className="space-y-2">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              EXECUTIVE <span className="gold-gradient-text">LEADERSHIP.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-light max-w-2xl">
              The visionaries steering KYRO ESPORTS from Jaipur, Rajasthan to national championship stages.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* FOUNDER & OWNER CARD */}
            <HorizonCard delay={0} className="h-full">
              <div className="glass-card p-8 sm:p-10 rounded-[36px] bg-gradient-to-br from-[#0B0B10]/95 via-[#08080C]/90 to-[#141006]/85 relative overflow-hidden h-full flex flex-col justify-between space-y-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-[28px] p-2 border-2 border-[#E5B842]/40 bg-black/60 shadow-[0_0_35px_rgba(229,184,66,0.25)] flex items-center justify-center shrink-0">
                  <Image
                    src="/images/kyro-logo.png"
                    alt={founderName}
                    width={110}
                    height={110}
                    unoptimized
                    priority
                    className="object-contain filter drop-shadow-[0_0_20px_rgba(229,184,66,0.5)]"
                  />
                  <div className="absolute -bottom-2.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-[9px] uppercase tracking-widest shadow-md">
                    FOUNDER
                  </div>
                </div>

                <div className="space-y-1 text-center sm:text-left">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">{founderName}</h3>
                  <div className="text-xs font-mono text-[#E5B842] font-bold tracking-widest uppercase">{founderRole}</div>
                  <div className="text-[11px] font-mono text-zinc-400">KYRO ESPORTS • JAIPUR</div>
                </div>
              </div>

              <div className="relative z-10 space-y-4">
                <div className="relative p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                  <Quote className="w-6 h-6 text-[#E5B842]/60" />
                  <p className="text-sm text-white font-medium italic leading-relaxed">
                    &ldquo;{founderQuote}&rdquo;
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {founderBio}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 font-mono text-xs">
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                  <div className="text-[9px] text-zinc-500 uppercase">LOCATION</div>
                  <div className="text-white font-bold text-xs mt-0.5">JAIPUR, RJ</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                  <div className="text-[9px] text-zinc-500 uppercase">PORTFOLIO</div>
                  <div className="text-[#E5B842] font-bold text-xs mt-0.5">OWNERSHIP &amp; VISION</div>
                </div>
              </div>
              </div>
            </HorizonCard>

            {/* CO-FOUNDER CARD */}
            <HorizonCard delay={0.1} className="h-full">
              <div className="glass-card p-8 sm:p-10 rounded-[36px] bg-gradient-to-br from-[#0B0B10]/95 via-[#08080C]/90 to-[#141006]/85 relative overflow-hidden h-full flex flex-col justify-between space-y-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-[28px] p-2 border-2 border-[#E5B842]/40 bg-black/60 shadow-[0_0_35px_rgba(229,184,66,0.25)] flex items-center justify-center shrink-0">
                    <Image
                      src="/images/kyro-logo.png"
                      alt={coFounderName}
                      width={110}
                      height={110}
                      unoptimized
                      priority
                      className="object-contain filter drop-shadow-[0_0_20px_rgba(229,184,66,0.5)]"
                    />
                    <div className="absolute -bottom-2.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-[9px] uppercase tracking-widest shadow-md">
                      CO-FOUNDER
                    </div>
                  </div>

                  <div className="space-y-1 text-center sm:text-left">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">{coFounderName}</h3>
                    <div className="text-xs font-mono text-[#E5B842] font-bold tracking-widest uppercase">{coFounderRole}</div>
                    <div className="text-[11px] font-mono text-zinc-400">KYRO ESPORTS • OPERATIONS</div>
                  </div>
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="relative p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                    <Quote className="w-6 h-6 text-[#E5B842]/60" />
                    <p className="text-sm text-white font-medium italic leading-relaxed">
                      &ldquo;{coFounderQuote}&rdquo;
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                    {coFounderBio}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 font-mono text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                    <div className="text-[9px] text-zinc-500 uppercase">LOCATION</div>
                    <div className="text-white font-bold text-xs mt-0.5">JAIPUR, RJ</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                    <div className="text-[9px] text-zinc-500 uppercase">PORTFOLIO</div>
                    <div className="text-[#E5B842] font-bold text-xs mt-0.5">OPERATIONS &amp; SCOUTING</div>
                  </div>
                </div>
              </div>
            </HorizonCard>
          </div>
        </div>

        {/* ═══ 5. BOTTOM CTAS: EXPLORE TEAMS OR SHOP ═══ */}
        <HorizonCard>
          <div className="glass-card p-8 sm:p-12 rounded-[32px] border-[#E5B842]/20 flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#08080C]/90">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-xs font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                JOIN THE KYRO JOURNEY
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
                EXPLORE OUR ROSTERS OR GEAR UP
              </h3>
              <p className="text-xs text-zinc-400">
                Check out active competitive players or grab official team merchandise.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/teams" prefetch={true} onClick={() => playClick()}>
                <MagneticButton variant="gold" size="lg" className="font-black text-black">
                  <span>VIEW ROSTERS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
              <Link href="/shop" prefetch={true} onClick={() => playClick()}>
                <MagneticButton variant="outline" size="lg" className="font-bold text-white hover:text-[#E5B842]">
                  <span>OFFICIAL SHOP</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </Link>
            </div>
          </div>
        </HorizonCard>

      </div>
    </div>
  );
}
