'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  const pathname = usePathname();
  const [showScroll, setShowScroll] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const checkScroll = () => {
      setShowScroll(window.pageYOffset > 400);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  useEffect(() => {
    fetchCategories()
      .then((data) => setCategories(data.slice(0, 4)))
      .catch(() => {});
  }, []);

  // Smart Footer Logic: Show footer ONLY on the home page
  if (pathname !== '/') {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200/80 bg-slate-50/50 backdrop-blur-sm mt-auto overflow-hidden text-slate-700">
      {/* Ambient Gradient Glows (Bookora Style) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none -mr-48 -mt-24" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-600/5 blur-[100px] rounded-full pointer-events-none -ml-32 -mb-24" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-10 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
          {/* Brand & Social */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 flex items-center justify-center shadow-lg shadow-sky-600/20 group-hover:shadow-sky-500/40 transition-all duration-300 group-hover:rotate-6">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-black text-sky-950">دينتيك</span>
            </Link>
            <p className="text-sm font-bold text-slate-700 leading-relaxed">
              المنصة الطبية المتخصصة لتوفير <span className="text-sky-600">أدوات ومعدات ومستلزمات طب الأسنان</span> للعيادات والمراكز التخصصية بطلب مباشر وسريع.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/9647833666410"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-1"
                aria-label="WhatsApp"
                title="تواصل عبر الواتساب: ٠٧٨٣٣٦٦٦٤١٠"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.94 9.94 0 001.356 5.034l-1.44 5.258 5.385-1.412a9.957 9.957 0 004.689 1.171h.005c5.507 0 9.99-4.478 9.99-9.985 0-2.667-1.039-5.174-2.926-7.061C17.19 3.04 14.68 2 12.012 2zm5.836 14.414c-.244.688-1.206 1.258-1.956 1.424-.516.113-1.19.204-3.454-.736-2.894-1.201-4.757-4.14-4.901-4.332-.144-.191-1.171-1.558-1.171-2.97 0-1.413.737-2.109.999-2.395.263-.287.575-.359.767-.359.191 0 .383.002.551.011.178.009.418-.068.654.498.244.588.837 2.04.91 2.184.072.144.12.312.024.503-.096.191-.144.312-.287.479-.144.168-.303.376-.432.504-.144.144-.296.3-.127.588.168.287.747 1.233 1.603 1.996 1.101.981 2.031 1.286 2.318 1.43.287.144.455.12.623-.072.168-.192.719-.838.911-1.125.192-.287.383-.239.647-.144.263.096 1.677.79 1.964.933.287.144.479.215.551.335.072.12.072.695-.172 1.383z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Categorized Links */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Star className="h-4 w-4 text-sky-600" />
              التصنيفات الشائعة
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/products?category=${cat._id}`}
                    className="text-sm font-bold text-slate-600 hover:text-sky-600 flex items-center transition-all duration-200"
                  >
                    {cat.name}
                  </Link>
                ))
              ) : (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-4 w-24 bg-slate-200 animate-pulse rounded" />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Support */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-sky-600" />
              روابط سريعة
            </h3>
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-sm font-bold text-slate-600 hover:text-sky-700 transition-colors">
                الرئيسية
              </Link>
              <Link href="/products" className="text-sm font-bold text-slate-600 hover:text-sky-700 transition-colors">
                كتالوج المنتجات
              </Link>
              <Link href="/products?inStock=true" className="text-sm font-bold text-sky-600 hover:text-sky-800 transition-colors">
                المتوفر فورياً
              </Link>
              <div className="flex items-center gap-2 text-sm text-slate-400 pt-2">
                <Globe className="h-3.5 w-3.5" />
                <span>متاح في جميع المحافظات</span>
              </div>
            </div>
          </div>

          {/* Clinical Vision (Bookora Developer Word clone) */}
          <div className="space-y-6">
            <div className="flex flex-col h-full">
              <h3 className="text-sm font-bold text-slate-900 mb-6">رؤية الخدمة الطبية</h3>

              <div className="space-y-4">
                <div className="relative p-6 rounded-[2rem] bg-gradient-to-br from-sky-600/5 to-sky-800/10 border border-slate-200/50 overflow-hidden group shadow-xl shadow-sky-600/5">
                  <div className="absolute -right-4 -top-4 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-700 rotate-12 scale-125">
                    <ShieldCheck className="h-24 w-24 text-sky-600" />
                  </div>

                  <div className="absolute top-0 left-0 p-4 opacity-[0.05]">
                    <MessageSquare className="h-4 w-4" />
                  </div>

                  <p className="text-[14px] text-slate-700 leading-relaxed italic relative z-10 font-medium">
                    "نسعى لتوفير أجود التجهيزات الطبية لطب الأسنان، مع تسهيل عملية الطلب المباشر لضمان راحة وكفاءة العيادات."
                  </p>

                  <div className="mt-6 flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col">
                        <span className="text-[12px] font-black text-sky-800 uppercase tracking-widest leading-none">
                          DENTIQ
                        </span>
                        <span className="text-[9px] text-slate-500 font-bold mt-1 uppercase">Medical Vision</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/50 border border-slate-200">
                      <Award className="h-3 w-3 text-sky-500" />
                      <span className="text-[10px] text-slate-500 font-bold tracking-tight">100% Quality</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="mt-8 sm:mt-16 pt-6 sm:pt-8 border-t border-slate-200/60 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 pb-8">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <div className="flex flex-col gap-1 text-center md:text-start">
              <p className="text-xs font-bold text-slate-600">
                © {new Date().getFullYear()} <span className="text-sky-700">دينتيك</span>. جميع الحقوق محفوظة.
              </p>
              <div className="flex items-center justify-center md:justify-start gap-3 text-[11px] font-bold text-slate-500 mt-1.5">
                <Link href="/privacy" className="hover:text-sky-600 transition-colors">
                  سياسة الخصوصية
                </Link>
                <span className="text-slate-300">•</span>
                <Link href="/dmca" className="hover:text-sky-600 transition-colors">
                  حقوق الملكية (DMCA)
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Fixed Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 left-8 p-3 rounded-2xl bg-sky-600 text-white shadow-2xl shadow-sky-600/40 transition-all duration-500 z-[100] backdrop-blur-md border border-sky-500/20 hover:scale-110 active:scale-95 ${
          showScroll ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="h-6 w-6" />
      </button>
    </footer>
  );
}

