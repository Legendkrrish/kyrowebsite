'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/data/testimonials';
import { Quote, Sparkles, Shield } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { cachedFetch } from '@/lib/clientCache';

export const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = React.useState(TESTIMONIALS);

  React.useEffect(() => {
    cachedFetch<{ testimonials?: typeof TESTIMONIALS }>('/api/admin/settings')
      .then((data) => {
        if (Array.isArray(data?.testimonials) && data.testimonials.length > 0) {
          setTestimonials(data.testimonials);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="relative py-28 md:py-36 bg-[#050505] overflow-x-clip border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/3 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(229,184,66,0.035)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* SECTION HEADER */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
            VOICES OF <span className="gold-gradient-text">THE INDUSTRY.</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto font-light">
            Recognized by tournament commissioners, creative directors, and elite coaches worldwide.
          </p>
        </div>

        {/* 3 FLOATING GLASS QUOTE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {testimonials.map((test, idx) => {
            const isCenter = idx === 1;

            return (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`flex ${isCenter ? 'md:-translate-y-4' : ''}`}
              >
                <GlassCard
                  tiltEffect={true}
                  className="w-full p-8 rounded-[28px] flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <Quote className="w-8 h-8 text-[#E5B842] opacity-80" />
                    <p className="text-sm sm:text-base text-zinc-200 font-light leading-relaxed tracking-wide">
                      &ldquo;{test.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-6 space-y-1">
                    <div className="text-sm font-bold text-white uppercase tracking-wider">
                      {test.author}
                    </div>
                    <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                      {test.role}
                    </div>
                    <div className="text-xs font-mono text-zinc-400">
                      {test.organization}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
