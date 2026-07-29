'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Stethoscope,
  ShieldCheck,
  Truck,
  Award,
  ArrowUp,
  MessageSquare,
  Globe,
  Star,
  PhoneCall,
  Mail,
  MapPin,
  Heart,
} from 'lucide-react';
import { fetchCategories } from '../lib/api';
import { Category } from '../types';

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const checkScroll = () => {
      setShowScroll(window.pageYOffset > 300);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  useEffect(() => {
    fetchCategories()
      .then((data) => setCategories(data.slice(0, 5)))
      .catch(() => {});
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200/80 bg-white/80 backdrop-blur-sm mt-auto overflow-hidden text-slate-700">
      {/* Ambient Gradient Glows */}
      <div className="hidden sm:block absolute top-0 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none -mr-48 -mt-24" />
      <div className="hidden sm:block absolute bottom-0 left-0 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] bg-sky-600/5 blur-[100px] rounded-full pointer-events-none -ml-32 -mb-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10 space-y-12">
        {/* Top 4-Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Col 1: Brand & Contact Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-600 to-sky-800 flex items-center justify-center text-white shadow-lg shadow-sky-600/20 group-hover:scale-105 transition-all duration-300">
                <Stethoscope className="h-5 w-5" />
              </div>
              <span className="text-2xl font-black text-slate-900">
                دينتيك <span className="font-mono text-base font-bold text-sky-600">DENTIQ</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              المنصة الطبية المتخصصة لتوفير أدوات ومعدات ومستلزمات طب الأسنان للعيادات والمراكز التخصصية بطلب مباشر وسريع.
            </p>
            <div className="space-y-2 text-xs font-semibold text-slate-600 pt-1">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-sky-600" />
                <span>0780 000 0000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-600" />
                <span>info@dentiq.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-600" />
                <span>توصيل مباشر لكافة العيادات والمحافظات</span>
              </div>
            </div>
          </div>

          {/* Col 2: Popular Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Star className="h-4 w-4 text-sky-600" />
              التصنيفات الشائعة
            </h3>
            <div className="space-y-2.5">
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/products?category=${cat._id}`}
                    className="text-xs sm:text-sm text-slate-600 hover:text-sky-600 flex items-center gap-2 transition-all duration-200 group/link"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400 group-hover/link:w-3 group-hover/link:bg-sky-600 transition-all duration-300" />
                    {cat.name}
                  </Link>
                ))
              ) : (
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-4 w-28 bg-slate-100 animate-pulse rounded" />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Col 3: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-sky-600" />
              روابط سريعة
            </h3>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm">
              <Link href="/" className="text-slate-600 hover:text-sky-600 transition-colors">
                الرئيسية
              </Link>
              <Link href="/products" className="text-slate-600 hover:text-sky-600 transition-colors">
                كتالوج المنتجات الكامل
              </Link>
              <Link href="/products?inStock=true" className="text-slate-600 hover:text-sky-600 transition-colors">
                المنتجات المتوفرة تسليم فورياً
              </Link>
              <Link href="/products?sort=createdAt" className="text-slate-600 hover:text-sky-600 transition-colors">
                أحدث التجهيزات الواصلة
              </Link>
              <div className="flex items-center gap-2 text-xs text-slate-400 pt-2">
                <Globe className="h-3.5 w-3.5 text-sky-600" />
                <span>تجهيز معتمد لعيادات الأسنان</span>
              </div>
            </div>
          </div>

          {/* Col 4: Clinical Vision Card (Bookora Style) */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900">رؤية الخدمة الطبية</h3>
            <div className="relative p-5 rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100/60 border border-sky-200/80 shadow-xs space-y-3">
              <div className="flex items-center space-x-2 space-x-reverse text-sky-800 font-bold text-xs">
                <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                <span>التزام أخصائي 100%</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                نسعى لتوفير أجود التجهيزات الطبية لطب الأسنان مع تسهيل عملية الطلب المباشر بدون تعقيدات حسابات.
              </p>
              <div className="pt-1 flex items-center text-[11px] text-sky-700 font-bold">
                <Award className="w-3.5 h-3.5 ml-1" /> جودة وضمان أصالة للمستلزمات
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rights & Scroll to top */}
        <div className="pt-8 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} دينتيك DENTIQ. جميع الحقوق محفوظة لمتجر المستلزمات الطبية.</p>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <Link href="/privacy" className="hover:text-sky-600 transition-colors">
              سياسة الخصوصية
            </Link>
            <span>•</span>
            <Link href="/dmca" className="hover:text-sky-600 transition-colors">
              حقوق الملكية (DMCA)
            </Link>
          </div>

          {showScroll && (
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-sky-600 text-white shadow-md shadow-sky-600/20 hover:bg-sky-700 active:scale-95 transition-all"
              aria-label="الرجوع للأعلى"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
