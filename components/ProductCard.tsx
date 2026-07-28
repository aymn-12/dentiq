'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../types';
import { useOrder } from '../context/OrderContext';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Plus, Minus, ShoppingBag, CheckCircle, AlertCircle, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  categoryName?: string;
  priority?: boolean;
}

export default function ProductCard({ product, categoryName, priority = false }: ProductCardProps) {
  const { addToOrder, openDrawer, items } = useOrder();
  const [selectedQty, setSelectedQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const existingInOrder = items.find((i) => i.product._id === product._id);

  const primaryImage =
    product.images && product.images.length > 0 && product.images[0].url && !imgError
      ? product.images[0].url
      : '/photo_2026-07-28_02-11-17.jpg';

  const isAvailable = product.stock > 0 && product.isActive !== false;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAvailable) return;

    addToOrder(product, selectedQty);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  const handleQuickOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAvailable) return;

    addToOrder(product, selectedQty);
    openDrawer();
  };

  return (
    <div className="group relative rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-2xs hover:border-sky-300 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300 flex flex-col justify-between container-type:inline-size">
      {/* Top Image Container */}
      <div className="relative aspect-4/3 w-full bg-slate-50 overflow-hidden">
        <Image
          src={primaryImage}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
          onError={() => setImgError(true)}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Floating Badges */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1 items-end">
          {isAvailable ? (
            <Badge variant="success" className="shadow-xs backdrop-blur-md">
              <span className="w-1.5 h-1.5 sm:w-1 sm:h-1 rounded-full bg-emerald-500 ml-1.5 animate-pulse"></span>
              متوفر ({product.stock})
            </Badge>
          ) : (
            <Badge variant="outline" className="bg-white/90 backdrop-blur-md text-slate-500">
              غير متوفر
            </Badge>
          )}

          {categoryName && (
            <Badge variant="secondary" className="bg-white/95 text-sky-700 shadow-xs border border-sky-100">
              {categoryName}
            </Badge>
          )}
        </div>

        {/* Quick View Hover Overlay */}
        <Link
          href={`/products/${product._id}`}
          className="absolute inset-0 bg-slate-900/15 opacity-0 group-hover:opacity-100 lg:group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]"
        >
          <span className="bg-white/95 text-slate-900 text-xs font-bold px-3.5 py-2 rounded-xl shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-4 h-4 text-sky-600" /> عرض المواصفات
          </span>
        </Link>
      </div>

      {/* Content Section */}
      <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
        <div>
          <Link href={`/products/${product._id}`} className="block group-hover:text-sky-600 transition-colors">
            <h3 className="text-sm font-bold text-slate-900 line-clamp-1 leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-slate-500 text-xs line-clamp-2 mt-1 leading-relaxed">
            {product.description || 'مستلزمات ومعدات أسنان تخصصية عالية الجودة.'}
          </p>
        </div>

        {/* Simple & Clean Price Layout */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-bold">السعر:</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black text-slate-900 tracking-tight">
                {product.price ? product.price.toLocaleString('en-US') : 0}
              </span>
              <span className="text-xs font-extrabold text-sky-600">د.ع</span>
            </div>
          </div>

          {isAvailable ? (
            <div className="space-y-2">
              {/* Quantity Picker & Add to Order */}
              <div className="flex items-center gap-2">
                <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 sm:w-7 sm:h-8 flex items-center justify-center text-slate-600 hover:bg-slate-200 active:bg-slate-300 transition-colors"
                    aria-label="إنقاص"
                  >
                    <Minus className="w-4 h-4 sm:w-3 sm:h-3" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-slate-800">{selectedQty}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedQty((q) => Math.min(product.stock, q + 1))}
                    className="w-10 h-10 sm:w-7 sm:h-8 flex items-center justify-center text-slate-600 hover:bg-slate-200 active:bg-slate-300 transition-colors"
                    aria-label="زيادة"
                  >
                    <Plus className="w-4 h-4 sm:w-3 sm:h-3" />
                  </button>
                </div>

                <Button
                  onClick={handleAdd}
                  variant={isAdded ? 'success' : 'secondary'}
                  size="sm"
                  className="flex-grow text-[11px]"
                >
                  {isAdded ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5 ml-1" /> تمت الإضافة
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5 ml-1" /> إضافة للطلب
                    </>
                  )}
                </Button>
              </div>

              {/* Direct Order Quick Action */}
              <Button onClick={handleQuickOrder} variant="default" size="sm" className="w-full text-xs">
                طلب مباشر الآن
              </Button>

              {existingInOrder && (
                <p className="text-[11px] text-center text-sky-700 font-medium pt-0.5">
                  مضاف بالطلب ({existingInOrder.quantity} قطعة)
                </p>
              )}
            </div>
          ) : (
            <Button disabled variant="outline" size="sm" className="w-full text-slate-400">
              <AlertCircle className="w-3.5 h-3.5 ml-1" /> غير متوفر حالياً
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
