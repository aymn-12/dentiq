'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchProductById, fetchCategories } from '../../../lib/api';
import { Product, Category } from '../../../types';
import { useOrder } from '../../../context/OrderContext';
import {
  ChevronLeft,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
  Award,
  Truck,
  ArrowRight,
  Zap,
} from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from '@/components/ui/carousel';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const { addToOrder, openDrawer, items } = useOrder();

  const [product, setProduct] = useState<Product | null>(null);
  const [categoryName, setCategoryName] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedQty, setSelectedQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!carouselApi) return;
    carouselApi.on('select', () => {
      setActiveImgIndex(carouselApi.selectedScrollSnap());
    });
  }, [carouselApi]);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    Promise.all([fetchProductById(productId), fetchCategories()])
      .then(([prod, categories]) => {
        if (isMounted) {
          setProduct(prod);
          const foundCat = categories.find((c) => c._id === prod.categoryId);
          if (foundCat) setCategoryName(foundCat.name);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'فشل في تحميل تفاصيل المنتج');
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [productId]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 aspect-4/3 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
          <div className="md:col-span-6 space-y-4">
            <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
            <div className="h-20 bg-slate-100 dark:bg-slate-800/60 rounded w-full"></div>
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="p-8 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 rounded-2xl max-w-md mx-auto border border-red-200 dark:border-red-900 text-sm font-bold">
          {error || 'المنتج غير موجود'}
        </div>
        <Link
          href="/products"
          className="inline-flex items-center text-sky-600 dark:text-sky-400 hover:text-sky-700 font-bold text-xs"
        >
          <ArrowRight className="w-4 h-4 ml-1" /> العودة لكافة المنتجات
        </Link>
      </div>
    );
  }

  const getImageUrl = (imgObj: any) => {
    if (!imgObj) return null;
    if (typeof imgObj === 'string' && imgObj.trim()) return imgObj.trim();
    if (typeof imgObj === 'object' && imgObj.url && imgObj.url.trim()) return imgObj.url.trim();
    return null;
  };

  const images = product.images && product.images.length > 0 ? product.images : ['/photo_2026-07-28_02-11-17.jpg'];
  const currentImgUrl = getImageUrl(images[activeImgIndex]);
  const mainImage = !imgError && currentImgUrl ? currentImgUrl : '/photo_2026-07-28_02-11-17.jpg';

  const isAvailable = product.stock > 0 && product.isActive !== false;
  const existingInOrder = items.find((i) => i.product._id === product._id);

  const handleAdd = () => {
    if (!isAvailable) return;
    addToOrder(product, selectedQty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleQuickOrder = () => {
    if (!isAvailable) return;
    addToOrder(product, selectedQty);
    openDrawer();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 sm:py-8 space-y-8 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 space-x-reverse text-xs font-semibold text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
          الرئيسية
        </Link>
        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
        <Link href="/products" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
          المنتجات
        </Link>
        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
        <span className="text-slate-900 dark:text-white font-bold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left: Gallery with Carousel when multiple images exist */}
        <div className="md:col-span-6 space-y-4">
          {images.length > 1 ? (
            <div className="space-y-4">
              <Carousel
                setApi={setCarouselApi}
                opts={{ loop: true, direction: 'rtl' }}
                dir="rtl"
                className="w-full"
              >
                <CarouselContent>
                  {images.map((img, idx) => {
                    const imgUrl = getImageUrl(img) || '/photo_2026-07-28_02-11-17.jpg';
                    return (
                      <CarouselItem key={idx}>
                        <div className="relative aspect-4/3 w-full bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-center p-3">
                          <Image
                            src={imgUrl}
                            alt={`${product.name} - ${idx + 1}`}
                            fill
                            unoptimized
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-contain p-2"
                          />
                        </div>
                      </CarouselItem>
                    );
                  })}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>

              {/* Thumbnails sync with Carousel */}
              <div className="flex items-center space-x-3 space-x-reverse overflow-x-auto pb-2">
                {images.map((img, idx) => {
                  const thumbUrl = getImageUrl(img) || '/photo_2026-07-28_02-11-17.jpg';
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveImgIndex(idx);
                        carouselApi?.scrollTo(idx);
                      }}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                        activeImgIndex === idx
                          ? 'border-sky-600 ring-2 ring-sky-500/20 scale-[1.02]'
                          : 'border-slate-200 dark:border-slate-700 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image src={thumbUrl} alt="" fill unoptimized className="object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="relative aspect-4/3 w-full bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-center p-3">
              <Image
                src={mainImage}
                alt={product.name}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                onError={() => setImgError(true)}
                className="object-contain p-2"
              />
            </div>
          )}
        </div>

        {/* Right: Product Meta & Purchase Box */}
        <div className="md:col-span-6 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
          <div className="space-y-2">
            {categoryName && (
              <span className="text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40 px-3 py-1 rounded-full border border-sky-100 dark:border-sky-800 inline-block">
                {categoryName}
              </span>
            )}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">{product.name}</h1>
          </div>

          {/* Price */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">السعر المعتمد:</span>
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono">
                {product.price ? product.price.toLocaleString('en-US') : 0}
              </span>
              <span className="text-sm font-bold text-sky-600 dark:text-sky-400 mr-1.5">د.ع</span>
            </div>
          </div>

          {/* Availability Status Card */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">حالة التوفر:</span>
            {isAvailable ? (
              <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800">
                متوفر بالمخزون ({product.stock} قطعة)
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                غير متوفر حالياً
              </span>
            )}
          </div>

          {/* Medical Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">الوصف الطبي والمواصفات:</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              {product.description || 'مستلزمات طب أسنان عالية الجودة للاستخدام في العيادات التخصصية والمستشفيات.'}
            </p>
          </div>

          {/* Quantity & Order Actions */}
          {isAvailable ? (
            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">حدد الكمية المطلوبة:</span>
                <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                    className="w-12 h-12 sm:w-10 sm:h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                    aria-label="إنقاص"
                  >
                    <Minus className="w-5 h-5 sm:w-4 sm:h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-extrabold text-slate-900 dark:text-white">{selectedQty}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.min(product.stock, q + 1))}
                    className="w-12 h-12 sm:w-10 sm:h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                    aria-label="زيادة"
                  >
                    <Plus className="w-5 h-5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3">
                <button
                  onClick={handleAdd}
                  className={`h-11 sm:h-12 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    isAdded
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/50 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {isAdded ? <CheckCircle className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                  {isAdded ? 'تمت الإضافة' : 'إضافة إلى قائمة الطلب'}
                </button>

                <button
                  onClick={handleQuickOrder}
                  className="h-11 sm:h-12 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white flex items-center justify-center gap-2 shadow-md shadow-sky-600/20 transition-all"
                >
                  <Zap className="w-4 h-4" /> طلب مباشر الآن
                </button>
              </div>

              {existingInOrder && (
                <p className="text-xs text-center text-sky-600 dark:text-sky-400 font-semibold">
                  محدد حالياً في قائمة الطلب ({existingInOrder.quantity} قطعة)
                </p>
              )}
            </div>
          ) : (
            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl text-center text-slate-400 dark:text-slate-500 text-xs font-bold flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4" /> هذا المنتج غير متوفر بالمخزون حالياً
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
