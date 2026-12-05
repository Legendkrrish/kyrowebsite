'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Shield, Sparkles } from 'lucide-react';
import { useAudio } from '../common/AudioEngine';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

const FAQS: FaqItem[] = [
  {
    category: 'ABOUT KYRO',
    question: 'What is KYRO ESPORTS?',
    answer:
      'KYRO ESPORTS is an Indian competitive esports organization founded in Jaipur, Rajasthan. We focus on building competitive rosters, fostering young esports talent, and producing quality gaming content.',
  },
  {
    category: 'MOTTO & CULTURE',
    question: 'What does the motto "KYRO FOREVER" mean?',
    answer:
      '"KYRO FOREVER" is our team motto and rallying cry. It represents team unity, continuous improvement, and the drive to compete at the highest level with passion and sportsmanship.',
  },
  {
    category: 'GAMES & DIVISIONS',
    question: 'What games does KYRO compete in?',
    answer:
      'KYRO currently competes in mobile esports titles including Battlegrounds Mobile India (BGMI) and Free Fire MAX, with active male (KYRO BOYS) and female (KYRO GIRLS) lineups.',
  },
  {
    category: 'HEADQUARTERS',
    question: 'Where is KYRO located?',
    answer:
      'KYRO is based in Jaipur, Rajasthan, equipped with a dedicated bootcamp environment for team scrims, tactical meetings, and tournament matches.',
  },
  {
    category: 'RECRUITMENT & TRIALS',
    question: 'How can players apply to join KYRO?',
    answer:
      'Competitive players can apply directly through our Recruitment page (/recruit). Applications are reviewed by our management team based on past tournament experience, scrim performances, and player role synergy.',
  },
  {
    category: 'COMMUNITY & CONTENT',
    question: 'How can I connect with the KYRO community?',
    answer:
      'You can connect with us through our official Discord server, Instagram, and YouTube. We host regular custom rooms, watch parties, and community gaming sessions.',
  },
];

export const FaqSection: React.FC = () => {
  const { playClick, playHover } = useAudio();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    playClick();
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq-section"
      className="relative py-28 md:py-36 bg-[#050505] overflow-x-clip border-t border-white/5"
      aria-labelledby="faq-heading"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 right-10 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(229,184,66,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Header */}
        <div className="space-y-4">
          <h2
            id="faq-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]"
          >
            FREQUENTLY ASKED <span className="gold-gradient-text">QUESTIONS.</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base sm:text-lg">
            Clear answers about Kyro Esports, player recruitment, scrims, and community.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick facts sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="glass-card p-6 rounded-3xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E5B842]/10 flex items-center justify-center text-[#E5B842] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide uppercase">Official Entity</h3>
                  <p className="text-xs text-zinc-400 font-mono">KYRO ESPORTS</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 text-xs font-mono text-zinc-300">
                <div className="flex justify-between py-1">
                  <span className="text-zinc-500">HEADQUARTERS</span>
                  <span className="text-white font-bold">JAIPUR, INDIA</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-500">FOUNDED</span>
                  <span className="text-white font-bold">2026</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-500">DIVISIONS</span>
                  <span className="text-[#E5B842] font-bold">BGMI • FREE FIRE</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-500">COMMUNITY</span>
                  <span className="text-white font-bold">DISCORD & SOCIALS</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-500">MOTTO</span>
                  <span className="text-[#E5B842] font-bold">KYRO FOREVER</span>
                </div>
              </div>

              <Link
                href="/recruit"
                prefetch={true}
                onMouseEnter={playHover}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#E5B842] text-black font-black text-xs uppercase tracking-wider hover:bg-[#F3D079] transition-colors shadow-[0_8px_20px_-4px_rgba(229,184,66,0.5),inset_0_1px_1px_rgba(255,255,255,0.6)]"
              >
                <Sparkles className="w-4 h-4" />
                APPLY FOR RECRUITMENT
              </Link>
            </div>
          </div>

          {/* Accordion */}
          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`rounded-2xl transition-all duration-300 ${
                    isOpen
                      ? 'glass-card shadow-[0_20px_50px_rgba(0,0,0,0.9),inset_0_1.5px_1px_rgba(255,255,255,0.35)]'
                      : 'bg-white/[0.025] hover:bg-white/[0.045] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-1px_1px_rgba(0,0,0,0.4)]'
                  }`}
                >
                  <button
                    onClick={() => toggle(index)}
                    onMouseEnter={playHover}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 focus:outline-none cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#E5B842]">
                        {faq.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
                        {faq.question}
                      </h3>
                    </div>
                    <div
                      className={`p-2 rounded-lg transition-transform duration-300 shrink-0 ${
                        isOpen
                          ? 'rotate-180 bg-[#E5B842]/10 text-[#E5B842] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]'
                          : 'bg-white/[0.04] text-zinc-400'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-sm text-zinc-300 leading-relaxed font-sans border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
