'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ApplyModal } from './ApplyModal';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';
import { GlassCard } from '../common/GlassCard';
import { useAudio } from '../common/AudioEngine';

export const RecruitmentSection: React.FC = () => {
  const [modalType, setModalType] = useState<'PLAYER' | 'CREATOR' | null>(null);
  const { playWarp } = useAudio();

  const handleOpenModal = (type: 'PLAYER' | 'CREATOR') => {
    playWarp();
    setModalType(type);
  };

  return (
    <section id="recruit-section" className="relative py-28 md:py-36 bg-[#040404] overflow-x-clip border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute bottom-1/4 left-1/4 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(229,184,66,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* SECTION HEADER */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white">
            THE PACK ISN&apos;T <span className="gold-gradient-text">COMPLETE.</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-light">
            We are looking for dedicated competitive players and creative content makers to join Kyro Esports.
          </p>
        </div>

        {/* TWO MASSIVE CARDS: PLAYERS & CREATORS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* CARD 1: PRO ATHLETES */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <GlassCard
              tiltEffect={true}
              className="p-8 sm:p-12 rounded-[32px] flex flex-col justify-between h-full group relative overflow-hidden"
            >
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#E5B842] uppercase tracking-widest font-black">
                    PRO SQUAD
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                    TIER 1 ROSTER
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono text-[#F59E0B] tracking-widest uppercase mb-1 font-bold">
                    COMPETITIVE ROSTER INVITATIONS
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                    PRO PLAYERS
                  </h3>
                </div>

                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  Join our competitive championship squads in KYRO BGMI or KYRO FREE FIRE. Access high-performance bootcamps in Jaipur, player contracts, and tournament support.
                </p>

                {/* Division Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {['KYRO BGMI', 'KYRO FREE FIRE', 'IGL LEAD', 'SNIPER', 'RUSHER'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-8 mt-8 border-t border-white/10">
                <MagneticButton
                  variant="gold"
                  size="lg"
                  onClick={() => handleOpenModal('PLAYER')}
                  className="w-full justify-between shadow-[0_0_30px_rgba(229,184,66,0.35)] font-black text-black"
                >
                  <span>APPLY AS PLAYER</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </GlassCard>
          </motion.div>

          {/* CARD 2: CREATORS & TALENT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <GlassCard
              tiltEffect={true}
              className="p-8 sm:p-12 rounded-[32px] flex flex-col justify-between h-full group relative overflow-hidden"
            >
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#E5B842] uppercase tracking-widest font-black">
                    CREATOR LAB
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                    CONTENT NETWORK
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase mb-1 font-bold">
                    CREATOR LAB RESIDENCY
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                    CONTENT CREATORS
                  </h3>
                </div>

                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Join our creator ecosystem. Receive dedicated video editors, thumbnail artists, brand sponsorship pipelines, 4K production sets, and cross-creator collaborations.
                </p>

                {/* Division Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {['YOUTUBE GAMING', 'STREAMING', 'MINECRAFT SMP', 'CINEMATIC VLOGS', 'ESPORTS HOST'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-8 mt-8 border-t border-white/10">
                <MagneticButton
                  variant="glass"
                  size="lg"
                  onClick={() => handleOpenModal('CREATOR')}
                  className="w-full justify-between hover:border-[#E5B842]/40"
                >
                  <span>JOIN KYRO CREATORS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      {/* RECRUITMENT APPLICATION MODAL */}
      <ApplyModal
        isOpen={modalType !== null}
        type={modalType || 'PLAYER'}
        onClose={() => setModalType(null)}
      />
    </section>
  );
};
