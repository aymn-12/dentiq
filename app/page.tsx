'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchProducts, fetchCategories } from '../lib/api';
import ProductCard from '../components/ProductCard';
import { Product, Category } from '../types';
import {
  ShieldCheck,
  Truck,
  ArrowLeft,
  Sparkles,
  Layers,
  Activity,
  Search,
  BadgeCheck,
  Stethoscope,
  Pill,
  FlaskConical,
  Zap,
  Package,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import { Button } from '../components/ui/button';

// Maps category name patterns to icons
const getCategoryIcon = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('تشخيص') || n.includes('فحص')) return Stethoscope;
  if (n.includes('مواد') || n.includes('حشو') || n.includes('ترميم')) return Pill;
  if (n.includes('جراح') || n.includes('أداة') || n.includes('ادوات')) return FlaskConical;
  if (n.includes('تعقيم') || n.includes('معقم')) return ShieldCheck;
  if (n.includes('تجهيز') || n.includes('معدات')) return Package;
  return Layers;
};

// Product Card Skeleton
function ProductSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white flex flex-col">
      <div className="aspect-4/3 skeleton-shimmer" />
      <div className="p-3.5 space-y-3">
        <div className="h-4 skeleton-shimmer rounded w-4/5" />
        <div className="h-3 skeleton-shimmer rounded w-full" />
        <div className="h-3 skeleton-shimmer rounded w-3/4" />
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <div className="flex justify-between">
            <div className="h-3 skeleton-shimmer rounded w-1/4" />
            <div className="h-5 skeleton-shimmer rounded w-1/3" />
          </div>
          <div className="h-8 skeleton-shimmer rounded-lg" />
          <div className="h-9 skeleton-shimmer rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// Category Skeleton
