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
    <div className="group relative rounded-2xl overflow-hidden border border-slate-200/80 bg-white hover:border-sky-300/80 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 flex flex-col justify-between">
      {/* Top Image Container — 4:3 Standard Ratio */}
      <div className="relative aspect-4/3 w-full bg-white p-2 overflow-hidden flex items-center justify-center border-b border-slate-100/80">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            unoptimized
            priority={priority}
            sizes="(max-width: 639px) 50vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            onError={() => setImgError(true)}
            className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <Image
            src="/photo_2026-07-28_02-11-17.jpg"
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 639px) 50vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}

        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Stock Status Badge — top left */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10">
          {isAvailable ? (
            <span className="px-2 py-0.5 sm:py-1 rounded-lg text-[9px] sm:text-[10px] font-bold bg-emerald-600 text-white backdrop-blur-md flex items-center gap-1 shadow-xs">
              متوفر
            </span>
          ) : (
            <span className="px-2 py-0.5 sm:py-1 rounded-lg text-[9px] sm:text-[10px] font-bold bg-slate-100/95 text-slate-500 backdrop-blur-md border border-slate-200 shadow-xs">
              غير متوفر
            </span>
          )}
        </div>

        {/* Quick View Overlay (Hover on Desktop, Tap area on Mobile) */}
        <Link
          href={`/products/${product._id}`}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-slate-900/10 backdrop-blur-[2px]"
        >
          <span className="bg-white text-slate-900 text-[11px] font-bold px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 border border-slate-100">
            <Eye className="w-3.5 h-3.5 text-sky-600" /> عرض التفاصيل
          </span>
        </Link>
      </div>

      {/* Content Section */}
      <div className="p-2.5 sm:p-3.5 flex-grow flex flex-col justify-between space-y-2 sm:space-y-3">
        <div>
          {categoryName && (
            <span className="text-[10px] font-bold text-sky-600 truncate block mb-1">
              {categoryName}
            </span>
          )}
          <Link href={`/products/${product._id}`} className="block">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 sm:line-clamp-1 leading-snug group-hover:text-sky-600 transition-colors duration-200">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Actions */}
        <div className="pt-2 sm:pt-2.5 border-t border-slate-100 space-y-2">
          {/* Price Row */}
          <div className="flex items-center justify-between">
            <span className="text-[9px] sm:text-[10px] text-slate-400 font-bold">السعر الطبي</span>
            <div className="flex items-baseline gap-1">
              <span className="text-sm sm:text-base font-black text-slate-900 tracking-tight leading-none">
                {product.price ? product.price.toLocaleString('en-US') : 0}
              </span>
              <span className="text-[9px] sm:text-[10px] font-extrabold text-sky-600 leading-none">د.ع</span>
            </div>
          </div>

          {isAvailable ? (
            <div className="space-y-1.5 sm:space-y-2">
              {/* Qty + Add Row */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Quantity Stepper */}
                <div className="flex items-center rounded-lg overflow-hidden border border-slate-200 bg-slate-50 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); setSelectedQty((q) => Math.max(1, q - 1)); }}
                    className="w-7 h-7 sm:w-7 sm:h-7 flex items-center justify-center text-slate-500 hover:bg-slate-200 active:bg-slate-300 transition-colors touch-active"
                    aria-label="إنقاص"
                  >
                    <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                  <span className="w-6 sm:w-7 text-center text-[11px] sm:text-xs font-bold text-slate-800">{selectedQty}</span>
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); setSelectedQty((q) => Math.min(product.stock, q + 1)); }}
                    className="w-7 h-7 sm:w-7 sm:h-7 flex items-center justify-center text-slate-500 hover:bg-slate-200 active:bg-slate-300 transition-colors touch-active"
                    aria-label="زيادة"
                  >
                    <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                </div>

                {/* Add to Order Button */}
                <button
                  onClick={handleAdd}
                  className={`flex-grow h-7 sm:h-8 rounded-lg text-[10px] sm:text-[11px] font-bold flex items-center justify-center gap-1 transition-all duration-200 touch-active ${
                    isAdded
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-700 border border-slate-200 hover:border-sky-200'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-check-bounce" /> إضافة
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> إضافة
                    </>
                  )}
                </button>
              </div>

              {/* Quick Order Button */}
              <button
                onClick={handleQuickOrder}
                className="w-full h-8 sm:h-9 rounded-xl text-[11px] sm:text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center gap-1.5 transition-all duration-200 shadow-sm active:scale-[0.98] touch-active"
              >
                <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> طلب مباشر الآن
              </button>

              {existingInOrder && (
                <p className="text-[9px] sm:text-[10px] text-center text-sky-600 font-semibold truncate">
                  مضاف بالطلب ({existingInOrder.quantity} قطعة)
                </p>
              )}
            </div>
          ) : (
            <button
              disabled
              className="w-full h-8 sm:h-9 rounded-xl text-[11px] sm:text-xs font-bold bg-slate-100 text-slate-400 flex items-center justify-center gap-1 cursor-not-allowed"
            >
              <AlertCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> غير متوفر
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
