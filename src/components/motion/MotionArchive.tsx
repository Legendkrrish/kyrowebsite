'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { MOTION_ITEMS } from '@/data/motion';
import { MotionArchiveItem } from '@/types';
import { Play, Clock, X } from 'lucide-react';
import { useAudio } from '../common/AudioEngine';
import { cachedFetch } from '@/lib/clientCache';

export const MotionArchive: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [activeVideo, setActiveVideo] = useState<MotionArchiveItem | null>(null);
  const [items, setItems] = useState<MotionArchiveItem[]>(MOTION_ITEMS);
  const { playClick, playHover, playWarp } = useAudio();

  React.useEffect(() => {
    cachedFetch<{ motionItems?: MotionArchiveItem[] }>('/api/admin/settings')
      .then((data) => {
        if (Array.isArray(data?.motionItems) && data.motionItems.length > 0) {
          setItems(data.motionItems);
        }
      })
      .catch(() => {});
  }, []);

  const categories = ['ALL', 'ESPORTS', 'PLAYER', 'BRAND', 'MOTION', 'SOCIAL'];

  const filteredItems =
    activeCategory === 'ALL'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const handlePlayVideo = (item: MotionArchiveItem) => {
    playWarp();
    setActiveVideo(item);
  };

  return (
    <section className="relative py-28 md:py-36 bg-[#040404] overflow-x-clip border-t border-white/5">
      {/* Ambient background light */}
      <div className="absolute top-1/2 right-1/4 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(229,184,66,0.035)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* SECTION HEADER & CATEGORIES */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              MOTION <span className="gold-gradient-text">ARCHIVE.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    playClick();
                    setActiveCategory(cat);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F5D061] via-[#E5B842] to-[#C99726] text-black font-black shadow-[0_0_15px_rgba(229,184,66,0.4)]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* HORIZONTAL MOTION CARDS CAROUSEL */}
        <div className="relative w-full overflow-x-auto pb-6 pt-2 no-scrollbar">
          <div className="flex gap-6 min-w-max">
            {filteredItems.map((item, idx) => {
              const hasThumbnail =
                item.thumbnail &&
                item.thumbnail.trim().length > 0 &&
                !item.thumbnail.includes('unsplash');

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onClick={() => handlePlayVideo(item)}
                  onMouseEnter={() => playHover()}
                  className="w-[340px] sm:w-[420px] aspect-[16/10] rounded-[26px] glass-card overflow-hidden transition-all duration-500 cursor-pointer relative group flex flex-col justify-between p-5"
                >
                  {/* Background Thumbnail Image or Cyber Blueprint */}
                  {hasThumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0e0e18] via-[#07070d] to-[#020204]">
                      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/[0.04] pointer-events-none" />
                    </div>
                  )}

                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20 group-hover:via-black/25 transition-colors pointer-events-none" />

                  {/* Top Stats */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-[10px] font-mono font-bold tracking-widest text-[#E5B842] uppercase">
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-zinc-300">
                      <Clock className="w-3 h-3 text-[#E5B842]" />
                      {item.duration}
                    </span>
                  </div>

                  {/* Center Play Button Overlay */}
                  <div className="relative z-10 self-center my-auto">
                    <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-[#F5D061] group-hover:to-[#E5B842] group-hover:border-[#FFF3CC] group-hover:text-black group-hover:shadow-[0_0_30px_rgba(229,184,66,0.6)] transition-all duration-300">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Bottom Title & Specs */}
                  <div className="relative z-10 space-y-1">
                    <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                      DIRECTOR: {item.director}
                    </div>
                    <h4 className="text-base font-bold text-white uppercase tracking-tight line-clamp-1 group-hover:text-[#FFF3CC] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-400 line-clamp-1 font-light">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* VIDEO PREVIEW MODAL */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
              style={{
                WebkitBackdropFilter: 'blur(28px)',
                backdropFilter: 'blur(28px)',
                backgroundColor: 'rgba(0, 0, 0, 0.58)',
              }}
              className="fixed inset-0"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              style={{
                background: 'linear-gradient(135deg, rgba(18, 16, 26, 0.85) 0%, rgba(8, 8, 12, 0.95) 100%)',
                WebkitBackdropFilter: 'blur(40px)',
                backdropFilter: 'blur(40px)',
              }}
              className="relative w-full max-w-4xl border border-white/20 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95)] z-10 rounded-[32px]"
            >
              <button
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Simulated High-Res Video Screen */}
              <div className="relative aspect-video w-full bg-zinc-950 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c16] via-[#050508] to-black">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/[0.04] pointer-events-none" />
                </div>

                {/* Animated Audio Equalizer Simulation */}
                <div className="relative z-10 flex flex-col items-center gap-4 text-center p-6">
                  <div className="flex items-center gap-1.5 h-12">
                    {[40, 70, 95, 60, 85, 30, 90, 50, 75, 45, 80].map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: ['20%', `${h}%`, '30%'] }}
                        transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.08, ease: 'easeInOut' }}
                        className="w-1 bg-[#E5B842]/70 rounded-full"
                      />
                    ))}
                  </div>

                  <div>
                    <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                      4K MASTER • SPATIAL AUDIO STREAM • KYRO FOREVER
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-white uppercase mt-1">
                      {activeVideo.title}
                    </div>
                    <p className="text-xs text-zinc-400 mt-2 max-w-md">
                      {activeVideo.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
