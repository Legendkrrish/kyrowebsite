'use client';

import React, { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Sparkles, ShoppingBag, ChevronDown } from 'lucide-react';
import { MERCH_ITEMS } from '@/data/merch';
import { useAudio } from '@/components/common/AudioEngine';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: Props) {
  const { id } = use(params);
  const item = MERCH_ITEMS.find((m) => m.id === id);
  if (!item) notFound();

  const { playClick } = useAudio();
  const [selectedSize, setSelectedSize] = useState<string>(item.sizes?.[0] || '');
  const [ign, setIgn] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleRazorpay = async () => {
    if (!name || !phone) { setError('Please fill in your name and phone.'); return; }
    if (item.sizes && !selectedSize) { setError('Please select a size.'); return; }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/shop/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId: item.id,
          itemName: item.name,
          price: item.price,
          size: selectedSize,
          ign,
          customerName: name,
          phone,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.orderId) {
        // Fallback to WhatsApp if Razorpay not configured
        if (data.whatsapp) {
          window.open(data.whatsapp, '_blank');
          setSuccess(true);
        } else {
          setError(data.error || 'Something went wrong. Try again.');
        }
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: 'KYRO ESPORTS',
        description: item.name,
        order_id: data.orderId,
        prefill: { name, contact: phone },
        theme: { color: '#E5B842' },
        handler: async (response: Record<string, string>) => {
          const verifyRes = await fetch('/api/shop/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...response, itemId: item.id, size: selectedSize, ign, customerName: name, phone }),
          });
          if (verifyRes.ok) {
            setSuccess(true);
          } else {
            setError('Payment verification failed. Contact us on Instagram.');
          }
          setLoading(false);
        },
      });
      rzp.open();
    } catch {
      setError('Could not connect. Try WhatsApp ordering below.');
    } finally {
      setLoading(false);
    }
  };

  const whatsappOrder = () => {
    const msg = `Hi KYRO Team!\n\nI want to order:\n• *${item.name}*\n• Size: ${selectedSize || 'N/A'}\n• IGN: ${ign || 'N/A'}\n• Name: ${name}\n• Phone: ${phone}\n\nPlease confirm availability & payment link. KYRO FOREVER 🔥`;
    window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (success) {
    return (
      <div className="pt-32 pb-28 min-h-screen bg-[#060403] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6 max-w-md mx-auto px-6"
        >
          <div className="w-20 h-20 rounded-full bg-[#E5B842]/10 border border-[#E5B842]/30 flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-[#E5B842]" />
          </div>
          <h2 className="text-3xl font-black text-white uppercase">ORDER PLACED!</h2>
          <p className="text-zinc-400 text-sm">Our team will confirm your order within 24 hours. KYRO FOREVER.</p>
          <Link href="/shop">
            <button className="px-8 py-3 rounded-full border border-white/10 bg-white/5 text-white text-xs font-mono uppercase tracking-wider hover:bg-white/10 transition-all cursor-pointer">
              ← BACK TO STORE
            </button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 min-h-screen bg-[#060403] relative overflow-x-clip">
      <div className="absolute top-20 left-0 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(229,184,66,0.04)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(229,184,66,0.035)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back link */}
        <Link href="/shop" className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-white transition-colors mb-6 sm:mb-10 group cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          BACK TO STORE
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

          {/* LEFT — Product visual */}
          <div className="space-y-4 sm:space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative w-full aspect-[4/3] sm:aspect-square rounded-[24px] sm:rounded-[32px] flex items-center justify-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(10,8,6,0.9) 100%)',
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                boxShadow: '0 30px 80px -15px rgba(0,0,0,0.95), inset 0 1.5px 1px 0 rgba(255,255,255,0.28)',
              }}
            >
              <Image
                src="/images/kyro-logo.png"
                alt={item.name}
                width={220}
                height={220}
                unoptimized
                className="w-36 h-36 sm:w-[220px] sm:h-[220px] object-contain filter drop-shadow-[0_0_40px_rgba(229,184,66,0.3)] opacity-85"
              />
              {item.isCustomizable && (
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 py-2 px-3.5 sm:py-2.5 sm:px-4 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E5B842] shrink-0" />
                  <span className="text-[10px] sm:text-[11px] font-mono text-zinc-300 truncate">FREE CUSTOM IGN PRINTED ON BACK</span>
                </div>
              )}
            </motion.div>

            {/* Quick info row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { label: 'CATEGORY', val: item.category },
                { label: 'EST. PRICE', val: `₹${item.price}` },
                { label: 'AVAILABILITY', val: 'DROP 01 SOON' },
              ].map((info) => (
                <div key={info.label} className="p-2.5 sm:p-3 rounded-2xl text-center min-w-0"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-wider sm:tracking-widest truncate">{info.label}</div>
                  <div className="text-[11px] sm:text-xs font-mono font-bold text-white mt-0.5 truncate">{info.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Order form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-7"
          >
            {/* Tag + name */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#E5B842]/15 border border-[#E5B842]/30 text-[10px] font-mono text-[#E5B842] font-black tracking-widest uppercase">
                  DROP 01 • COMING SOON
                </span>
                <span className="text-[10px] font-mono text-zinc-500">IN PRODUCTION</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight leading-tight mt-1">
                {item.name}
              </h1>
              <div className="flex items-baseline gap-3 mt-2">
                <span className="text-3xl font-black text-[#E5B842] font-mono">₹{item.price}</span>
                {item.originalPrice && (
                  <>
                    <span className="text-sm font-mono text-zinc-600 line-through">₹{item.originalPrice}</span>
                    <span className="text-xs font-mono text-emerald-500 font-bold">SAVE ₹{item.originalPrice - item.price}</span>
                  </>
                )}
              </div>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>

            {/* Features */}
            <ul className="space-y-2">
              {item.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <Check className="w-4 h-4 text-[#E5B842] shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="border-t border-white/[0.07]" />

            {/* Size selector */}
            {item.sizes && item.sizes.length > 0 && (
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">SELECT SIZE</label>
                <div className="flex flex-wrap gap-2">
                  {item.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => { playClick(); setSelectedSize(s); }}
                      className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wide transition-all cursor-pointer ${
                        selectedSize === s
                          ? 'bg-[#E5B842] text-black shadow-[0_0_16px_rgba(229,184,66,0.35)]'
                          : 'bg-white/[0.04] border border-white/[0.1] text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Custom IGN */}
            {item.isCustomizable && (
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">CUSTOM IGN (OPTIONAL)</label>
                <input
                  type="text"
                  value={ign}
                  onChange={(e) => setIgn(e.target.value)}
                  placeholder="Your in-game name to print on jersey"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#E5B842]/40 transition-colors"
                />
              </div>
            )}

            {/* Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">YOUR NAME</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#E5B842]/40 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">PHONE</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXXXXXXX"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#E5B842]/40 transition-colors"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 font-mono">{error}</p>
            )}

            {/* Pay / Notify buttons */}
            <div className="space-y-3">
              <button
                onClick={whatsappOrder}
                className="w-full px-4 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 text-center shadow-[0_0_24px_rgba(229,184,66,0.35)] hover:scale-[1.02] transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>PRE-REGISTER / NOTIFY ME (WHATSAPP)</span>
              </button>

              <button
                onClick={handleRazorpay}
                disabled={loading}
                className="w-full px-4 py-3.5 rounded-full border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 text-center transition-all cursor-pointer disabled:opacity-60"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>{loading ? 'PROCESSING...' : 'PRE-ORDER NOW — ₹' + item.price}</span>
              </button>
            </div>

            <p className="text-[10px] font-mono text-zinc-600 text-center">
              Drop 01 Official Merchandise · Early Access · Pan-India Dispatch
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
