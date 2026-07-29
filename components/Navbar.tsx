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
import { Button } from './ui/button';
import Image from 'next/image';

export default function Navbar() {
  const { totalCount, openDrawer } = useOrder();
  const pathname = usePathname();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [isSearchOpenMobile, setIsSearchOpenMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [loadingSearch, setLoadingSearch] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
      if (mobileSearchRef.current && !mobileSearchRef.current.contains(event.target as Node)) {
        setIsSearchOpenMobile(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search fetching for instant autocomplete dropdown
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) {
      setSearchResults([]);
      setLoadingSearch(false);
      return;
    }

    setLoadingSearch(true);
    const timer = setTimeout(() => {
      fetchProducts({ search: searchQuery.trim(), limit: 5 })
        .then((data) => {
          setSearchResults(data.products || []);
        })
        .catch(() => {
          setSearchResults([]);
        })
        .finally(() => {
          setLoadingSearch(false);
        });
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowDropdown(false);
      setIsSearchOpenMobile(false);
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/products', label: 'المنتجات', icon: Package },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="sticky top-3 z-40 w-full py-2 sm:py-4 pointer-events-none transition-all duration-300">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 pointer-events-auto">
        {/* Gradient Border Wrapper - Bookora Style */}
        <div className="relative rounded-full p-[1px] bg-gradient-to-b from-sky-500/20 via-sky-300/10 to-transparent shadow-[0_8px_32px_rgba(2,132,199,0.1)]">
          <div className="flex h-14 items-center justify-between px-4 sm:px-5 rounded-full bg-white/90 backdrop-blur-3xl border border-slate-100">
            
            {/* Logo (RTL Right side) - Bookora Style */}
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-600 to-sky-800 flex items-center justify-center text-white shadow-lg shadow-sky-600/20 group-hover:scale-105 transition-all duration-300">
                <Stethoscope className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                دينتيك
              </span>
            </Link>

            {/* Desktop Nav Links (Hidden on Mobile) */}
            <div className="hidden lg:flex items-center gap-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                    isActive(link.href)
                      ? 'bg-sky-50 text-sky-700 shadow-inner border border-sky-100'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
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
                    type="text"
                    placeholder="بحث عن منتج..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowDropdown(true)}
                    className="w-40 focus:w-64 h-9 pr-10 pl-3 text-xs bg-slate-100/80 border-transparent hover:bg-slate-200/60 focus:bg-white focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition-all duration-300 rounded-full text-slate-800 placeholder:text-slate-400 shadow-inner"
                  />
                </form>

                {/* Search Autocomplete Dropdown */}
                {showDropdown && (
                  <div className="absolute top-full right-0 mt-3 w-[360px] bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {searchQuery.trim().length >= 2 && (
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
                            عرض جميع النتائج في الكتالوج <Search className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Mobile Search Toggle Icon Button - Bookora Style */}
              <button
                type="button"
                onClick={() => setIsSearchOpenMobile(!isSearchOpenMobile)}
                className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
                aria-label="بحث"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Direct Order Button - Bookora Avatar Badge Style on Mobile */}
              <button
                onClick={openDrawer}
                className="relative h-9 px-3 sm:px-4 rounded-full bg-gradient-to-r from-sky-600 to-sky-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-sky-600/20 hover:scale-105 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">الطلب المباشر</span>
                {totalCount > 0 && (
                  <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 text-[10px] font-black bg-white text-sky-800 rounded-full">
                    {totalCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle Button - Bookora Style */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
                aria-label="القائمة"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Input Overlay - Bookora Style */}
        {isSearchOpenMobile && (
          <div
            ref={mobileSearchRef}
            className="lg:hidden absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-xl border border-slate-200 p-3 rounded-2xl shadow-2xl z-50 animate-in slide-in-from-top-2 duration-200"
          >
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="ابحث عن أداة أو منتج أسنان..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full h-11 pr-10 pl-4 bg-slate-50 border border-slate-200 focus:border-sky-500 rounded-xl text-xs outline-none"
              />
            </form>
          </div>
        )}

        {/* Mobile Side Menu Sheet - Bookora Style */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-20 right-4 left-4 bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl p-5 shadow-2xl z-50 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-600 to-sky-800 flex items-center justify-center text-white font-bold shadow-md shadow-sky-600/20">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <span className="font-extrabold text-slate-900 text-base">قائمة دينتيك</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1 py-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-colors ${
                    isActive(link.href)
                      ? 'bg-sky-50 text-sky-700 font-extrabold border border-sky-100'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <link.icon className="w-4 h-4 text-sky-600" />
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100">
              <Button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openDrawer();
                }}
                variant="clinical"
                className="w-full text-xs py-3 font-bold rounded-xl"
              >
                <ShoppingBag className="w-4 h-4 ml-2" /> سلة الطلب المباشر ({totalCount})
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
