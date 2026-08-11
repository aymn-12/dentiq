'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { fetchProducts, fetchCategories } from '../../lib/api';
import { Product, Category } from '../../types';
import { useDebounce } from '../../hooks/useDebounce';
import ProductCard from '../../components/ProductCard';
import { ProductQuickViewModal } from '../../components/ProductQuickViewModal';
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
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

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

  // Fetch products when search, category, or page changes
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    const query: Record<string, any> = {
      page,
      limit: 12,
      sort: 'createdAt',
      order: 'desc',
    };

    if (debouncedSearch.trim()) query.search = debouncedSearch.trim();
    if (selectedCategory) query.category = selectedCategory;

    fetchProducts(query)
      .then((data) => {
        if (!isMounted) return;
        setProducts(data.products || []);
        if (data.pagination) {
          setPagination(data.pagination);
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
    <div className="min-h-screen bg-slate-50/40 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Page Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-1">
          <p className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">الكتالوج الطبي الشامل</p>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight break-words">
            مستلزمات وتجهيزات طب الأسنان
          </h1>
          <p className="text-slate-400 dark:text-slate-400 text-xs sm:text-sm">
            {pagination.total > 0
              ? `${pagination.total} منتج متاح للطلب`
              : 'استعرض أدوات التشخيص، مواد الترميم، والمعدات الجراحية'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* ─── Filter Toolbar ─── */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden transition-colors duration-300">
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
                className="w-full h-11 pr-10 pl-4 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400 transition-all text-right font-medium text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </form>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`h-11 px-4 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
                showFilters || hasActiveFilters
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-300 hover:text-sky-600'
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
            <div className="border-t border-slate-100 dark:border-slate-800 p-4 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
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
            <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3 flex items-center gap-2 flex-wrap text-xs bg-slate-50/60 dark:bg-slate-800/40">
              <span className="text-slate-400 dark:text-slate-500 font-bold text-[11px]">الفلاتر النشطة:</span>
              {activeCategoryObj && (
                <button
                  onClick={() => handleCategorySelect(selectedCategory)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 font-bold hover:bg-sky-100 transition-colors"
                >
                  صنف: {activeCategoryObj.name}
                  <X className="w-3 h-3" />
                </button>
              )}
              {debouncedSearch && (
                <button
                  onClick={() => { setSearch(''); updateQueryParams({ search: null, page: '1' }); }}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-bold hover:bg-slate-200 transition-colors"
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="py-16 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-center rounded-2xl space-y-4">
            <div className="empty-state-icon" style={{ background: 'linear-gradient(135deg,#fef2f2,#fee2e2)' }}>
              <PackageX className="w-8 h-8 text-red-400" />
            </div>
            <p className="text-red-700 dark:text-red-300 text-sm font-bold">{error}</p>
            <Button onClick={() => setPage(1)} variant="outline" size="sm" className="rounded-xl gap-2">
              <RefreshCw className="w-3.5 h-3.5" /> إعادة المحاولة
            </Button>
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center space-y-5">
            <div className="empty-state-icon">
              <PackageX className="w-8 h-8 text-sky-300 dark:text-sky-500" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">لم يتم العثور على منتجات مطابقة</h3>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 break-words">لم يتم العثور على منتجات مطابقة</h3>
              <p className="text-slate-400 dark:text-slate-500 text-xs max-w-xs mx-auto">
                حاول تغيير كلمة البحث أو إعادة ضبط الفلاتر لعرض جميع المنتجات.
              </p>
            </div>
            <Button onClick={clearAllFilters} size="sm" className="rounded-xl font-bold bg-sky-600 text-white hover:bg-sky-700 shadow-md shadow-sky-600/20">
              إعادة ضبط الفلاتر
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 pb-8 sm:pb-0">
              {products.map((product, i) => (
                <div
                  key={product._id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${Math.min(i * 40, 320)}ms`, opacity: 0 }}
                >
                  <ProductCard
                    product={product}
                    categoryName={categoryMap[product.categoryId]}
                    onQuickView={(p) => setQuickViewProduct(p)}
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
                  className="flex items-center gap-2 h-10 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-sky-300 dark:hover:border-sky-600 hover:text-sky-600 dark:hover:text-sky-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="w-4 h-4" /> السابقة
                </button>

                <div className="flex items-center gap-1.5">
                  {Array.from({ length: Math.min(pagination.pages, 7) }, (_, i) => {
                    const p = i + 1;
                    return (
                      <button
                        key={p}
                        onClick={() => {
                          setPage(p);
                          updateQueryParams({ page: p.toString() });
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-10 h-10 rounded-xl text-xs font-bold transition-all ${
                          page === p
                            ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-300'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>

                <button
                  disabled={page >= pagination.pages}
                  onClick={() => {
                    const nextP = page + 1;
                    setPage(nextP);
                    updateQueryParams({ page: nextP.toString() });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2 h-10 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-sky-300 dark:hover:border-sky-600 hover:text-sky-600 dark:hover:text-sky-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  التالية <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50/40 dark:bg-slate-950 py-12 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-sky-600 border-t-transparent animate-spin" />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
