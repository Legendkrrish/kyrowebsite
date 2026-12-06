'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const isAdmin = Boolean(pathname?.startsWith('/hq') || pathname?.startsWith('/shopadmin'));
  const lenisRef = useRef<Lenis | null>(null);

  // Mount Lenis only on public pages; destroy cleanly when entering admin portals
  // so Lenis never intercepts or blocks native wheel scrolling on /hq or /shopadmin.
  useEffect(() => {
    if (isAdmin) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchOrSmall =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;
    if (prefersReducedMotion || isTouchOrSmall) return;

    const lenis = new Lenis({
      duration: 0.85, // Snappy 120Hz/144Hz buttery glide on desktop wheel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.05,
      infinite: false,
    });

    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let rafId = 0;
    function raf(time: number) {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleVisibility = () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(raf);
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          lenis.scrollTo(el as HTMLElement, {
            offset: -75,
            duration: 0.85,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      document.removeEventListener('visibilitychange', handleVisibility);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [isAdmin]);

  // Reset scroll & unlock body on route navigation
  useEffect(() => {
    document.body.style.overflow = '';
    document.body.classList.remove('kyro-fullscreen-modal-open');

    if (lenisRef.current && !isAdmin) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, isAdmin]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};
