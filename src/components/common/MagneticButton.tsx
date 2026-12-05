'use client';

import React from 'react';
import { useAudio } from './AudioEngine';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass' | 'crimson' | 'gold';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  dataCursorText?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
  size = 'md',
  disabled = false,
  type = 'button',
  icon,
  dataCursorText,
}) => {
  const { playClick, playHover } = useAudio();

  const handleClick = () => {
    if (disabled) return;
    playClick();
    if (onClick) onClick();
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs font-mono tracking-wider',
    md: 'px-6 py-3 text-xs font-mono tracking-widest',
    lg: 'px-8 py-3.5 text-xs sm:text-sm font-mono tracking-widest',
    xl: 'px-10 py-4 text-sm sm:text-base font-mono tracking-widest',
  };

  const variantClasses = {
    primary:
      'bg-white text-zinc-950 font-black hover:bg-zinc-100 shadow-[0_4px_20px_rgba(255,255,255,0.2),inset_0_1px_1px_rgba(255,255,255,0.8)] hover:shadow-[0_8px_25px_rgba(255,255,255,0.35)]',
    secondary:
      'bg-white/[0.05] text-white hover:bg-white/[0.09] backdrop-blur-md shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.25),inset_0_-1px_1px_rgba(0,0,0,0.5)]',
    outline:
      'bg-white/[0.03] text-white hover:text-[#FFF8DC] hover:bg-white/[0.07] backdrop-blur-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]',
    glass:
      'bg-white/[0.05] text-white hover:bg-white/[0.09] backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.6),inset_0_1.5px_1px_rgba(255,255,255,0.3),inset_0_-1px_1px_rgba(0,0,0,0.5)]',
    crimson:
      'bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-extrabold shadow-[0_8px_25px_-4px_rgba(229,184,66,0.45),inset_0_1.5px_1px_rgba(255,255,255,0.6)]',
    gold:
      'bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-extrabold shadow-[0_8px_25px_-4px_rgba(229,184,66,0.45),inset_0_1.5px_1px_rgba(255,255,255,0.6)]',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      onMouseEnter={() => !disabled && playHover()}
      data-cursor-text={dataCursorText}
      className={`relative inline-flex items-center justify-center gap-2.5 rounded-full uppercase transition-[transform,background-color] duration-200 ease-out select-none hover:scale-[1.015] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
        sizeClasses[size]
      } ${variantClasses[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {icon && <span className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5">{icon}</span>}
    </button>
  );
};
