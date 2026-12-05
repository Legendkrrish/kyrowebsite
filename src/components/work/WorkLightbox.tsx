'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers } from 'lucide-react';
import { WorkOperation } from '@/types';
import { useAudio } from '../common/AudioEngine';

interface WorkLightboxProps {
  work: WorkOperation | null;
  onClose: () => void;
}

export const WorkLightbox: React.FC<WorkLightboxProps> = ({ work, onClose }) => {
  const { playClick } = useAudio();

  if (!work) return null;

  const hasImage = work.image && work.image.trim().length > 0 && !work.image.includes('unsplash');
  const deliverables = work.deliverables || work.tags || [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop with true liquid glass blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={() => {
            playClick();
            onClose();
          }}
          style={{
            WebkitBackdropFilter: 'blur(28px)',
            backdropFilter: 'blur(28px)',
            backgroundColor: 'rgba(0, 0, 0, 0.58)',
          }}
          className="fixed inset-0"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          style={{
            background: 'linear-gradient(135deg, rgba(18, 16, 26, 0.85) 0%, rgba(8, 8, 12, 0.95) 100%)',
            WebkitBackdropFilter: 'blur(40px)',
            backdropFilter: 'blur(40px)',
          }}
          className="relative w-full max-w-4xl border border-white/20 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.95),inset_0_1px_1px_rgba(255,255,255,0.25)] z-10 my-8 rounded-[32px]"
        >
          {/* Close button */}
          <button
            onClick={() => {
              playClick();
              onClose();
            }}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-all active:scale-95 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col">
            {/* High-res Image Preview or Cyber Blueprint */}
            <div className="relative w-full aspect-16/10 bg-zinc-950 border-b border-white/10">
              {hasImage ? (
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d16] via-[#07070b] to-[#030306]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/[0.04] pointer-events-none" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#F5D061] via-[#E5B842] to-[#C99726] text-black backdrop-blur-md text-[10px] font-mono font-black tracking-widest uppercase shadow-[0_0_15px_rgba(229,184,66,0.4)]">
                  {work.category}
                </span>
              </div>
            </div>

            {/* Details & Specs */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                    OPERATION SPECIFICATION • KYRO FOREVER
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                    {work.title}
                  </h3>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                  <span>YEAR: <strong className="text-white">{work.year}</strong></span>
                  <span>CLIENT: <strong className="text-[#E5B842]">{work.client || 'KYRO HQ'}</strong></span>
                </div>
              </div>

              <p className="text-sm text-zinc-300 font-light leading-relaxed">
                {work.description}
              </p>

              {/* Deliverables tags */}
              {deliverables.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest flex items-center gap-1.5 font-bold">
                    <Layers className="w-3.5 h-3.5 text-[#E5B842]" />
                    DELIVERABLES & ARCHIVE TAGS
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {deliverables.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
