'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useOrder } from '../context/OrderContext';
import { fetchProducts } from '../lib/api';
import { Product } from '../types';
import {
  Stethoscope,
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowLeft,
  Loader2,
  MessageCircle,
  Home,
  LayoutGrid,
} from 'lucide-react';
import { Button } from './ui/button';

export default function Navbar() {
  const { totalCount, openDrawer } = useOrder();
  const pathname = usePathname();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search with AbortController to prevent Race Conditions
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) {
      setSearchResults([]);
      setLoadingSearch(false);
      return;
    }

    const controller = new AbortController();
    setLoadingSearch(true);

    const timer = setTimeout(() => {
      fetchProducts({ search: searchQuery.trim(), limit: 5 })
        .then((data) => {
          if (!controller.signal.aborted) {
            setSearchResults(data.products || []);
          }
        })
        .catch((err) => {
          if (err.name !== 'AbortError') {
            setSearchResults([]);
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            setLoadingSearch(false);
          }
        });
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowDropdown(false);
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/products', label: 'الكتالوج', icon: LayoutGrid },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-3 z-40 w-full pointer-events-none transition-colors duration-300">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 pointer-events-auto">
        {/* Veluno-Style Floating Pill Navbar with Full Dark Mode Support */}
        <div className="relative rounded-full bg-white/95 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-md shadow-slate-900/5 px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between transition-colors duration-300">
          
          {/* Brand Logo (RTL Right side) */}
          <Link href="/" className="flex items-center gap-2.5 group min-w-0">
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-slate-900 dark:bg-sky-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-all duration-300 shrink-0">
              <Stethoscope className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </div>
            <div className="flex flex-col min-w-0">
              <span suppressHydrationWarning className="truncate text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white group-hover:text-sky-600 transition-colors">
                دينتيك <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 uppercase">DENTIQ</span>
              </span>
            </div>
          </Link>

          {/* Nav Links Container (Veluno Centered Pill) */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center px-5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 outline-none focus:outline-none ${
                  isActive(link.href)
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs border border-slate-200/80 dark:border-slate-700 font-black'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Area (RTL Left side) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Veluno Search Bar Input */}
            <div className="hidden md:block relative" ref={dropdownRef}>
              <form onSubmit={handleSearchSubmit} className="group relative">
                <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 dark:text-slate-500 group-focus-within:text-sky-600 transition-colors" />
                <input
                  suppressHydrationWarning
                  type="text"
                  placeholder="ابحث عن أداة أو مادة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowDropdown(true)}
                  className="w-36 focus:w-56 h-9 pr-9 pl-3 text-xs bg-slate-100/90 dark:bg-slate-800/90 border border-transparent dark:border-slate-700 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 focus:bg-white dark:focus:bg-slate-900 focus:border-sky-300 dark:focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 transition-all duration-300 rounded-full text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
              </form>

              {/* Search Autocomplete Dropdown */}
              {showDropdown && searchQuery.trim().length >= 2 && (
                <div className="absolute top-full right-0 mt-3 w-[360px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="py-2">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-400 dark:text-slate-500">
                      <span>نتائج البحث المباشرة</span>
                      {loadingSearch && <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-600" />}
                    </div>

                    <div className="max-h-[280px] overflow-y-auto">
                      {searchResults.length > 0 ? (
                        searchResults.map((product) => (
                          <Link
                            key={product._id}
                            href={`/products/${product._id}`}
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-3 p-3 hover:bg-sky-50/70 dark:hover:bg-sky-950/50 text-right transition-colors group"
                          >
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                              <Image
                                src={
                                  product.images && product.images[0]?.url
                                    ? product.images[0].url
                                    : '/photo_2026-07-28_02-11-17.jpg'
                                }
                                alt={product.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-sky-600 transition-colors">
                                {product.name}
                              </p>
                              <p className="text-[11px] text-sky-700 dark:text-sky-400 font-bold font-mono">
                                {product.price ? product.price.toLocaleString('en-US') : 0} د.ع
                              </p>
                            </div>
                            <ArrowLeft className="h-4 w-4 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 transition-all" />
                          </Link>
                        ))
                      ) : !loadingSearch ? (
                        <div className="px-4 py-6 text-center text-xs text-slate-400 dark:text-slate-500">
                          لا توجد نتائج مطابقة لـ "{searchQuery}"
                        </div>
                      ) : null}
                    </div>

                    {searchResults.length > 0 && (
                      <button
                        onClick={handleSearchSubmit}
                        className="w-full py-2.5 bg-sky-50 dark:bg-sky-950/40 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-sky-700 dark:text-sky-300 text-xs font-bold flex items-center justify-center gap-2 border-t border-slate-100 dark:border-slate-800 transition-colors"
                      >
                        عرض جميع النتائج ({searchResults.length})
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Direct WhatsApp Contact Button */}
            <a
              href="https://wa.me/9647833666410"
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white border border-emerald-200/80 dark:border-emerald-800/80 flex items-center justify-center transition-all duration-300 shrink-0 shadow-2xs"
              aria-label="تواصل عبر الواتساب"
              title="تواصل مباشر عبر الواتساب"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Direct Order Counter Button */}
            <Button
              onClick={openDrawer}
              size="sm"
              className="rounded-full bg-slate-900 dark:bg-sky-600 hover:bg-sky-600 dark:hover:bg-sky-500 text-white font-bold text-xs gap-2 px-3.5 sm:px-4 shadow-sm transition-all duration-300"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span suppressHydrationWarning className="hidden sm:inline">الطلب المباشر</span>
              <span suppressHydrationWarning className="sm:hidden">الطلب</span>
              {totalCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-sky-500 dark:bg-white dark:text-slate-900 text-white text-[10px] font-black flex items-center justify-center shadow-xs">
                  {totalCount}
                </span>
              )}
            </Button>

          </div>
        </div>
      </div>
    </header>

      {/* Mobile Bottom Navigation Bar (App-like) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.05)] dark:shadow-[0_-4px_10px_rgba(0,0,0,0.2)]">
        <div className="flex items-center justify-around h-[68px] px-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col items-center justify-center w-full h-full gap-1 tap-highlight-transparent"
              >
                <div
                  className={`flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-all duration-200 ${
                    active ? 'bg-sky-50 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'fill-sky-100 dark:fill-sky-900/50 stroke-2' : 'stroke-[1.5]'}`} />
                  <span className={`text-[10px] font-bold mt-1 ${active ? 'text-sky-700 dark:text-sky-400' : ''}`}>
                    {link.label}
                  </span>
                </div>
              </Link>
            );
          })}

          <button
            onClick={openDrawer}
            className="flex flex-col items-center justify-center w-full h-full gap-1 tap-highlight-transparent"
          >
            <div className="relative flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-all duration-200 text-slate-500 dark:text-slate-400">
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              <span className="text-[10px] font-bold mt-1">السلة</span>
              {totalCount > 0 && (
                <span className="absolute top-1 right-2 w-4 h-4 rounded-full bg-sky-500 text-white text-[9px] font-black flex items-center justify-center shadow-xs border border-white dark:border-slate-900">
                  {totalCount}
                </span>
              )}
            </div>
          </button>

          <a
            href="https://wa.me/9647833666410"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center w-full h-full gap-1 tap-highlight-transparent"
          >
            <div className="flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-all duration-200 text-slate-500 dark:text-slate-400">
              <MessageCircle className="w-5 h-5 stroke-[1.5]" />
              <span className="text-[10px] font-bold mt-1">تواصل</span>
            </div>
          </a>
        </div>
      </div>
    </>
  );
}
