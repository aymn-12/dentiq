'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchProducts } from '../lib/api';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { useOrder } from '../context/OrderContext';
import { AnimatedRandomProductCard } from '../components/AnimatedRandomProductCard';
import { ReactBitsCircularText } from '../components/ui/react-bits-circular-text';
import { CountUp } from '../components/ui/count-up';
import { ProductQuickViewModal } from '../components/ProductQuickViewModal';
import { MagicRings } from '../components/ui/magic-rings';
import {
  ShieldCheck,
  Truck,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  Search,
  BadgeCheck,
  Zap,
  TrendingUp,
  ChevronRight,
  Activity,
  Package,
  Clock,
  ThumbsUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

function ProductSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-3 border border-slate-100 dark:border-slate-800 space-y-3 animate-pulse">
      <div className="aspect-4/3 bg-slate-100 dark:bg-slate-800 rounded-xl" />
      <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-3/4" />
      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-1/2" />
      <div className="h-8 bg-slate-100 dark:bg-slate-800 rounded-xl" />
    </div>
  );
}

export default function HomePage() {
  const [latestProducts, setLatestProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    // Fetch last 15 products for homepage showcase
    fetchProducts({ limit: 15, sort: 'createdAt', order: 'desc' })
      .then((res) => {
        const prods = res.products || [];
        setLatestProducts(prods);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Filter products based on active category tab
  const filteredProducts = activeCategory === 'all'
    ? latestProducts
    : latestProducts.filter((p) => {
        return (p.name || '').toLowerCase().includes(activeCategory.toLowerCase());
      });

  const [activeSlide, setActiveSlide] = useState(0);
  const { openDrawer } = useOrder();

  // 3 Hero Images array (Defaults from real products / photo, ready for user's 3 custom images)
  const defaultHeroImages = [
    '/photo_2026-07-28_02-11-17.jpg',
    latestProducts[0]?.images?.[0]?.url || '/photo_2026-07-28_02-11-17.jpg',
    latestProducts[1]?.images?.[0]?.url || '/photo_2026-07-28_02-11-17.jpg',
  ];

  const currentHeroImage = defaultHeroImages[activeSlide] || defaultHeroImages[0];
  const featuredMiniProduct = latestProducts[0];

  return (
    <div className="space-y-0 pb-0 overflow-x-hidden bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">

      {/* ─── 1. VELUNO LUXURY HERO SECTION ─── */}
      <section className="relative py-6 sm:py-10 bg-white dark:bg-slate-950 transition-colors duration-300">
        {/* SVG ClipPath Definition for Veluno Organic Notch */}
        <svg className="absolute w-0 h-0 overflow-hidden" aria-hidden="true">
          <defs>
            <clipPath id="veluno-hero-clip" clipPathUnits="objectBoundingBox">
              <path d="M 0,0.06 C 0,0.027 0.027,0 0.06,0 L 0.94,0 C 0.973,0 1,0.027 1,0.06 L 1,0.94 C 1,0.973 0.973,1 0.94,1 L 0.06,1 C 0.027,1 0,0.973 0,0.94 L 0,0.48 C 0.08,0.48 0.14,0.42 0.14,0.34 C 0.14,0.26 0.08,0.2 0,0.2 L 0,0.06 Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10 w-full">
          {/* Clean Medical Luxury Outer Container */}
          <div className="bg-slate-50/90 dark:bg-slate-900/90 rounded-[2.5rem] p-6 sm:p-10 lg:p-12 border border-slate-200/80 dark:border-slate-800 shadow-xs relative transition-colors duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

              {/* Left Column (in RTL): Hero Copy & Featured Elements */}
              <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-right order-2 lg:order-1">
                {/* Main Veluno Headline */}
                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                    تجهيزات ومعدات<br />
                    <span className="text-sky-600 dark:text-sky-400">طب الأسنان</span>
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md">
                    اكتشف أحدث المستلزمات الطبية، مواد الترميم، وأجهزة التعقيم المصممة للعيادات والمراكز التخصصية.
                  </p>
                </div>

                {/* Unified Slate-900 CTA Pill Button with White Circle Arrow */}
                <div>
                  <Link href="/products">
                    <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-sky-600 text-white hover:bg-sky-600 dark:hover:bg-sky-500 transition-all duration-300 shadow-md group cursor-pointer">
                      <span className="text-xs font-bold">تصفح كافة المنتجات</span>
                      <span className="w-7 h-7 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                        <ArrowUpRight className="w-4 h-4 text-slate-900" />
                      </span>
                    </div>
                  </Link>
                </div>

                {/* Bottom Row: Animated Random Products Showcase + React Bits Circular Quality Badge */}
                <div className="pt-4 flex items-center justify-between gap-4 sm:gap-6 border-t border-slate-200/60 dark:border-slate-800">
                  <AnimatedRandomProductCard products={latestProducts} />

                  {/* React Bits Circular Quality Badge */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 shadow-md flex items-center justify-center p-1 shrink-0">
                    <ReactBitsCircularText
                      text="• DENTIQ QUALITY • 100% ORIGINAL • GUARANTEED "
                      spinDuration={18}
                      onHover="speedUp"
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 m-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-sky-600 text-white flex items-center justify-center shadow-md">
                      <BadgeCheck className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (in RTL): Large Curved Showcase Image */}
              <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
                <div
                  className="relative w-full aspect-4/3 sm:aspect-square lg:aspect-4/3 bg-white dark:bg-slate-900 overflow-hidden shadow-xl rounded-[2.5rem] rounded-tl-[4.5rem] rounded-br-[4.5rem] border border-slate-200/80 dark:border-slate-800 group"
                >
                  <Image
                    key={activeSlide}
                    src={currentHeroImage}
                    alt="DENTIQ Luxury Showcase"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 animate-in fade-in duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/15 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Slider Pagination Controls */}
                <div className="flex items-center justify-center gap-2 pt-2">
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeSlide === idx
                          ? 'w-9 bg-sky-600 shadow-xs'
                          : 'w-3 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                      }`}
                      aria-label={`شريحة ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. STATS BAR WITH REACT BITS COUNTUP ─── */}
      <section className="py-8 lg:py-12 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {/* Stat 1 */}
            <div className="relative py-4 px-4 text-center space-y-2 group border-l lg:border-l border-slate-100 dark:border-slate-800/80 last:border-l-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white font-mono tracking-tight flex items-center justify-center">
                <CountUp to={100} duration={2} suffix="%" />
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-1">
                <div className="w-5 h-5 rounded-md bg-sky-50 dark:bg-sky-950/40 flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400">أصالة وجودة معتمدة</p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="relative py-4 px-4 text-center space-y-2 group lg:border-l border-slate-100 dark:border-slate-800/80">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-sky-600 dark:text-sky-400 font-mono tracking-tight flex items-center justify-center gap-1">
                <CountUp to={48} from={24} duration={2.2} />
                <span className="text-2xl font-bold text-slate-400 dark:text-slate-600">-</span>
                <span>24</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-1">
                <div className="w-5 h-5 rounded-md bg-sky-50 dark:bg-sky-950/40 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400">ساعة تجهيز وتوصيل</p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="relative py-4 px-4 text-center space-y-2 group border-l border-slate-100 dark:border-slate-800/80">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white font-mono tracking-tight flex items-center justify-center">
                <CountUp to={50} duration={2.4} prefix="+" />
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-1">
                <div className="w-5 h-5 rounded-md bg-sky-50 dark:bg-sky-950/40 flex items-center justify-center">
                  <Package className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400">صنف ومعدة متوفرة</p>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="relative py-4 px-4 text-center space-y-2 group">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-sky-600 dark:text-sky-400 font-mono tracking-tight flex items-center justify-center">
                <CountUp to={18} duration={1.8} />
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-1">
                <div className="w-5 h-5 rounded-md bg-sky-50 dark:bg-sky-950/40 flex items-center justify-center">
                  <Truck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                </div>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400">محافظة يغطيها الشحن</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. LATEST PRODUCTS SHOWCASE ─── */}
      <section className="py-16 bg-slate-50/50 dark:bg-slate-950/60 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Section Header */}
          <div className="border-b border-slate-200/60 dark:border-slate-800 pb-5 text-right space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-sky-50 dark:bg-sky-950/40 flex items-center justify-center">
                <Package className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              </div>
              <p className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">وصل حديثاً</p>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              أحدث التجهيزات والمنتجات
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
              تصفح أحدث ما وصل لمستودع دينتيك من مستلزمات وأجهزة طب الأسنان المعتمدة
            </p>
          </div>

          {/* Products Grid — 5 Columns Responsive layout */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {Array.from({ length: 10 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : latestProducts.length > 0 ? (
            <div className="space-y-8">
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
                {latestProducts.slice(0, 10).map((product, i) => (
                  <div
                    key={product._id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${i * 35}ms`, opacity: 0 }}
                  >
                    <ProductCard
                      product={product}
                      priority={i < 5}
                      onQuickView={(prod) => setQuickViewProduct(prod)}
                    />
                  </div>
                ))}
              </div>

              {/* Bottom Catalog Button */}
              <div className="pt-4 text-center">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-8 sm:py-3.5 rounded-full bg-slate-900 dark:bg-sky-600 text-white font-bold text-xs sm:text-sm hover:bg-sky-600 dark:hover:bg-sky-500 transition-all duration-300 shadow-md group cursor-pointer"
                >
                  <span>استعراض كافة المنتجات في الكتالوج</span>
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-center space-y-4">
              <div className="empty-state-icon">
                <Activity className="w-8 h-8 text-sky-300 dark:text-sky-500" />
              </div>
              <p className="text-slate-600 dark:text-slate-300 font-medium text-sm">لا توجد منتجات معروضة حالياً</p>
            </div>
          )}
        </div>

        {/* Quick View Modal */}
        <ProductQuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      </section>

      {/* ─── 4. REACT BITS MAGIC RINGS SHOWCASE ─── */}
      <section className="py-12 sm:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative w-full h-[320px] sm:h-[400px] rounded-3xl overflow-hidden bg-slate-950 flex items-center justify-center border border-slate-800/80 shadow-2xl">
            <MagicRings
              color="#0ea5e9"
              colorTwo="#38bdf8"
              ringCount={6}
              speed={1}
              attenuation={10}
              lineThickness={2}
              baseRadius={0.35}
              radiusStep={0.1}
              scaleRate={0.1}
              opacity={1}
              blur={0}
              noiseAmount={0.08}
              rotation={0}
              ringGap={1.5}
              fadeIn={0.7}
              fadeOut={0.5}
              followMouse={true}
              mouseInfluence={0.2}
              hoverScale={1.2}
              parallax={0.05}
              clickBurst={true}
            />
          </div>
        </div>
      </section>

    </div>
  );
}
