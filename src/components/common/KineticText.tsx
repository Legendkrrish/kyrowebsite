'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
  type?: 'words' | 'chars' | 'lines';
  stagger?: number;
  highlightWords?: string[];
  highlightClass?: string;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  className = '',
  delay = 0,
  highlightWords = [],
  highlightClass = 'crimson-gradient-text',
}) => {
  const words = text.split(' ');
  const highlightSet = highlightWords.map((hw) => hw.toLowerCase());

  // Single IntersectionObserver + compositor transform/opacity reveal instead of per-word observers
  return (
    <motion.span
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex flex-wrap gap-x-[0.3em] gap-y-[0.1em] ${className}`}
    >
      {words.map((word, index) => {
        const lower = word.toLowerCase();
        const isHighlight = highlightSet.some((hw) => lower.includes(hw));

        return (
          <span key={index} className={isHighlight ? highlightClass : undefined}>
            {word}
          </span>
        );
      })}
    </motion.span>
  );
};
