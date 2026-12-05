'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CREATORS as STATIC_CREATORS } from '@/data/creators';
import { Creator } from '@/types';
import { ArrowUpRight, Video, Sparkles, Shield } from 'lucide-react';
import { IconYoutube, IconInstagram, IconTwitter } from '@/components/common/Icons';
import { MagneticButton } from '@/components/common/MagneticButton';
import { GlassCard } from '@/components/common/GlassCard';
import { useAudio } from '@/components/common/AudioEngine';
import { CyberAvatar } from '@/components/common/CyberAvatar';
import { cachedFetch } from '@/lib/clientCache';
import { ScrollReveal, HorizonCard } from '@/components/common/ScrollReveal';

export default function ContentPage() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'YOUTUBE' | 'STREAMING' | 'MINECRAFT_SMP'>('ALL');
  const [dynamicCreators, setDynamicCreators] = useState<Creator[]>(STATIC_CREATORS);
  const [discordLink, setDiscordLink] = useState<string>('');
  const { playClick } = useAudio();

  useEffect(() => {
    cachedFetch<Creator[]>('/api/admin/creators')
      .then((data) => {
        if (Array.isArray(data)) {
          setDynamicCreators(data);
        }
      })
      .catch(() => {});

    cachedFetch<any>('/api/admin/settings')
      .then((data) => {
        if (data?.socialLinks?.discord) {
          setDiscordLink(data.socialLinks.discord);
        }
      })
      .catch(() => {});
  }, []);

  const allCreators = dynamicCreators !== null ? dynamicCreators : STATIC_CREATORS;
  const filteredCreators =
    activeFilter === 'ALL'
      ? allCreators
      : allCreators.filter((c) => c.category === activeFilter);

  return (
    <div className="pt-24 sm:pt-32 pb-20 sm:pb-28 min-h-screen bg-[#050505] relative overflow-x-clip">
      {/* Background ambient lighting */}
      <div className="absolute top-40 left-20 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(229,184,66,0.045)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 right-20 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(229,184,66,0.035)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-20">
        {/* PAGE HEADER */}
        <ScrollReveal direction="clip" className="space-y-3 sm:space-y-4">
          <h1 className="text-3xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white">
            CREATOR <span className="gold-gradient-text">ECOSYSTEM.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl font-light">
            Beyond the competitive arena: full-stack YouTube original shows, multi-creator SMP servers, high-octane gaming livestreams, and cultural brand partnerships.
          </p>
        </ScrollReveal>

        {/* METRICS BAR */}
        <HorizonCard>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-[28px] glass-card border-white/10 font-mono text-xs">
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-400 uppercase tracking-widest">NETWORK REACH</div>
              <div className="text-2xl sm:text-3xl font-black text-white">50M+</div>
              <div className="text-[10px] text-emerald-400">COMBINED SUBSCRIBERS</div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-400 uppercase tracking-widest">MONTHLY VIEWS</div>
              <div className="text-2xl sm:text-3xl font-black text-[#E5B842]">150M+</div>
              <div className="text-[10px] text-zinc-400">ACROSS YOUTUBE &amp; IG</div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-400 uppercase tracking-widest">ACTIVE CREATORS</div>
              <div className="text-2xl sm:text-3xl font-black text-white">{allCreators.length.toString().padStart(2, '0')}</div>
              <div className="text-[10px] text-[#F59E0B]">EXCLUSIVE TALENT</div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-zinc-400 uppercase tracking-widest">COMMUNITY SMP</div>
              <div className="text-2xl sm:text-3xl font-black text-white">24/7</div>
              <div className="text-[10px] text-emerald-400">DISCORD &amp; MINECRAFT</div>
            </div>
          </div>
        </HorizonCard>

        {/* CATEGORY FILTER TABS */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            SHOWING {filteredCreators.length} TALENT PROFILES
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'ALL', label: 'ALL TALENT' },
              { id: 'YOUTUBE', label: 'YOUTUBE PRODUCERS' },
              { id: 'STREAMING', label: 'PRO STREAMERS' },
              { id: 'MINECRAFT_SMP', label: 'SMP CREATORS' },
            ].map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    playClick();
                    setActiveFilter(tab.id as any);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all duration-300 cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-black shadow-[0_0_15px_rgba(229,184,66,0.35)]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* CREATORS GRID */}
        {filteredCreators.length === 0 ? (
          <div className="p-10 sm:p-16 rounded-[28px] glass-card text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E5B842]/10 flex items-center justify-center text-[#E5B842] shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]">
              <Video className="w-7 h-7" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                CREATOR NETWORK EXPANDING
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 font-mono leading-relaxed">
                No creators currently in this category. Verified content creators and streamers can submit portfolios for talent representation and 4K production backing.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/recruit"
                prefetch={true}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black text-xs font-black uppercase tracking-wider hover:scale-105 transition-transform shadow-[0_8px_20px_-4px_rgba(229,184,66,0.5),inset_0_1px_1px_rgba(255,255,255,0.6)] inline-flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                APPLY AS CREATOR
              </Link>
              <Link
                href="/about"
                prefetch={true}
                className="px-6 py-3.5 rounded-2xl bg-white/[0.04] text-white hover:text-[#FFF3CC] text-xs font-mono uppercase tracking-wider hover:bg-white/[0.08] transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)] inline-flex items-center gap-2"
              >
                <Video className="w-3.5 h-3.5 text-[#E5B842]" />
                STUDIO PRODUCTION SPECS
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCreators.map((creator, idx) => {
              const audienceCount =
                creator.metrics?.followers ||
                creator.metrics?.subscribers ||
                creator.subscribers ||
                '350K+';
              const impressionsCount =
                creator.metrics?.views || creator.views || '20M+';

              return (
                <motion.div
                  key={creator.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <GlassCard
                    tiltEffect={true}
                    className="p-6 sm:p-8 rounded-[32px] border-white/10 hover:border-[#E5B842]/40 flex flex-col justify-between h-full bg-[#08080C]/85 space-y-6 group"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <span className="text-[10px] font-mono text-[#E5B842] font-bold uppercase tracking-widest">
                          {creator.category.replace('_', ' ')}
                        </span>
                        <span className="text-xs font-mono text-zinc-400">{creator.handle}</span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#E5B842]/30 group-hover:border-[#E5B842] transition-colors shrink-0">
                          <CyberAvatar
                            image={creator.avatar}
                            name={creator.name}
                            className="w-full h-full"
                          />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white uppercase group-hover:text-[#E5B842] transition-colors">
                            {creator.name}
                          </h3>
                          <div className="text-xs font-mono text-zinc-400">{creator.role || creator.category}</div>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-400 leading-relaxed font-light line-clamp-3">
                        {creator.bio}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5">
                      <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5 font-mono text-xs">
                        <div>
                          <div className="text-[10px] text-zinc-400 uppercase">AUDIENCE</div>
                          <div className="text-sm font-bold text-white mt-0.5">{audienceCount}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-zinc-400 uppercase">IMPRESSIONS</div>
                          <div className="text-sm font-bold text-[#E5B842] mt-0.5">{impressionsCount}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {creator.platforms?.youtube && (
                          <a
                            href={creator.platforms.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl bg-white/5 hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition-colors border border-white/10"
                            aria-label="YouTube Channel"
                          >
                            <IconYoutube className="w-4 h-4" />
                          </a>
                        )}
                        {creator.platforms?.instagram && (
                          <a
                            href={creator.platforms.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl bg-white/5 hover:bg-pink-500/20 text-zinc-400 hover:text-pink-400 transition-colors border border-white/10"
                            aria-label="Instagram Profile"
                          >
                            <IconInstagram className="w-4 h-4" />
                          </a>
                        )}
                        {creator.platforms?.twitter && (
                          <a
                            href={creator.platforms.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl bg-white/5 hover:bg-blue-500/20 text-zinc-400 hover:text-blue-400 transition-colors border border-white/10"
                            aria-label="X Profile"
                          >
                            <IconTwitter className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* BOTTOM TALENT ACQUISITION HERO */}
        <HorizonCard>
          <div className="rounded-[32px] p-8 sm:p-14 bg-gradient-to-r from-zinc-950 via-[#0C0B08] to-zinc-950 border border-[#E5B842]/30 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left">
              <div className="text-xs font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                KYRO STUDIOS TALENT INCUBATOR
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                AMPLIFY YOUR REACH WITH THE PACK.
              </h2>
              <p className="text-sm text-zinc-400 max-w-xl font-light">
                Full studio production, graphic packages, thumbnail artists, brand sponsorships, and dedicated SMP hosting for verified creators.
              </p>
            </div>

            <Link href="/recruit" prefetch={true}>
              <MagneticButton className="px-8 py-4 rounded-2xl bg-[#E5B842] text-black font-black text-xs uppercase tracking-widest hover:bg-[#F3D079] transition-all flex items-center gap-2 shrink-0">
                APPLY AS CREATOR <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </Link>
          </div>
        </HorizonCard>
      </div>
    </div>
  );
}
