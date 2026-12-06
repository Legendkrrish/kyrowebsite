'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useAudio } from '../common/AudioEngine';
import { cachedFetch } from '@/lib/clientCache';
import { useIsDesktop } from '@/lib/useIsDesktop';
import { DesktopScrollBridge } from '../common/ScrollReveal';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const scrollYProgress = useMotionValue(0);

  const glowY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const logoY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const logoScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.16]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.2]);

  const { playClick, playWarp } = useAudio();
  const [settings, setSettings] = React.useState<{
    tagline?: string;
    heroTitle?: string;
    heroSubtitle?: string;
    heroDescription?: string;
    announcementBanner?: string;
    quickStats?: {
      nationalTrophies?: string;
      winRate?: string;
      activeAthletes?: string;
      totalReach?: string;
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

  const handleScrollToSection = (sectionId: string) => {
    playWarp();
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: string | HTMLElement, opts?: object) => void } }).__lenis;
    const target = document.getElementById(sectionId);
    if (lenis && target) {
      lenis.scrollTo(target, { offset: -70, duration: 1.4 });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero-section"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-x-clip pt-24 sm:pt-28 pb-8 sm:pb-10 bg-[#040406] select-none"
    >
      {/* Atmospheric Balanced Sunset Amber Glows */}
      {isDesktop && (
        <DesktopScrollBridge
          targetRef={heroRef}
          offset={['start start', 'end start']}
          progress={scrollYProgress}
        />
      )}
      <motion.div
        style={isDesktop ? { y: glowY, scale: glowScale } : undefined}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[750px] bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.072)_0%,rgba(229,184,66,0.04)_45%,transparent_72%)] pointer-events-none"
      />
      <div className="absolute bottom-10 left-10 w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(234,88,12,0.032)_0%,transparent_70%)] pointer-events-none" />

      {/* ════════════════════════════════════════════════════
          CENTER PROMINENT HERO EMBLEM & TYPOGRAPHY
          ════════════════════════════════════════════════════ */}
      <div className="relative z-10 my-auto py-5 sm:py-12 px-4 flex flex-col items-center justify-center text-center">
        {/* PROMINENT OFFICIAL MASCOT LOGO WITH SCROLL DEPTH */}
        <motion.div style={isDesktop ? { y: logoY, scale: logoScale, opacity: logoOpacity } : undefined}>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-24 h-24 sm:w-40 sm:h-40 md:w-48 md:h-48 mb-4 sm:mb-6 group cursor-pointer"
          >
            {/* Radial Warm Glow Breathing Aura (pure CSS compositor thread) */}
            <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(229,184,66,0.32)_0%,transparent_68%)] pointer-events-none kyro-aura-breathe" />
            <Image
              src="/images/kyro-logo.png"
              alt="KYRO Official Mascot Logo"
              fill
              sizes="(max-width: 640px) 96px, (max-width: 768px) 160px, 192px"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </motion.div>
        </motion.div>

        <motion.div style={isDesktop ? { y: titleY, opacity: titleOpacity } : undefined} className="flex flex-col items-center">
          {/* PRIMARY BOLD TYPOGRAPHY: KYRO */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-[3.75rem] sm:text-8xl md:text-9xl lg:text-[11.5rem] font-black tracking-[-0.04em] leading-[0.84] uppercase silver-gradient-text"
          >
            {settings?.heroTitle || 'KYRO'}
          </motion.h1>

          {/* SECONDARY TYPOGRAPHY: ESPORTS */}
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-[0.16em] sm:tracking-[0.3em] leading-none gold-gradient-text uppercase mt-2.5 sm:mt-5"
          >
            {settings?.heroSubtitle || 'ESPORTS'}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="inline-flex items-center gap-2 text-[9px] sm:text-[11px] font-mono text-amber-300/90 font-semibold tracking-[0.16em] sm:tracking-[0.32em] uppercase mt-4 sm:mt-5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316] shrink-0" />
            <span>INDIA&apos;S RISING ESPORTS ORGANIZATION • JAIPUR, RAJASTHAN</span>
          </motion.div>
        </motion.div>
      </div>

      {/* ════════════════════════════════════════════════════
          BOTTOM SECTION: HERO COPY, CTAS & INFO STRIP
          ════════════════════════════════════════════════════ */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-5 sm:space-y-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-5 sm:gap-6 pt-2">
          {/* Hero Copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl space-y-1.5 sm:space-y-2"
          >
            <div className="text-[10px] sm:text-xs font-mono text-[#F59E0B] tracking-[0.25em] uppercase font-bold">
              OUR MINDSET
            </div>
            <p className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white uppercase leading-[1.12]">
              {settings?.heroDescription ? (
                <span>{settings.heroDescription}</span>
              ) : (
                <>
                  WE DON&apos;T FOLLOW THE META.{' '}
                  <span className="gold-gradient-text block sm:inline">WE HUNT IT.</span>
                </>
              )}
            </p>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto"
          >
            <Link
              href="/teams"
              prefetch={true}
              onClick={() => playClick()}
              className="group w-full sm:w-auto px-8 py-4 rounded-full liquid-btn-primary flex items-center justify-center gap-2 text-xs font-mono font-black tracking-widest shadow-[0_12px_30px_rgba(234,88,12,0.28)]"
            >
              <span>EXPLORE TEAMS</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/recruit"
              prefetch={true}
              onClick={() => playClick()}
              className="w-full sm:w-auto px-8 py-4 rounded-full glass-pill text-white text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:text-[#F5D061]"
            >
              <span>JOIN THE PACK</span>
            </Link>
          </motion.div>
        </div>

        {/* ════════════════════════════════════════════════════
            ORGANIZATION INFO RIBBON (LIQUID GLASS)
            ════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="p-3.5 sm:p-5 rounded-2xl sm:rounded-full glass-panel grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-0 md:divide-x md:divide-white/[0.08] font-mono"
        >
          <div className="flex items-center justify-start sm:justify-center pl-2 sm:pl-0">
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white tracking-wide">
                JAIPUR, RJ
              </div>
              <div className="text-[9px] text-zinc-400 tracking-wider">FOUNDED 2026</div>
            </div>
          </div>

          <div className="flex items-center justify-start sm:justify-center pl-2 sm:pl-0">
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white tracking-wide">
                MOBILE ESPORTS
              </div>
              <div className="text-[9px] text-zinc-400 tracking-wider">TIER-1 PRO CIRCUIT</div>
            </div>
          </div>

          <div className="flex items-center justify-start sm:justify-center pl-2 sm:pl-0">
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white tracking-wide">
                2 DIVISIONS
              </div>
              <div className="text-[9px] text-zinc-400 tracking-wider">BGMI &amp; FREE FIRE</div>
            </div>
          </div>

          <div className="flex items-center justify-start sm:justify-center pl-2 sm:pl-0">
            <div className="text-left">
              <div className="text-xs sm:text-sm font-black text-white tracking-wide">
                OPEN TRIALS
              </div>
              <div className="text-[9px] text-emerald-400/90 tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>SCOUTING ACTIVE</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="flex items-center justify-center pt-2">
          <button
            onClick={() => handleScrollToSection('manifesto-section')}
            aria-label="Scroll to manifesto"
            className="flex flex-col items-center gap-1.5 text-[10px] font-mono tracking-[0.22em] text-zinc-500 hover:text-white transition-colors group cursor-pointer"
          >
            <span>SCROLL TO DISCOVER</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex flex-col items-center"
            >
              <span className="w-px h-3 bg-gradient-to-b from-transparent to-[#E5B842]/70" />
              <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-[#E5B842] transition-colors -mt-1" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
};
