'use client';

import React from 'react';

export const AmbientSpotlight: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden contain-strict">
      {/* Overhead balanced sunset-amber & champagne studio wash */}
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.038)_0%,rgba(229,184,66,0.03)_45%,transparent_72%)] pointer-events-none" />

      {/* Subtle gold & sunset ambient warmth in opposing corners (desktop only) */}
      <div className="hidden md:block absolute top-1/3 -left-40 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(229,184,66,0.032)_0%,transparent_70%)] pointer-events-none" />
      <div className="hidden md:block absolute bottom-1/4 -right-40 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(234,88,12,0.028)_0%,transparent_70%)] pointer-events-none" />
    </div>
  );
};
