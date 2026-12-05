import React from 'react';
import { Hero } from '@/components/hero/Hero';
import { InfiniteMarquee } from '@/components/marquee/InfiniteMarquee';
import { Manifesto } from '@/components/manifesto/Manifesto';
import { HomePortalPreview } from '@/components/home/HomePortalPreview';
import { HomeCta } from '@/components/home/HomeCta';

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      {/* HERO — "THE WOLF AWAKENS" */}
      <Hero />

      {/* ESSENCE MARQUEE */}
      <InfiniteMarquee />

      {/* MANIFESTO — CORE PILLARS IN WARM LIQUID GLASS */}
      <Manifesto />

      {/* PORTAL GATEWAY — EXPLORE ROSTERS, ACHIEVEMENTS, CREATORS & SHOWCASE */}
      <HomePortalPreview />

      {/* CALL TO ACTION — JOIN THE PACK / TRANSMIT */}
      <HomeCta />
    </div>
  );
}
