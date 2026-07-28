import React from 'react';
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
  CheckCircle2,
  BadgeCheck,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';

export const revalidate = 60;

export default async function HomePage() {
  let featuredProducts: Product[] = [];
  let categories: Category[] = [];
  let inStockProducts: Product[] = [];
  let errorMsg: string | null = null;

  try {
    const [productsRes, categoriesRes, inStockRes] = await Promise.all([
      fetchProducts({ limit: 8, sort: 'createdAt', order: 'desc' }),
      fetchCategories(),
      fetchProducts({ limit: 4, inStock: true }),
    ]);

    featuredProducts = productsRes.products || [];
    categories = categoriesRes || [];
    inStockProducts = inStockRes.products || [];
  } catch (err: any) {
    errorMsg = err.message || 'فشل في تحميل البيانات من الخادم الخارجي';
  }

  const categoryMap: Record<string, string> = {};
  categories.forEach((cat) => {
    categoryMap[cat._id] = cat.name;
  });

  return (
    <div className="space-y-20 pb-20 overflow-x-hidden">
      {/* 1. HERO SECTION WITH CLEAN IMAGE ONLY */}
      <section className="relative pt-10 pb-20 lg:py-24 bg-gradient-to-b from-sky-50/70 via-white to-slate-50 border-b border-slate-100 overflow-hidden">
        {/* Ambient Gradient Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[350px] md:h-[350px] bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Right Column: Hero Copy & Search Bar */}
            <div className="lg:col-span-7 space-y-8 text-right">
              <div className="space-y-4">
                <Badge variant="secondary" className="px-4 py-1.5 text-xs font-bold bg-sky-100/80 text-sky-800 border border-sky-200/80 shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 ml-2 text-sky-600 animate-pulse" />
                  المتجر الطبي الأول لتجهيزات طب الأسنان
                </Badge>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.25]">
                  تجهيزات ومعدات طب الأسنان <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-sky-700 to-sky-900">
                    بأعلى المعايير الطبية المعتمدة
                  </span>
                </h1>

                <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-medium">
                  منصة متخصصة لتوفير الأدوات، المستلزمات الجراحية، ومواد الترميم والتشخيص لعيادات ومراكز طب الأسنان بطلب مباشر وتوصيل عاجل.
                </p>
              </div>

               {/* Bookora Style Hero Search Bar */}
               <div className="relative max-w-full sm:max-w-xl md:max-w-2xl">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/30 via-sky-400/20 to-sky-600/30 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
                  <form
                    action="/products"
                    method="GET"
                    className="relative flex items-center bg-white border border-slate-200/90 rounded-2xl shadow-lg focus-within:ring-2 focus-within:ring-sky-500/20 focus-within:border-sky-500 p-1.5 transition-all"
                  >
                    <input
                      type="text"
                      name="search"
                      placeholder="ابحث عن أداة، مادة حشوة، أو جهاز تعقيم..."
                      className="w-full h-12 sm:h-14 bg-transparent text-xs sm:text-sm px-4 outline-none placeholder:text-slate-400 font-medium text-slate-800"
                    />
                    <Button
                      type="submit"
                      variant="clinical"
                      size="lg"
                      className="h-10 sm:h-12 px-6 rounded-xl font-bold shadow-md shadow-sky-600/20 text-xs shrink-0"
                    >
                      <Search className="w-4 h-4 ml-1.5" />
                      بحث سريع
                    </Button>
                  </form>
                </div>
              </div>

              {/* Action Buttons & Badges */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="/products">
                  <Button variant="clinical" size="lg" className="rounded-xl px-7 font-bold text-xs">
                    تصفح الكتالوج الكامل <ArrowLeft className="w-4 h-4 mr-2" />
                  </Button>
                </Link>
              </div>

              {/* Quick Trust Badges Bar */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/60">
                <div className="flex items-center space-x-2 space-x-reverse text-xs font-bold text-slate-700">
                  <BadgeCheck className="w-5 h-5 sm:w-4.5 sm:h-4.5 text-sky-600 shrink-0" />
                  <span>معتمد أخصائياً</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse text-xs font-bold text-slate-700">
                  <Truck className="w-5 h-5 sm:w-4.5 sm:h-4.5 text-sky-600 shrink-0" />
                  <span>شحن لكافة المناطق</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse text-xs font-bold text-slate-700">
                  <ShieldCheck className="w-5 h-5 sm:w-4.5 sm:h-4.5 text-sky-600 shrink-0" />
                  <span>طلب مباشر مؤكد</span>
                </div>
              </div>
            </div>

            {/* Left Column: Hero Dental Image Only */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Soft Sky Blue Glow Ambient Halo */}
                <div className="absolute -inset-2 rounded-[36px] bg-gradient-to-tr from-sky-400/30 to-sky-200/30 blur-2xl"></div>

                {/* Clean Image Container with Thick White Border & Rounded Corners */}
                <div className="relative rounded-[32px] overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(2,132,199,0.18)] bg-slate-100 aspect-square sm:aspect-square">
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

      {/* 2. STATS & CLINICAL SERVICE METRICS BAR (ONLY AUTHENTICITY & DELIVERY HOURS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="p-4 text-center space-y-1 md:border-l border-slate-100">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">100%</span>
            <p className="text-xs font-bold text-slate-500">أصالة وجودة معتمدة</p>
          </div>
          <div className="p-4 text-center space-y-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-sky-600 font-mono">24/48</span>
            <p className="text-xs font-bold text-slate-500">ساعة تجهيز وتوصيل</p>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SHOWCASE GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-slate-200/60 pb-4">
          <div>
            <Badge variant="secondary" className="mb-1 text-xs">تصفح الكتالوج</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">التصنيفات الرئيسية لمستلزمات الأسنان</h2>
          </div>
          <Link href="/products" className="hidden sm:flex items-center text-xs font-bold text-sky-600 hover:text-sky-700">
            كافة التصنيفات <ArrowLeft className="w-3.5 h-3.5 mr-1" />
          </Link>
        </div>

        {categories.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link key={cat._id} href={`/products?category=${cat._id}`} className="group">
                <Card className="p-5 text-center flex flex-col items-center justify-center space-y-3 hover:border-sky-300 hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 sm:w-10 sm:h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-2xs">
                    <Layers className="w-6 h-6 sm:w-5 sm:h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-1">
                    {cat.name}
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-8 bg-slate-50 rounded-2xl text-center text-slate-500 text-xs">
            جاري تحميل تصنيفات المتجر...
          </div>
        )}
      </section>

      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200/60 pb-4 gap-4">
          <div>
            <Badge variant="secondary" className="mb-1 text-xs">أحدث التجهيزات</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">أدوات ومواد سنية مختارة لعيادتك</h2>
          </div>
          <Link href="/products" className="inline-flex items-center text-xs font-bold text-sky-600 hover:text-sky-700">
            عرض الكتالوج الكامل <ArrowLeft className="w-4 h-4 mr-1" />
          </Link>
        </div>

        {errorMsg ? (
          <div className="p-8 bg-red-50 text-red-700 rounded-2xl text-center text-sm border border-red-200">
            {errorMsg}
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                categoryName={categoryMap[product.categoryId]}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 bg-white rounded-2xl border border-slate-100 text-center space-y-3">
            <Activity className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-slate-600 font-medium text-sm">لا توجد منتجات معروضة حالياً</p>
          </div>
        )}
      </section>

      {/* 5. IN-STOCK QUICK ACCESS SECTION */}
      {inStockProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-sky-50/60 p-6 sm:p-8 rounded-3xl border border-sky-100 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="p-2.5 bg-sky-600 text-white rounded-xl shadow-sm">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">متوفر التسليم الفوري بالمخزون</h3>
                  <p className="text-xs text-slate-500">جاهز للتجهيز والشحن المباشر خلال 24 ساعة</p>
                </div>
              </div>
              <Link href="/products">
                <Button variant="outline" size="sm" className="text-xs font-bold">
                  عرض الكل
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {inStockProducts.map((p) => (
                <ProductCard key={p._id} product={p} categoryName={categoryMap[p.categoryId]} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. CLINICAL PROMISE & DIRECT ORDER CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-5">
            <Badge variant="secondary" className="bg-sky-500/20 text-sky-300 border-sky-400/30 text-xs">
              خدمة الأطباء والعيادات التخصصية
            </Badge>
            <h3 className="text-2xl sm:text-4xl font-extrabold leading-snug">
              طلب مباشر وسريع لتجهيز العيادة بدون تعقيدات حسابات
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              تصفح المواد والأدوات السنية، اختر الكميات المطلوبة مباشرة، وقدم طلبك فوراً برقم الهاتف وعنوان التوصيل ليقوم فريقنا بتجهيز شحنتك على الفور.
            </p>
            <div className="pt-2">
              <Link href="/products">
                <Button variant="clinical" size="lg" className="rounded-xl px-8 font-bold text-xs">
                  بدء الطلب المباشر <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
