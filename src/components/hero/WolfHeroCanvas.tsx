'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  isGold: boolean;
  alpha: number;
}

export const WolfHeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let isVisible = true;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: width / 2,
      y: height / 2,
      radius: 170,
      radiusSq: 170 * 170,
      active: false,
    };

    const particles: Particle[] = [];

    const initParticles = () => {
      particles.length = 0;
      const particleCount = width < 768 ? 140 : 260;

      for (let i = 0; i < particleCount; i++) {
        const ox = Math.random() * width;
        const oy = Math.random() * height;
        const isGold = Math.random() < 0.22;
        particles.push({
          x: ox,
          y: oy,
          originX: ox,
          originY: oy,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 1.4 + 0.6,
          isGold,
          alpha: isGold ? 0.42 : Math.random() * 0.22 + 0.05,
        });
      }
    };

    initParticles();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY + window.scrollY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    let time = 0;

    const render = () => {
      if (!isVisible || document.hidden) {
        animationFrameId = 0;
        return;
      }

      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 768 ? 55 : 75;
      const maxDistSq = maxDist * maxDist;

      // Batch all wireframe edges into a single canvas path stroke
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = 'rgba(229, 184, 66, 0.09)';
      ctx.beginPath();
      for (let i = 0; i < particles.length; i += 2) {
        const pi = particles[i];
        const limit = Math.min(i + 14, particles.length);
        for (let j = i + 1; j < limit; j++) {
          const pj = particles[j];
          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          if (dx * dx + dy * dy < maxDistSq) {
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
          }
        }
      }
      ctx.stroke();

      // Update particle physics and batch-render by color group
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const floatX = Math.sin(time + p.originX) * 0.6;
        const floatY = Math.cos(time + p.originY) * 0.6;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouse.radiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / mouse.radius) * 5.5;
            p.vx -= (dx / dist) * force;
            p.vy -= (dy / dist) * force;
          }
        }

        p.vx = (p.vx + (p.originX + floatX - p.x) * 0.035) * 0.88;
        p.vy = (p.vy + (p.originY + floatY - p.y) * 0.035) * 0.88;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.isGold ? '#E5B842' : '#FFFFFF';
        ctx.globalAlpha = p.alpha;
        ctx.fillRect(p.x, p.y, p.size * 1.6, p.size * 1.6);
      }
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!animationFrameId && isVisible && !document.hidden) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // Pause animation loop automatically whenever hero scrolls offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const handleVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    startLoop();

    return () => {
      isVisible = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto z-0"
    />
  );
};
