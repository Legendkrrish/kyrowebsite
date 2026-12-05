'use client';

import React from 'react';
import Image from 'next/image';

interface CyberAvatarProps {
  image?: string;
  name: string;
  role?: string;
  badge?: string;
  className?: string;
  aspect?: string;
}

export const CyberAvatar: React.FC<CyberAvatarProps> = ({
  image,
  name,
  role,
  badge,
  className = '',
  aspect = 'aspect-square',
}) => {
  const hasValidImage = image && image.trim().length > 0 && !image.includes('unsplash.com');

  if (hasValidImage) {
    return (
      <div className={`relative overflow-hidden ${aspect} ${className}`}>
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
      </div>
    );
  }

  // Generate 3-letter high-tech tactical call-sign code
  const getCallSign = (str: string) => {
    const cleaned = str.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    if (cleaned === 'VORTEX') return 'VTX';
    if (cleaned === 'SHADOW') return 'SHD';
    if (cleaned === 'BLITZ') return 'BLZ';
    if (cleaned === 'PHANTOM') return 'PHM';
    if (cleaned === 'REAPER') return 'RPR';
    if (cleaned === 'CIPHER') return 'CPH';
    if (cleaned === 'ZEPHYR') return 'ZPH';
    if (cleaned === 'TITAN') return 'TTN';
    return cleaned.slice(0, 3) || 'KYR';
  };

  const callSign = getCallSign(name);

  // Dynamic tactical role label
  const getRoleLabel = () => {
    const r = (role || '').toLowerCase();
    if (r.includes('sniper') || r.includes('recon')) return 'SNIPER';
    if (r.includes('captain') || r.includes('igl') || r.includes('lead')) return 'IGL';
    if (r.includes('entry') || r.includes('fragger') || r.includes('rusher')) return 'RUSHER';
    return 'ASSAULT';
  };

  return (
    <div
      className={`relative overflow-hidden ${aspect} ${className} flex items-center justify-center bg-gradient-to-b from-[#100F17] via-[#09090D] to-[#040407] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.2),inset_0_-1.5px_1px_rgba(0,0,0,0.6)] transition-all duration-500`}
    >
      {/* Luxury Obsidian Depth */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/[0.04] pointer-events-none" />

      {/* Breathing Gold Core Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(229,184,66,0.22)_0%,transparent_70%)] pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Tactical Holographic HUD Circles & Reticle */}
      <div className="absolute inset-4 rounded-full border border-dashed border-white/10 pointer-events-none transition-colors" />
      <div className="absolute inset-8 rounded-full border border-white/5 pointer-events-none group-hover:scale-105 transition-transform duration-700" />

      {/* Faint KYRO Crest in background */}
      <div className="absolute inset-6 opacity-15 group-hover:opacity-25 transition-opacity duration-700 pointer-events-none flex items-center justify-center">
        <Image
          src="/images/kyro-logo.png"
          alt="KYRO Wolf Crest"
          width={180}
          height={180}
          unoptimized
          className="object-contain filter drop-shadow-[0_0_25px_rgba(229,184,66,0.25)]"
        />
      </div>

      {/* Central Tactical Operator Emblem */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center p-3 select-none">
        {/* Hologram Hex Icon Container */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#0E0D14]/90 flex flex-col items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.8),inset_0_1.5px_1px_rgba(255,255,255,0.25),inset_0_-1px_1px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_35px_rgba(229,184,66,0.25),inset_0_1.5px_1px_rgba(255,255,255,0.4)] transition-all duration-500">
          <span className="text-sm sm:text-base font-mono tracking-widest font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FFF3CC] to-[#E5B842]">
            {callSign}
          </span>
          <span className="text-[8px] font-mono tracking-widest text-[#E5B842] uppercase font-bold mt-0.5">
            {getRoleLabel()}
          </span>

          {/* Corner target ticks */}
          <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-[#E5B842]" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-[#E5B842]" />
        </div>
      </div>
    </div>
  );
};

interface CyberBannerProps {
  image?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export const CyberBanner: React.FC<CyberBannerProps> = ({
  image,
  title,
  subtitle,
  className = '',
}) => {
  const hasValidImage = image && image.trim().length > 0 && !image.includes('unsplash.com');

  if (hasValidImage) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={image}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className} flex items-center justify-between p-8 bg-gradient-to-r from-[#0d0d14] via-[#07070b] to-[#030306] border border-[#E5B842]/20`}
    >
      {/* Liquid frosted dark vignette */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/[0.04] pointer-events-none" />

      {/* Gold ambient flare */}
      <div className="absolute -top-12 right-1/4 w-[450px] h-[240px] bg-[radial-gradient(ellipse_at_center,rgba(229,184,66,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* Large faint wolf emblem in background */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 w-48 h-48 opacity-10 pointer-events-none">
        <Image
          src="/images/kyro-logo.png"
          alt="Wolf Emblem"
          fill
          unoptimized
          className="object-contain"
        />
      </div>

      <div className="relative z-10 space-y-1">
        {subtitle && (
          <div className="text-[11px] font-mono tracking-widest text-[#E5B842] uppercase font-bold">
            {subtitle}
          </div>
        )}
        <div className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
          {title}
        </div>
      </div>
    </div>
  );
};
