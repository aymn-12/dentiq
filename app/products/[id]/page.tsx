'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { fetchProductById, fetchCategories } from '../../../lib/api';
import { Product, Category } from '../../../types';
import { useOrder } from '../../../context/OrderContext';
import {
  ArrowRight,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
  Award,
  Truck,
  Zap,
  Package,
  Layers,
  ChevronLeft,
} from 'lucide-react';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;
  const router = useRouter();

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-pulse">
        <div className="h-8 bg-slate-200 rounded-full w-32"></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 aspect-square bg-slate-200 rounded-3xl"></div>
          <div className="lg:col-span-7 space-y-5">
            <div className="h-10 bg-slate-200 rounded-xl w-3/4"></div>
            <div className="h-6 bg-slate-200 rounded-lg w-1/3"></div>
            <div className="h-20 bg-slate-100 rounded-2xl w-full"></div>
            <div className="h-12 bg-slate-200 rounded-xl w-full"></div>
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
        <button
          onClick={() => router.push('/products')}
          className="inline-flex items-center text-sky-600 hover:text-sky-700 font-bold text-xs gap-1"
        >
          <ArrowRight className="w-4 h-4" /> العودة لكافة المنتجات
        </button>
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      
      {/* ─── Back Button (Bookora Style) ─── */}
      <button
        onClick={() => router.back()}
        className="group inline-flex items-center gap-2.5 text-sm font-bold text-slate-600 hover:text-slate-900 transition-all duration-200"
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-full border border-slate-200 bg-white group-hover:bg-slate-100 group-hover:border-slate-300 transition-all shadow-xs">
          <ArrowRight className="h-4 w-4 text-slate-600 group-hover:text-slate-900" />
        </span>
        <span>العودة للكتالوج</span>
      </button>

      {/* ─── Main Product Showcase Grid ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Image Showcase Gallery */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-4/3 w-full bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md flex items-center justify-center p-2 group">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 45vw"
              onError={() => setImgError(true)}
              className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute top-3 right-3 z-10">
              {isAvailable ? (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs">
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

          {/* Multiple Thumbnails Gallery */}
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
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl overflow-hidden border-2 shrink-0 p-1.5 transition-all ${
                      activeImgIndex === idx ? 'border-sky-600 ring-2 ring-sky-500/20' : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={thumbUrl} alt="" fill unoptimized className="object-contain p-1" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Product Meta & Purchasing Controls */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          
          {/* Header & Badges */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              {categoryName && (
                <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-lg border border-sky-100 inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-sky-600" />
                  {categoryName}
                </span>
              )}
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg inline-flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-slate-500" />
                منتج طبي معتمد
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-snug">
              {product.name}
            </h1>
          </div>

          {/* Price Box */}
          <div className="p-4 sm:p-5 bg-slate-50/80 rounded-2xl border border-slate-200/70 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-500 block">السعر الطبي المعتمد</span>
              <span className="text-xs text-emerald-600 font-semibold">شامل التجهيز للعيادة</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">
                {product.price ? product.price.toLocaleString('en-US') : 0}
              </span>
              <span className="text-sm font-extrabold text-sky-600">د.ع</span>
            </div>
          </div>

          {/* Quantity Selection & Actions */}
          {isAvailable ? (
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">حدد الكمية المطلوب إضافتها:</span>
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-200 touch-active"
                    aria-label="إنقاص"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-extrabold text-slate-900">{selectedQty}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.min(product.stock, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-200 touch-active"
                    aria-label="زيادة"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons Row (Bookora Action Styling) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                {/* Direct Order Button */}
                <button
                  type="button"
                  onClick={handleQuickOrder}
                  className="h-12 px-6 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2 flex-1 touch-active"
                >
                  <Zap className="w-4 h-4" /> طلب مباشر وتأكيد الآن
                </button>

                {/* Add to Order Button */}
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`h-12 px-6 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all touch-active ${
                    isAdded
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-700 border border-slate-200/80'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <CheckCircle className="w-4 h-4" /> تمت الإضافة
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> إضافة للقائمة
                    </>
                  )}
                </button>
              </div>

              {existingInOrder && (
                <p className="text-xs text-center text-sky-600 font-bold bg-sky-50 p-2.5 rounded-xl border border-sky-100">
                  يوجد حالياً {existingInOrder.quantity} قطعة من هذا المنتج في قائمة الطلب.
                </p>
              )}
            </div>
          ) : (
            <div className="p-4 bg-slate-100 rounded-2xl text-center text-slate-500 font-bold text-xs flex items-center justify-center">
              <AlertCircle className="w-4 h-4 ml-2 text-slate-400" /> هذا المنتج غير متوفر حالياً بالمخزون.
            </div>
          )}

          {/* Description & Specifications (Bookora Style Box) */}
          <div className="pt-6 border-t border-slate-200/70 space-y-3">
            <h2 className="text-base font-bold text-slate-900">الوصف الطبي والمواصفات:</h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-slate-50/70 p-4 sm:p-5 rounded-2xl border border-slate-200/60 font-sans">
              {product.description || 'مستلزمات ومعدات أسنان تخصصية عالية الجودة للاستخدام في العيادات والمستشفيات.'}
            </p>
          </div>

          {/* Clinical Assurance Badges */}
          <div className="pt-4 border-t border-slate-200/60 grid grid-cols-3 gap-2 text-center text-xs text-slate-500 font-bold">
            <div className="flex flex-col items-center space-y-1">
              <ShieldCheck className="w-5 h-5 text-sky-600" />
              <span>جودة معتمدة</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <Truck className="w-5 h-5 text-sky-600" />
              <span>توصيل للعيادة</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <Award className="w-5 h-5 text-sky-600" />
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
