'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { fetchProducts, fetchCategories } from '../../lib/api';
import { Product, Category } from '../../types';
import { useDebounce } from '../../hooks/useDebounce';
import ProductCard from '../../components/ProductCard';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Card } from '../../components/ui/card';
import {
  Search,
  Layers,
  ChevronRight,
  ChevronLeft,
  RefreshCw,
  PackageX,
  Check,
  Package,
  X,
} from 'lucide-react';

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';
  const initialInStock = searchParams.get('inStock') === 'true';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters state
  const [search, setSearch] = useState(initialSearch);
  const debouncedSearch = useDebounce(search, 300);

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [inStockOnly, setInStockOnly] = useState(initialInStock);
  const [page, setPage] = useState(initialPage);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, pages: 1 });

  // Sync state from URL query parameters on navigation
  useEffect(() => {
    const q = searchParams.get('search') || '';
    if (q !== search) {
      setSearch(q);
    }
    setSelectedCategory(searchParams.get('category') || '');
    setInStockOnly(searchParams.get('inStock') === 'true');
    if (searchParams.get('page')) setPage(parseInt(searchParams.get('page') || '1', 10));
  }, [searchParams]);

  // Load categories list live from GET /api/categories
  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  // Update URL query parameters when search or filters change
  const updateQueryParams = (newParams: Record<string, string | null>) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    Object.entries(newParams).forEach(([key, val]) => {
      if (val === null || val === '') {
        current.delete(key);
      } else {
        current.set(key, val);
      }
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

  // Fetch products live from backend GET /api/products
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetchProducts({
      search: debouncedSearch.trim(),
      category: selectedCategory,
      inStock: inStockOnly,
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
        if (isMounted) {
          setError(err.message || 'حدث خطأ أثناء تحميل المنتجات من الخادم');
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [debouncedSearch, selectedCategory, inStockOnly, page]);

  const handleCategorySelect = (catId: string) => {
    const nextCat = selectedCategory === catId ? '' : catId;
    setSelectedCategory(nextCat);
    setPage(1);
    updateQueryParams({ category: nextCat || null, page: '1' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    updateQueryParams({ search: search.trim() || null, page: '1' });
  };

  const handleInStockToggle = () => {
    const nextVal = !inStockOnly;
    setInStockOnly(nextVal);
    setPage(1);
    updateQueryParams({ inStock: nextVal ? 'true' : null, page: '1' });
  };

  const clearAllFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setInStockOnly(false);
    setPage(1);
    router.replace('/products');
  };

  const categoryMap: Record<string, string> = {};
  categories.forEach((c) => {
    categoryMap[c._id] = c.name;
  });

  const activeCategoryObj = categories.find((c) => c._id === selectedCategory);
  const hasActiveFilters = !!selectedCategory || !!inStockOnly || !!debouncedSearch;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-2 border-b border-slate-200/80 pb-6">
        <Badge variant="secondary" className="px-3.5 py-1 text-xs font-bold bg-sky-50 text-sky-800 border border-sky-100">
          <Package className="w-3.5 h-3.5 ml-1.5 text-sky-600" /> الكتالوج الطبي الشامل
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          مستلزمات وتجهيزات طب الأسنان
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm">
          استعرض أدوات التشخيص، مواد الترميم، والحشوات مع تصفية التصنيفات مباشرة.
        </p>
      </div>

      {/* Filter Toolbar Card */}
      <Card className="p-5 shadow-xs border border-slate-200/80 rounded-2xl bg-white space-y-4">
        {/* Main Filter Bar: Search + Category Select + Stock Filter (No Sort Dropdown) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search Input */}
          <form onSubmit={handleSearchSubmit} className="md:col-span-5 relative">
            <Input
              type="text"
              placeholder="ابحث باسم المنتج أو الأداة..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-10 pl-4 h-11 text-xs sm:text-sm rounded-xl"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-600 transition-colors"
              aria-label="بحث"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Category Select Dropdown */}
          <div className="md:col-span-4">
            <select
              value={selectedCategory || 'all'}
              onChange={(e) => handleCategorySelect(e.target.value === 'all' ? '' : e.target.value)}
              className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-bold text-slate-700 h-11"
            >
              <option value="all">جميع الأصناف (التصنيفات)</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* In-Stock Filter Toggle */}
          <div className="md:col-span-3 flex items-center justify-end">
            <Button
              type="button"
              onClick={handleInStockToggle}
              variant={inStockOnly ? 'success' : 'outline'}
              className="h-11 px-4 text-xs font-bold rounded-xl w-full justify-center"
            >
              <span
                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ml-1.5 ${
                  inStockOnly ? 'bg-white text-emerald-700 border-white' : 'border-slate-400'
                }`}
              >
                {inStockOnly && <Check className="w-2.5 h-2.5" />}
              </span>
              المتوفر بالمخزون فقط
            </Button>
          </div>
        </div>

        {/* Category Chips Bar */}
        {categories.length > 0 && (
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Layers className="w-3.5 h-3.5 text-sky-600" />
              <span>الأصناف والتصنيفات:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCategorySelect('')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === ''
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                جميع الأصناف
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => handleCategorySelect(cat._id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat._id
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Active Filter Badges */}
        {hasActiveFilters && (
          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap text-xs">
            <span className="text-slate-400 font-bold text-[11px] ml-1">الفلاتر النشطة:</span>
            {activeCategoryObj && (
              <Badge
                variant="secondary"
                className="bg-sky-50 text-sky-800 border border-sky-200 gap-1 px-2.5 py-1 cursor-pointer font-bold"
                onClick={() => handleCategorySelect(selectedCategory)}
              >
                صنف: {activeCategoryObj.name}
                <X className="h-3 w-3 text-sky-600 hover:text-sky-900" />
              </Badge>
            )}
            {inStockOnly && (
              <Badge
                variant="success"
                className="gap-1 px-2.5 py-1 cursor-pointer font-bold"
                onClick={handleInStockToggle}
              >
                المتوفر بالمخزون فقط
                <X className="h-3 w-3" />
              </Badge>
            )}
            {debouncedSearch && (
              <Badge
                variant="outline"
                className="gap-1 px-2.5 py-1 cursor-pointer font-bold border-sky-300 text-sky-900 bg-sky-50/50"
                onClick={() => {
                  setSearch('');
                  updateQueryParams({ search: null, page: '1' });
                }}
              >
                بحث: {debouncedSearch}
                <X className="h-3 w-3" />
              </Badge>
            )}

            <button
              onClick={clearAllFilters}
              className="text-xs font-bold text-slate-400 hover:text-red-600 transition-colors mr-auto flex items-center gap-1"
            >
              <X className="h-3.5 w-3.5" /> مسح الفلاتر
            </button>
          </div>
        )}
      </Card>

      {/* Main Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 space-y-3 animate-pulse">
              <div className="w-full aspect-4/3 bg-slate-200 rounded-xl"></div>
              <div className="h-4 bg-slate-200 rounded w-3/4"></div>
              <div className="h-3 bg-slate-100 rounded w-full"></div>
              <div className="h-9 bg-slate-200 rounded-xl pt-2"></div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="py-12 bg-red-50 border border-red-200 text-center rounded-2xl p-6 space-y-3">
          <p className="text-red-700 text-xs font-bold">{error}</p>
          <Button onClick={() => setPage(1)} variant="outline" size="sm">
            <RefreshCw className="w-3.5 h-3.5 ml-1" /> إعادة المحاولة
          </Button>
        </div>
      ) : products.length === 0 ? (
        <Card className="py-16 text-center space-y-4 rounded-3xl border border-slate-100">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
            <PackageX className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <h3 className="text-base font-bold text-slate-900">لم يتم العثور على أي منتجات مطابقة</h3>
          <p className="text-slate-500 text-xs max-w-sm mx-auto">
            لا توجد منتجات بالخادم مطابقة للفلاتر أو كلمة البحث الحالية.
          </p>
          <Button onClick={clearAllFilters} variant="secondary" size="sm" className="rounded-xl font-bold">
            إعادة ضبط الفلاتر
          </Button>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                categoryName={categoryMap[product.categoryId]}
              />
            ))}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-6">
              <Button
                disabled={page <= 1}
                onClick={() => {
                  const nextP = page - 1;
                  setPage(nextP);
                  updateQueryParams({ page: nextP.toString() });
                }}
                variant="outline"
                size="sm"
                className="rounded-xl"
              >
                <ChevronRight className="w-4 h-4 ml-1" /> السابقة
              </Button>

              <span className="text-xs font-bold text-slate-700 px-4 py-2 bg-white rounded-xl border border-slate-200">
                صفحة {pagination.page} من {pagination.pages}
              </span>

              <Button
                disabled={page >= pagination.pages}
                onClick={() => {
                  const nextP = page + 1;
                  setPage(nextP);
                  updateQueryParams({ page: nextP.toString() });
                }}
                variant="outline"
                size="sm"
                className="rounded-xl"
              >
                التالية <ChevronLeft className="w-4 h-4 mr-1" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500 text-xs">
          جاري تحميل الكتالوج...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
