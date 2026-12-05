'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ApplyModal } from '@/components/recruitment/ApplyModal';
import {
  ArrowUpRight,
  Shield,
  Zap,
  Award,
  Video,
  CheckCircle2,
  Clock,
  MapPin,
  ChevronRight,
  HelpCircle,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useAudio } from '@/components/common/AudioEngine';
import { ScrollReveal, HorizonCard } from '@/components/common/ScrollReveal';

export default function RecruitPage() {
  const [modalType, setModalType] = useState<'PLAYER' | 'CREATOR' | null>(null);
  const { playWarp, playClick } = useAudio();

  const handleOpen = (type: 'PLAYER' | 'CREATOR') => {
    playWarp();
    setModalType(type);
  };

  useEffect(() => {
    if (!modalType) {
      document.body.style.overflow = '';
      document.body.classList.remove('kyro-fullscreen-modal-open');
    }
  }, [modalType]);

  const steps = [
    {
      num: '01',
      title: 'APPLICATION & VOD',
      desc: 'Submit your recent tournament highlights, competitive scrim telemetry, and KD record via our portal.',
    },
    {
      num: '02',
      title: 'PRIVATE CUSTOM SCRIMS',
      desc: 'Shortlisted athletes are invited into exclusive KYRO Discord scrims for zone rotation and gunfight evaluation.',
    },
    {
      num: '03',
      title: 'LEADERSHIP INTERVIEW',
      desc: '1-on-1 voice evaluation covering comms under pressure, strategic mentality, and team chemistry.',
    },
    {
      num: '04',
      title: 'CONTRACT & ONBOARDING',
      desc: 'Signing of pro athlete contract, official jersey dispatch, and full Jaipur bootcamp access.',
    },
  ];

  const benchmarks = [
    {
      category: 'KYRO BGMI ATHLETES',
      game: 'BATTLEGROUNDS MOBILE INDIA',
      points: [
        'Tier: Ace Dominator or higher in current seasons',
        'Competitive Scrim KD: 4.5+ against Tier 1/2 lineups',
        'Roles: IGL / Strategic Lead, Assaulter, Rusher, Support',
        'Device: Consistent 90 FPS mobile device & tournament ping',
      ],
    },
    {
      category: 'KYRO FREE FIRE ATHLETES',
      game: 'FREE FIRE MAX',
      points: [
        'Rank: Master or Grandmaster bracket in Battle Royale',
        'Mechanics: Lightning Gloo Wall reflex & accurate close-quarters tracking',
        'Roles: Rusher, Sniper / Cover, Flanker',
        'Device: Low-latency competitive setup with Discord voice readiness',
      ],
    },
    {
      category: 'CREATOR LAB NETWORK',
      game: 'YOUTUBE & GAMING CREATORS',
      points: [
        'Active YouTube / Instagram channel with regular uploads',
        'Passion for mobile esports, commentary, or KYRO SMP worlds',
        'High engagement rate & collaborative mindset',
        'Clean brand alignment with zero toxic behavior',
      ],
    },
  ];

  const faqs = [
    {
      q: 'Do signed players receive a monthly stipend?',
      a: 'Yes. All active roster athletes signed to KYRO ESPORTS receive a monthly compensation stipend, official team gear, and agreed tournament prize pool shares.',
    },
    {
      q: 'Where is the physical bootcamp located?',
      a: 'Our central headquarters and high-performance training bootcamp is located in Jaipur, Rajasthan. Accommodations, nutrition, high-speed fiber lines, and dedicated streaming equipment are provided for tournament bootcamps.',
    },
    {
      q: 'Can underage players under 18 apply?',
      a: 'Yes, gifted prodigies under 18 can participate in our scouting trials with explicit parental or legal guardian consent before signing pro contracts.',
    },
    {
      q: 'How long does the scouting evaluation take?',
      a: 'Our esports management and scouting analysts review every submission within 48 to 72 hours. Selected prospects receive Discord invites directly for phase 2 evaluations.',
    },
  ];

  return (
    <div className="pt-24 sm:pt-32 pb-20 sm:pb-28 min-h-screen bg-[#050505] relative overflow-x-clip">
      {/* Background ambient lighting */}
      <div className="absolute top-40 right-20 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(229,184,66,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 left-10 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 sm:space-y-24">

        {/* ─── 1. HERO HEADER ─── */}
        <ScrollReveal direction="clip" className="space-y-5 sm:space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[9px] sm:text-[10px] font-mono text-[#E5B842] uppercase tracking-wider sm:tracking-widest font-black">
            <span className="w-2 h-2 rounded-full bg-[#E5B842] animate-pulse shrink-0" />
            <span>TALENT SCOUTING &amp; CONTRACT PIPELINE • 2026</span>
          </div>

          <h1 className="text-3xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-[0.94]">
            THE PACK ISN&apos;T COMPLETE. <br />
            <span className="gold-gradient-text">JOIN THE HUNT.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-2xl">
            We scout dedicated competitive athletes across Battlegrounds Mobile India and Free Fire MAX, and partner with visionary digital creators. If you have the hunger, we have the arena.
          </p>

          {/* Quick Trust Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 font-mono text-xs max-w-3xl">
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-zinc-400 uppercase">LOCATION</div>
              <div className="text-white font-bold mt-0.5">JAIPUR BOOTCAMP</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-zinc-400 uppercase">CONTRACTS</div>
              <div className="text-[#E5B842] font-bold mt-0.5">PAID STIPEND</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-zinc-400 uppercase">CIRCUIT</div>
              <div className="text-white font-bold mt-0.5">BGMI &amp; FREE FIRE</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-zinc-400 uppercase">TURNAROUND</div>
              <div className="text-emerald-400 font-bold mt-0.5">48H VOD REVIEW</div>
            </div>
          </div>
        </ScrollReveal>

        {/* ─── 2. TWO RECRUITMENT PATHWAY PASSES ─── */}
        <div className="space-y-6">
          <ScrollReveal className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                SELECT CONTRACT PATHWAY
              </div>
              <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight mt-0.5">
                CHOOSE YOUR SPECIALTY
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-400">APPLY ONLINE</span>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* ATHLETE PASS */}
            <HorizonCard delay={0} className="h-full">
              <div
                className="p-8 sm:p-12 rounded-[36px] glass-card border-[#E5B842]/30 bg-gradient-to-br from-[#0B0B10]/95 via-[#08080C]/90 to-[#141006]/85 h-full flex flex-col justify-between space-y-8 relative overflow-hidden group hover:border-[#E5B842]/50 transition-all duration-500 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)]"
              >
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#E5B842] uppercase tracking-widest font-black flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B842]" />
                    PRO SQUAD CONTRACTS
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                    BGMI • FREE FIRE
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1 font-bold">
                    PRO ATHLETE INITIATIVE
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                    ESPORTS ATHLETE
                  </h3>
                  <p className="text-xs text-zinc-300 font-light mt-2 leading-relaxed">
                    Designed for dedicated mechanical aimers, calm tactical IGLs, and aggressive rushers ready to represent KYRO in national championships.
                  </p>
                </div>

                {/* Offerings list */}
                <div className="space-y-3 font-mono text-xs">
                  <div className="text-zinc-400 uppercase tracking-widest font-bold">
                    WHAT YOU RECEIVE:
                  </div>
                  <ul className="space-y-2.5">
                    {[
                      'Competitive monthly base stipend & 100% agreed prize shares',
                      'Full LAN bootcamp residency & high-spec setup in Jaipur, Rajasthan',
                      'Custom official tournament jerseys with your IGN printed on back',
                      'Dedicated tactical coach, daily scrim schedule & tier-1 match VOD reviews',
                      'All tournament slot entry fees, travel, and logistics sponsored',
                    ].map((perk, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-zinc-200">
                        <CheckCircle2 className="w-4 h-4 text-[#E5B842] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => handleOpen('PLAYER')}
                className="relative z-10 w-full py-4 rounded-2xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(229,184,66,0.35)] hover:scale-[1.02] transition-all cursor-pointer"
              >
                <span>APPLY FOR ATHLETE TRIALS</span>
                <ArrowUpRight className="w-4 h-4 text-black stroke-[3]" />
              </button>
              </div>
            </HorizonCard>

            {/* CREATOR PASS */}
            <HorizonCard delay={0.1} glintClassName="via-white/60" className="h-full">
              <div
                className="p-8 sm:p-12 rounded-[36px] glass-card border-white/20 bg-gradient-to-br from-[#0B0B10]/95 via-[#08080C]/90 to-[#101018]/85 h-full flex flex-col justify-between space-y-8 relative overflow-hidden group hover:border-white/35 transition-all duration-500 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)]"
              >
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-300 uppercase tracking-widest font-black flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      CREATOR LAB NETWORK
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                      YOUTUBE • SMP • STREAMING
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1 font-bold">
                      CREATOR RESIDENCY PROGRAM
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                      CONTENT CREATOR
                    </h3>
                    <p className="text-xs text-zinc-300 font-light mt-2 leading-relaxed">
                      Designed for passionate gaming YouTubers, streamers, and video editors who want to build a real audience and elevate production quality.
                    </p>
                  </div>

                  {/* Offerings list */}
                  <div className="space-y-3 font-mono text-xs">
                    <div className="text-zinc-400 uppercase tracking-widest font-bold">
                      WHAT YOU RECEIVE:
                    </div>
                    <ul className="space-y-2.5">
                      {[
                        'Direct brand sponsorship pipelines & commercial monetization deals',
                        'Production resources: Graphic thumbnail artists, video editors & 4K kits',
                        'Access to private whitelisted KYRO SMP Minecraft server and events',
                        'Cross-creator collaborative watch parties and live stream features',
                        'Official KYRO creator merch collection & revenue sharing',
                      ].map((perk, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  onClick={() => handleOpen('CREATOR')}
                  className="relative z-10 w-full py-4 rounded-2xl bg-white hover:bg-zinc-200 text-black font-mono font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(255,255,255,0.25)] hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <span>APPLY FOR CREATOR NETWORK</span>
                  <ArrowUpRight className="w-4 h-4 text-black stroke-[3]" />
                </button>
              </div>
            </HorizonCard>
          </div>
        </div>

        {/* ─── 3. THE 4-STAGE SCOUTING PROCESS ─── */}
        <div className="space-y-8">
          <ScrollReveal direction="clip" className="space-y-2">
            <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
              SYSTEMATIC ONBOARDING PIPELINE
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
              HOW OUR SCOUTING TRIALS WORK
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xl">
              From your initial application submission to stepping into our Jaipur bootcamp, here is how athletes and creators are evaluated.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((st, idx) => (
              <ScrollReveal key={st.num} delay={idx * 0.08} className="h-full">
                <div
                  className="p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 h-full flex flex-col justify-between space-y-4 hover:border-white/30 transition-all hover:-translate-y-1"
                >
                  <div className="space-y-3">
                    <div className="text-3xl font-black font-mono text-[#E5B842]">
                      {st.num}
                    </div>
                    <h4 className="text-sm font-black text-white uppercase tracking-tight">
                      {st.title}
                    </h4>
                    <p className="text-xs text-zinc-300 font-light leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-white/5 text-[10px] font-mono text-zinc-500 uppercase">
                    KYRO PROTOCOL
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* ─── 4. MINIMUM BENCHMARKS & ELIGIBILITY ─── */}
        <div className="space-y-8">
          <ScrollReveal direction="clip" className="space-y-2">
            <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
              BENCHMARK CRITERIA
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
              ATHLETE &amp; CREATOR STANDARDS
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xl">
              Review our baseline performance criteria before applying to ensure a fast-track review.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benchmarks.map((b, idx) => (
              <HorizonCard key={b.category} delay={idx * 0.08} className="h-full">
                <div
                  className="p-6 sm:p-8 rounded-[30px] glass-card border-white/15 bg-[#09090D]/90 h-full space-y-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                      {b.game}
                    </div>
                    <h4 className="text-lg font-black text-white uppercase tracking-tight mt-0.5">
                      {b.category}
                    </h4>
                  </div>

                  <ul className="space-y-3 font-mono text-xs text-zinc-300 border-t border-white/10 pt-4">
                    {b.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5B842] shrink-0 mt-1.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </HorizonCard>
            ))}
          </div>
        </div>

        {/* ─── 5. FREQUENTLY ASKED QUESTIONS ─── */}
        <div className="space-y-8">
          <ScrollReveal direction="clip" className="space-y-2">
            <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
              COMMON INQUIRIES
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.06} className="h-full">
                <div
                  className="p-6 sm:p-7 rounded-[26px] glass-card border-white/10 bg-[#09090D]/80 h-full space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#E5B842] shrink-0 mt-0.5" />
                    <h4 className="text-sm font-black text-white uppercase tracking-tight">
                      {faq.q}
                    </h4>
                  </div>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed pl-6.5">
                    {faq.a}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* ─── 6. ASSISTANCE & DIRECT CONTACT DESK ─── */}
        <HorizonCard>
          <div className="p-8 sm:p-12 rounded-[32px] glass-card border-white/15 bg-gradient-to-r from-[#0d0d14] via-[#09080E] to-[#0d0d14] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="text-[10px] font-mono text-[#E5B842] uppercase tracking-widest font-bold">
                DIRECT SCOUTING TRANSMISSION
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                HAVE QUESTIONS BEFORE APPLYING?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-lg">
                Contact our esports management team directly via email or transmit your query on our official contact desk.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href="mailto:kyroesports.gg@gmail.com?subject=KYRO%20Scouting%20Query"
                className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/20 text-white font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-[#E5B842]" />
                <span>EMAIL MANAGERS</span>
              </a>
              <Link
                href="/contact"
                prefetch={true}
                className="px-6 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] cursor-pointer"
              >
                <span>CONTACT DESK</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-black" />
              </Link>
            </div>
          </div>
        </HorizonCard>

      </div>

      {/* RECRUITMENT MODAL */}
      <ApplyModal
        isOpen={modalType !== null}
        type={modalType || 'PLAYER'}
        onClose={() => setModalType(null)}
      />
    </div>
  );
}
