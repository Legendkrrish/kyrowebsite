'use client';

import React from 'react';
import { useAudio } from './AudioEngine';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  tiltEffect?: boolean;
  glowOnHover?: boolean;
  onClick?: () => void;
  cursorText?: string;
  interactive?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  onClick,
  cursorText,
  interactive = true,
}) => {
  const { playHover } = useAudio();

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => interactive && playHover()}
      data-cursor-text={cursorText}
      className={`glass-card group relative ${className}`}
    >
      {/* Internal optical light refraction sweep on hover (GPU transform + opacity only) */}
      <div className="absolute -inset-x-full inset-y-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-[transform,opacity] duration-700 ease-out pointer-events-none" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
