'use client';

import React, { useRef } from 'react';
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useIsDesktop } from '@/lib/useIsDesktop';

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
 * Pure compositor-thread GPU scroll entrance wrapper using transform & opacity only.
 * Uses threshold "some" so tall mobile cards reveal reliably on 320px viewports.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.42,
  distance = 18,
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
        return { opacity: 0, scale: 0.96, y: 14 };
      case 'clip':
        return { opacity: 0, y: 16 };
      case 'none':
      default:
        return { opacity: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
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

const DesktopParallaxLayer: React.FC<ParallaxLayerProps> = ({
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

/**
 * Scroll-linked parallax on desktop; zero-listener static wrapper on mobile/touch.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = (props) => {
  const isDesktop = useIsDesktop();
  if (!isDesktop) {
    return <div className={`relative ${props.className || ''}`}>{props.children}</div>;
  }
  return <DesktopParallaxLayer {...props} />;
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
      initial={{ opacity: 0, y: 20, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.48, delay, ease: EXPO_EASE }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface DesktopScrollBridgeProps {
  targetRef: React.RefObject<HTMLElement | null>;
  offset: [string, string];
  progress: MotionValue<number>;
}

/**
 * Attaches Framer Motion useScroll only when mounted on desktop viewports,
 * eliminating scroll listeners and MotionValue work on mobile touch devices.
 */
export const DesktopScrollBridge: React.FC<DesktopScrollBridgeProps> = ({
  targetRef,
  offset,
  progress,
}) => {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: offset as any,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    progress.set(latest);
  });

  return null;
};
