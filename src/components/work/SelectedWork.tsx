'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { WORK_OPERATIONS as STATIC_WORK } from '@/data/work';
import { WorkOperation } from '@/types';
import { WorkLightbox } from './WorkLightbox';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';
import { useAudio } from '../common/AudioEngine';
import { cachedFetch } from '@/lib/clientCache';

export const SelectedWork: React.FC = () => {
  const [selectedWork, setSelectedWork] = useState<WorkOperation | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [dynamicWorks, setDynamicWorks] = useState<WorkOperation[] | null>(null);
  const { playClick, playHover } = useAudio();

  useEffect(() => {
    cachedFetch<WorkOperation[]>('/api/admin/works')
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDynamicWorks(data);
        }
      })
      .catch(() => {});
  }, []);

  const allWork = dynamicWorks || STATIC_WORK;
  const categories = ['ALL', 'ESPORTS', 'JERSEY', 'TOURNAMENT', 'MOTION', 'BRAND'];

  const filteredWork =
    activeCategory === 'ALL'
      ? allWork
      : allWork.filter((w) => w.category === activeCategory);

  return (
    <section id="work-section" className="relative py-28 md:py-36 bg-[#050505] overflow-x-clip border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(229,184,66,0.035)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* SECTION HEADER & FILTER PILLS */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              FEATURED <span className="gold-gradient-text">PROJECTS.</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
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
                  className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* OPERATIONS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWork.map((op, idx) => {
            const isLandscape = op.aspectRatio === '16/10' || idx === 0 || idx === 3;
            const hasImage = op.image && op.image.trim().length > 0 && !op.image.includes('unsplash');

            return (
              <motion.div
                key={op.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => {
                  playClick();
                  setSelectedWork(op);
                }}
                onMouseEnter={() => playHover()}
                className={`relative rounded-[28px] glass-card overflow-hidden transition-all duration-500 cursor-pointer group ${
                  isLandscape ? 'md:col-span-2 aspect-[16/10]' : 'col-span-1 aspect-[3/4]'
                }`}
              >
                {/* Background Operation Image or Cyber Pattern */}
                {hasImage ? (
                  <Image
                    src={op.image}
                    alt={op.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0e0e16] via-[#07070b] to-[#020204]">
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/[0.04] pointer-events-none" />
                  </div>
                )}

                {/* Glass Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent group-hover:via-black/20 transition-colors duration-500" />

                {/* Laser Tracking Line */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E5B842] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-y-[400px] transition-all duration-1000 ease-in-out pointer-events-none" />

                {/* Top Tags */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="px-3 py-1 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-[10px] font-mono font-bold tracking-widest text-[#E5B842] uppercase">
                    {op.category}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    {op.year}
                  </span>
                </div>

                {/* Bottom Content & Title */}
                <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1.5 p-4 rounded-2xl bg-black/50 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)] transition-all">
                  <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                    {op.client || 'KYRO HEADQUARTERS'}
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white uppercase tracking-tight group-hover:text-[#FFF3CC] transition-colors">
                    {op.title}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                    <span className="line-clamp-1">{op.deliverables ? op.deliverables.slice(0, 2).join(' • ') : op.description}</span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#E5B842] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM ARCHIVE CTA */}
        <div className="flex items-center justify-center pt-6">
          <Link href="/work" prefetch={true} onClick={() => playClick()}>
            <MagneticButton variant="glass" size="lg" className="hover:border-[#E5B842]/40">
              <span>EXPLORE ALL OPERATIONS</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </Link>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <WorkLightbox
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
      />
    </section>
  );
};
