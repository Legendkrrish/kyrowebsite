'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  const lastPosRef = useRef({ x: 0, y: 0 });
  const [velocity, setVelocity] = useState(0);

  useEffect(() => {
    // Detect touch device
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      const speed = Math.min(Math.sqrt(dx * dx + dy * dy), 40);
      setVelocity(speed);
      lastPosRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a, input, textarea, [data-cursor-interactive], [role="button"]');
      const customCursorEl = target.closest('[data-cursor-text]') as HTMLElement | null;

      if (customCursorEl) {
        setCursorText(customCursorEl.getAttribute('data-cursor-text') || '');
        setIsHovered(true);
      } else if (interactive) {
        setIsHovered(true);
        setCursorText('');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleElementHover, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleElementHover);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Precision center dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.6 : isHovered ? 0 : 1,
            opacity: isHovered ? 0 : 1,
          }}
          transition={{ duration: 0.15 }}
          className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#FFFFFF]"
        />
      </motion.div>

      {/* Smooth outer follower ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            width: cursorText ? 84 : isHovered ? 48 : 28,
            height: cursorText ? 84 : isHovered ? 48 : 28,
            scale: isClicking ? 0.85 : 1,
            borderColor: isHovered ? 'rgba(215, 25, 32, 0.7)' : 'rgba(255, 255, 255, 0.35)',
            backgroundColor: cursorText
              ? 'rgba(215, 25, 32, 0.2)'
              : isHovered
              ? 'rgba(255, 255, 255, 0.08)'
              : 'rgba(255, 255, 255, 0.02)',
            backdropFilter: isHovered ? 'blur(4px)' : 'none',
          }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 30,
          }}
          className="rounded-full border flex items-center justify-center text-center backdrop-blur-xs transition-colors overflow-hidden"
          style={{
            transform: `scaleX(${1 + velocity * 0.005}) scaleY(${1 - velocity * 0.003})`,
          }}
        >
          {cursorText && (
            <span className="text-[9px] font-mono uppercase tracking-widest text-white font-bold px-2 leading-tight">
              {cursorText}
            </span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
};
