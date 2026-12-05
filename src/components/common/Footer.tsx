'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, Check, Mail } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { useAudio } from './AudioEngine';
import { SiteSettings } from '@/lib/storage';
import { cachedFetch } from '@/lib/clientCache';
import { ScrollReveal } from './ScrollReveal';

export const Footer: React.FC = () => {
  const pathname = usePathname();
  const { playClick, playWarp } = useAudio();
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const contactEmail = settings?.contactEmail || 'kyroesports.gg@gmail.com';

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();

    // 1. Copy to clipboard
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(contactEmail).catch(() => {});
    }

    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 3000);

    // 2. Open Gmail Web Compose in a new tab (works reliably for everyone)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent('KYRO Esports Inquiry')}`;
    const newTab = window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    // 3. Fallback to native mail client if popup blocked
    if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
      window.location.href = `mailto:${contactEmail}`;
    }
  };

  useEffect(() => {
    cachedFetch<SiteSettings>('/api/admin/settings')
      .then((data) => {
        if (data && data.tagline) {
          setSettings(data);
        }
      })
      .catch(() => {});
  }, []);

  // Hide public footer on admin panels (/hq and /shopadmin)
  if (pathname?.startsWith('/hq') || pathname?.startsWith('/shopadmin')) {
    return null;
  }

  const scrollToTop = () => {
    playWarp();
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number | HTMLElement, opts?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const socialsList = [
    { name: 'ORG INSTAGRAM (@kyroesports.hq)', url: settings?.socialLinks?.instagram || 'https://instagram.com/kyroesports.hq' },
    { name: 'TEAM INSTAGRAM (@kyroesports.gg)', url: (settings?.socialLinks as any)?.teamInstagram || 'https://instagram.com/kyroesports.gg' },
    { name: 'YOUTUBE (@kyroesports_gg)', url: settings?.socialLinks?.youtube || 'https://youtube.com/@kyroesports_gg?si=4ujNHFsSNMsWqupi' },
    { name: 'EMAIL INQUIRIES', url: `mailto:${settings?.contactEmail || 'kyroesports.gg@gmail.com'}` },
    { name: 'X / TWITTER', url: settings?.socialLinks?.twitter || '' },
    { name: 'DISCORD', url: settings?.socialLinks?.discord || '' },
  ];

  return (
    <footer className="relative bg-[#040406] border-t border-white/10 pt-14 sm:pt-20 pb-8 sm:pb-12 overflow-x-clip">
      {/* Ambient background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(229,184,66,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* TOP SECTION: LOGO + ABOUT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-16 border-b border-white/10">
          {/* Brand & Manifesto snippet */}
          <ScrollReveal delay={0} className="md:col-span-5 space-y-6">
            <Link href="/" onClick={() => playClick()} className="flex items-center gap-3 group cursor-pointer">
              <div className="relative w-10 h-10 flex items-center justify-center transition-transform group-hover:scale-105">
                <Image
                  src="/images/kyro-logo.png"
                  alt="KYRO Logo"
                  width={40}
                  height={40}
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-black text-xl tracking-[0.25em] text-white group-hover:text-[#FFF3CC] transition-colors">KYRO ESPORTS</div>
                <div className="text-[10px] font-mono tracking-[0.3em] text-[#E5B842] font-bold">
                  {settings?.tagline || 'KYRO FOREVER'}
                </div>
              </div>
            </Link>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-md font-light">
              {settings?.founderBio ||
                "A competitive esports organization & creative digital studio founded in 2026 in Jaipur, Rajasthan. Built on passion, team chemistry, and tournament discipline."}
            </p>

            <div className="text-xs font-mono text-zinc-400">
              JAIPUR, RAJASTHAN, INDIA
            </div>
          </ScrollReveal>

          {/* Quick Navigation Links */}
          <ScrollReveal delay={0.08} className="md:col-span-3 space-y-4">
            <div className="text-[11px] font-mono tracking-[0.25em] text-[#E5B842] uppercase font-bold">
              DIRECTORY
            </div>
            <ul className="space-y-2.5 text-sm font-mono">
              {[
                { name: 'HOME', href: '/' },
                { name: 'ABOUT', href: '/about' },
                { name: 'TEAMS & ROSTERS', href: '/teams' },
                { name: 'ACHIEVEMENTS', href: '/achievements' },
                { name: 'CREATOR NETWORK', href: '/content' },
                { name: 'SHOP & MERCH', href: '/shop' },
                { name: 'RECRUITMENT TRIALS', href: '/recruit' },
                { name: 'CONTACT & PARTNERS', href: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => playClick()}
                    className="text-zinc-400 hover:text-white transition-colors duration-200 flex items-center justify-between group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-600 group-hover:text-[#E5B842] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Socials & Community */}
          <ScrollReveal delay={0.14} className="md:col-span-4 space-y-4">
            <div className="text-[11px] font-mono tracking-[0.25em] text-[#E5B842] uppercase font-bold">
              CONNECT WITH US
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm font-mono">
              {socialsList.map((soc) => {
                if (soc.name === 'EMAIL INQUIRIES') {
                  return (
                    <li key={soc.name}>
                      <button
                        type="button"
                        onClick={handleEmailClick}
                        className={`w-full text-left transition-all duration-200 flex items-center justify-between gap-2 group p-2.5 sm:p-2 rounded-lg border cursor-pointer ${
                          emailCopied
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                            : 'bg-white/[0.02] hover:bg-white/5 border-transparent hover:border-[#E5B842]/20 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0 truncate">
                          <Mail className="w-3.5 h-3.5 text-[#E5B842] shrink-0" />
                          <span className="truncate">{emailCopied ? `COPIED: ${contactEmail}` : 'EMAIL INQUIRIES'}</span>
                        </span>
                        {emailCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[#E5B842] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                        )}
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={soc.name}>
                    {soc.url ? (
                      <a
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playClick()}
                        className="text-zinc-400 hover:text-white transition-colors duration-200 flex items-center justify-between gap-2 group p-2.5 sm:p-2 rounded-lg bg-white/[0.02] hover:bg-white/5 border border-transparent hover:border-[#E5B842]/20"
                      >
                        <span className="min-w-0 break-words">{soc.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[#E5B842] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                      </a>
                    ) : (
                      <div className="text-zinc-600 flex items-center justify-between gap-2 p-2.5 sm:p-2 rounded-lg bg-white/[0.01]">
                        <span>{soc.name}</span>
                        <span className="text-[10px] text-zinc-600 font-mono shrink-0">COMING SOON</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => playClick()}
              >
                <MagneticButton
                  variant="outline"
                  size="sm"
                  className="w-full justify-between hover:border-[#E5B842]/50 hover:text-[#E5B842]"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* MASSIVE TYPOGRAPHY BANNER */}
        <div className="relative py-12 md:py-16 overflow-hidden flex flex-col items-center justify-center select-none">
          <div className="w-full text-center">
            <h2 className="text-[18vw] font-black tracking-[-0.07em] leading-none bg-gradient-to-b from-white/[0.14] via-white/[0.05] to-transparent bg-clip-text text-transparent hover:from-[#E5B842]/25 hover:via-[#E5B842]/[0.08] transition-all duration-700">
              KYRO
            </h2>
          </div>
          <div className="text-xs md:text-sm font-mono tracking-[0.45em] gold-gradient-text uppercase mt-[-2.2vw] font-black">
            K Y R O &nbsp; F O R E V E R
          </div>
        </div>

        {/* BOTTOM METADATA & SCROLL TO TOP */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 sm:pt-8 border-t border-white/5 text-[11px] sm:text-xs font-mono text-zinc-400 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <span>© 2026 KYRO ESPORTS. ALL RIGHTS RESERVED. • RAJASTHAN, INDIA</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="text-[#E5B842] font-bold">
              BUILT TO COMPETE • KYRO FOREVER
            </span>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top of page"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white border border-white/10 transition-all active:scale-95 cursor-pointer shrink-0"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
