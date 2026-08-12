'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '../../types';
import { useCategories } from '../../hooks/useCategories';
import { useProductsInfinite } from '../../hooks/useProducts';
import { useProductSuggestions } from '../../hooks/useProductSuggestions';
import { useDebounce } from '../../hooks/useDebounce';
import ProductCard from '../../components/ProductCard';
import { ProductQuickViewModal } from '../../components/ProductQuickViewModal';
import {
  Search,
  Layers,
  RefreshCw,
  PackageX,
  X,
  SlidersHorizontal,
  Package,
  FlaskConical,
  ShieldCheck,
  Pill,
  Stethoscope,
  Loader2,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

// Category icon mapping
const getCategoryIcon = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('تشخيص') || n.includes('فحص')) return Stethoscope;
  if (n.includes('مواد') || n.includes('حشو') || n.includes('ترميم')) return Pill;
  if (n.includes('جراح') || n.includes('أداة') || n.includes('ادوات')) return FlaskConical;
  if (n.includes('تعقيم') || n.includes('معقم')) return ShieldCheck;
  if (n.includes('تجهيز') || n.includes('معدات')) return Package;
  return Layers;
};

// Product Skeleton
function ProductSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col">
      <div className="aspect-4/3 bg-slate-100 dark:bg-slate-800 animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-4/5 animate-pulse" />
        <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-full animate-pulse" />
        <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-3/4 animate-pulse" />
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex justify-between">
            <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-1/4 animate-pulse" />
            <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded w-1/3 animate-pulse" />
          </div>
          <div className="h-8 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" />
          <div className="h-9 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // ── URL-driven state ─────────────────────────────────────────────────────
  const category = searchParams.get('category') || '';
  const q = searchParams.get('search') || '';

  const [searchInput, setSearchInput] = useState(q);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const debouncedSearch = useDebounce(searchInput, 200); // reduced to 200ms
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Sync input with URL
  useEffect(() => {
    if (q !== searchInput) setSearchInput(q);
  }, [q]);

  // Push debounced search to URL
  useEffect(() => {
    if (debouncedSearch !== q) {
      updateFilters({ search: debouncedSearch.trim() || undefined });
    }
  }, [debouncedSearch]);

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ── Autocomplete suggestions (fast, dedicated endpoint) ─────────────────
  const debouncedSuggest = useDebounce(searchInput, 200);
  const { data: suggestions = [], isLoading: suggestionsLoading } = useProductSuggestions(
    debouncedSuggest,
    showSuggestions
  );

  // ── URL update helper ────────────────────────────────────────────────────
  const updateFilters = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (!value) params.delete(key);
      else params.set(key, value);
    });
    const qs = params.toString();
    const isSearch = 'search' in updates;
    if (isSearch) {
      router.replace(`/products${qs ? `?${qs}` : ''}`, { scroll: false });
    } else {
      router.push(`/products${qs ? `?${qs}` : ''}`, { scroll: false });
    }
  };

  // ── Infinite Query ───────────────────────────────────────────────────────
  const {
    data: productsData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error: queryError,
  } = useProductsInfinite({
    search: q.trim() || undefined,
    category: category || undefined,
    sort: 'createdAt',
    order: 'desc',
    limit: 12,
  });

  const products = productsData?.pages.flatMap((page) => page.products) || [];
  const total = productsData?.pages[0]?.pagination?.total || 0;
  const error = isError ? (queryError as Error).message : null;

  // ── IntersectionObserver sentinel ────────────────────────────────────────
  const sentinelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // ── Data ─────────────────────────────────────────────────────────────────
  const { data: categories = [] } = useCategories();

  const handleCategorySelect = (catId: string) => {
    const next = category === catId ? undefined : catId;
    updateFilters({ category: next });
  };

  const handleSuggestionClick = (id: string) => {
    setShowSuggestions(false);
    router.push(`/products/${id}`);
  };

  const clearAllFilters = () => {
    setSearchInput('');
    router.push('/products');
  };

  const hasActiveFilters = !!category || !!q;
  const isSearching = debouncedSearch !== searchInput || isLoading;

  return (
    <div className="min-h-screen bg-slate-50/40 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Page Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-0.5 sm:space-y-1">
          <p className="text-[10px] sm:text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">الكتالوج الطبي الشامل</p>
          <h1 className="text-lg sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight break-words">
            مستلزمات وتجهيزات طب الأسنان
          </h1>
          <p className="text-slate-400 dark:text-slate-400 text-[10px] sm:text-sm">
            {isLoading
              ? 'جاري التحميل...'
              : total > 0
              ? `${total} منتج متاح للطلب`
              : 'استعرض أدوات التشخيص، مواد الترميم، والمعدات الجراحية'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* ─── Filter Toolbar ─── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden transition-colors duration-300">

          {/* Search bar with Autocomplete */}
          <div className="p-4 flex items-center gap-3">
            <div ref={searchRef} className="flex-1 relative">
              {/* Input */}
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10">
                {isSearching && searchInput.length > 0
                  ? <Loader2 className="w-4 h-4 animate-spin text-sky-500" />
                  : <Search className="w-4 h-4" />
                }
              </div>
              <input
                type="text"
                placeholder="ابحث باسم المنتج أو التصنيف..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setShowSuggestions(false);
                }}
                className="w-full h-11 pr-10 pl-4 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400 transition-all text-right font-medium text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                suppressHydrationWarning
              />

              {/* ── Autocomplete Dropdown ── */}
              {showSuggestions && searchInput.trim().length >= 2 && (
                <div className="absolute top-full right-0 left-0 mt-2 z-50 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden">
                  {/* Loading skeleton */}
                  {suggestionsLoading && (
                    <div className="p-3 space-y-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3 px-2 py-1">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse shrink-0" />
                          <div className="flex-1 space-y-1.5">
                            <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-3/4 animate-pulse" />
                            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded w-1/3 animate-pulse" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Results */}
                  {!suggestionsLoading && suggestions.length > 0 && (
                    <ul>
                      {suggestions.map((s) => (
                        <li key={s.id}>
                          <button
                            type="button"
                            onClick={() => handleSuggestionClick(s.id)}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-right"
                          >
                            {/* Thumbnail */}
                            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0 relative">
                              {s.thumbnail ? (
                                <Image
                                  src={s.thumbnail}
                                  alt={s.name}
                                  fill
                                  unoptimized
                                  className="object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Package className="w-4 h-4 text-slate-400" />
                                </div>
                              )}
                            </div>
                            {/* Info */}
                            <div className="flex-1 min-w-0 text-right">
                              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{s.name}</p>
                              <p className="text-xs text-sky-600 dark:text-sky-400 font-bold">
                                {s.price ? `${s.price.toLocaleString('en-US')} ر.س` : 'السعر عند الطلب'}
                              </p>
                            </div>
                            {/* Stock badge */}
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                              s.stock > 0
                                ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                            }`}>
                              {s.stock > 0 ? 'متوفر' : 'نفد'}
                            </span>
                          </button>
                        </li>
                      ))}

                      {/* "See all results" footer */}
                      <li className="border-t border-slate-100 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => {
                            setShowSuggestions(false);
                            updateFilters({ search: searchInput.trim() || undefined });
                          }}
                          className="w-full px-4 py-2.5 text-xs font-bold text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-900/20 transition-colors text-center"
                        >
                          عرض كل نتائج "{searchInput.trim()}"
                        </button>
                      </li>
                    </ul>
                  )}

                  {/* No results */}
                  {!suggestionsLoading && suggestions.length === 0 && (
                    <div className="px-4 py-4 text-sm text-slate-400 text-center">
                      لا توجد نتائج لـ "{searchInput.trim()}"
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`h-11 px-4 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
                showFilters || hasActiveFilters
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">الفلاتر</span>
              {hasActiveFilters && (
                <span className="w-5 h-5 rounded-full bg-white/30 text-[10px] font-black flex items-center justify-center">
                  {(category ? 1 : 0) + (q ? 1 : 0)}
                </span>
              )}
            </button>
          </div>

          {/* Category chips */}
          {categories.length > 0 && (
            <div className="border-t border-slate-100 dark:border-slate-800 p-4 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5 text-sky-500" />
                  <span>التصنيفات الطبية</span>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1 px-0.5 max-w-full">
                  <button
                    onClick={() => handleCategorySelect('')}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold border ${
                      !category
                        ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    جميع الأصناف
                  </button>
                  {categories.map((cat) => {
                    const Icon = getCategoryIcon(cat.name);
                    const isActive = category === cat._id;
                    return (
                      <button
                        key={cat._id}
                        onClick={() => handleCategorySelect(cat._id)}
                        className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold border flex items-center gap-1.5 ${
                          isActive
                            ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Icon className="w-3 h-3 shrink-0" />
                        <span className="whitespace-nowrap">{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  مسح جميع الفلاتر
                </button>
              )}
            </div>
          )}
        </div>

        {/* ─── Products Grid ─── */}
        {error ? (
          <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
              <PackageX className="w-8 h-8 text-red-400" />
            </div>
            <p className="text-red-700 dark:text-red-300 text-sm font-bold">{error}</p>
            <button onClick={() => window.location.reload()} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-sky-600 transition-colors">
              <RefreshCw className="w-3.5 h-3.5" /> إعادة المحاولة
            </button>
          </div>
        ) : (
          <>
            {isLoading && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                {Array.from({ length: 12 }).map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            )}

            {!isLoading && products.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <PackageX className="w-8 h-8 text-slate-400" />
                </div>
                <div>
                  <p className="font-black text-slate-700 dark:text-slate-200 text-lg">لا توجد منتجات</p>
                  <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">جرّب تعديل الفلاتر أو البحث بكلمات مختلفة</p>
                </div>
                {hasActiveFilters && (
                  <button onClick={clearAllFilters} className="text-sm font-bold text-sky-600 hover:underline">
                    مسح الفلاتر
                  </button>
                )}
              </div>
            )}

            {!isLoading && products.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                {products.map((product, i) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    priority={i < 4}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}

            {/* IntersectionObserver Sentinel */}
            <div ref={sentinelRef} className="h-1" />

            {isFetchingNextPage && (
              <div className="flex justify-center py-8">
                <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-sm font-medium">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>جاري تحميل المزيد...</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {quickViewProduct && (
        <ProductQuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50/40 dark:bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
