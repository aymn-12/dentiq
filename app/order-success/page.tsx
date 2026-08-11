import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Home, ShoppingBag } from 'lucide-react';

export default function OrderSuccessPage() {
  return (
    <div className="max-w-full px-4 sm:max-w-xl md:max-w-2xl mx-auto py-20 text-center space-y-6 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
        <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">تم تسجيل طلبك بنجاح!</h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
          شكراً لاختياركم دينتيك DENTIQ. تم استلام تفاصيل الطلب وسيتم التواصل معكم لتأكيد التجهيز والشحن مباشرة.
        </p>
      </div>

      <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md shadow-sky-600/20 flex items-center"
        >
          <Home className="w-4 h-4 ml-2" /> العودة للرئيسية
        </Link>
        <Link
          href="/products"
          className="px-6 py-3 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold rounded-xl border border-slate-200 dark:border-slate-800 transition-colors shadow-2xs flex items-center"
        >
          <ShoppingBag className="w-4 h-4 ml-2" /> تصفح منتجات أخرى
        </Link>
      </div>
    </div>
  );
}
