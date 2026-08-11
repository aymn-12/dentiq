'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '../types';
import { useOrder } from '../context/OrderContext';
import {
  ShoppingBag,
  Zap,
  CheckCircle,
  Eye,
  Plus,
  Minus,
  AlertCircle,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card';

interface ProductCardProps {
  product: Product;
  categoryName?: string;
  priority?: boolean;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({
  product,
  categoryName,
  priority = false,
  onQuickView,
}: ProductCardProps) {
  const { addToOrder, openDrawer, items } = useOrder();
  const [selectedQty, setSelectedQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isAvailable = product.stock > 0 && product.isActive !== false;
  const existingInOrder = items.find((i) => i.product._id === product._id);

  const getImageUrl = (imgObj: any) => {
    if (!imgObj) return null;
    if (typeof imgObj === 'string' && imgObj.trim()) return imgObj.trim();
    if (typeof imgObj === 'object' && imgObj.url && imgObj.url.trim()) return imgObj.url.trim();
    return null;
  };

  const firstImage =
    product.images && product.images.length > 0 ? getImageUrl(product.images[0]) : null;
  const primaryImage = !imgError && firstImage ? firstImage : '/photo_2026-07-28_02-11-17.jpg';

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAvailable) return;
    addToOrder(product, selectedQty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleQuickOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAvailable) return;
    addToOrder(product, selectedQty);
    openDrawer();
  };

  return (
    <Card>
      {/* Top Image Container */}
      <div className="relative aspect-4/3 w-full bg-slate-50 dark:bg-slate-800/60 overflow-hidden card-image-zoom">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            unoptimized
            priority={priority}
            sizes="(max-width: 639px) 50vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.07]"
          />
        ) : (
          <Image
            src="/photo_2026-07-28_02-11-17.jpg"
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 639px) 50vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.07]"
          />
        )}

        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Category Badge — top right */}
        {categoryName && (
          <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10 max-w-[50%] sm:max-w-[60%] truncate">
            <span className="px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[8px] sm:text-[10px] font-bold bg-white/95 dark:bg-slate-900/95 text-sky-700 dark:text-sky-400 backdrop-blur-md border border-sky-200/80 dark:border-sky-800/80 shadow-xs block truncate">
              {categoryName}
            </span>
          </div>
        )}

        {/* Stock Status Badge — top left */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10">
          {isAvailable ? (
            <span className="px-2 py-0.5 sm:py-1 rounded-lg text-[9px] sm:text-[10px] font-bold bg-emerald-600 text-white backdrop-blur-md flex items-center gap-1 shadow-xs">
              متوفر
            </span>
          ) : (
            <span className="px-2 py-0.5 sm:py-1 rounded-lg text-[9px] sm:text-[10px] font-bold bg-slate-100/95 dark:bg-slate-800/95 text-slate-500 dark:text-slate-400 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-xs">
              غير متوفر
            </span>
          )}
        </div>

        {/* Quick View Overlay (Hover on Desktop, Tap area on Mobile) */}
        <div
          onClick={(e) => {
            if (onQuickView) {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }
          }}
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 bg-slate-900/25 backdrop-blur-[2px] cursor-pointer"
        >
          <button
            type="button"
            className="bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-[11px] font-extrabold px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover/card:translate-y-0 transition-all duration-300 border border-slate-100 dark:border-slate-800 hover:bg-sky-600 hover:text-white"
          >
            <Eye className="w-3.5 h-3.5" /> معاينة سريعة
          </button>
        </div>
      </div>

      {/* Header & Title */}
      <CardHeader className="p-2 sm:p-4 pb-0 sm:pb-0">
        <Link href={`/products/${product._id}`} className="block">
          <CardTitle className="text-xs sm:text-sm font-bold line-clamp-2 leading-snug">
            {product.name}
          </CardTitle>
        </Link>
      </CardHeader>

      {/* Content & Price */}
      <CardContent className="p-2 sm:p-4 pt-1 sm:pt-2 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-2 pt-1">
          <span className="text-[8px] sm:text-[10px] text-slate-400 dark:text-slate-500 font-bold">السعر الطبي</span>
          <div className="flex items-baseline gap-1">
            <span className="text-xs sm:text-base font-black text-slate-900 dark:text-white tracking-tight leading-none">
              {product.price ? product.price.toLocaleString('en-US') : 0}
            </span>
            <span className="text-[8px] sm:text-[10px] font-extrabold text-sky-600 dark:text-sky-400 leading-none">د.ع</span>
          </div>
        </div>
      </CardContent>

      {/* Footer & Actions */}
      <CardFooter className="p-2 sm:p-4 pt-0 flex-col space-y-2">
        {isAvailable ? (
          <div className="w-full space-y-1.5 sm:space-y-2">
            {/* Mobile: 2 columns. Desktop: 1 column + Qty */}
            <div className="flex gap-1.5 sm:gap-2">
              {/* Quantity Stepper (Desktop only) */}
              <div className="hidden sm:flex items-center rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 shrink-0">
                <button
                  type="button"
                  onClick={(e) => { e.preventDefault(); setSelectedQty((q) => Math.max(1, q - 1)); }}
                  className="w-7 h-7 sm:w-7 sm:h-7 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 active:bg-slate-300 transition-colors touch-active"
                  aria-label="إنقاص"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center text-xs font-bold text-slate-800 dark:text-slate-200">{selectedQty}</span>
                <button
                  type="button"
                  onClick={(e) => { e.preventDefault(); setSelectedQty((q) => Math.min(product.stock, q + 1)); }}
                  className="w-7 h-7 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 active:bg-slate-300 transition-colors touch-active"
                  aria-label="زيادة"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Order Button */}
              <button
                onClick={handleAdd}
                className={`flex-1 h-7 sm:h-8 rounded-lg text-[9px] sm:text-[11px] font-bold flex items-center justify-center gap-1 transition-all duration-200 touch-active ${
                  isAdded
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/50 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {isAdded ? (
                  <><CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-check-bounce" /> إضافة</>
                ) : (
                  <><ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> إضافة</>
                )}
              </button>

              {/* Quick Order Button (Mobile side-by-side) */}
              <button
                onClick={handleQuickOrder}
                className="flex-1 sm:hidden h-7 rounded-lg text-[9px] font-bold bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center gap-1 transition-all duration-200 shadow-sm active:scale-[0.98] touch-active"
              >
                <Zap className="w-3 h-3" /> سريع
              </button>
            </div>

            {/* Quick Order Button (Desktop full width) */}
            <button
              onClick={handleQuickOrder}
              className="hidden sm:flex w-full h-9 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white items-center justify-center gap-1.5 transition-all duration-200 shadow-sm active:scale-[0.98] touch-active"
            >
              <Zap className="w-3.5 h-3.5" /> طلب مباشر الآن
            </button>

            {existingInOrder && (
              <p className="text-[10px] text-center text-sky-600 dark:text-sky-400 font-semibold">
                محدد حالياً ({existingInOrder.quantity} قطعة)
              </p>
            )}
          </div>
        ) : (
          <button
            disabled
            className="w-full h-8 sm:h-9 rounded-xl text-[11px] sm:text-xs font-bold bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1.5 cursor-not-allowed"
          >
            <AlertCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> غير متوفر بالمخزون
          </button>
        )}
      </CardFooter>
    </Card>
  );
}
