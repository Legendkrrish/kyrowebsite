'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useIsDesktop } from '@/lib/useIsDesktop';
import { DesktopScrollBridge } from '../common/ScrollReveal';

export const GlassStack: React.FC = () => {
  const stackRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const [isHovered, setIsHovered] = useState(false);

  const scrollYProgress = useMotionValue(0);

  // 3 distinct Z-depth scroll speeds synced with Lenis on desktop only
  const yBack = useTransform(scrollYProgress, [0, 1], [30, -28]);
  const rotateBack = useTransform(scrollYProgress, [0, 1], [-1.8, 1.5]);
  const yMid = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const scaleMid = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.98]);
  const yFront = useTransform(scrollYProgress, [0, 1], [44, -36]);
  const xFront = useTransform(scrollYProgress, [0, 1], [-6, 8]);

  return (
    <div
      ref={stackRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-[380px] sm:h-[480px] lg:h-[560px] flex items-center justify-center select-none"
    >
      {isDesktop && (
        <DesktopScrollBridge
          targetRef={stackRef}
          offset={['start end', 'end start']}
          progress={scrollYProgress}
        />
      )}

      {/* Background calm warm ambient glow */}
      <div className="absolute w-[320px] sm:w-[480px] h-[320px] sm:h-[480px] bg-[radial-gradient(circle,rgba(229,184,66,0.1)_0%,transparent_70%)] pointer-events-none" />

      {/* LAYER 1 (BACK): STATS GRID & COORDINATES */}
      <motion.div
        style={isDesktop ? { y: yBack, rotate: rotateBack } : undefined}
        className="absolute top-2 left-2 right-6 bottom-12 sm:top-4 sm:left-4 sm:right-10 sm:bottom-16"
      >
        <div
          className={`w-full h-full transition-transform duration-500 ease-out ${
            isHovered ? '-translate-y-1' : ''
          }`}
        >
          <div className="w-full h-full glass-card p-5 sm:p-6 border-white/10 flex flex-col justify-between bg-black/70">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-2 text-[#E5B842] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5B842]" />
                PERFORMANCE STATS
              </span>
              <span className="text-zinc-500">JAIPUR, RJ</span>
            </div>

            {/* Mini stats chart (animated fill on scroll reveal) */}
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>ACCURACY RATE</span>
                <span className="text-[#E5B842] font-semibold">78.4%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full origin-left bg-gradient-to-r from-white/80 via-[#E5B842] to-[#FFF3CC] w-[78.4%]"
                />
              </div>

              <div className="flex justify-between text-zinc-400">
                <span>AVG REACTION TIME</span>
                <span className="text-[#E5B842] font-semibold">142 ms</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full origin-left bg-[#E5B842] w-[92%]"
                />
              </div>
            </div>

            <div className="text-[10px] font-mono text-zinc-500">
              COMPETITIVE STANDARDS 2026
            </div>
          </div>
        </div>
      </motion.div>

      {/* LAYER 2 (MIDDLE): OFFICIAL WOLF EMBLEM */}
      <motion.div
        style={isDesktop ? { y: yMid, scale: scaleMid } : undefined}
        className="absolute top-8 left-6 right-2 bottom-6 sm:top-12 sm:left-10 sm:right-4 sm:bottom-8"
      >
        <div
          className={`w-full h-full transition-transform duration-500 ease-out ${
            isHovered ? '-translate-y-2' : ''
          }`}
        >
          <div
            style={{
              background:
                'linear-gradient(145deg, #16110D 0%, #0C0907 58%, #070504 100%)',
            }}
            className="w-full h-full glass-card p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.88)]"
          >
            {/* Wolf Mascot */}
            <div className="relative w-32 h-32 sm:w-52 sm:h-52 mb-3 sm:mb-4 transition-transform duration-500 group-hover:scale-105">
              <Image
                src="/images/kyro-logo.png"
                alt="KYRO WOLF"
                fill
                sizes="(max-width: 640px) 128px, 208px"
                className="object-contain filter drop-shadow-[0_4px_24px_rgba(229,184,66,0.25)]"
              />
            </div>

            <div className="text-center">
              <div className="text-[11px] font-mono tracking-[0.3em] text-[#E5B842] font-semibold uppercase">
                OFFICIAL CREST
              </div>
              <div className="text-base font-bold tracking-wider text-white uppercase mt-0.5">
                KYRO FOREVER
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* LAYER 3 (FRONT FLOATING BADGE): LIVE MATCH STATUS */}
      <motion.div
        style={isDesktop ? { y: yFront, x: xFront } : undefined}
        className="absolute bottom-0 left-0 sm:bottom-2 sm:left-2 max-w-[230px] sm:max-w-[280px] z-20"
      >
        <div
          className={`transition-transform duration-500 ease-out ${
            isHovered ? '-translate-y-3' : ''
          }`}
        >
          <div
            style={{
              background: 'linear-gradient(145deg, #17120E 0%, #090705 100%)',
            }}
            className="glass-card p-4 shadow-[0_20px_40px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399] animate-pulse shrink-0" />
              <div>
                <div className="text-[10px] font-mono text-[#E5B842] uppercase font-bold tracking-widest">
                  ACTIVE IN
                </div>
                <div className="text-xs font-semibold text-white tracking-wider">
                  BGMI &amp; FREE FIRE
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
