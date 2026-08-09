'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useOrder } from '../context/OrderContext';
import { fetchProducts } from '../lib/api';
import { Product } from '../types';
import {
  Stethoscope,
  Home,
  Package,
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowLeft,
  Loader2,
} from 'lucide-react';
import Image from 'next/image';

export default function Navbar() {
  const { totalCount, openDrawer } = useOrder();
  const pathname = usePathname();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
    { href: '/', label: 'الرئيسية' },
    { href: '/products', label: 'المنتجات' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="sticky top-3 z-40 w-full py-2 sm:py-4 pointer-events-none transition-all duration-300">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 pointer-events-auto">
        {/* Clean Border Wrapper */}
        <div className="relative rounded-full p-[1px] bg-slate-200/80 shadow-sm">
          <div className="flex h-14 items-center justify-between px-4 sm:px-6 rounded-full bg-white/95 backdrop-blur-md border border-slate-100">
            
            {/* Logo (RTL Right side) */}
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-600 to-sky-800 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-all duration-300">
                <Stethoscope className="h-4 w-4 text-white" />
              </div>
              <span suppressHydrationWarning className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                دينتيك
              </span>
            </Link>

            {/* Nav Links Container (Centered with refined spacing & design) */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100/70 border border-slate-200/50">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center px-6 py-1.5 rounded-full text-xs font-bold transition-all duration-300 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 border ${
                    isActive(link.href)
                      ? 'bg-white text-sky-700 shadow-sm border-slate-200/80'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Action Buttons Section (RTL Left side) */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              
              {/* Desktop Search Bar */}
              <div className="hidden lg:block relative" ref={dropdownRef}>
                <form onSubmit={handleSearchSubmit} className="group relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-sky-600 transition-colors" />
                  <input
                    suppressHydrationWarning
                    type="text"
                    placeholder="بحث عن منتج..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowDropdown(true)}
                    className="w-40 focus:w-56 h-9 pr-10 pl-3 text-xs bg-slate-100/80 border-transparent hover:bg-slate-200/60 focus:bg-white focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all duration-300 rounded-full text-slate-800 placeholder:text-slate-400 shadow-inner"
                  />
                </form>

                {/* Search Autocomplete Dropdown */}
                {showDropdown && searchQuery.trim().length >= 2 && (
                  <div className="absolute top-full right-0 mt-3 w-[360px] bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="py-2">
                      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100 text-xs font-bold text-slate-400">
                        <span>اقتراحات البحث</span>
                        {loadingSearch && <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-600" />}
                      </div>

                      <div className="max-h-[280px] overflow-y-auto">
                        {searchResults.length > 0 ? (
                          searchResults.map((product) => (
                            <Link
                              key={product._id}
                              href={`/products/${product._id}`}
                              onClick={() => setShowDropdown(false)}
                              className="flex items-center gap-3 p-3 hover:bg-sky-50/70 text-right transition-colors group"
                            >
                              <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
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
                                <p className="text-xs font-bold text-slate-900 truncate group-hover:text-sky-600 transition-colors">
                                  {product.name}
                                </p>
                                <p className="text-[11px] text-sky-700 font-bold font-mono">
                                  {product.price ? product.price.toLocaleString('en-US') : 0} د.ع
                                </p>
                              </div>
                              <ArrowLeft className="h-4 w-4 text-slate-300 opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 transition-all" />
                            </Link>
                          ))
                        ) : !loadingSearch ? (
                          <div className="px-4 py-6 text-center text-xs text-slate-400">
                            لا توجد نتائج مطابقة لـ "{searchQuery}"
                          </div>
                        ) : null}
                      </div>

                      {searchResults.length > 0 && (
                        <button
                          onClick={handleSearchSubmit}
                          className="w-full py-2.5 bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold flex items-center justify-center gap-2 border-t border-slate-100 transition-colors"
                        >
                          عرض جميع النتائج ({searchResults.length})
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Order Button */}
              <button
                onClick={openDrawer}
                className="relative h-9 px-3.5 sm:px-4 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm active:scale-95 transition-all duration-200 touch-active"
              >
                <ShoppingBag className="w-4 h-4" />
                <span suppressHydrationWarning className="hidden sm:inline">الطلب المباشر</span>
                <span suppressHydrationWarning className="sm:hidden">الطلب</span>
                {totalCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-white text-sky-700 text-[10px] font-black flex items-center justify-center shadow-xs">
                    {totalCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors touch-active"
                aria-label="القائمة"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu & Search */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-2 p-4 bg-white/98 backdrop-blur-2xl border border-slate-200/90 rounded-2xl shadow-xl space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 pointer-events-auto">
            {/* Mobile Search Input */}
            <form onSubmit={(e) => { handleSearchSubmit(e); setIsMobileMenuOpen(false); }} className="relative mb-2">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="بحث عن أداة، مادة، أو جهاز..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pr-9 pl-3 text-xs bg-slate-100/90 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </form>

            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all text-right outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 border ${
                    isActive(link.href)
                      ? 'bg-sky-50 text-sky-700 border-sky-100 shadow-xs'
                      : 'text-slate-700 border-transparent hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
