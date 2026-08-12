'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '../types';
import { useQueryClient } from '@tanstack/react-query';
import { fetchProductById } from '../lib/api';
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
  const queryClient = useQueryClient();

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

  const handlePrefetch = () => {
    queryClient.prefetchQuery({
      queryKey: ['product', product._id],
      queryFn: () => fetchProductById(product._id),
      staleTime: 5 * 60 * 1000,
    });
  };

  return (
    <div 
      onMouseEnter={handlePrefetch}
      onTouchStart={handlePrefetch}
      className="group/card relative flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md transition-all duration-300 h-full"
    >
      {/* Image */}
      <div className="relative aspect-square sm:aspect-4/3 w-full bg-slate-50 dark:bg-slate-800/60 overflow-hidden">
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

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Category Badge */}
        {categoryName && (
          <div className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 z-10 max-w-[55%] truncate">
            <span className="px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-md sm:rounded-lg text-[7px] sm:text-[10px] font-bold bg-white/95 dark:bg-slate-900/95 text-sky-700 dark:text-sky-400 backdrop-blur-md border border-sky-200/80 dark:border-sky-800/80 shadow-xs block truncate">
              {categoryName}
            </span>
          </div>
        )}

        {/* Stock Badge */}
        <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 z-10">
          {isAvailable ? (
            <span className="px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-md sm:rounded-lg text-[7px] sm:text-[10px] font-bold bg-emerald-600 text-white backdrop-blur-md shadow-xs">
              متوفر
            </span>
          ) : (
            <span className="px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-md sm:rounded-lg text-[7px] sm:text-[10px] font-bold bg-slate-100/95 dark:bg-slate-800/95 text-slate-500 dark:text-slate-400 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-xs">
              غير متوفر
            </span>
          )}
        </div>

        {/* Quick View Overlay */}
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

      {/* Title */}
      <div className="px-2 pt-2 sm:px-3.5 sm:pt-3">
        <Link href={`/products/${product._id}`} className="block">
          <h3 className="text-[11px] sm:text-sm font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-tight sm:leading-snug group-hover/card:text-sky-600 dark:group-hover/card:text-sky-400 transition-colors">
            {product.name}
          </h3>
        </Link>
      </div>

      {/* Price */}
      <div className="px-2 pt-1 sm:px-3.5 sm:pt-1.5 flex items-baseline justify-between">
        <span className="text-[7px] sm:text-[10px] text-slate-400 dark:text-slate-500 font-bold">السعر الطبي</span>
        <div className="flex items-baseline gap-0.5 sm:gap-1">
          <span className="text-[11px] sm:text-base font-black text-slate-900 dark:text-white tracking-tight leading-none">
            {product.price ? product.price.toLocaleString('en-US') : 0}
          </span>
          <span className="text-[7px] sm:text-[10px] font-extrabold text-sky-600 dark:text-sky-400 leading-none">د.ع</span>
        </div>
      </div>

      {/* Spacer to push buttons to bottom */}
      <div className="flex-grow" />

      {/* Actions */}
      <div className="p-2 sm:p-3.5 pt-1.5 sm:pt-2 space-y-1.5 sm:space-y-2">
        {isAvailable ? (
          <>
            {/* Desktop: Qty stepper + Add */}
            <div className="hidden sm:flex gap-2">
              <div className="flex items-center rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 shrink-0">
                <button
                  type="button"
                  onClick={(e) => { e.preventDefault(); setSelectedQty((q) => Math.max(1, q - 1)); }}
                  className="w-7 h-7 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 active:bg-slate-300 transition-colors"
                  aria-label="إنقاص"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center text-xs font-bold text-slate-800 dark:text-slate-200">{selectedQty}</span>
                <button
                  type="button"
                  onClick={(e) => { e.preventDefault(); setSelectedQty((q) => Math.min(product.stock, q + 1)); }}
                  className="w-7 h-7 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 active:bg-slate-300 transition-colors"
                  aria-label="زيادة"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className={`flex-1 h-8 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all duration-200 ${
                  isAdded
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/50 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {isAdded ? (
                  <><CheckCircle className="w-3.5 h-3.5 animate-check-bounce" /> إضافة</>
                ) : (
                  <><ShoppingBag className="w-3.5 h-3.5" /> إضافة</>
                )}
              </button>
            </div>

            {/* Desktop: Quick order full width */}
            <button
              onClick={handleQuickOrder}
              className="hidden sm:flex w-full h-9 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-700 text-white items-center justify-center gap-1.5 transition-all duration-200 shadow-sm active:scale-[0.98]"
            >
              <Zap className="w-3.5 h-3.5" /> طلب مباشر الآن
            </button>

            {/* Mobile: Two buttons side by side */}
            <div className="flex sm:hidden gap-1.5">
              <button
                onClick={handleAdd}
                className={`flex-1 h-8 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition-all duration-200 ${
                  isAdded
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {isAdded ? (
                  <><CheckCircle className="w-3 h-3" /> تمت</>
                ) : (
                  <><ShoppingBag className="w-3 h-3" /> إضافة</>
                )}
              </button>
              <button
                onClick={handleQuickOrder}
                className="flex-1 h-8 rounded-lg text-[10px] font-bold bg-sky-600 text-white flex items-center justify-center gap-1 transition-all duration-200 shadow-sm active:scale-[0.98]"
              >
                <Zap className="w-3 h-3" /> طلب سريع
              </button>
            </div>

            {existingInOrder && (
              <p className="text-[9px] sm:text-[10px] text-center text-sky-600 dark:text-sky-400 font-semibold">
                محدد حالياً ({existingInOrder.quantity} قطعة)
              </p>
            )}
          </>
        ) : (
          <button
            disabled
            className="w-full h-8 sm:h-9 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1.5 cursor-not-allowed"
          >
            <AlertCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> غير متوفر بالمخزون
          </button>
        )}
      </div>
    </div>
  );
}
