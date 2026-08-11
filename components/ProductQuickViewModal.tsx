'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '../types';
import { useOrder } from '../context/OrderContext';
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  Zap,
  CheckCircle,
  ShieldCheck,
} from 'lucide-react';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductQuickViewModal({ product, onClose }: ProductQuickViewModalProps) {
  const { addToOrder, openDrawer, items } = useOrder();
  const [selectedQty, setSelectedQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const isAvailable = product.stock > 0 && product.isActive !== false;
  const existingInOrder = items.find((i) => i.product._id === product._id);

  const firstImage =
    product.images && product.images.length > 0 && product.images[0].url
      ? product.images[0].url
      : '/photo_2026-07-28_02-11-17.jpg';

  const handleAdd = () => {
    if (!isAvailable) return;
    addToOrder(product, selectedQty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleQuickOrder = () => {
    if (!isAvailable) return;
    addToOrder(product, selectedQty);
    onClose();
    openDrawer();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-slate-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 p-2 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full backdrop-blur-md transition-colors shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image */}
          <div className="relative aspect-4/3 md:aspect-auto bg-slate-50 dark:bg-slate-800/50 p-6 flex items-center justify-center border-b md:border-b-0 md:border-l border-slate-100 dark:border-slate-800">
            <div className="relative w-full h-56 md:h-72">
              <Image
                src={firstImage}
                alt={product.name}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-emerald-700 dark:text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 flex items-center gap-1 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> أصلي ومطابق للمواصفات
            </div>
          </div>

          {/* Right: Details & Actions */}
          <div className="p-6 flex flex-col justify-between space-y-4 text-right">
            <div className="space-y-3">
              {/* Stock Badge */}
              <div>
                {isAvailable ? (
                  <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                    متوفر بالمخزون ({product.stock} قطعة)
                  </span>
                ) : (
                  <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    غير متوفر حالياً
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-lg font-black text-slate-900 dark:text-white leading-snug">{product.name}</h3>

              {/* Description */}
              {product.description && (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {product.description}
                </p>
              )}

              {/* Price Line */}
              <div className="pt-2 flex items-baseline gap-2">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">السعر الطبي:</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                  {product.price ? product.price.toLocaleString('en-US') : 0}
                </span>
                <span className="text-xs font-black text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/40 px-2 py-0.5 rounded-md border border-sky-100 dark:border-sky-900">
                  د.ع
                </span>
              </div>
            </div>

            {/* Actions */}
            {isAvailable && (
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  {/* Stepper */}
                  <div className="flex items-center rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-slate-800 dark:text-slate-200">{selectedQty}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedQty((q) => Math.min(product.stock, q + 1))}
                      className="w-8 h-8 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Add Button */}
                  <button
                    onClick={handleAdd}
                    className={`flex-1 h-9 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      isAdded
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {isAdded ? <CheckCircle className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                    {isAdded ? 'تمت الإضافة' : 'إضافة للسلة'}
                  </button>
                </div>

                <button
                  onClick={handleQuickOrder}
                  className="w-full h-10 rounded-xl text-xs font-extrabold bg-sky-600 hover:bg-sky-500 text-white flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
                >
                  <Zap className="w-4 h-4" /> إكمال الطلب المباشر الآن
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
