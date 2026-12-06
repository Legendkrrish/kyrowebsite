'use client';

import React, { useRef } from 'react';
import {
  motion,
  MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { cachedFetch } from '@/lib/clientCache';
import { useIsDesktop } from '@/lib/useIsDesktop';

const MARQUEE_ITEMS = [
  'KYRO ESPORTS',
  "INDIA'S RISING ESPORTS ORG",
  'KYRO FOREVER',
  'JAIPUR RAJASTHAN',
  'BGMI & FREE FIRE',
  'OFFICIAL MERCH',
  'OPEN TRIALS',
  'CHAMPIONSHIP CULTURE',
];

function DesktopMarqueeScrollBridge({
  marqueeRef,
  skewX,
  xShift,
}: {
  marqueeRef: React.RefObject<HTMLDivElement | null>;
  skewX: MotionValue<number>;
  xShift: MotionValue<number>;
}) {
  const { scrollY, scrollYProgress } = useScroll({
    target: marqueeRef,
    offset: ['start end', 'end start'],
  });
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const mappedSkew = useTransform(smoothVelocity, [-1800, 1800], [-2.5, 2.5]);
  const mappedShift = useTransform(scrollYProgress, [0, 1], [36, -36]);

  useMotionValueEvent(mappedSkew, 'change', (v) => skewX.set(v));
  useMotionValueEvent(mappedShift, 'change', (v) => xShift.set(v));
  return null;
}

export const InfiniteMarquee: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const [items, setItems] = React.useState<string[]>(MARQUEE_ITEMS);

  const skewX = useMotionValue(0);
  const xShift = useMotionValue(0);

  React.useEffect(() => {
    cachedFetch<{ marqueeItems?: string[] }>('/api/admin/settings')
      .then((data) => {
        if (Array.isArray(data?.marqueeItems) && data.marqueeItems.length > 0) {
          setItems(data.marqueeItems);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div
      ref={marqueeRef}
      className="relative py-7 bg-[#040404] border-y border-white/[0.06] overflow-hidden select-none"
    >
      {isDesktop && (
        <DesktopMarqueeScrollBridge marqueeRef={marqueeRef} skewX={skewX} xShift={xShift} />
      )}

      {/* Subtle center warm radial aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,184,66,0.045)_0%,transparent_70%)] pointer-events-none" />

      {/* Grayscale gradient masks for seamless fade out at edges */}
      <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-48 bg-gradient-to-r from-[#040404] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-48 bg-gradient-to-l from-[#040404] to-transparent z-10 pointer-events-none" />

      {/* Pure CSS GPU marquee; scroll-velocity physics added on desktop only */}
      <motion.div style={isDesktop ? { skewX, x: xShift } : undefined}>
        {/* TRACK 1 */}
        <div className="flex w-max animate-marquee">
          {[0, 1].map((listIdx) => (
            <div key={listIdx} className="flex items-center space-x-8 pr-8">
              {items.map((item, i) => (
                <div key={i} className="flex items-center space-x-8">
                  <span
                    className={`text-sm sm:text-base md:text-lg font-mono tracking-[0.26em] uppercase whitespace-nowrap transition-colors ${
                      i % 2 === 0
                        ? 'font-extrabold gold-gradient-text'
                        : 'font-bold text-zinc-300/80 hover:text-white'
                    }`}
                  >
                    {item}
                  </span>
                  <span className="text-[11px] font-mono text-[#E5B842] drop-shadow-[0_0_8px_rgba(229,184,66,0.6)]">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-marquee {
          animation: marquee 45s linear infinite;
          will-change: transform;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};
