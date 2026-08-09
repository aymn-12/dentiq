'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { fetchProducts, fetchCategories } from '../../lib/api';
import { Product, Category } from '../../types';
import { useDebounce } from '../../hooks/useDebounce';
import ProductCard from '../../components/ProductCard';
import { Button } from '../../components/ui/button';
import {
  Search,
  Layers,
  ChevronRight,
  ChevronLeft,
  RefreshCw,
  PackageX,
  X,
  SlidersHorizontal,
  Package,
  FlaskConical,
  ShieldCheck,
  Pill,
  Stethoscope,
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
    <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white flex flex-col">
      <div className="aspect-4/3 skeleton-shimmer" />
      <div className="p-4 space-y-3">
        <div className="h-4 skeleton-shimmer rounded w-4/5" />
        <div className="h-3 skeleton-shimmer rounded w-full" />
        <div className="h-3 skeleton-shimmer rounded w-3/4" />
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <div className="flex justify-between">
            <div className="h-3 skeleton-shimmer rounded w-1/4" />
            <div className="h-5 skeleton-shimmer rounded w-1/3" />
          </div>
          <div className="h-8 skeleton-shimmer rounded-xl" />
          <div className="h-9 skeleton-shimmer rounded-xl" />
        </div>
      </div>
    </div>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState(initialSearch);
  const debouncedSearch = useDebounce(search, 350);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [page, setPage] = useState(initialPage);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, pages: 1 });
  const [showFilters, setShowFilters] = useState(false);

  // Sync state from URL query parameters on navigation
  useEffect(() => {
    const q = searchParams.get('search') || '';
    if (q !== search) setSearch(q);
    setSelectedCategory(searchParams.get('category') || '');
    if (searchParams.get('page')) setPage(parseInt(searchParams.get('page') || '1', 10));
  }, [searchParams]);

  // Load categories
  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  const updateQueryParams = (newParams: Record<string, string | null>) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    Object.entries(newParams).forEach(([key, val]) => {
      if (val === null || val === '') current.delete(key);
      else current.set(key, val);
    });
    router.replace(`/products?${current.toString()}`, { scroll: false });
  };

  // Sync URL when debouncedSearch changes
  useEffect(() => {
    const currentQuery = searchParams.get('search') || '';
    if (debouncedSearch !== currentQuery) {
      updateQueryParams({ search: debouncedSearch.trim() || null, page: '1' });
    }
  }, [debouncedSearch]);

  // Fetch products
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetchProducts({
      search: debouncedSearch.trim(),
      category: selectedCategory,
      sort: 'createdAt',
      order: 'desc',
      page,
      limit: 12,
    })
      .then((data) => {
        if (isMounted) {
          setProducts(data.products || []);
          setPagination(data.pagination || { page: 1, limit: 12, total: 0, pages: 1 });
        }
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'حدث خطأ أثناء تحميل المنتجات');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, [debouncedSearch, selectedCategory, page]);

  const handleCategorySelect = (catId: string) => {
    const nextCat = selectedCategory === catId ? '' : catId;
    setSelectedCategory(nextCat);
    setPage(1);
    updateQueryParams({ category: nextCat || null, page: '1' });
  };

  const clearAllFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setPage(1);
    router.replace('/products');
  };

  const categoryMap: Record<string, string> = {};
  categories.forEach((c) => { categoryMap[c._id] = c.name; });

  const activeCategoryObj = categories.find((c) => c._id === selectedCategory);
  const hasActiveFilters = !!selectedCategory || !!debouncedSearch;

  return (
    <div className="min-h-screen bg-slate-50/40">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-1">
          <p className="text-xs font-bold text-sky-600 uppercase tracking-wider">الكتالوج الطبي الشامل</p>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            مستلزمات وتجهيزات طب الأسنان
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm">
            {pagination.total > 0
              ? `${pagination.total} منتج متاح للطلب`
              : 'استعرض أدوات التشخيص، مواد الترميم، والمعدات الجراحية'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* ─── Filter Toolbar ─── */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          {/* Main search bar */}
          <div className="p-4 flex items-center gap-3">
            <form
              onSubmit={(e) => { e.preventDefault(); setPage(1); updateQueryParams({ search: search.trim() || null, page: '1' }); }}
              className="flex-1 relative"
            >
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="ابحث باسم المنتج أو الأداة..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 pr-10 pl-4 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400 transition-all text-right font-medium"
              />
            </form>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`h-11 px-4 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
                showFilters || hasActiveFilters
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300 hover:text-sky-600'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">الفلاتر</span>
              {hasActiveFilters && (
                <span className="w-5 h-5 rounded-full bg-white/30 text-[10px] font-black flex items-center justify-center">
                  {(selectedCategory ? 1 : 0) + (debouncedSearch ? 1 : 0)}
                </span>
              )}
            </button>
          </div>

          {/* Collapsible Category Chips (Touch Scrollable on Mobile) */}
          {(showFilters || hasActiveFilters) && categories.length > 0 && (
            <div className="border-t border-slate-100 p-4 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5 text-sky-500" />
                  <span>التصنيفات الطبية</span>
                </div>
                {/* Horizontal scrollable category container on mobile */}
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-1 px-0.5 max-w-full">
                  <button
                    onClick={() => handleCategorySelect('')}
                    className={`category-chip shrink-0 touch-active ${selectedCategory === '' ? 'active glow-sky-sm' : 'inactive'}`}
                  >
                    جميع الأصناف
                  </button>
                  {categories.map((cat) => {
                    const Icon = getCategoryIcon(cat.name);
                    const isCatActive = selectedCategory === cat._id;
                    return (
                      <button
                        key={cat._id}
                        onClick={() => handleCategorySelect(cat._id)}
                        className={`category-chip shrink-0 touch-active ${isCatActive ? 'active glow-sky-sm' : 'inactive'}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {cat.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Active filter badges */}
          {hasActiveFilters && (
            <div className="border-t border-slate-100 px-4 py-3 flex items-center gap-2 flex-wrap text-xs bg-slate-50/60">
              <span className="text-slate-400 font-bold text-[11px]">الفلاتر النشطة:</span>
              {activeCategoryObj && (
                <button
                  onClick={() => handleCategorySelect(selectedCategory)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 font-bold hover:bg-sky-100 transition-colors"
                >
                  صنف: {activeCategoryObj.name}
                  <X className="w-3 h-3" />
                </button>
              )}
              {debouncedSearch && (
                <button
                  onClick={() => { setSearch(''); updateQueryParams({ search: null, page: '1' }); }}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 font-bold hover:bg-slate-200 transition-colors"
                >
                  بحث: {debouncedSearch}
                  <X className="w-3 h-3" />
                </button>
              )}
              <button
                onClick={clearAllFilters}
                className="mr-auto flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-red-500 transition-colors"
              >
                <X className="w-3.5 h-3.5" /> مسح الكل
              </button>
            </div>
          )}
        </div>

        {/* ─── Main Products Grid ─── */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="py-16 bg-red-50 border border-red-200 text-center rounded-2xl space-y-4">
            <div className="empty-state-icon" style={{ background: 'linear-gradient(135deg,#fef2f2,#fee2e2)' }}>
              <PackageX className="w-8 h-8 text-red-400" />
            </div>
            <p className="text-red-700 text-sm font-bold">{error}</p>
            <Button onClick={() => setPage(1)} variant="outline" size="sm" className="rounded-xl gap-2">
              <RefreshCw className="w-3.5 h-3.5" /> إعادة المحاولة
            </Button>
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center space-y-5">
            <div className="empty-state-icon">
              <PackageX className="w-8 h-8 text-sky-300" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-800">لم يتم العثور على منتجات مطابقة</h3>
              <p className="text-slate-400 text-xs max-w-xs mx-auto">
                حاول تغيير كلمة البحث أو إعادة ضبط الفلاتر لعرض جميع المنتجات.
              </p>
            </div>
            <Button onClick={clearAllFilters} size="sm" className="rounded-xl font-bold bg-sky-600 text-white hover:bg-sky-700 shadow-md shadow-sky-600/20">
              إعادة ضبط الفلاتر
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {products.map((product, i) => (
                <div
                  key={product._id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${Math.min(i * 40, 320)}ms`, opacity: 0 }}
                >
                  <ProductCard
                    product={product}
                    categoryName={categoryMap[product.categoryId]}
                  />
                </div>
              ))}
            </div>

            {/* ─── Pagination ─── */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-3 pt-6">
                <button
                  disabled={page <= 1}
                  onClick={() => {
                    const nextP = page - 1;
                    setPage(nextP);
                    updateQueryParams({ page: nextP.toString() });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2 h-10 px-4 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:border-sky-300 hover:text-sky-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="w-4 h-4" /> السابقة
                </button>

                <div className="flex items-center gap-1.5">
                  {Array.from({ length: Math.min(pagination.pages, 7) }, (_, i) => {
                    const p = i + 1;
                    const isActive = p === page;
                    return (
                      <button
                        key={p}
                        onClick={() => {
                          setPage(p);
                          updateQueryParams({ page: p.toString() });
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                          isActive
                            ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25'
                            : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300 hover:text-sky-600'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                  {pagination.pages > 7 && (
                    <span className="text-xs text-slate-400 px-1">... {pagination.pages}</span>
                  )}
                </div>

                <button
                  disabled={page >= pagination.pages}
                  onClick={() => {
                    const nextP = page + 1;
                    setPage(nextP);
                    updateQueryParams({ page: nextP.toString() });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2 h-10 px-4 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:border-sky-300 hover:text-sky-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  التالية <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50/40">
          <div className="bg-white border-b border-slate-100 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
              <div className="h-3 w-32 skeleton-shimmer rounded" />
              <div className="h-8 w-64 skeleton-shimmer rounded" />
              <div className="h-3 w-48 skeleton-shimmer rounded" />
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col">
                  <div className="aspect-4/3 skeleton-shimmer" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 skeleton-shimmer rounded w-4/5" />
                    <div className="h-3 skeleton-shimmer rounded w-full" />
                    <div className="h-9 skeleton-shimmer rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
