'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowUpRight, Send } from 'lucide-react';
import { useAudio } from '../common/AudioEngine';
import { DesktopScrollBridge, HorizonCard, ScrollReveal } from '../common/ScrollReveal';
import { useIsDesktop } from '@/lib/useIsDesktop';

export const HomeCta: React.FC = () => {
  const { playClick, playHover } = useAudio();
  const isDesktop = useIsDesktop();
  const ctaRef = useRef<HTMLElement>(null);
  const scrollYProgress = useMotionValue(0.5);

  const haloScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.15, 0.92]);
  const haloOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 1, 0.5]);

  return (
    <section ref={ctaRef} className="relative py-16 sm:py-24 md:py-32 bg-[#060403] overflow-x-clip">
      {isDesktop && (
        <DesktopScrollBridge
          targetRef={ctaRef}
          offset={['start end', 'end start']}
          progress={scrollYProgress}
        />
      )}

      {/* Scroll-linked balanced sunset & gold halo pulse (desktop only) */}
      <motion.div
        style={isDesktop ? { scale: haloScale, opacity: haloOpacity } : undefined}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.065)_0%,transparent_70%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <HorizonCard>
          <div className="glass-card p-6 sm:p-14 rounded-[28px] sm:rounded-[36px] flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-left">
            <ScrollReveal direction="up" className="space-y-3 sm:space-y-4 max-w-xl">
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                PROVE YOUR METTLE OR <span className="gold-gradient-text">PARTNER UP.</span>
              </h2>
              <p className="text-sm text-zinc-300 font-light leading-relaxed">
                Whether you are an aggressive mechanical prodigy ready for pro trials, a creator seeking high-production representation, or a brand wanting to partner with India’s rising gaming organization.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full md:w-auto">
              <Link
                href="/recruit"
                prefetch={true}
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="group w-full sm:w-auto px-8 py-4 rounded-full liquid-btn-primary flex items-center justify-center gap-2 text-xs font-mono font-black tracking-widest shadow-[0_12px_30px_rgba(234,88,12,0.28)]"
              >
                <span>APPLY FOR RECRUITMENT</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/contact"
                prefetch={true}
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="w-full sm:w-auto px-8 py-4 rounded-full glass-pill text-white hover:text-[#F59E0B] font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all hover:scale-[1.03]"
              >
                <Send className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>CONTACT US</span>
              </Link>
            </ScrollReveal>
          </div>
        </HorizonCard>
      </div>
    </section>
  );
};
