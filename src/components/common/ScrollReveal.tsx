'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'clip' | 'none';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Smooth GPU-composited scroll entrance wrapper using transform, opacity, or mask clip.
 * Uses threshold "some" so tall mobile cards reveal reliably on 320px viewports.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.65,
  distance = 22,
  once = true,
}) => {
  const getInitial = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: distance };
      case 'down':
        return { opacity: 0, y: -distance };
      case 'left':
        return { opacity: 0, x: distance };
      case 'right':
        return { opacity: 0, x: -distance };
      case 'scale':
        return { opacity: 0, scale: 0.95, y: 18 };
      case 'clip':
        return { opacity: 0, y: 18, clipPath: 'inset(14% 0% 0% 0%)' };
      case 'none':
      default:
        return { opacity: 0 };
    }
  };

  const getTarget = () => {
    if (direction === 'clip') {
      return { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' };
    }
    return { opacity: 1, x: 0, y: 0, scale: 1 };
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={getTarget()}
      viewport={{ once, amount: 'some' }}
      transition={{ duration, delay, ease: EXPO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  offset?: number;
  scaleRange?: [number, number];
  className?: string;
}

/**
 * Continuous scroll-linked vertical parallax container synced to Lenis scrollY.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  offset = 30,
  scaleRange,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    scaleRange ? [scaleRange[0], 1, scaleRange[1]] : [1, 1, 1]
  );

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y, scale: scaleRange ? scale : undefined }}>
        {children}
      </motion.div>
    </div>
  );
};

interface HorizonCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  glintClassName?: string;
}

/**
 * Smooth obsidian-glass card reveal entrance with creamy Expo easing.
 */
export const HorizonCard: React.FC<HorizonCardProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.965 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: EXPO_EASE }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
};
