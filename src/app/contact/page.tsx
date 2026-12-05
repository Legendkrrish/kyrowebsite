'use client';

import React from 'react';
import { ContactSection } from '@/components/contact/ContactSection';
import { Mail, Download, Shield, MapPin, Radio, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '@/components/common/MagneticButton';
import { useAudio } from '@/components/common/AudioEngine';

export default function ContactPage() {
  const { playClick, playWarp } = useAudio();

  const handleDownloadMediaKit = () => {
    playWarp();
    alert('KYRO ESPORTS 2026 Brand Deck & Media Kit dispatched.');
  };

  return (
    <div className="pt-12 min-h-screen bg-[#050505] relative overflow-hidden">
      <ContactSection />

      {/* MEDIA KIT & PARTNERSHIP DECK BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        <div className="glass-card p-8 sm:p-12 rounded-[32px] border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#070707]/90">
          <div className="space-y-2 text-center sm:text-left">
            <div className="text-xs font-mono text-[#E5B842] uppercase tracking-widest font-bold">
              OFFICIAL ASSETS
            </div>
            <h3 className="text-2xl font-bold text-white uppercase">
              DOWNLOAD 2026 PARTNERSHIP & MEDIA KIT
            </h3>
            <p className="text-xs text-zinc-400 font-mono">
              INCLUDES AUDIENCE DEMOGRAPHICS, BROADCAST METRICS, BRAND GUIDELINES & ROSTER VITALS.
            </p>
          </div>

          <MagneticButton
            variant="glass"
            size="lg"
            onClick={handleDownloadMediaKit}
          >
            <span>DOWNLOAD DECK (.PDF)</span>
            <Download className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
