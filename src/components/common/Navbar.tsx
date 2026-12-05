'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useAudio } from './AudioEngine';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'TEAMS', href: '/teams' },
  { label: 'ACHIEVEMENTS', href: '/achievements' },
  { label: 'CREATORS', href: '/content' },
  { label: 'SHOP', href: '/shop' },
  { label: 'RECRUIT', href: '/recruit' },
  { label: 'CONTACT', href: '/contact' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const navRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalActive, setIsModalActive] = useState(false);
  const [isNavHovered, setIsNavHovered] = useState(false);
  const { playClick, playWarp } = useAudio();

  // Hide public navbar on admin panels (/hq and /shopadmin) or when a full-screen application modal is active
  useEffect(() => {
    const checkModal = () => {
      setIsModalActive(document.body.classList.contains('kyro-fullscreen-modal-open'));
    };
    checkModal();
    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else if (!isModalActive) {
      document.body.style.overflow = '';
    }
    return () => {
      if (!document.body.classList.contains('kyro-fullscreen-modal-open')) {
        document.body.style.overflow = '';
      }
    };
  }, [mobileMenuOpen, isModalActive]);

  if (isModalActive || pathname?.startsWith('/hq') || pathname?.startsWith('/shopadmin')) {
    return null;
  }

  const toggleMobileMenu = () => {
    playClick();
    if (!mobileMenuOpen) playWarp();
    setMobileMenuOpen((prev) => !prev);
  };

  const handleNavClick = () => {
    playClick();
    setMobileMenuOpen(false);
  };

  const handleNavMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = navRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--nav-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--nav-y', `${e.clientY - rect.top}px`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[padding] duration-300 ease-out ${
          isScrolled ? 'py-2.5' : 'py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <nav
            ref={navRef}
            onMouseMove={handleNavMouseMove}
            onMouseEnter={() => setIsNavHovered(true)}
            onMouseLeave={() => setIsNavHovered(false)}
            style={{
              background: isScrolled
                ? 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 42%, rgba(16,14,22,0.34) 72%, rgba(255,255,255,0.08) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.05) 40%, rgba(18,16,24,0.22) 72%, rgba(255,255,255,0.1) 100%)',
              backdropFilter: 'blur(26px) saturate(240%) brightness(1.14) contrast(1.06)',
              WebkitBackdropFilter: 'blur(26px) saturate(240%) brightness(1.14) contrast(1.06)',
              boxShadow: isScrolled
                ? '0 20px 48px -10px rgba(0,0,0,0.78), 0 0 0 1px rgba(255,255,255,0.24), inset 0 2px 3px rgba(255,255,255,0.44), inset 0 -2px 4px rgba(0,0,0,0.42), inset 2px 0 6px rgba(255,255,255,0.14), inset -2px 0 6px rgba(255,255,255,0.14)'
                : '0 18px 42px -10px rgba(0,0,0,0.68), 0 0 0 1px rgba(255,255,255,0.24), inset 0 2px 3px rgba(255,255,255,0.48), inset 0 -2px 4px rgba(0,0,0,0.35), inset 2px 0 6px rgba(255,255,255,0.15), inset -2px 0 6px rgba(255,255,255,0.15)',
            }}
            className={`relative overflow-hidden mx-auto flex items-center justify-between transition-[max-width,background,box-shadow] duration-300 ease-out rounded-2xl px-4 sm:px-5 md:px-6 py-2 md:py-2.5 ${
              isScrolled ? 'max-w-5xl' : 'max-w-7xl'
            }`}
          >
            {/* Top curved glass bubble specular dome highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-[1.5px] h-[44%] rounded-2xl bg-gradient-to-b from-white/[0.18] via-white/[0.04] to-transparent"
            />
            {/* Bottom warm caustic lens bounce */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-[1.5px] h-[28%] rounded-2xl bg-gradient-to-t from-[#E5B842]/[0.12] to-transparent"
            />

            {/* Interactive Liquid Bubble Reflection Following Pointer */}
            <div
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(220px circle at var(--nav-x, 50%) var(--nav-y, 50%), rgba(255,255,255,0.2), rgba(229,184,66,0.08) 45%, transparent 75%)',
              }}
              className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                isNavHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* BRAND LOGO (clean cutout, zero square box) */}
            <Link
              href="/"
              prefetch={true}
              onClick={() => playClick()}
              onMouseEnter={() => router.prefetch('/')}
              className="relative z-10 flex items-center gap-3 group cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              <div className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center shrink-0">
                <Image
                  src="/images/kyro-logo.png"
                  alt="KYRO ESPORTS Logo"
                  width={40}
                  height={40}
                  unoptimized
                  className="object-contain transition-transform duration-300 group-hover:scale-110"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-sm md:text-base tracking-[0.25em] text-white uppercase group-hover:text-[#FFF3CC] transition-colors">
                  KYRO
                </span>
                <span className="text-[8px] tracking-[0.3em] font-mono text-[#E5B842] font-bold group-hover:text-[#F5D061] transition-colors">
                  ESPORTS
                </span>
              </div>
            </Link>

            {/* DESKTOP NAV LINKS */}
            <div className="relative z-10 hidden lg:flex items-center gap-1 xl:gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    prefetch={true}
                    onClick={handleNavClick}
                    onMouseEnter={() => router.prefetch(link.href)}
                    className={`relative px-4 py-2 rounded-xl text-[11px] font-mono tracking-[0.2em] uppercase transition-all duration-200 flex items-center justify-center will-change-transform ${
                      isActive
                        ? 'text-white font-black'
                        : 'text-zinc-200/90 hover:text-white hover:bg-white/[0.1] hover:scale-[1.03] active:scale-[0.97]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavTab"
                        className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/[0.34] via-white/[0.12] to-white/[0.04] backdrop-blur-md shadow-[0_6px_18px_rgba(0,0,0,0.42),0_0_0_1px_rgba(255,255,255,0.32),inset_0_2px_2px_rgba(255,255,255,0.72),inset_0_-2px_3px_rgba(0,0,0,0.32)]"
                        transition={{ type: 'spring', stiffness: 360, damping: 22, mass: 0.75 }}
                      >
                        <div className="absolute inset-x-2 top-[2px] h-[42%] rounded-xl bg-gradient-to-b from-white/45 to-transparent pointer-events-none" />
                        <div className="absolute inset-x-3 bottom-[2px] h-[25%] rounded-xl bg-gradient-to-t from-[#E5B842]/20 to-transparent pointer-events-none" />
                      </motion.div>
                    )}
                    <span className="relative z-10 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* DESKTOP RIGHT CTAS */}
            <div className="relative z-10 hidden sm:flex items-center gap-3">
              {/* Recruitment CTA */}
              <Link
                href="/recruit"
                prefetch={true}
                onClick={handleNavClick}
                onMouseEnter={() => router.prefetch('/recruit')}
              >
                <MagneticButton
                  variant="gold"
                  size="sm"
                  className="shadow-[0_4px_20px_rgba(229,184,66,0.35)] font-bold text-black"
                >
                  <span>JOIN PACK</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
              </Link>
            </div>

            {/* MOBILE & TABLET MENU TRIGGER (< 1024px) */}
            <div className="relative z-10 flex lg:hidden items-center gap-2">
              <button
                onClick={toggleMobileMenu}
                aria-label="Toggle navigation menu"
                className="w-10 h-10 rounded-xl bg-gradient-to-b from-white/[0.24] via-white/[0.08] to-white/[0.04] backdrop-blur-xl shadow-[0_6px_16px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.28),inset_0_1.5px_1.5px_rgba(255,255,255,0.55),inset_0_-1.5px_2px_rgba(0,0,0,0.3)] flex items-center justify-center text-white active:scale-95 transition-all cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* FULLSCREEN LIQUID-GLASS MOBILE & TABLET DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 h-[100dvh] z-40 bg-[#050508]/85 backdrop-blur-2xl saturate-150 flex flex-col justify-between p-4 sm:p-6 pt-24 pb-8 overflow-y-auto overscroll-contain lg:hidden"
          >
            <div className="flex flex-col space-y-2.5 sm:space-y-3 relative z-10">
              <div className="text-[10px] font-mono tracking-[0.3em] text-[#E5B842] uppercase mb-1 font-bold">
                NAVIGATION
              </div>

              {NAV_LINKS.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    prefetch={true}
                    onClick={handleNavClick}
                    className={`relative flex items-center justify-between p-3.5 sm:p-4 rounded-2xl backdrop-blur-md transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-white/[0.02] text-white shadow-[0_8px_30px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.2),inset_0_1px_0_rgba(255,255,255,0.28)]'
                        : 'bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.06)] text-zinc-400 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-mono font-bold ${isActive ? 'text-[#E5B842]' : 'text-zinc-600'}`}>0{idx + 1}</span>
                      <span className="text-base sm:text-lg font-black tracking-wider">{link.label}</span>
                    </div>
                    <ArrowUpRight className={`w-4 h-4 ${isActive ? 'text-[#E5B842]' : 'text-zinc-600'}`} />
                  </Link>
                );
              })}
            </div>

            <div className="relative z-10 pt-5 mt-6 border-t border-white/10 space-y-3.5 shrink-0">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="text-white font-bold">
                  KYRO ESPORTS
                </span>
                <span>RAJASTHAN 2026</span>
              </div>

              <Link
                href="/recruit"
                onClick={handleNavClick}
                className="w-full block"
              >
                <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#F5D061] via-[#E5B842] to-[#C99726] text-black font-mono font-black tracking-widest text-sm uppercase flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(229,184,66,0.45)]">
                  <span>ENTER KYRO PACK</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
