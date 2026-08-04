'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchProducts } from '../lib/api';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import {
  ShieldCheck,
  Truck,
  ArrowLeft,
  Sparkles,
  Search,
  BadgeCheck,
  Zap,
  TrendingUp,
  ChevronRight,
  Activity,
  Package,
} from 'lucide-react';
import { Button } from '../components/ui/button';

// Skeleton Component matching Bookora grid
function ProductSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white flex flex-col">
      <div className="aspect-4/3 skeleton-shimmer" />
      <div className="p-3.5 space-y-3">
        <div className="h-4 skeleton-shimmer rounded w-4/5" />
        <div className="h-3 skeleton-shimmer rounded w-full" />
        <div className="h-3 skeleton-shimmer rounded w-3/4" />
        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <div className="flex justify-between items-center">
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

export default function HomePage() {
  const [latestProducts, setLatestProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch last 15 products strictly
    fetchProducts({ limit: 15, sort: 'createdAt', order: 'desc' })
      .then((res) => setLatestProducts(res.products || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-0 pb-0 overflow-x-hidden">

      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative min-h-[88vh] flex items-center py-16 lg:py-24 overflow-hidden border-b border-slate-100/60">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50/80 via-white to-slate-50/90" />
        <div className="absolute inset-0 grid-pattern opacity-60" />
        
        {/* Ambient Glow Orbs */}
        <div className="gradient-orb gradient-orb-sky absolute w-[500px] h-[500px] top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 hidden lg:block" />
        <div className="gradient-orb gradient-orb-teal absolute w-[400px] h-[400px] bottom-0 right-0 translate-x-1/4 translate-y-1/4 hidden lg:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

            {/* Hero Copy */}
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

              {/* CTA Buttons */}
              <div className="animate-fade-in-up flex flex-wrap items-center gap-4" style={{ animationDelay: '320ms', opacity: 0 }}>
                <Link href="/products">
                  <Button variant="clinical" size="lg" className="rounded-xl px-7 font-bold text-sm gap-2 shadow-md shadow-sky-600/20">
                    تصفح الكتالوج الكامل <ArrowLeft className="w-4 h-4" />
                  </Button>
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

            {/* Hero Image */}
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

      {/* ─── 3. LATEST 15 PRODUCTS (Bookora Book Listing Style) ─── */}
      <section className="py-16 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Section Header */}
          <div className="flex items-end justify-between border-b border-slate-200/60 pb-5">
            <div className="space-y-1 text-right">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-sky-50 flex items-center justify-center">
                  <Package className="w-3.5 h-3.5 text-sky-600" />
                </div>
                <p className="text-xs font-bold text-sky-600 uppercase tracking-wider">أحدث التجهيزات</p>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                أحدث المنتجات للطلب
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm">
                تصفح أحدث ما وصل لمتجر دينتيك من الأدوات والمستلزمات الطبية
              </p>
            </div>

            <Link href="/products" className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-600 hover:text-sky-700 transition-colors group">
              عرض الكتالوج الكامل ({latestProducts.length}) <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Products Grid — Bookora Style Responsive layout */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {Array.from({ length: 15 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : latestProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {latestProducts.map((product, i) => (
                <div
                  key={product._id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${i * 35}ms`, opacity: 0 }}
                >
                  <ProductCard product={product} priority={i < 5} />
                </div>
              ))}
            </div>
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

      {/* ─── 4. DIRECT ORDER BANNER ─── */}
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
                تصفح المواد ومستلزمات الاسنان, اختر الكميات المطلوبة مباشرة، وقدم طلبك فوراً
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
