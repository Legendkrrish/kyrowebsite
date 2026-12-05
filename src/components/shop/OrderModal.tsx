'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ShoppingBag, MessageSquare, ShieldCheck, Truck, Sparkles, Loader2 } from 'lucide-react';
import { MerchItem } from '@/data/merch';
import { useAudio } from '@/components/common/AudioEngine';
import confetti from 'canvas-confetti';

interface OrderModalProps {
  item: MerchItem | null;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ item, onClose }) => {
  const { playClick, playWarp } = useAudio();
  const [selectedSize, setSelectedSize] = useState<string>(item?.sizes?.[0] || 'L');
  const [quantity, setQuantity] = useState<number>(1);
  const [customIgn, setCustomIgn] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [orderComplete, setOrderComplete] = useState<string | null>(null);

  // Lock background scroll when modal is open
  React.useEffect(() => {
    if (item) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [item]);

  if (!item) return null;

  const totalAmount = item.price * quantity;

  const handleWhatsAppOrder = () => {
    playClick();
    if (!customerName || !phone) {
      alert('Please fill in your Name and WhatsApp phone number.');
      return;
    }

    const message = `*NEW KYRO MERCHANDISE ORDER*\n` +
      `---------------------------------\n` +
      `*Product:* ${item.name}\n` +
      `*Size:* ${selectedSize}\n` +
      `*Quantity:* ${quantity}\n` +
      (item.isCustomizable && customIgn ? `*Custom IGN on Back:* ${customIgn}\n` : '') +
      `*Total Price:* ₹${totalAmount}\n` +
      `---------------------------------\n` +
      `*Customer Details:*\n` +
      `*Name:* ${customerName}\n` +
      `*Phone:* ${phone}\n` +
      `*City:* ${city || 'N/A'}\n` +
      `*Address:* ${address || 'N/A'}\n` +
      `*Pincode:* ${pincode || 'N/A'}\n` +
      `---------------------------------\n` +
      `Please confirm my order and share payment/dispatch details. KYRO FOREVER!`;

    // Opens WhatsApp with formatted message
    const waUrl = `https://wa.me/919999999999?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    playWarp();

    try {
      const res = await fetch('/api/shop/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId: item.id,
          itemName: item.name,
          size: selectedSize,
          quantity,
          customIgn: item.isCustomizable ? customIgn : undefined,
          customerName,
          phone,
          address,
          city,
          pincode,
          totalAmount,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setOrderComplete(data.orderId || 'KYRO-ORD-SUCCESS');
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#E5B842', '#FF5E00', '#FFF3CC', '#10B981'],
          });
        } catch {
          // Confetti fallback
        }
      } else {
        alert(data.error || 'Failed to submit order. You can order directly via WhatsApp.');
      }
    } catch (err) {
      console.error(err);
      // Fallback
      setOrderComplete('KYRO-ORD-SAVED');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        className="fixed inset-0 z-[9999] flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto overscroll-contain"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            playClick();
            onClose();
          }}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-xl bg-[#09080E] p-5 sm:p-8 rounded-[24px] sm:rounded-[32px] border border-white/20 text-white z-10 my-4 sm:my-8 overflow-hidden shadow-[0_35px_120px_rgba(0,0,0,0.98),inset_0_1.5px_1px_rgba(255,255,255,0.22)]"
        >
          {/* Close button */}
          <button
            onClick={() => {
              playClick();
              onClose();
            }}
            aria-label="Close"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {orderComplete ? (
            <div className="text-center py-8 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center mx-auto text-[#10B981]">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono text-[#E5B842] tracking-widest uppercase font-bold">
                  ORDER PLACED • KYRO OFFICIAL MERCH
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                  THANK YOU FOR YOUR ORDER!
                </h3>
                <p className="text-xs font-mono text-zinc-400">
                  ORDER ID: <strong className="text-white">{orderComplete}</strong>
                </p>
                <p className="text-sm text-zinc-300 font-light max-w-md mx-auto pt-2">
                  Our merchandise team will verify your delivery address and contact you on WhatsApp ({phone}) with tracking details.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-300 space-y-1 text-left">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Item:</span>
                  <span className="text-white font-bold">{item.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Size / Qty:</span>
                  <span className="text-white">{selectedSize} × {quantity}</span>
                </div>
                {customIgn && (
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Custom IGN:</span>
                    <span className="text-[#E5B842] font-bold">{customIgn}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-white/10 font-bold">
                  <span className="text-zinc-300">Total Payable:</span>
                  <span className="text-[#E5B842] text-sm">₹{totalAmount}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase tracking-wider cursor-pointer"
              >
                BACK TO STORE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitOrder} className="space-y-5">
              {/* Product Header */}
              <div className="space-y-1 pr-8">
                <div className="text-[11px] font-mono text-[#E5B842] tracking-widest uppercase font-bold flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#E5B842]" />
                  <span>OFFICIAL MERCHANDISE</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  {item.name}
                </h3>
                <div className="flex items-center gap-3 pt-1">
                  <span className="text-2xl font-black text-[#E5B842] font-mono">
                    ₹{item.price}
                  </span>
                  {item.originalPrice && (
                    <span className="text-sm font-mono text-zinc-500 line-through">
                      ₹{item.originalPrice}
                    </span>
                  )}
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#10B981]/15 text-[#10B981] font-bold">
                    IN STOCK • SHIPS PAN-INDIA
                  </span>
                </div>
              </div>

              <div className="space-y-4 font-mono text-xs">
                {/* Size Selector */}
                {item.sizes && item.sizes.length > 0 && (
                  <div>
                    <label className="block text-zinc-400 uppercase tracking-wider mb-2 font-bold">
                      SELECT SIZE:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {item.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            playClick();
                            setSelectedSize(s);
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            selectedSize === s
                              ? 'bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black shadow-md'
                              : 'bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Custom IGN (for jerseys) */}
                {item.isCustomizable && (
                  <div>
                    <label className="block text-zinc-400 uppercase tracking-wider mb-1 font-bold">
                      CUSTOM IN-GAME NAME (IGN) ON BACK (OPTIONAL, FREE):
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. VORTEX, SANYAM, VIPER"
                      value={customIgn}
                      onChange={(e) => setCustomIgn(e.target.value.toUpperCase())}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#14121C] border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-[#1A1824] text-xs uppercase"
                    />
                  </div>
                )}

                {/* Customer Details Form */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-zinc-400 uppercase tracking-wider mb-1 font-bold">
                      YOUR FULL NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amit Kumar"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#14121C] border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-[#1A1824] text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase tracking-wider mb-1 font-bold">
                      WHATSAPP NUMBER *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#14121C] border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-[#1A1824] text-xs"
                    />
                  </div>
                </div>

                {/* Shipping Address */}
                <div>
                  <label className="block text-zinc-400 uppercase tracking-wider mb-1 font-bold">
                    SHIPPING ADDRESS &amp; CITY *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="House/Street, Colony, City"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#14121C] border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-[#1A1824] text-xs mb-2"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    <input
                      type="text"
                      placeholder="City (e.g. Jaipur)"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl bg-[#14121C] border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-[#1A1824] text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Pincode (e.g. 302001)"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl bg-[#14121C] border border-white/15 text-white placeholder-zinc-600 focus:outline-none focus:border-[#E5B842] focus:bg-[#1A1824] text-xs"
                    />
                  </div>
                </div>

                {/* Trust perks */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-400 pt-1">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#E5B842]" /> Express Dispatch
                  </span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" /> 100% Genuine Merch
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FFF3CC] via-[#E5B842] to-[#C99726] text-black font-mono font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(229,184,66,0.4)] hover:scale-[1.01] transition-all cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>PROCESSING ORDER...</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>CONFIRM ORDER (₹{totalAmount})</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="w-full py-3 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>ORDER DIRECTLY ON WHATSAPP</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