function CategorySkeleton() {
  return <div className="h-28 skeleton-shimmer rounded-2xl" />;
}

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [serverWaking, setServerWaking] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const loadData = (attempt = 0) => {
    setLoadingProducts(true);
    setLoadingCategories(true);
    setServerWaking(false);

    // Show "server waking" message after 5s
    const wakingTimer = setTimeout(() => setServerWaking(true), 5000);

    Promise.allSettled([
      fetchCategories(),
      fetchProducts({ limit: 8, sort: 'createdAt', order: 'desc' }),
    ]).then(([catsResult, prodsResult]) => {
      clearTimeout(wakingTimer);
      setServerWaking(false);

      if (catsResult.status === 'fulfilled') {
        setCategories(catsResult.value);
      }
      if (prodsResult.status === 'fulfilled') {
        setFeaturedProducts(prodsResult.value.products || []);
      }

      setLoadingCategories(false);
      setLoadingProducts(false);
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const categoryMap: Record<string, string> = {};
  categories.forEach((cat) => { categoryMap[cat._id] = cat.name; });

  return (
    <div className="space-y-0 pb-0 overflow-x-hidden">

      {/* ─── 1. HERO SECTION — Renders INSTANTLY (no data needed) ─── */}
      <section className="relative min-h-[88vh] flex items-center py-16 lg:py-24 overflow-hidden border-b border-slate-100/60">
        {/* Ambient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50/80 via-white to-slate-50/90" />
        <div className="absolute inset-0 grid-pattern opacity-60" />
        {/* Orbs */}
        <div className="gradient-orb gradient-orb-sky absolute w-[500px] h-[500px] top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 hidden lg:block" />
        <div className="gradient-orb gradient-orb-teal absolute w-[400px] h-[400px] bottom-0 right-0 translate-x-1/4 translate-y-1/4 hidden lg:block" />
        <div className="gradient-orb gradient-orb-indigo absolute w-[300px] h-[300px] top-0 right-1/3 -translate-y-1/4 hidden md:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

            {/* Right Column: Hero Copy */}
            <div className="lg:col-span-7 space-y-7 text-right">
              <div className="animate-fade-in-down">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 border border-sky-200/80 text-sky-700 text-xs font-bold shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-sky-500 animate-pulse-subtle" />
                  المتجر الطبي الأول لتجهيزات طب الأسنان
                </span>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '80ms', opacity: 0 }}>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-black text-slate-900 tracking-tight leading-[1.2]">
                  تجهيزات ومعدات<br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-l from-sky-500 via-sky-600 to-sky-800">
                    طب الأسنان
                  </span>
                  <br />
                  <span className="text-slate-700">بأعلى المعايير الطبية</span>
                </h1>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '160ms', opacity: 0 }}>
                <p className="text-slate-500 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
                  منصة متخصصة لتوفير الأدوات، المستلزمات الجراحية، ومواد الترميم والتشخيص
                  لعيادات ومراكز طب الأسنان. طلب مباشر وتوصيل عاجل.
                </p>
              </div>

              {/* Search Bar */}
              <div className="animate-fade-in-up" style={{ animationDelay: '240ms', opacity: 0 }}>
                <div className="relative max-w-2xl">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/25 via-sky-400/15 to-sky-600/25 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
                    <form
                      action="/products"
                      method="GET"
                      className="relative flex items-center bg-white border border-slate-200/90 rounded-2xl shadow-[0_4px_24px_rgba(2,132,199,0.08)] hover:shadow-[0_8px_32px_rgba(2,132,199,0.12)] focus-within:border-sky-400 focus-within:shadow-[0_0_0_4px_rgba(2,132,199,0.08)] p-1.5 transition-all duration-300"
                    >
                      <div className="pr-3 text-slate-300">
                        <Search className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        name="search"
                        placeholder="ابحث عن أداة، مادة حشوة، أو جهاز تعقيم..."
                        className="w-full h-11 sm:h-12 bg-transparent text-xs sm:text-sm px-2 outline-none placeholder:text-slate-400 font-medium text-slate-800 text-right"
                      />
                      <Button
                        type="submit"
                        variant="clinical"
                        size="lg"
                        className="h-9 sm:h-10 px-5 rounded-xl font-bold shadow-sm text-xs shrink-0"
                      >
                        بحث سريع
                      </Button>
                    </form>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="animate-fade-in-up flex flex-wrap items-center gap-4" style={{ animationDelay: '320ms', opacity: 0 }}>
                <Link href="/products">
                  <Button variant="clinical" size="lg" className="rounded-xl px-7 font-bold text-sm gap-2 shadow-md shadow-sky-600/20">
                    تصفح الكتالوج الكامل <ArrowLeft className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/products" className="text-sm font-bold text-slate-500 hover:text-sky-600 transition-colors flex items-center gap-1.5 group">
                  عرض التصنيفات
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="animate-fade-in-up pt-2 grid grid-cols-3 gap-3 border-t border-slate-200/50" style={{ animationDelay: '400ms', opacity: 0 }}>
                {[
                  { icon: BadgeCheck, label: 'معتمد أخصائياً' },
                  { icon: Truck, label: 'شحن لكافة المناطق' },
                  { icon: ShieldCheck, label: 'طلب مباشر مؤكد' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-xs font-bold text-slate-600">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-sky-600" />
                    </div>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Left Column: Hero Image */}
            <div className="lg:col-span-5 relative animate-scale-in" style={{ animationDelay: '160ms' }}>
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-tr from-sky-400/20 to-sky-200/20 blur-2xl" />
                <div className="relative rounded-[28px] overflow-hidden border-[3px] border-white shadow-[0_24px_60px_rgba(2,132,199,0.18),0_8px_24px_rgba(0,0,0,0.06)] bg-slate-100 aspect-square">
                  <Image
                    src="/photo_2026-07-28_02-11-17.jpg"
                    alt="تجهيزات طب الأسنان - DENTIQ"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. STATS BAR ─── */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-0 max-w-lg mx-auto">
            <div className="relative py-8 px-6 text-center space-y-2">
              <div className="absolute left-0 inset-y-4 w-px bg-slate-100" />
              <span className="block text-4xl sm:text-5xl font-black text-slate-900 font-mono tracking-tight">100%</span>
              <div className="flex items-center justify-center gap-1.5">
                <div className="w-5 h-5 rounded-md bg-sky-50 flex items-center justify-center">
                  <ShieldCheck className="w-3 h-3 text-sky-600" />
                </div>
                <p className="text-xs font-bold text-slate-500">أصالة وجودة معتمدة</p>
              </div>
            </div>
            <div className="py-8 px-6 text-center space-y-2">
              <span className="block text-4xl sm:text-5xl font-black text-sky-600 font-mono tracking-tight">24–48</span>
              <div className="flex items-center justify-center gap-1.5">
                <div className="w-5 h-5 rounded-md bg-sky-50 flex items-center justify-center">
                  <Zap className="w-3 h-3 text-sky-600" />
                </div>
                <p className="text-xs font-bold text-slate-500">ساعة تجهيز وتوصيل</p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ─── 3. CATEGORIES (Client-side fetch, skeleton while loading) ─── */}
      <section className="py-16 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-end justify-between">
            <div className="space-y-1 text-right">
              <p className="text-xs font-bold text-sky-600 uppercase tracking-wider">التصنيفات</p>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                التصنيفات الرئيسية
                <span className="text-slate-300 mr-2">للمستلزمات الطبية</span>
              </h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors group">
              كافة التصنيفات <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
            {loadingCategories
              ? Array.from({ length: 6 }).map((_, i) => <CategorySkeleton key={i} />)
              : categories.map((cat, i) => {
                  const Icon = getCategoryIcon(cat.name);
                  return (
                    <Link key={cat._id} href={`/products?category=${cat._id}`} className="group animate-fade-in-up" style={{ animationDelay: `${i * 50}ms`, opacity: 0 }}>
                      <div className="p-4 sm:p-5 text-center flex flex-col items-center gap-3 bg-white rounded-2xl border border-slate-200/70 hover:border-sky-300 hover:shadow-md hover:shadow-sky-500/8 transition-all duration-300 feature-card-3d cursor-pointer">
                        <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-slate-700 group-hover:text-sky-600 transition-colors line-clamp-2 text-center leading-snug">
                          {cat.name}
                        </span>
                      </div>
                    </Link>
                  );
                })}
          </div>
        </div>
      </section>

      {/* ─── 4. FEATURED PRODUCTS (Client-side, skeleton while loading) ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-end justify-between">
            <div className="space-y-1 text-right">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-sky-50 flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 text-sky-600" />
                </div>
                <p className="text-xs font-bold text-sky-600 uppercase tracking-wider">الأحدث</p>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">أدوات ومواد سنية مختارة</h2>
              <p className="text-slate-400 text-xs">أحدث ما وصل لكتالوج دينتيك</p>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors group">
              عرض الكتالوج الكامل <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {loadingProducts ? (
            <>
              {/* Mobile: horizontal skeleton */}
              <div className="snap-scroll-x sm:hidden">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="w-[200px]"><ProductSkeleton /></div>
                ))}
              </div>
              {/* Desktop: grid skeleton */}
              <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
              </div>
            </>
          ) : featuredProducts.length > 0 ? (
            <>
              {/* Mobile: horizontal scroll */}
              <div className="snap-scroll-x sm:hidden">
                {featuredProducts.map((product) => (
                  <div key={product._id} className="w-[200px]">
                    <ProductCard product={product} categoryName={categoryMap[product.categoryId]} />
                  </div>
                ))}
              </div>
              {/* Desktop: grid */}
              <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {featuredProducts.map((product, i) => (
                  <div key={product._id} className="animate-fade-in-up" style={{ animationDelay: `${i * 50}ms`, opacity: 0 }}>
                    <ProductCard product={product} categoryName={categoryMap[product.categoryId]} priority={i < 4} />
                  </div>
                ))}
              </div>
              <div className="sm:hidden mt-4">
                <Link href="/products">
                  <Button variant="outline" className="w-full rounded-xl text-xs font-bold border-sky-200 text-sky-600">
                    عرض الكتالوج الكامل <ArrowLeft className="w-4 h-4 mr-1" />
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="py-16 bg-white rounded-2xl border border-slate-100 text-center space-y-4">
              <div className="empty-state-icon">
                <Activity className="w-8 h-8 text-sky-300" />
              </div>
              <p className="text-slate-600 font-medium text-sm">لا توجد منتجات معروضة حالياً</p>
            </div>
          )}
        </div>
      </section>

      {/* ─── 5. CTA BANNER ─── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-sky-950 via-slate-900 to-sky-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-1/2 w-[400px] h-[400px] rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[250px] h-[250px] rounded-full bg-sky-400/10 blur-2xl pointer-events-none" />
            <div className="absolute inset-0 grid-pattern opacity-10" />

            <div className="relative z-10 max-w-2xl space-y-5 text-right">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold">
                <Sparkles className="w-3 h-3" /> خدمة الأطباء والعيادات التخصصية
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold leading-snug">
                طلب مباشر وسريع لتجهيز<br />
                <span className="text-sky-400">العيادة بدون تعقيدات</span>
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-lg">
                تصفح المواد والأدوات السنية، اختر الكميات المطلوبة مباشرة، وقدم طلبك فوراً
                برقم الهاتف وعنوان التوصيل ليقوم فريقنا بتجهيز شحنتك على الفور.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link href="/products">
                  <Button variant="clinical" size="lg" className="rounded-xl px-8 font-bold text-xs shadow-lg shadow-sky-600/30">
                    بدء الطلب المباشر <ArrowLeft className="w-4 h-4 mr-2" />
                  </Button>
                </Link>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-sky-400" />آمن 100%</span>
                  <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-sky-400" />تجهيز فوري</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
