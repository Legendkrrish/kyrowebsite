'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Package,
  Truck,
  Settings,
  DollarSign,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  ExternalLink,
  Lock,
  RefreshCw,
  MessageCircle,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Shield,
  Eye,
  Sliders,
} from 'lucide-react';
import { MerchItem } from '@/data/merch';
import { ShopOrder, ShopSettings } from '@/lib/storage';
import { invalidateClientCache } from '@/lib/clientCache';
import { useAudio } from '@/components/common/AudioEngine';

type TabId = 'overview' | 'products' | 'orders' | 'settings';

export default function ShopAdminPage() {
  const { playClick, playHover } = useAudio();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  // Dashboard State
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [products, setProducts] = useState<MerchItem[]>([]);
  const [orders, setOrders] = useState<ShopOrder[]>([]);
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
    bannerAnnouncement: 'DROP 01 APPAREL & TOURNAMENT GEAR LAUNCHING SOON • EARLY ACCESS NOTIFICATIONS ACTIVE',
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Filter & Search
  const [productSearch, setProductSearch] = useState<string>('');
  const [productCategoryFilter, setProductCategoryFilter] = useState<string>('ALL');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('ALL');

  // Product Modal (Add / Edit)
  const [isProductModalOpen, setIsProductModalOpen] = useState<boolean>(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<{
    name: string;
    category: 'APPAREL' | 'GEAR' | 'ACCESSORIES';
    price: number;
    originalPrice?: number;
    tag?: string;
    description: string;
    featuresText: string;
    sizesText: string;
    inStock: boolean;
    isCustomizable: boolean;
    image: string;
  }>({
    name: '',
    category: 'APPAREL',
    price: 1499,
    originalPrice: 1999,
    tag: 'NEW DROP',
    description: '',
    featuresText: 'Tournament Edition\nBreathable Fabric\nCustom IGN Print',
    sizesText: 'S, M, L, XL, 2XL',
    inStock: true,
    isCustomizable: true,
    image: '',
  });

  // Manual Order Modal
  const [isOrderModalOpen, setIsOrderModalOpen] = useState<boolean>(false);
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    phone: '',
    itemName: 'KYRO Official Pro Player Jersey 2026',
    size: 'L',
    quantity: 1,
    customIgn: '',
    address: '',
    city: 'Jaipur',
    pincode: '302001',
    totalAmount: 1499,
    status: 'CONFIRMED' as ShopOrder['status'],
    paymentId: 'MANUAL-UPI',
  });

  useEffect(() => {
    if (isProductModalOpen || isOrderModalOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.body.classList.add('kyro-fullscreen-modal-open');
      return () => {
        document.body.style.overflow = prev;
        document.body.classList.remove('kyro-fullscreen-modal-open');
      };
    }
  }, [isProductModalOpen, isOrderModalOpen]);

  // Check saved session
  useEffect(() => {
    const saved = localStorage.getItem('kyro_shopadmin_session');
    if (saved === 'authorized') {
      setIsAuthenticated(true);
    }
  }, []);

  const showToast = (msg: string) => {
    invalidateClientCache('/api/shop');
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Fetch Data
  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const [prodRes, ordRes, setRes] = await Promise.all([
        fetch('/api/shop/products'),
        fetch('/api/shop/orders'),
        fetch('/api/shop/settings'),
      ]);

      if (prodRes.ok) {
        const prodData = await prodRes.json();
        if (Array.isArray(prodData)) setProducts(prodData);
      }
      if (ordRes.ok) {
        const ordData = await ordRes.json();
        if (Array.isArray(ordData)) setOrders(ordData);
      }
      if (setRes.ok) {
        const setData = await setRes.json();
        if (setData && typeof setData === 'object') setSettings(setData);
      }
    } catch (err) {
      console.error('Failed to load shop admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAllData();
    }
  }, [isAuthenticated]);

  // Auth Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'kyro2026' || passwordInput === 'admin' || passwordInput === 'kyroshop') {
      setIsAuthenticated(true);
      localStorage.setItem('kyro_shopadmin_session', 'authorized');
      setAuthError('');
      playClick();
    } else {
      setAuthError('INVALID ACCESS CODE. PLEASE VERIFY CREDENTIALS.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('kyro_shopadmin_session');
    setIsAuthenticated(false);
    setPasswordInput('');
  };

  // Product Handlers
  const openAddProductModal = () => {
    setEditingProductId(null);
    setProductForm({
      name: '',
      category: 'APPAREL',
      price: 1499,
      originalPrice: 1999,
      tag: 'NEW DROP',
      description: '',
      featuresText: 'High-density sublimation print\nUltra-breathable dry-fit\nOfficial tournament gear',
      sizesText: 'S, M, L, XL, 2XL',
      inStock: true,
      isCustomizable: true,
      image: '',
    });
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (prod: MerchItem) => {
    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name,
      category: prod.category,
      price: prod.price,
      originalPrice: prod.originalPrice || prod.price,
      tag: prod.tag || '',
      description: prod.description || '',
      featuresText: (prod.features || []).join('\n'),
      sizesText: (prod.sizes || []).join(', '),
      inStock: prod.inStock,
      isCustomizable: prod.isCustomizable || false,
      image: prod.image || '',
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) return;

    const payload = {
      name: productForm.name,
      category: productForm.category,
      price: Number(productForm.price),
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : undefined,
      tag: productForm.tag,
      description: productForm.description,
      features: productForm.featuresText.split('\n').map((s) => s.trim()).filter(Boolean),
      sizes: productForm.sizesText.split(',').map((s) => s.trim()).filter(Boolean),
      inStock: productForm.inStock,
      isCustomizable: productForm.isCustomizable,
      image: productForm.image,
    };

    try {
      if (editingProductId) {
        const res = await fetch('/api/shop/products', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingProductId, ...payload }),
        });
        if (res.ok) {
          showToast('Product updated successfully');
          setIsProductModalOpen(false);
          fetchAllData();
        }
      } else {
        const res = await fetch('/api/shop/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          showToast('New product added to catalog');
          setIsProductModalOpen(false);
          fetchAllData();
        }
      }
    } catch (err) {
      console.error('Error saving product:', err);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove "${name}" from store catalog?`)) return;
    try {
      const res = await fetch('/api/shop/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        showToast('Product removed');
        fetchAllData();
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  const handleToggleProductStock = async (prod: MerchItem) => {
    try {
      const res = await fetch('/api/shop/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: prod.id, inStock: !prod.inStock }),
      });
      if (res.ok) {
        showToast(`${prod.name} is now ${!prod.inStock ? 'IN STOCK' : 'OUT OF STOCK'}`);
        fetchAllData();
      }
    } catch (err) {
      console.error('Error toggling stock:', err);
    }
  };

  // Order Handlers
  const handleUpdateOrderStatus = async (id: string, status: ShopOrder['status']) => {
    try {
      const res = await fetch('/api/shop/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        showToast(`Order status updated to ${status}`);
        fetchAllData();
      }
    } catch (err) {
      console.error('Error updating order:', err);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!confirm('Are you sure you want to delete this order record?')) return;
    try {
      const res = await fetch('/api/shop/orders', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        showToast('Order record deleted');
        fetchAllData();
      }
    } catch (err) {
      console.error('Error deleting order:', err);
    }
  };

  const handleCreateManualOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderForm.customerName || !orderForm.phone) return;

    try {
      const res = await fetch('/api/shop/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderForm),
      });
      if (res.ok) {
        showToast('Manual order logged successfully');
        setIsOrderModalOpen(false);
        fetchAllData();
      }
    } catch (err) {
      console.error('Error creating manual order:', err);
    }
  };

  // Settings Handler
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/shop/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        showToast('Store & Drop settings saved');
      }
    } catch (err) {
      console.error('Error saving settings:', err);
    }
  };

  // Calculation metrics
  const totalRevenue = orders.reduce((sum, o) => {
    if (o.status !== 'CANCELLED') return sum + (Number(o.totalAmount) || 0);
    return sum;
  }, 0);

  const pendingOrdersCount = orders.filter((o) => o.status === 'PENDING').length;
  const inStockProductsCount = products.filter((p) => p.inStock).length;

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      productCategoryFilter === 'ALL' || p.category === productCategoryFilter;
    const matchesSearch =
      productSearch === '' ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      (p.tag && p.tag.toLowerCase().includes(productSearch.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter === 'ALL') return true;
    return o.status === orderStatusFilter;
  });

  // ─── LOGIN SCREEN ────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none" />

        <div className="w-full max-w-md p-8 sm:p-10 rounded-[32px] glass-card border-white/20 bg-[#09090D]/90 relative z-10 shadow-[0_30px_90px_rgba(0,0,0,0.95)]">
          <div className="text-center space-y-4 mb-8">
            <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
              <Image
                src="/images/kyro-logo.png"
                alt="KYRO Wolf"
                width={64}
                height={64}
                unoptimized
                className="object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]"
              />
            </div>
            <div>
              <h1 className="text-2xl font-black uppercase tracking-tight text-white">
                KYRO APPAREL LAB
              </h1>
              <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest mt-1">
                E-COMMERCE &amp; MERCH CMS
              </div>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block mb-2">
                ADMIN ACCESS PASSCODE
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter passcode (e.g. kyro2026)"
                  autoFocus
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-white focus:ring-1 focus:ring-white/30"
                />
                <Lock className="w-4 h-4 text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-white hover:bg-zinc-200 text-black font-mono font-black text-xs uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(255,255,255,0.3)] cursor-pointer"
            >
              ACCESS ECOMMERCE PORTAL
            </button>
          </form>

          <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <Link href="/" className="hover:text-white transition-colors">
              &larr; PUBLIC SITE
            </Link>
            <Link href="/hq" className="hover:text-white transition-colors">
              ESPORTS CMS &rarr;
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ─── AUTHENTICATED DASHBOARD ─────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-8 sm:pt-10 pb-20 relative overflow-x-clip font-sans">
      <div className="absolute top-20 right-10 w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(255,255,255,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* Floating Save Toast */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-black font-mono text-xs font-black shadow-[0_10px_35px_rgba(255,255,255,0.3)] animate-fade-in">
          <Check className="w-4 h-4 text-black stroke-[3]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* TOP BAR */}
        <div className="p-5 sm:p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
              <Image
                src="/images/kyro-logo.png"
                alt="KYRO"
                width={48}
                height={48}
                unoptimized
                className="object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-black text-white tracking-wider uppercase">
                  KYRO APPAREL LAB
                </h1>
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-white">
                  STORE CMS
                </span>
                <span
                  className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                    settings.storeStatus === 'LIVE'
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {settings.storeStatus === 'LIVE' ? 'STORE LIVE' : 'DROP TEASER MODE'}
                </span>
              </div>
              <div className="text-[10px] font-mono text-zinc-400 flex items-center gap-2 mt-0.5">
                <span>DROP: {settings.dropName}</span>
                <span>•</span>
                <span>DESK: +{settings.whatsappMerchDesk}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={fetchAllData}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 transition-colors flex items-center gap-2 text-xs font-mono cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-white' : ''}`} />
              <span className="hidden sm:inline">REFRESH</span>
            </button>

            <a
              href="/shop"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 transition-colors text-xs font-mono flex items-center gap-1.5 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-white" />
              <span>VIEW SHOP</span>
            </a>

            <a
              href="/hq"
              className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 transition-colors text-xs font-mono cursor-pointer"
            >
              ESPORTS CMS &rarr;
            </a>

            <button
              onClick={handleLogout}
              className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-colors text-xs font-mono cursor-pointer"
              title="Logout"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {[
            { id: 'overview', label: 'OVERVIEW', icon: TrendingUp },
            { id: 'products', label: 'CATALOG & PRODUCTS', icon: Package, count: products.length },
            { id: 'orders', label: 'ORDERS & DISPATCH', icon: ShoppingBag, count: orders.length },
            { id: 'settings', label: 'STORE SETTINGS', icon: Settings },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playClick();
                  setActiveTab(tab.id as TabId);
                }}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-black font-black shadow-[0_0_25px_rgba(255,255,255,0.35)]'
                    : 'bg-white/5 text-zinc-400 border border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[9px] ${
                      isActive ? 'bg-black text-white font-bold' : 'bg-white/10 text-zinc-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ─── TAB 1: OVERVIEW ──────────────────────────────────────────────── */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI STAT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 space-y-2">
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                  TOTAL REVENUE
                </div>
                <div className="text-3xl font-black text-white font-mono">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] font-mono text-emerald-400">
                  CONFIRMED &amp; FULFILLED SALES
                </div>
              </div>

              <div className="p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 space-y-2">
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                  TOTAL ORDERS
                </div>
                <div className="text-3xl font-black text-white font-mono">
                  {orders.length}
                </div>
                <div className="text-[10px] font-mono text-zinc-400">
                  {pendingOrdersCount} PENDING ACTION
                </div>
              </div>

              <div className="p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 space-y-2">
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                  ACTIVE CATALOG ITEMS
                </div>
                <div className="text-3xl font-black text-white font-mono">
                  {products.length}
                </div>
                <div className="text-[10px] font-mono text-zinc-400">
                  {inStockProductsCount} IN STOCK FOR ORDER
                </div>
              </div>

              <div className="p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 space-y-2">
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                  STORE STATUS
                </div>
                <div className="text-2xl font-black text-white font-mono uppercase truncate">
                  {settings.storeStatus === 'LIVE' ? 'LIVE ORDERING' : 'DROP TEASER'}
                </div>
                <div className="text-[10px] font-mono text-[#E5B842]">
                  {settings.dropName} ({settings.dropSubtitle})
                </div>
              </div>
            </div>

            {/* QUICK ACTIONS & RECENT ORDERS PREVIEW */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Quick Actions */}
              <div className="lg:col-span-5 p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 space-y-5">
                <h3 className="text-base font-black uppercase text-white tracking-tight flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-white" />
                  <span>ECOMMERCE CONTROL SHORTCUTS</span>
                </h3>

                <div className="space-y-3 font-mono text-xs">
                  <button
                    onClick={openAddProductModal}
                    className="w-full p-4 rounded-2xl bg-white hover:bg-zinc-200 text-black font-bold flex items-center justify-between transition-all cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                  >
                    <span className="flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      ADD NEW MERCHANDISE ITEM
                    </span>
                    <span>&rarr;</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsOrderModalOpen(true);
                    }}
                    className="w-full p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4" />
                      LOG MANUAL / WHATSAPP ORDER
                    </span>
                    <span>&rarr;</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('settings')}
                    className="w-full p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      CONFIGURE DROP &amp; PAYMENT INFO
                    </span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>

              {/* Right: Recent Orders */}
              <div className="lg:col-span-7 p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black uppercase text-white tracking-tight flex items-center gap-2">
                    <Truck className="w-4 h-4 text-white" />
                    <span>RECENT ORDERS DISPATCH</span>
                  </h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                  >
                    VIEW ALL ({orders.length}) &rarr;
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="p-8 text-center rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                    <ShoppingBag className="w-8 h-8 text-zinc-600 mx-auto" />
                    <div className="text-xs font-mono text-zinc-400">NO ORDERS RECORDED YET</div>
                    <p className="text-[11px] text-zinc-500 max-w-xs mx-auto">
                      Orders received through public shop or manually logged will display here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.slice(0, 4).map((ord) => (
                      <div
                        key={ord.id || ord.orderId}
                        className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 font-mono text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-white uppercase truncate">{ord.itemName}</div>
                          <div className="text-[11px] text-zinc-400 break-words">
                            {ord.customerName} • {ord.phone} • {ord.size || 'L'}
                          </div>
                        </div>
                        <div className="flex sm:block items-center justify-between sm:text-right shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-white/5">
                          <div className="font-bold text-white">₹{ord.totalAmount}</div>
                          <span
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              ord.status === 'CONFIRMED'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : ord.status === 'SHIPPED'
                                ? 'bg-blue-500/20 text-blue-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 2: PRODUCTS CATALOG (CRUD) ──────────────────────────────── */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black uppercase text-white tracking-tight flex items-center gap-2">
                  <Package className="w-5 h-5 text-white" />
                  <span>MERCHANDISE CATALOG ({products.length})</span>
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-1">
                  Manage pro player jerseys, oversized hoodies, deskmats, sleeves, and accessories.
                </p>
              </div>

              <button
                onClick={openAddProductModal}
                className="px-5 py-3 rounded-2xl bg-white hover:bg-zinc-200 text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.3)] shrink-0"
              >
                <Plus className="w-4 h-4 text-black stroke-[3]" />
                <span>ADD NEW ITEM</span>
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="p-4 rounded-2xl glass-card border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search products or tags..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                />
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
                {['ALL', 'APPAREL', 'GEAR', 'ACCESSORIES'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setProductCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                      productCategoryFilter === cat
                        ? 'bg-white text-black font-bold'
                        : 'bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 flex flex-col justify-between space-y-5 group hover:border-white/30 transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                          {prod.category}
                        </div>
                        <h4 className="text-lg font-black text-white uppercase tracking-tight mt-0.5 group-hover:text-zinc-200 transition-colors">
                          {prod.name}
                        </h4>
                      </div>
                      <span
                        className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                          prod.inStock
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-red-500/15 text-red-400 border border-red-500/30'
                        }`}
                      >
                        {prod.inStock ? 'IN STOCK' : 'OUT OF STOCK'}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-300 font-light line-clamp-2 leading-relaxed">
                      {prod.description}
                    </p>

                    <div className="flex items-baseline gap-2 font-mono">
                      <span className="text-2xl font-black text-white">₹{prod.price}</span>
                      {prod.originalPrice && prod.originalPrice > prod.price && (
                        <span className="text-xs text-zinc-500 line-through">
                          ₹{prod.originalPrice}
                        </span>
                      )}
                      {prod.tag && (
                        <span className="ml-auto text-[9px] font-mono font-bold uppercase text-zinc-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                          {prod.tag}
                        </span>
                      )}
                    </div>

                    <div className="pt-2 border-t border-white/5 font-mono text-[11px] text-zinc-400 space-y-1">
                      {prod.sizes && prod.sizes.length > 0 && (
                        <div>
                          SIZES: <span className="text-white">{prod.sizes.join(', ')}</span>
                        </div>
                      )}
                      {prod.isCustomizable && (
                        <div className="text-amber-300 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>CUSTOM IGN BACK PRINT SUPPORTED</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleToggleProductStock(prod)}
                      className={`px-3 py-1.5 rounded-xl font-mono text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        prod.inStock
                          ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20 hover:bg-amber-500/20'
                          : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 hover:bg-emerald-500/20'
                      }`}
                    >
                      {prod.inStock ? 'MARK OUT OF STOCK' : 'MARK IN STOCK'}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => openEditProductModal(prod)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white transition-colors cursor-pointer"
                        title="Edit product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(prod.id, prod.name)}
                        className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB 3: ORDERS & DISPATCH (FULFILLMENT) ───────────────────────── */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black uppercase text-white tracking-tight flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-white" />
                  <span>ORDERS &amp; DISPATCH CONSOLE ({orders.length})</span>
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-1">
                  Verify customer orders, update tracking status, and contact buyers on WhatsApp.
                </p>
              </div>

              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="px-5 py-3 rounded-2xl bg-white hover:bg-zinc-200 text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.3)] shrink-0"
              >
                <Plus className="w-4 h-4 text-black stroke-[3]" />
                <span>LOG MANUAL ORDER</span>
              </button>
            </div>

            {/* Status Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {['ALL', 'PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((st) => (
                <button
                  key={st}
                  onClick={() => setOrderStatusFilter(st)}
                  className={`px-3.5 py-2 rounded-xl text-[10px] font-mono uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                    orderStatusFilter === st
                      ? 'bg-white text-black font-bold'
                      : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Orders Feed */}
            {filteredOrders.length === 0 ? (
              <div className="p-14 text-center rounded-[32px] glass-card border-white/10 space-y-3">
                <ShoppingBag className="w-10 h-10 text-zinc-600 mx-auto" />
                <h3 className="text-base font-bold text-white uppercase tracking-wider">
                  NO ORDERS IN THIS STATUS
                </h3>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto font-light">
                  When orders are placed or manually created, they will display here with direct WhatsApp dispatch triggers.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((ord) => {
                  const cleanPhone = (ord.phone || '').replace(/\D/g, '');
                  const waLink = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
                    `Hi ${ord.customerName}! This is KYRO Esports Apparel Lab regarding your order #${ord.orderId} for "${ord.itemName}".`
                  )}`;

                  return (
                    <div
                      key={ord.id || ord.orderId}
                      className="p-6 rounded-[28px] glass-card border-white/15 bg-[#09090D]/90 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-white/25 transition-all"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono font-black text-white">
                            #{ord.orderId}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500">
                            {new Date(ord.createdAt).toLocaleDateString()}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                              ord.status === 'CONFIRMED'
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : ord.status === 'SHIPPED'
                                ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                                : ord.status === 'DELIVERED'
                                ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30'
                                : ord.status === 'CANCELLED'
                                ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                                : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                            }`}
                          >
                            {ord.status}
                          </span>
                          {ord.paymentId && (
                            <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono text-zinc-400">
                              REF: {ord.paymentId}
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline gap-3">
                          <h4 className="text-lg font-black text-white uppercase tracking-tight">
                            {ord.itemName}
                          </h4>
                          <span className="text-sm font-mono text-white font-black">
                            ₹{ord.totalAmount}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-mono text-zinc-400">
                          <div>CUSTOMER: <strong className="text-white">{ord.customerName}</strong></div>
                          <div>PHONE: <strong className="text-white">{ord.phone}</strong></div>
                          {ord.size && <div>SIZE: <strong className="text-white">{ord.size}</strong></div>}
                          {ord.customIgn && (
                            <div className="flex items-center gap-1 text-amber-300">
                              <Sparkles className="w-3 h-3" />
                              <span>IGN: <strong>{ord.customIgn}</strong></span>
                            </div>
                          )}
                          {ord.city && <div>CITY: <strong className="text-zinc-300">{ord.city}</strong></div>}
                        </div>

                        {ord.address && (
                          <div className="text-[11px] font-mono text-zinc-400">
                            ADDRESS: {ord.address} {ord.pincode ? `(${ord.pincode})` : ''}
                          </div>
                        )}
                      </div>

                      {/* Fulfillment Actions */}
                      <div className="flex items-center gap-2 flex-wrap lg:flex-nowrap border-t lg:border-t-0 pt-4 lg:pt-0 border-white/10 shrink-0">
                        <select
                          value={ord.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(ord.id || ord.orderId, e.target.value as any)
                          }
                          className="px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs font-mono text-white focus:outline-none cursor-pointer"
                        >
                          <option value="PENDING" className="bg-[#09080E] text-white">PENDING</option>
                          <option value="CONFIRMED" className="bg-[#09080E] text-white">CONFIRMED</option>
                          <option value="SHIPPED" className="bg-[#09080E] text-white">SHIPPED</option>
                          <option value="DELIVERED" className="bg-[#09080E] text-white">DELIVERED</option>
                          <option value="CANCELLED" className="bg-[#09080E] text-white">CANCELLED</option>
                        </select>

                        {ord.phone && (
                          <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3.5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WHATSAPP</span>
                          </a>
                        )}

                        <button
                          onClick={() => handleDeleteOrder(ord.id || ord.orderId)}
                          className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                          title="Delete order"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ─── TAB 4: STORE SETTINGS & DROPS ───────────────────────────────── */}
        {activeTab === 'settings' && (
          <div className="p-5 sm:p-10 rounded-[24px] sm:rounded-[32px] glass-card border-white/15 bg-[#09090D]/90 max-w-4xl mx-auto space-y-6 sm:space-y-8">
            <div>
              <h2 className="text-xl font-black uppercase text-white tracking-tight flex items-center gap-2">
                <Settings className="w-5 h-5 text-white" />
                <span>ECOMMERCE CONFIGURATION &amp; DROPS</span>
              </h2>
              <p className="text-xs text-zinc-400 font-light mt-1">
                Configure Drop 01 details, store operating mode, WhatsApp desk number, and UPI details.
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-6">
              {/* Store Status Toggle */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase">
                    STORE OPERATION MODE
                  </div>
                  <div className="text-[11px] text-zinc-400 font-light mt-0.5">
                    {settings.storeStatus === 'COMING_SOON'
                      ? 'COMING SOON (Drop 01 early access pre-registration)'
                      : 'LIVE STORE (Active purchasing & checkout enabled)'}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({ ...settings, storeStatus: 'COMING_SOON' })
                    }
                    className={`px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase transition-all cursor-pointer ${
                      settings.storeStatus === 'COMING_SOON'
                        ? 'bg-amber-400 text-black'
                        : 'bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    COMING SOON
                  </button>
                  <button
                    type="button"
                    onClick={() => setSettings({ ...settings, storeStatus: 'LIVE' })}
                    className={`px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase transition-all cursor-pointer ${
                      settings.storeStatus === 'LIVE'
                        ? 'bg-emerald-400 text-black'
                        : 'bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                  >
                    LIVE STORE
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                    DROP NAME
                  </label>
                  <input
                    type="text"
                    value={settings.dropName}
                    onChange={(e) => setSettings({ ...settings, dropName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                    DROP SUBTITLE
                  </label>
                  <input
                    type="text"
                    value={settings.dropSubtitle}
                    onChange={(e) => setSettings({ ...settings, dropSubtitle: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                    WHATSAPP MERCH DESK NUMBER
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappMerchDesk}
                    onChange={(e) =>
                      setSettings({ ...settings, whatsappMerchDesk: e.target.value })
                    }
                    placeholder="e.g. 919876543210"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                    CUSTOMER SUPPORT EMAIL
                  </label>
                  <input
                    type="email"
                    value={settings.supportEmail}
                    onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                    UPI ID (FOR DIRECT QR PAYMENTS)
                  </label>
                  <input
                    type="text"
                    value={settings.upiId}
                    onChange={(e) => setSettings({ ...settings, upiId: e.target.value })}
                    placeholder="e.g. kyroesports@upi"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                    FREE SHIPPING THRESHOLD (₹)
                  </label>
                  <input
                    type="number"
                    value={settings.freeShippingAbove}
                    onChange={(e) =>
                      setSettings({ ...settings, freeShippingAbove: Number(e.target.value) })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                  STORE BANNER ANNOUNCEMENT MESSAGE
                </label>
                <textarea
                  value={settings.bannerAnnouncement}
                  onChange={(e) =>
                    setSettings({ ...settings, bannerAnnouncement: e.target.value })
                  }
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-white hover:bg-zinc-200 text-black font-mono font-black text-xs uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(255,255,255,0.3)] cursor-pointer"
              >
                SAVE ECOMMERCE SETTINGS
              </button>
            </form>
          </div>
        )}

        {/* ─── MODAL: ADD / EDIT PRODUCT ────────────────────────────────────── */}
        {isProductModalOpen &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              data-lenis-prevent="true"
              className="fixed inset-0 z-[99999] bg-[#07070A] overflow-y-auto text-white overscroll-contain"
            >
              <div className="min-h-full flex flex-col pb-20">
                {/* STICKY TOP ACTION HEADER */}
                <div className="sticky top-0 z-30 bg-[#0A0A0E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <button
                      type="button"
                      onClick={() => setIsProductModalOpen(false)}
                      className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
                    >
                      <X className="w-4 h-4" />
                      <span className="hidden sm:inline">CLOSE</span>
                    </button>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-xl font-black uppercase text-white tracking-tight flex items-center gap-2 truncate">
                        <Package className="w-4 h-4 text-white shrink-0" />
                        <span className="truncate">{editingProductId ? 'EDIT ITEM' : 'ADD NEW ITEM'}</span>
                      </h3>
                      <p className="text-[10px] sm:text-[11px] font-mono text-zinc-400 truncate">
                        OFFICIAL KYRO STORE CATALOG SYNC
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsProductModalOpen(false)}
                      className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
                    >
                      CANCEL
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveProduct}
                      className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-mono font-black text-[11px] sm:text-xs uppercase flex items-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:scale-[1.02] transition-all cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">SAVE PRODUCT</span>
                      <span className="sm:hidden">SAVE</span>
                    </button>
                  </div>
                </div>

                {/* EXPANSIVE DOSSIER BODY */}
                <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-8 space-y-6">
                  <form onSubmit={handleSaveProduct} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          PRODUCT TITLE *
                        </label>
                        <input
                          type="text"
                          value={productForm.name}
                          onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                          required
                          placeholder="e.g. KYRO Pro Player Jersey 2026"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          CATEGORY
                        </label>
                        <select
                          value={productForm.category}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              category: e.target.value as any,
                            })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none cursor-pointer"
                        >
                          <option value="APPAREL" className="bg-[#09080E] text-white">APPAREL</option>
                          <option value="GEAR" className="bg-[#09080E] text-white">GEAR</option>
                          <option value="ACCESSORIES" className="bg-[#09080E] text-white">ACCESSORIES</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          BADGE / TAG
                        </label>
                        <input
                          type="text"
                          value={productForm.tag}
                          onChange={(e) => setProductForm({ ...productForm, tag: e.target.value })}
                          placeholder="e.g. OFFICIAL ROSTER KIT, BESTSELLER"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          PRICE (INR ₹) *
                        </label>
                        <input
                          type="number"
                          value={productForm.price}
                          onChange={(e) =>
                            setProductForm({ ...productForm, price: Number(e.target.value) })
                          }
                          required
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          ORIGINAL PRICE (STRIKETHROUGH ₹)
                        </label>
                        <input
                          type="number"
                          value={productForm.originalPrice}
                          onChange={(e) =>
                            setProductForm({ ...productForm, originalPrice: Number(e.target.value) })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          AVAILABLE SIZES (COMMA SEPARATED)
                        </label>
                        <input
                          type="text"
                          value={productForm.sizesText}
                          onChange={(e) =>
                            setProductForm({ ...productForm, sizesText: e.target.value })
                          }
                          placeholder="e.g. S, M, L, XL, 2XL"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          DESCRIPTION
                        </label>
                        <textarea
                          value={productForm.description}
                          onChange={(e) =>
                            setProductForm({ ...productForm, description: e.target.value })
                          }
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white resize-none"
                        />
                      </div>

                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          FEATURES (ONE PER LINE)
                        </label>
                        <textarea
                          value={productForm.featuresText}
                          onChange={(e) =>
                            setProductForm({ ...productForm, featuresText: e.target.value })
                          }
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white resize-none"
                        />
                      </div>

                      <div className="flex items-center gap-3 pt-2">
                        <input
                          type="checkbox"
                          id="inStockCheck"
                          checked={productForm.inStock}
                          onChange={(e) =>
                            setProductForm({ ...productForm, inStock: e.target.checked })
                          }
                          className="w-4 h-4 rounded bg-white/10"
                        />
                        <label htmlFor="inStockCheck" className="text-xs font-mono text-white cursor-pointer">
                          IN STOCK FOR ORDER
                        </label>
                      </div>

                      <div className="flex items-center gap-3 pt-2">
                        <input
                          type="checkbox"
                          id="customIgnCheck"
                          checked={productForm.isCustomizable}
                          onChange={(e) =>
                            setProductForm({ ...productForm, isCustomizable: e.target.checked })
                          }
                          className="w-4 h-4 rounded bg-white/10"
                        />
                        <label htmlFor="customIgnCheck" className="text-xs font-mono text-white cursor-pointer">
                          FREE CUSTOM IGN PRINT ON BACK
                        </label>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setIsProductModalOpen(false)}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
                      >
                        CANCEL &amp; DISCARD
                      </button>
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-zinc-200 text-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(255,255,255,0.25)] hover:scale-[1.01] transition-all cursor-pointer"
                      >
                        <Check className="w-4 h-4" /> SAVE PRODUCT TO CATALOG
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>,
            document.body
          )}

        {/* ─── MODAL: LOG MANUAL ORDER ─────────────────────────────────────── */}
        {isOrderModalOpen &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              data-lenis-prevent="true"
              className="fixed inset-0 z-[99999] bg-[#07070A] overflow-y-auto text-white overscroll-contain"
            >
              <div className="min-h-full flex flex-col pb-20">
                {/* STICKY TOP ACTION HEADER */}
                <div className="sticky top-0 z-30 bg-[#0A0A0E]/95 backdrop-blur-lg border-b border-white/10 px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <button
                      type="button"
                      onClick={() => setIsOrderModalOpen(false)}
                      className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono font-bold shrink-0"
                    >
                      <X className="w-4 h-4" />
                      <span className="hidden sm:inline">CLOSE</span>
                    </button>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-xl font-black uppercase text-white tracking-tight flex items-center gap-2 truncate">
                        <ShoppingBag className="w-4 h-4 text-white shrink-0" />
                        <span className="truncate">LOG MANUAL ORDER</span>
                      </h3>
                      <p className="text-[10px] sm:text-[11px] font-mono text-zinc-400 truncate">
                        OFFICIAL KYRO DISPATCH &amp; FULFILLMENT SYNC
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsOrderModalOpen(false)}
                      className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
                    >
                      CANCEL
                    </button>
                    <button
                      type="button"
                      onClick={handleCreateManualOrder}
                      className="px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-mono font-black text-[11px] sm:text-xs uppercase flex items-center gap-1.5 sm:gap-2 shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:scale-[1.02] transition-all cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">SAVE ORDER</span>
                      <span className="sm:hidden">SAVE</span>
                    </button>
                  </div>
                </div>

                {/* EXPANSIVE DOSSIER BODY */}
                <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-12 py-6 sm:py-8 space-y-6">
                  <form onSubmit={handleCreateManualOrder} className="space-y-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                        CUSTOMER FULL NAME *
                      </label>
                      <input
                        type="text"
                        value={orderForm.customerName}
                        onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                        required
                        placeholder="e.g. Sahil Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          PHONE / WHATSAPP NUMBER *
                        </label>
                        <input
                          type="text"
                          value={orderForm.phone}
                          onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                          required
                          placeholder="e.g. 9876543210"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          CUSTOM IGN (OPTIONAL)
                        </label>
                        <input
                          type="text"
                          value={orderForm.customIgn}
                          onChange={(e) => setOrderForm({ ...orderForm, customIgn: e.target.value })}
                          placeholder="e.g. KYRO SHADOW"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                        SELECT ITEM
                      </label>
                      <select
                        value={orderForm.itemName}
                        onChange={(e) => {
                          const selected = products.find((p) => p.name === e.target.value);
                          setOrderForm({
                            ...orderForm,
                            itemName: e.target.value,
                            totalAmount: selected ? selected.price : orderForm.totalAmount,
                          });
                        }}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none cursor-pointer"
                      >
                        {products.map((p) => (
                          <option key={p.id} value={p.name} className="bg-[#09080E] text-white">
                            {p.name} (₹{p.price})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          SIZE
                        </label>
                        <input
                          type="text"
                          value={orderForm.size}
                          onChange={(e) => setOrderForm({ ...orderForm, size: e.target.value })}
                          placeholder="L"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          QUANTITY
                        </label>
                        <input
                          type="number"
                          value={orderForm.quantity}
                          onChange={(e) =>
                            setOrderForm({ ...orderForm, quantity: Number(e.target.value) })
                          }
                          min={1}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                          TOTAL (₹)
                        </label>
                        <input
                          type="number"
                          value={orderForm.totalAmount}
                          onChange={(e) =>
                            setOrderForm({ ...orderForm, totalAmount: Number(e.target.value) })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-400 uppercase font-bold">
                        SHIPPING ADDRESS &amp; CITY
                      </label>
                      <input
                        type="text"
                        value={orderForm.address}
                        onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                        placeholder="e.g. Flat 402, Royal Residency, Vaishali Nagar, Jaipur"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-white"
                      />
                    </div>

                    <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setIsOrderModalOpen(false)}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-xs cursor-pointer"
                      >
                        CANCEL &amp; DISCARD
                      </button>
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-zinc-200 text-black font-mono font-black text-xs uppercase flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(255,255,255,0.25)] hover:scale-[1.01] transition-all cursor-pointer"
                      >
                        <Check className="w-4 h-4" /> SAVE MANUAL ORDER
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>,
            document.body
          )}
      </div>
    </div>
  );
}
