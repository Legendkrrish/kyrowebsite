'use client';

import React, { useState } from 'react';
import { Mail, Copy, Check, MapPin, ArrowUpRight } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { ScrollReveal, HorizonCard } from '../common/ScrollReveal';

interface ContactSectionProps {
  email?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  email = 'kyroesports.gg@gmail.com',
}) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact-section" className="relative py-20 sm:py-28 md:py-36 bg-[#050505] overflow-x-clip border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(229,184,66,0.045)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-16">
        {/* SECTION HEADER */}
        <ScrollReveal direction="clip" className="space-y-3">
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-[0.95]">
            LET&apos;S BUILD <span className="gold-gradient-text">TOGETHER.</span>
          </h2>
        </ScrollReveal>

        {/* TWO COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* LEFT: DIRECT COMMUNICATION CHANNELS */}
          <ScrollReveal direction="up" delay={0.05} className="lg:col-span-5 space-y-6">
            <p className="text-base sm:text-lg text-zinc-400 font-light leading-relaxed">
              We partner with forward-thinking brands, tournament organizers, and gaming creators to build meaningful esports experiences.
            </p>

            {/* Direct Email Card */}
            <div className="glass-card p-6 rounded-2xl border-white/10 space-y-3 bg-[#08080C]/80">
              <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center justify-between">
                <span>BUSINESS & SPONSORSHIPS</span>
                <Mail className="w-4 h-4 text-[#E5B842]" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${email}`}
                  className="text-lg sm:text-xl font-bold text-white hover:text-[#E5B842] transition-colors break-all"
                >
                  {email}
                </a>
                <button
                  onClick={copyEmail}
                  aria-label="Copy email"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors shrink-0"
                >
                  {copied ? <Check className="w-4 h-4 text-[#10B981]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Official Social Handles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="https://instagram.com/kyroesports.hq"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 rounded-xl border-white/10 hover:border-[#E5B842]/40 bg-[#08080C]/80 transition-all group block hover:-translate-y-0.5"
              >
                <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-wider font-bold">
                  ORG INSTAGRAM
                </div>
                <div className="text-sm font-bold text-white mt-1 group-hover:text-[#E5B842] flex items-center justify-between">
                  <span>@kyroesports.hq</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E5B842] transition-colors" />
                </div>
              </a>

              <a
                href="https://instagram.com/kyroesports.gg"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 rounded-xl border-white/10 hover:border-[#E5B842]/40 bg-[#08080C]/80 transition-all group block hover:-translate-y-0.5"
              >
                <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-wider font-bold">
                  TEAM INSTAGRAM
                </div>
                <div className="text-sm font-bold text-white mt-1 group-hover:text-[#E5B842] flex items-center justify-between">
                  <span>@kyroesports.gg</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E5B842] transition-colors" />
                </div>
              </a>

              <a
                href="https://youtube.com/@kyroesports_gg?si=4ujNHFsSNMsWqupi"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 rounded-xl border-white/10 hover:border-[#E5B842]/40 bg-[#08080C]/80 transition-all group block hover:-translate-y-0.5"
              >
                <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-wider font-bold">
                  OFFICIAL YOUTUBE
                </div>
                <div className="text-sm font-bold text-white mt-1 group-hover:text-[#E5B842] flex items-center justify-between">
                  <span>@kyroesports_gg</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E5B842] transition-colors" />
                </div>
              </a>
            </div>

            {/* Collaborations Info */}
            <div className="space-y-4">
              <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                COLLABORATIONS
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                  <div className="text-white font-bold">CREATORS</div>
                  <div className="text-[10px] text-zinc-400 mt-1">SMP / Streamers</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                  <div className="text-white font-bold">BRANDS</div>
                  <div className="text-[10px] text-zinc-400 mt-1">Jersey / Tech</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                  <div className="text-white font-bold">EVENTS</div>
                  <div className="text-[10px] text-zinc-400 mt-1">Scrims & Tours</div>
                </div>
              </div>
            </div>

            {/* Status & Headquarters */}
            <div className="space-y-3 pt-4 border-t border-white/10 font-mono text-xs">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="text-white font-bold">
                  STATUS: ACCEPTING PARTNERSHIPS
                </span>
                <span className="text-[#10B981] font-bold">OPEN</span>
              </div>

              <div className="flex items-center gap-2 text-zinc-400">
                <MapPin className="w-4 h-4 text-[#E5B842]" />
                <span>HEADQUARTERS: <strong className="text-white">JAIPUR, RAJASTHAN</strong></span>
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT: LIQUID GLASS FORM */}
          <HorizonCard delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </HorizonCard>
        </div>
      </div>
    </section>
  );
};
