'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CREATORS as STATIC_CREATORS } from '@/data/creators';
import { Creator } from '@/types';
import { ArrowUpRight, Sparkles, Video, Shield } from 'lucide-react';
import { IconYoutube, IconInstagram } from '../common/Icons';
import { MagneticButton } from '../common/MagneticButton';
import { useAudio } from '../common/AudioEngine';
import { CyberAvatar } from '../common/CyberAvatar';
import { cachedFetch } from '@/lib/clientCache';

export const CreatorWall: React.FC = () => {
  const [dynamicCreators, setDynamicCreators] = useState<Creator[] | null>(null);
  const { playClick, playHover } = useAudio();

  useEffect(() => {
    cachedFetch<Creator[]>('/api/admin/creators')
      .then((data) => {
        if (Array.isArray(data)) {
          setDynamicCreators(data);
        }
      })
      .catch(() => {});
  }, []);

  const creatorsList = dynamicCreators !== null ? dynamicCreators : STATIC_CREATORS;

  return (
    <section id="content-section" className="relative py-28 md:py-36 bg-[#050505] overflow-x-clip border-t border-white/5">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/3 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(229,184,66,0.035)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              COMPETE. CREATE. <span className="gold-gradient-text">CONNECT.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 max-w-md font-light">
            Beyond the arenas: YouTube originals, SMP communities, high-production creator drops, and cinematic entertainment.
          </p>
        </div>

        {creatorsList.length === 0 ? (
          <div className="p-10 sm:p-16 rounded-[28px] glass-card text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E5B842]/10 flex items-center justify-center text-[#E5B842] shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]">
              <Video className="w-7 h-7" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                CREATOR NETWORK EXPANDING
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 font-mono leading-relaxed">
                New creator partnerships and SMP server drops are in development. Verified gaming streamers, animators, and video essayists can submit portfolios for KYRO representation.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/recruit"
                prefetch={true}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black text-xs font-black uppercase tracking-wider hover:scale-105 transition-transform shadow-[0_8px_20px_-4px_rgba(229,184,66,0.5),inset_0_1px_1px_rgba(255,255,255,0.6)] inline-flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                JOIN CREATOR COLLECTIVE
              </Link>
              <Link
                href="/content"
                prefetch={true}
                className="px-6 py-3.5 rounded-2xl bg-white/[0.04] text-white hover:text-[#FFF3CC] text-xs font-mono uppercase tracking-wider hover:bg-white/[0.08] transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)] inline-flex items-center gap-2"
              >
                <Video className="w-3.5 h-3.5 text-[#E5B842]" />
                STUDIO PERKS & REACH
              </Link>
            </div>
          </div>
        ) : (
          <div className="relative w-full overflow-x-auto pb-6 pt-2 no-scrollbar">
            <div className="flex gap-6 min-w-max">
              {creatorsList.map((creator, idx) => {
                const hasBanner = creator.banner && !creator.banner.includes('unsplash');
                const audienceCount =
                  creator.metrics?.followers ||
                  creator.metrics?.subscribers ||
                  creator.subscribers ||
                  '250K+';
                const impressionsCount =
                  creator.metrics?.views || creator.views || '12M+';

                return (
                  <motion.div
                    key={creator.id}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.12 }}
                    className="w-[320px] sm:w-[360px]"
                  >
                    <div
                      onMouseEnter={() => playHover()}
                      className="glass-card p-6 rounded-[28px] transition-all duration-500 flex flex-col justify-between h-[480px] group"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                            0{idx + 1} {creator.category}
                          </span>
                          <div className="px-3 py-1 rounded-full bg-white/[0.04] text-[10px] font-mono text-white flex items-center gap-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                            {creator.category === 'YOUTUBE' ? (
                              <IconYoutube className="w-3.5 h-3.5 text-red-500" />
                            ) : (
                              <IconInstagram className="w-3.5 h-3.5 text-pink-500" />
                            )}
                            <span>{creator.category}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.25)] shrink-0">
                            <CyberAvatar
                              image={creator.avatar}
                              name={creator.name}
                              className="w-full h-full"
                            />
                          </div>
                          <div>
                            <h3 className="text-xl font-black text-white group-hover:text-[#E5B842] transition-colors uppercase tracking-tight">
                              {creator.name}
                            </h3>
                            <p className="text-xs font-mono text-zinc-400">
                              {creator.handle}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed font-light">
                          {creator.bio}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5 font-mono text-xs">
                          <div>
                            <div className="text-[10px] text-zinc-400 uppercase">
                              AUDIENCE
                            </div>
                            <div className="text-sm font-black text-white mt-0.5">
                              {audienceCount}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-zinc-400 uppercase">
                              IMPRESSIONS
                            </div>
                            <div className="text-sm font-black text-[#E5B842] mt-0.5">
                              {impressionsCount}
                            </div>
                          </div>
                        </div>

                        <a
                          href="/content"
                          onClick={() => playClick()}
                          className="w-full py-3.5 rounded-xl bg-white/[0.04] hover:bg-gradient-to-r hover:from-[#FFF3CC] hover:via-[#E5B842] hover:to-[#C99726] hover:text-black transition-all text-xs font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 group/btn shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]"
                        >
                          <span>VIEW PORTFOLIO</span>
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
