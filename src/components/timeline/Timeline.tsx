'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { TIMELINE_MILESTONES } from '@/data/timeline';
import { cachedFetch } from '@/lib/clientCache';
import { DesktopScrollBridge, ScrollReveal } from '../common/ScrollReveal';
import { useIsDesktop } from '@/lib/useIsDesktop';

export const Timeline: React.FC = () => {
  const spineRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const scrollYProgress = useMotionValue(1);
  const [milestones, setMilestones] = React.useState(TIMELINE_MILESTONES);

  React.useEffect(() => {
    cachedFetch<{ timelineEvents?: typeof TIMELINE_MILESTONES }>('/api/admin/settings')
      .then((data) => {
        if (Array.isArray(data?.timelineEvents) && data.timelineEvents.length > 0) {
          setMilestones(data.timelineEvents);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section id="about-section" className="relative py-28 md:py-36 bg-[#050505] overflow-x-clip border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[550px] h-[550px] bg-[radial-gradient(circle,rgba(229,184,66,0.035)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* SECTION HEADER */}
        <ScrollReveal direction="clip" className="text-center space-y-3">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
            THE <span className="gold-gradient-text">EVOLUTION.</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto font-light">
            The strategic roadmap propelling Kyro from Western India’s heartland to the summit of international esports.
          </p>
        </ScrollReveal>

        {/* VERTICAL TIMELINE WITH LIVE SCROLL-DRAWN LIQUID-GOLD SPINE */}
        <div ref={spineRef} className="relative">
          {isDesktop && (
            <DesktopScrollBridge
              targetRef={spineRef}
              offset={['start 72%', 'end 65%']}
              progress={scrollYProgress}
            />
          )}
          {/* Spine fade container so ends dissolve smoothly into darkness */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-2 flex justify-center pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]">
            <div className="w-px h-full bg-white/10" />
            <motion.div
              style={isDesktop ? { scaleY: scrollYProgress } : undefined}
              className="absolute top-0 bottom-0 w-[1.5px] origin-top bg-gradient-to-b from-[#EA580C] via-[#E5B842] to-[#FFF3CC] shadow-[0_0_12px_rgba(229,184,66,0.45)]"
            />
          </div>

          <div className="space-y-16 sm:space-y-24">
            {milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Indicator with scroll pulse */}
                  <motion.div
                    initial={{ scale: 0.65, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#08080A] border border-[#E5B842]/70 flex items-center justify-center z-20 shadow-[0_0_12px_rgba(229,184,66,0.35)]"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E5B842]" />
                  </motion.div>

                  {/* Timeline Card */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-10">
                    <motion.div
                      initial={{ opacity: 0, y: 28, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="glass-card p-6 sm:p-8 transition-all group hover:-translate-y-1"
                    >
                      {/* Top Phase & Year */}
                      <div className="flex items-center justify-between pb-3 mb-4">
                        <span className="text-[10px] font-mono text-[#E5B842] font-bold tracking-widest uppercase">
                          {milestone.phase}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs font-mono text-white font-bold">
                          {milestone.year}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-white transition-colors">
                        {milestone.title}
                      </h3>

                      <div className="text-xs font-mono text-zinc-400 mt-1 mb-3">
                        {milestone.subtitle}
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6">
                        {milestone.description}
                      </p>

                      {/* Key Metrics */}
                      {milestone.keyMetrics && milestone.keyMetrics.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 font-mono text-center">
                          {milestone.keyMetrics.map((km, i) => (
                            <div key={i} className="p-2 rounded-xl bg-white/[0.02]">
                              <div className="text-[8px] text-zinc-400">{km.label}</div>
                              <div className="text-xs font-bold text-white mt-0.5">{km.value}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
