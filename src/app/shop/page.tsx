'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Check, ArrowRight, Clock, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { MerchItem, MERCH_ITEMS } from '@/data/merch';
import { ShopSettings } from '@/lib/storage';
import { cachedFetch } from '@/lib/clientCache';
import { ScrollReveal, HorizonCard } from '@/components/common/ScrollReveal';

export default function ShopPage() {
  const [settings, setSettings] = useState<ShopSettings>({
    storeStatus: 'COMING_SOON',
    dropName: 'DROP 01',
    dropSubtitle: 'APPAREL & PRO GEAR',
    whatsappMerchDesk: '919876543210',
    supportEmail: 'kyroesports.gg@gmail.com',
    upiId: 'kyroesports@upi',
    currency: 'INR',
    freeShippingAbove: 1999,
    shippingCharge: 99,
    bannerAnnouncement: 'DROP 01 APPAREL & TOURNAMENT GEAR LAUNCHING SOON',
  });
  const [products, setProducts] = useState<MerchItem[]>(MERCH_ITEMS);

  useEffect(() => {
    cachedFetch<ShopSettings>('/api/shop/settings')
      .then((data) => {
        if (data && typeof data === 'object') setSettings(data);
      })
      .catch(() => {});

    cachedFetch<MerchItem[]>('/api/shop/products')
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
      })
      .catch(() => {});
  }, []);

  const cleanPhone = (settings.whatsappMerchDesk || '919876543210').replace(/\D/g, '');
  const isLive = settings.storeStatus === 'LIVE';

  return (
    <div className="pt-24 sm:pt-32 pb-20 sm:pb-28 min-h-screen bg-[#050505] relative overflow-x-clip">
      {/* Pure white ambient specular lighting */}
      <div className="absolute top-40 left-10 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(255,255,255,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-14">

        {/* HERO SECTION */}
        <ScrollReveal direction="clip" className="text-center space-y-4 sm:space-y-5 max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-[0.92]">
            {settings.dropName} <br />
            <span className="silver-gradient-text">
              {isLive ? 'NOW LIVE.' : 'COMING SOON.'}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
            {isLive
              ? 'Official KYRO tournament jerseys, heavyweight streetwear hoodies, and precision gear are now open for direct orders with fast dispatch across India.'
              : 'Official KYRO tournament jerseys, heavyweight streetwear hoodies, and precision gear are currently in production. Pre-register to receive early-access notifications before public launch.'}
          </p>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                `Hi KYRO Team! Please notify me when ${settings.dropName} merchandise launches 🔥`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-zinc-200 text-black font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_35px_rgba(255,255,255,0.4)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>{isLive ? 'ORDER VIA WHATSAPP DESK' : 'NOTIFY ME ON WHATSAPP'}</span>
            </a>

            <Link
              href="/contact"
              prefetch={true}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-white font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer text-center backdrop-blur-md"
            >
              CUSTOM SQUAD ORDERS
            </Link>
          </div>
        </ScrollReveal>

        {/* ─── LIVE PRODUCTS GRID (WHEN STORE IS LIVE) ─── */}
        {isLive ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-2xl font-black uppercase text-white tracking-tight">
                OFFICIAL STORE CATALOG ({products.length})
              </h2>
              <span className="text-xs font-mono text-zinc-400">DIRECT DISPATCH</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((item, idx) => {
                const itemWaLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                  `Hi KYRO Store! I want to order the "${item.name}" (₹${item.price}). Please share payment details and sizing.`
                )}`;

                return (
                  <HorizonCard
                    key={item.id}
                    delay={idx * 0.08}
                    glintClassName="via-white/60"
                    className="h-full"
                  >
                    <div className="p-7 rounded-[32px] glass-card border-white/15 bg-gradient-to-br from-white/[0.07] via-white/[0.02] to-[#0d0d12]/90 h-full flex flex-col justify-between space-y-6 transition-transform duration-300 hover:-translate-y-1.5">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-widest">
                          {item.category}
                        </span>
                        {item.tag && (
                          <span className="text-[9px] font-mono text-white bg-white/10 px-2 py-0.5 rounded border border-white/15 uppercase font-bold">
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">
                          {item.name}
                        </h3>
                        <p className="text-xs text-zinc-300 font-light mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-baseline gap-2 font-mono">
                        <span className="text-2xl font-black text-white">₹{item.price}</span>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="text-xs text-zinc-500 line-through">
                            ₹{item.originalPrice}
                          </span>
                        )}
                      </div>

                      {item.sizes && item.sizes.length > 0 && (
                        <div className="text-[11px] font-mono text-zinc-400">
                          SIZES: <span className="text-white">{item.sizes.join(', ')}</span>
                        </div>
                      )}

                      {item.isCustomizable && (
                        <div className="text-[11px] font-mono text-amber-300 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>FREE CUSTOM IGN ON BACK</span>
                        </div>
                      )}
                    </div>

                    <a
                      href={itemWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                    >
                      <ShoppingBag className="w-4 h-4 text-black" />
                      <span>ORDER VIA WHATSAPP</span>
                    </a>
                    </div>
                  </HorizonCard>
                );
              })}
            </div>
          </div>
        ) : (
          /* ─── COMING SOON TEASER MANIFEST ─── */
          <HorizonCard glintClassName="via-white/60">
            <div
              className="p-8 sm:p-12 rounded-[32px] relative overflow-hidden"
              style={{
                background:
                  'linear-gradient(145deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 50%, rgba(14, 14, 18, 0.9) 100%)',
                backdropFilter: 'blur(24px) saturate(180%)',
                WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                boxShadow:
                  '0 30px 80px -15px rgba(0,0,0,0.95), inset 0 2px 1.5px 0 rgba(255,255,255,0.45), inset 0 -1.5px 1.5px 0 rgba(0,0,0,0.7)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Left: KYRO Crest Emblem Visual */}
                <div className="md:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl bg-white/[0.04] border border-white/15 text-center space-y-4 backdrop-blur-md">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <Image
                      src="/images/kyro-logo.png"
                      alt="KYRO Merch"
                      width={140}
                      height={140}
                      unoptimized
                      className="object-contain filter drop-shadow-[0_0_35px_rgba(255,255,255,0.3)] opacity-95"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-mono font-bold text-white tracking-widest uppercase">
                      KYRO APPAREL LAB
                    </div>
                    <div className="text-[10px] font-mono text-zinc-300 flex items-center justify-center gap-1.5">
                      <Clock className="w-3 h-3 text-white" />
                      STATUS: IN PRODUCTION
                    </div>
                  </div>
                </div>

                {/* Right: What's coming in Drop 01 */}
                <div className="md:col-span-7 space-y-5">
                  <div>
                    <div className="text-[10px] font-mono text-white/80 tracking-widest uppercase font-bold">
                      WHAT TO EXPECT
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight mt-1">
                      {settings.dropName} LINEUP
                    </h3>
                  </div>

                  <ul className="space-y-3 font-mono text-xs text-zinc-200">
                    {products.slice(0, 5).map((item, idx) => (
                      <ScrollReveal key={item.id} delay={idx * 0.06}>
                        <li
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/25 transition-colors"
                        >
                          <div className="w-4 h-4 rounded-full bg-white text-black flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                            <Check className="w-3 h-3 text-black stroke-[3]" />
                          </div>
                          <div>
                            <div className="font-bold text-white">{item.name}</div>
                            <div className="text-[11px] text-zinc-400 font-light mt-0.5">
                              {item.description}
                            </div>
                          </div>
                        </li>
                      </ScrollReveal>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </HorizonCard>
        )}

      </div>
    </div>
  );
}
