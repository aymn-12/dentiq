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
} from 'lucide-react';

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
        <div className="h-4 bg-slate-200 rounded w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 aspect-4/3 bg-slate-200 rounded-2xl"></div>
          <div className="md:col-span-6 space-y-4">
            <div className="h-8 bg-slate-200 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
            <div className="h-20 bg-slate-100 rounded w-full"></div>
            <div className="h-10 bg-slate-200 rounded w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="p-8 bg-red-50 text-red-700 rounded-2xl max-w-md mx-auto border border-red-200 text-sm font-bold">
          {error || 'المنتج غير موجود'}
        </div>
        <Link
          href="/products"
          className="inline-flex items-center text-sky-600 hover:text-sky-700 font-bold text-xs"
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 space-x-reverse text-xs font-semibold text-slate-500">
        <Link href="/" className="hover:text-sky-600 transition-colors">
          الرئيسية
        </Link>
        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
        <Link href="/products" className="hover:text-sky-600 transition-colors">
          المنتجات
        </Link>
        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
        <span className="text-slate-900 font-bold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left: Gallery */}
        <div className="md:col-span-6 space-y-4">
          <div className="relative aspect-4/3 w-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs flex items-center justify-center p-3">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              onError={() => setImgError(true)}
              className="object-contain p-2"
            />
            <div className="absolute top-4 right-4 z-10">
              {isAvailable ? (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 ml-2"></span>
                  متوفر بالمخزون ({product.stock} قطعة)
                </span>
              ) : (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-500 border border-slate-200">
                  غير متوفر حالياً
                </span>
              )}
            </div>
          </div>

          {/* Thumbnails if multiple */}
          {images.length > 1 && (
            <div className="flex items-center space-x-3 space-x-reverse overflow-x-auto pb-2">
              {images.map((img, idx) => {
                const thumbUrl = getImageUrl(img) || '/photo_2026-07-28_02-11-17.jpg';
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveImgIndex(idx);
                      setImgError(false);
                    }}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImgIndex === idx ? 'border-sky-600 ring-2 ring-sky-500/20' : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={thumbUrl} alt="" fill unoptimized className="object-cover" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Meta & Purchase Box */}
        <div className="md:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
          <div className="space-y-2">
            {categoryName && (
              <span className="text-xs font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block">
                {categoryName}
              </span>
            )}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">{product.name}</h1>
          </div>

          {/* Price */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">السعر المعتمد:</span>
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {product.price ? product.price.toLocaleString('en-US') : 0}
              </span>
              <span className="text-sm font-bold text-sky-600 mr-1.5">د.ع</span>
            </div>
          </div>

          {/* Medical Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">الوصف الطبي والمواصفات:</h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line bg-slate-50/50 p-4 rounded-xl border border-slate-100">
              {product.description || 'مستلزمات طب أسنان عالية الجودة للاستخدام في العيادات التخصصية والمستشفيات.'}
            </p>
          </div>

          {/* Quantity & Order Actions */}
          {isAvailable ? (
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">حدد الكمية المطلوبة:</span>
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                    className="w-12 h-12 sm:w-10 sm:h-10 flex items-center justify-center text-slate-700 hover:bg-slate-200"
                    aria-label="إنقاص"
                  >
                    <Minus className="w-5 h-5 sm:w-4 sm:h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-extrabold text-slate-900">{selectedQty}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.min(product.stock, q + 1))}
                    className="w-12 h-12 sm:w-10 sm:h-10 flex items-center justify-center text-slate-700 hover:bg-slate-200"
                    aria-label="زيادة"
                  >
                    <Plus className="w-5 h-5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`py-3.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center transition-all ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <CheckCircle className="w-4 h-4 ml-2" /> تم الإضافة لقائمة الطلب
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 ml-2" /> إضافة لقائمة الطلب
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleQuickOrder}
                  className="py-3.5 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center"
                >
                  طلب مباشر وتأكيد الآن
                </button>
              </div>

              {existingInOrder && (
                <p className="text-xs text-center text-sky-600 font-bold bg-sky-50 p-2 rounded-lg border border-sky-100">
                  يوجد حالياً {existingInOrder.quantity} قطعة من هذا المنتج في قائمة الطلب.
                </p>
              )}
            </div>
          ) : (
            <div className="p-4 bg-slate-100 rounded-xl text-center text-slate-500 font-bold text-xs flex items-center justify-center">
              <AlertCircle className="w-4 h-4 ml-2" /> هذا المنتج غير متوفر حالياً بالمخزون.
            </div>
          )}

          {/* Clinical Assurance */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs sm:text-[11px] text-slate-500 font-medium">
            <div className="flex flex-col items-center space-y-1">
              <ShieldCheck className="w-5 h-5 sm:w-5 sm:h-5 text-sky-600" />
              <span>جودة معتمدة</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <Truck className="w-5 h-5 sm:w-5 sm:h-5 text-sky-600" />
              <span>توصيل للعيادة</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <Award className="w-5 h-5 sm:w-5 sm:h-5 text-sky-600" />
              <span>ضمان الأصالة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Sticky Order Bottom Bar */}
      {isAvailable && (
        <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-xl border-t border-slate-200/80 p-3 sm:hidden z-40 shadow-2xl flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-slate-400 font-bold block">السعر الطبي</span>
            <span className="text-base font-black text-slate-900 font-mono">
              {product.price ? product.price.toLocaleString('en-US') : 0} <span className="text-xs font-sans font-bold text-sky-600">د.ع</span>
            </span>
          </div>
          <button
            type="button"
            onClick={handleQuickOrder}
            className="flex-1 py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-sm touch-active text-center"
          >
            طلب مباشر وتأكيد الآن
          </button>
        </div>
      )}
    </div>
  );
}
