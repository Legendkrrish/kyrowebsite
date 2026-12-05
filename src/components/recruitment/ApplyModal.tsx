'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Send,
  Sparkles,
  ArrowLeft,
  Shield,
  Clock,
  Video,
  Gamepad2,
  Check,
} from 'lucide-react';
import { useAudio } from '../common/AudioEngine';
import confetti from 'canvas-confetti';

interface ApplyModalProps {
  isOpen: boolean;
  type: 'PLAYER' | 'CREATOR';
  onClose: () => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({ isOpen, type, onClose }) => {
  const { playClick, playWarp } = useAudio();
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appId, setAppId] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    handleOrIgn: '',
    divisionOrCategory: type === 'PLAYER' ? 'KYRO BGMI' : 'YOUTUBE',
    role: type === 'PLAYER' ? 'ASSAULT LEAD' : 'YOUTUBE CREATOR',
    rankOrStats: '',
    device: '',
    portfolioOrVod: '',
    experience: '',
    motivation: '',
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Update default division when type changes
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      divisionOrCategory: type === 'PLAYER' ? 'KYRO BGMI' : 'YOUTUBE',
      role: type === 'PLAYER' ? 'ASSAULT LEAD' : 'YOUTUBE CREATOR',
    }));
  }, [type]);

  // Lock background scroll and set full-screen class on body so Navbar hides automatically
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('kyro-fullscreen-modal-open');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('kyro-fullscreen-modal-open');
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('kyro-fullscreen-modal-open');
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.handleOrIgn) return;

    playWarp();
    setIsSubmitting(true);

    const generatedId = `KYRO-APP-${Date.now().toString().slice(-6)}`;
    setAppId(generatedId);

    try {
      await fetch('/api/recruit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          type,
          applicationId: generatedId,
        }),
      });

      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.5 },
        colors: ['#FFF3CC', '#E5B842', '#C99726', '#FFFFFF'],
      });

      setSubmitted(true);
    } catch (err) {
      console.error('Failed to submit application', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  const modalContent = (
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        className="fixed inset-0 z-[99999] bg-[#050508] text-white overflow-y-auto overscroll-contain"
      >
        <div className="min-h-full flex flex-col pb-20">
          {/* Ambient background lighting */}
          <div className="absolute top-20 right-10 w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(229,184,66,0.045)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-10 left-10 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,255,255,0.025)_0%,transparent_70%)] pointer-events-none" />

        {/* ─── STICKY TOP ACTION HEADER ─── */}
        <div className="sticky top-0 z-40 bg-[#09080E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">BACK TO RECRUITMENT</span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#E5B842] animate-pulse shrink-0" />
                <span className="text-[9px] sm:text-[10px] font-mono text-[#E5B842] font-black uppercase tracking-wider sm:tracking-widest truncate">
                  SCOUTING PIPELINE • 2026
                </span>
              </div>
              <h2 className="text-sm sm:text-xl font-black uppercase tracking-tight text-white mt-0.5 truncate">
                {type === 'PLAYER' ? 'APPLY AS PRO ATHLETE' : 'APPLY AS CREATOR'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => {
                playClick();
                onClose();
              }}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
            >
              CANCEL
            </button>
            {!submitted && (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-[11px] sm:text-xs uppercase flex items-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(229,184,66,0.35)] hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isSubmitting ? 'TRANSMITTING...' : 'SUBMIT DOSSIER'}</span>
                <span className="sm:hidden">{isSubmitting ? '...' : 'SUBMIT'}</span>
              </button>
            )}
          </div>
        </div>

        {/* ─── FULL-SCREEN APPLICATION FORM ─── */}
        <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-10 relative z-10 space-y-6 sm:space-y-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Form Intro Banner */}
              <div className="p-6 rounded-[28px] glass-card border-white/10 bg-white/[0.02] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#E5B842] font-bold uppercase tracking-wider">
                    {type === 'PLAYER' ? 'PRO CIRCUIT CANDIDATE DOSSIER' : 'CREATOR NETWORK DOSSIER'}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                    CONFIDENTIAL TALENT APPLICATION
                  </h3>
                  <p className="text-xs text-zinc-400 font-light max-w-2xl leading-relaxed">
                    Please provide accurate competitive credentials, tournament history, and contact numbers. Our management conducts VOD analysis and schedules private Discord scrims within 48 to 72 hours.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-right shrink-0 font-mono text-xs hidden md:block">
                  <div className="text-[10px] text-zinc-400">HQ LOCATION</div>
                  <div className="text-white font-bold">JAIPUR, RJ</div>
                  <div className="text-[10px] text-emerald-400 mt-1">TRIALS ACTIVE</div>
                </div>
              </div>

              {/* 2-Column Responsive Dossier Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* ─── LEFT COLUMN: IDENTITY & CONTACT ─── */}
                <div className="p-5 sm:p-7 rounded-[24px] sm:rounded-[32px] glass-card border-white/15 bg-[#09080E]/90 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <span className="w-2 h-2 rounded-full bg-[#E5B842]" />
                    <span className="text-xs font-mono text-white uppercase tracking-wider font-bold">
                      SECTION 01: IDENTITY &amp; CONTACT
                    </span>
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    {/* Full Real Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                        FULL LEGAL NAME *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aryan Rathore"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="athlete@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all"
                      />
                    </div>

                    {/* Phone / WhatsApp */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                        PHONE / WHATSAPP NUMBER *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all"
                      />
                    </div>

                    {/* IGN / Handle */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                          {type === 'PLAYER' ? 'IN-GAME NAME (IGN) *' : 'PRIMARY HANDLE *'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={type === 'PLAYER' ? 'e.g. KYRO_VALKYRIE' : '@yourchannel'}
                          value={formData.handleOrIgn}
                          onChange={(e) => setFormData({ ...formData, handleOrIgn: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                          {type === 'PLAYER' ? 'TARGET DIVISION *' : 'PRIMARY PLATFORM *'}
                        </label>
                        <select
                          value={formData.divisionOrCategory}
                          onChange={(e) => setFormData({ ...formData, divisionOrCategory: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#0e0d14] border border-white/15 text-white focus:outline-none focus:border-[#E5B842] transition-all cursor-pointer"
                        >
                          {type === 'PLAYER' ? (
                            <>
                              <option value="KYRO BGMI">KYRO BGMI (BATTLEGROUNDS MOBILE INDIA)</option>
                              <option value="KYRO FREE FIRE">KYRO FREE FIRE (FREE FIRE MAX)</option>
                            </>
                          ) : (
                            <>
                              <option value="YOUTUBE">YOUTUBE GAMING CREATOR</option>
                              <option value="INSTAGRAM">INSTAGRAM / REELS CREATOR</option>
                              <option value="STREAMING">LIVE STREAMER</option>
                              <option value="KYRO SMP">MINECRAFT / SMP CREATOR</option>
                            </>
                          )}
                        </select>
                      </div>
                    </div>

                    {/* Tactical Role */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                        {type === 'PLAYER' ? 'TACTICAL COMBAT ROLE' : 'CREATIVE NICHE / ROLE'}
                      </label>
                      <input
                        type="text"
                        placeholder={type === 'PLAYER' ? 'e.g. IGL / ASSAULT / RUSHER / SNIPER' : 'e.g. Daily Gameplay, Highlights, Live Streams'}
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* ─── RIGHT COLUMN: TELEMETRY, VOD & EXPERIENCE ─── */}
                <div className="p-5 sm:p-7 rounded-[24px] sm:rounded-[32px] glass-card border-white/15 bg-[#09090E]/90 space-y-5">
                  <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                    <span className="w-2 h-2 rounded-full bg-[#E5B842]" />
                    <span className="text-xs font-mono text-white uppercase tracking-wider font-bold">
                      SECTION 02: TELEMETRY &amp; PROOF OF SKILL
                    </span>
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    {/* VOD / Portfolio Link */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                        VOD / HIGHLIGHT REEL / PORTFOLIO URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://youtube.com/watch?v=... or Google Drive link"
                        value={formData.portfolioOrVod}
                        onChange={(e) => setFormData({ ...formData, portfolioOrVod: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all"
                      />
                    </div>

                    {/* Rank / KD & Hardware */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                          {type === 'PLAYER' ? 'CURRENT RANK & SCRIM K/D' : 'TOTAL REACH / SUBS'}
                        </label>
                        <input
                          type="text"
                          placeholder={type === 'PLAYER' ? 'e.g. Ace Dominator • 5.2 K/D' : 'e.g. 50K Subs • 2M Monthly Views'}
                          value={formData.rankOrStats}
                          onChange={(e) => setFormData({ ...formData, rankOrStats: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                          {type === 'PLAYER' ? 'GAMING DEVICE & FPS' : 'EDITING SOFTWARE / HARDWARE'}
                        </label>
                        <input
                          type="text"
                          placeholder={type === 'PLAYER' ? 'e.g. iPhone 15 Pro Max (90/120 FPS)' : 'e.g. Premiere Pro • 4K OBS Setup'}
                          value={formData.device}
                          onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all"
                        />
                      </div>
                    </div>

                    {/* Tournament History / Experience */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                        TOURNAMENT PLACEMENTS / SCRIM EXPERIENCE
                      </label>
                      <textarea
                        rows={3}
                        placeholder="List tournaments played (BGIS, BMPS, FFWS, Scrim tier), past organizations, or match achievements..."
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all resize-none"
                      />
                    </div>

                    {/* Why KYRO */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                        WHY DO YOU WANT TO JOIN KYRO ESPORTS?
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Tell us what drives your hunger and why you want to represent the Pack..."
                        value={formData.motivation}
                        onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-white/[0.08] transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ─── BOTTOM ACTION BAR ─── */}
              <div className="p-6 rounded-[28px] glass-card border-white/10 bg-[#09080E]/90 flex flex-col sm:flex-row items-center justify-between gap-5">
                <div className="text-xs font-mono text-zinc-400 text-center sm:text-left">
                  <div className="text-white font-bold flex items-center justify-center sm:justify-start gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-[#E5B842]" />
                    <span>CONFIDENTIAL &amp; REVIEWED WITHIN 48-72 HOURS</span>
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">
                    Selected candidates will be invited to private Discord trials &amp; management interview.
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      onClose();
                    }}
                    className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs uppercase cursor-pointer"
                  >
                    DISCARD
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_30px_rgba(229,184,66,0.4)] hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 text-black stroke-[3]" />
                    <span>{isSubmitting ? 'TRANSMITTING DOSSIER...' : 'SUBMIT APPLICATION DOSSIER'}</span>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* ─── SUBMISSION CONFIRMATION ─── */
            <div className="max-w-2xl mx-auto py-16 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400 font-bold uppercase">
                  <span>APPLICATION RECORD #{appId}</span>
                </div>

                <h3 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
                  APPLICATION CONFIRMED
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed max-w-lg mx-auto">
                  Your competitive dossier for <strong className="text-white">{formData.name}</strong> ({formData.divisionOrCategory}) has been received and logged in our scouting registry.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 max-w-md mx-auto font-mono text-xs text-left space-y-2">
                <div className="text-[10px] text-zinc-400 uppercase font-bold">NEXT EVALUATION STEPS:</div>
                <div className="text-zinc-300 flex items-start gap-2">
                  <span className="text-[#E5B842] font-bold">1.</span>
                  <span>VOD and match telemetry analysis by scouting directors.</span>
                </div>
                <div className="text-zinc-300 flex items-start gap-2">
                  <span className="text-[#E5B842] font-bold">2.</span>
                  <span>Invitation to private Discord scrims for live communication test.</span>
                </div>
                <div className="text-zinc-300 flex items-start gap-2">
                  <span className="text-[#E5B842] font-bold">3.</span>
                  <span>Direct phone / WhatsApp dispatch for Jaipur bootcamp residency.</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-8 py-4 rounded-full bg-white hover:bg-zinc-200 text-black font-mono font-black text-xs uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(255,255,255,0.3)] cursor-pointer"
                >
                  RETURN TO PORTAL
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};
