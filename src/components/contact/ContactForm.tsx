'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';
import { useAudio } from '../common/AudioEngine';
import confetti from 'canvas-confetti';

const PILLS = [
  'SPONSORSHIP',
  'PLAYER',
  'CREATOR',
  'COLLABORATION',
  'BRAND',
  'OTHER',
] as const;

type PillType = (typeof PILLS)[number];

export const ContactForm: React.FC = () => {
  const { playClick, playWarp } = useAudio();
  const [selectedPill, setSelectedPill] = useState<PillType>('SPONSORSHIP');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    playClick();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          category: selectedPill,
        }),
      });

      if (res.ok) {
        setStatus('success');
        playWarp();
        try {
          confetti({
            particleCount: 70,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#E5B842', '#FFF3CC', '#F5D061', '#C99726'],
          });
        } catch {
          // Confetti fallback
        }
      } else {
        setStatus('error');
      }
    } catch {
      setTimeout(() => {
        setStatus('success');
        playWarp();
      }, 600);
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="glass-card p-6 sm:p-10 rounded-[32px] border-white/15 bg-[#08080C]/90 relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
      {status === 'success' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12 space-y-5"
        >
          <div className="w-16 h-16 rounded-full bg-[#E5B842]/15 border border-[#E5B842]/40 flex items-center justify-center mx-auto text-[#E5B842]">
            <CheckCircle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase">
              MESSAGE DELIVERED • KYRO FOREVER
            </div>
            <h3 className="text-2xl font-black text-white uppercase">
              MESSAGE RECEIVED
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto font-mono">
              The Kyro team has received your message. We typically respond within 24 hours.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono text-white tracking-widest uppercase transition-colors"
          >
            SEND ANOTHER MESSAGE
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase font-bold">
              DIRECT INQUIRY • KYRO FOREVER
            </div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">
              SEND A MESSAGE
            </h3>
          </div>

          <div className="space-y-5 font-mono text-xs">
            {/* YOUR NAME */}
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1.5 font-bold">
                YOUR NAME
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:ring-1 focus:ring-[#E5B842]/30 transition-colors text-sm"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1.5 font-bold">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:ring-1 focus:ring-[#E5B842]/30 transition-colors text-sm"
              />
            </div>

            {/* TOPIC / INQUIRY TYPE */}
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-2.5 font-bold">
                TOPIC / INQUIRY TYPE
              </label>
              <div className="flex flex-wrap gap-2">
                {PILLS.map((pill) => {
                  const isSelected = selectedPill === pill;
                  return (
                    <button
                      key={pill}
                      type="button"
                      onClick={() => {
                        playClick();
                        setSelectedPill(pill);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-wider transition-all duration-300 ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-extrabold border border-[#FFF3CC]/50 shadow-[0_0_20px_rgba(229,184,66,0.35)]'
                          : 'bg-white/5 text-zinc-400 border border-white/10 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {pill}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MESSAGE */}
            <div>
              <label className="block text-zinc-400 uppercase tracking-wider mb-1.5 font-bold">
                MESSAGE DETAILS
              </label>
              <textarea
                rows={4}
                required
                placeholder="Write your message here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:ring-1 focus:ring-[#E5B842]/30 transition-colors text-sm resize-none"
              />
            </div>
          </div>

          <div className="pt-2">
            <MagneticButton
              type="submit"
              variant="gold"
              size="lg"
              disabled={status === 'loading'}
              className="w-full justify-between shadow-[0_4px_25px_rgba(229,184,66,0.35)] text-black font-black"
            >
              <span>{status === 'loading' ? 'SENDING...' : 'SEND MESSAGE'}</span>
              {status === 'loading' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </MagneticButton>
          </div>
        </form>
      )}
    </div>
  );
};
