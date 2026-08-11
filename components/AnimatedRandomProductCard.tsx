'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../types';

export function AnimatedRandomProductCard({ products }: { products: Product[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Cycle automatically through random products every 4 seconds
  useEffect(() => {
    if (!products || products.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [products]);

  if (!products || products.length === 0) return null;

  const currentProduct = products[currentIndex] || products[0];

  return (
    <div className="w-44 sm:w-48 min-w-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentProduct._id || currentIndex}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <Link
            href={`/products/${currentProduct._id}`}
            className="block group/mini"
          >
            {/* Perfectly Proportioned Image Box */}
            <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-white dark:bg-slate-900 p-1.5 mb-2 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
              <Image
                src={
                  currentProduct.images && currentProduct.images[0]?.url
                    ? currentProduct.images[0].url
                    : '/photo_2026-07-28_02-11-17.jpg'
                }
                alt={currentProduct.name}
                fill
                unoptimized
                className="object-contain group-hover/mini:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Product Name */}
            <h4 className="text-xs font-black text-slate-900 dark:text-slate-100 truncate group-hover/mini:text-sky-600 dark:group-hover/mini:text-sky-400 transition-colors">
              {currentProduct.name}
            </h4>

            {/* Beautified Luxury Price Line */}
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-sm font-black text-slate-900 dark:text-white tracking-tight font-sans">
                {currentProduct.price ? currentProduct.price.toLocaleString('en-US') : 0}
              </span>
              <span className="text-[10px] font-black text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-1.5 py-0.5 rounded-md border border-sky-100 dark:border-sky-800">
                د.ع
              </span>
            </div>
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
