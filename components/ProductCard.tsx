'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product, isProductImage, isImageUrl } from '../types';
import { useOrder } from '../context/OrderContext';
import { useToast } from './ui/toast';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle,
  AlertCircle,
  Eye,
  Zap,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  categoryName?: string;
  priority?: boolean;
}

export default function ProductCard({ product, categoryName, priority = false }: ProductCardProps) {
  const { addToOrder, openDrawer, items } = useOrder();
  const { toast } = useToast();
  const [selectedQty, setSelectedQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const existingInOrder = items.find((i) => i.product._id === product._id);

  // Extract image URL accurately whether product.images is string[] or object[]
  const getImageUrl = (): string | null => {
    if (imgError || !product.images || product.images.length === 0) return null;
    
    const firstImage = product.images[0];
    
    // Handle string URLs
    if (isImageUrl(firstImage)) {
      return firstImage.trim();
    }
    
    // Handle ProductImage objects
    if (isProductImage(firstImage)) {
      return firstImage.url.trim();
    }
    
    return null;
  };

  const primaryImage = getImageUrl();


  const isAvailable = product.stock > 0 && product.isActive !== false;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAvailable) return;

    addToOrder(product, selectedQty);
    setIsAdded(true);
    toast(`تمت إضافة "${product.name}" إلى الطلب ✓`, 'success');
    setTimeout(() => setIsAdded(false), 1800);
  };

  const handleQuickOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAvailable) return;

    addToOrder(product, selectedQty);
    openDrawer();
    toast(`تمت إضافة "${product.name}" — افتح الطلب لإتمامه`, 'info');
  };

  return (
    <div className="group relative rounded-2xl overflow-hidden border border-slate-200/80 bg-white card-hover flex flex-col justify-between">
      {/* Top Image Container */}
      <div className="relative aspect-4/3 w-full bg-slate-50 overflow-hidden card-image-zoom">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            unoptimized
            priority={priority}
            sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
          />
        ) : (
          <Image
            src="/photo_2026-07-28_02-11-17.jpg"
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
          />
        )}

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Category Badge — top right */}
        {categoryName && (
          <div className="absolute top-2.5 right-2.5 z-10">
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-white/92 text-sky-700 backdrop-blur-sm border border-sky-100 shadow-xs">
              {categoryName}
            </span>
          </div>
        )}

        {/* Stock Status Badge — top left */}
        <div className="absolute top-2.5 left-2.5 z-10">
          {isAvailable ? (
            <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-50/95 text-emerald-700 backdrop-blur-sm border border-emerald-200 flex items-center gap-1 shadow-xs">
              متوفر
            </span>
          ) : (
            <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-slate-100/95 text-slate-500 backdrop-blur-sm border border-slate-200 shadow-xs">
              غير متوفر
            </span>
          )}
        </div>

        {/* Quick View Hover Overlay */}
        <Link
          href={`/products/${product._id}`}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <span className="bg-white text-slate-800 text-[11px] font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 border border-slate-100">
            <Eye className="w-3.5 h-3.5 text-sky-600" /> عرض المواصفات
          </span>
        </Link>
      </div>

      {/* Content Section */}
      <div className="p-3.5 flex-grow flex flex-col justify-between space-y-3">
        <div>
          <Link href={`/products/${product._id}`} className="block">
            <h3 className="text-sm font-bold text-slate-900 line-clamp-1 leading-snug group-hover:text-sky-600 transition-colors duration-200">
              {product.name}
            </h3>
          </Link>
          <p className="text-slate-400 text-[11px] line-clamp-2 mt-1 leading-relaxed">
            {product.description || 'مستلزمات ومعدات أسنان تخصصية عالية الجودة.'}
          </p>
        </div>

        {/* Price & Actions */}
        <div className="pt-2.5 border-t border-slate-100 space-y-2.5">
          {/* Price Row */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-semibold">السعر الطبي</span>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-black text-slate-900 tracking-tight leading-none">
                {product.price ? product.price.toLocaleString('en-US') : 0}
              </span>
              <span className="text-[10px] font-extrabold text-sky-600 leading-none">د.ع</span>
            </div>
          </div>

          {isAvailable ? (
            <div className="space-y-2">
              {/* Qty + Add Row */}
              <div className="flex items-center gap-2">
                {/* Quantity Stepper */}
                <div className="flex items-center rounded-lg overflow-hidden border border-slate-200 bg-slate-50 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); setSelectedQty((q) => Math.max(1, q - 1)); }}
                    className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center text-slate-500 hover:bg-slate-200 active:bg-slate-300 transition-colors"
                    aria-label="إنقاص"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-7 text-center text-xs font-bold text-slate-800">{selectedQty}</span>
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); setSelectedQty((q) => Math.min(product.stock, q + 1)); }}
                    className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center text-slate-500 hover:bg-slate-200 active:bg-slate-300 transition-colors"
                    aria-label="زيادة"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Order Button */}
                <button
                  onClick={handleAdd}
                  className={`flex-grow h-8 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all duration-200 ${
                    isAdded
                      ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/30'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-700 border border-slate-200 hover:border-sky-200'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5 animate-check-bounce" /> تمت الإضافة
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" /> إضافة للطلب
                    </>
                  )}
                </button>
              </div>

              {/* Quick Order Button */}
              <button
                onClick={handleQuickOrder}
                className="w-full h-9 rounded-xl text-xs font-bold bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-700 hover:to-sky-800 text-white flex items-center justify-center gap-1.5 transition-all duration-200 shadow-sm shadow-sky-600/20 hover:shadow-md hover:shadow-sky-600/25 active:scale-[0.98]"
              >
                <Zap className="w-3.5 h-3.5" /> طلب مباشر الآن
              </button>

              {existingInOrder && (
                <p className="text-[10px] text-center text-sky-600 font-semibold">
                  مضاف بالطلب ({existingInOrder.quantity} قطعة)
                </p>
              )}
            </div>
          ) : (
            <button
              disabled
              className="w-full h-9 rounded-xl text-xs font-bold bg-slate-100 text-slate-400 flex items-center justify-center gap-1.5 cursor-not-allowed"
            >
              <AlertCircle className="w-3.5 h-3.5" /> غير متوفر حالياً
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
