'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useOrder } from '../context/OrderContext';
import { createOrder } from '../lib/api';
import { CustomerInfo, OrderPayload } from '../types';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ShieldCheck,
  SendHorizontal,
} from 'lucide-react';

export default function OrderDrawer() {
  const { items, updateQuantity, removeFromOrder, clearOrder, estimatedTotal, totalCount, isDrawerOpen, closeDrawer } =
    useOrder();

  const [step, setStep] = useState<'cart' | 'form' | 'success'>('cart');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [createdOrderRef, setCreatedOrderRef] = useState<string | null>(null);

  const [formData, setFormData] = useState<CustomerInfo>({
    customerName: '',
    phoneNumber: '',
    city: '',
    area: '',
    deliveryAddress: '',
    notes: '',
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({});

  // Close drawer on Escape key press and disable body scrolling
  React.useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;


  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof CustomerInfo, string>> = {};

    if (!formData.customerName.trim() || formData.customerName.trim().length < 2) {
      errors.customerName = 'الرجاء إدخال الاسم الكامل (حرفين على الأقل)';
    }

    const cleanPhone = formData.phoneNumber.replace(/[\s\-\(\)\.\+]+/g, '');
    if (!cleanPhone || cleanPhone.length < 7 || cleanPhone.length > 20 || !/^\d+$/.test(cleanPhone)) {
      errors.phoneNumber = 'الرجاء إدخال رقم هاتف صحيح (أرقام فقط، بين 7 و 20 رقم)';
    }

    if (!formData.city.trim()) {
      errors.city = 'الرجاء تحديد أو كتابة المدينة';
    }

    if (!formData.area.trim()) {
      errors.area = 'الرجاء إدخال المنطقة أو الحي';
    }

    if (!formData.deliveryAddress.trim() || formData.deliveryAddress.trim().length < 5) {
      errors.deliveryAddress = 'الرجاء إدخال عنوان التوصيل بالتفصيل (5 أحرف على الأقل)';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (items.length === 0) {
      setErrorMessage('لا توجد منتجات مختارة في قائمة الطلب');
      return;
    }

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Build order payload ensuring STRICT compliance: NO FINANCIAL FIELDS!
      const payload: OrderPayload = {
        customerName: formData.customerName,
        phoneNumber: formData.phoneNumber,
        city: formData.city,
        area: formData.area,
        deliveryAddress: formData.deliveryAddress,
        notes: formData.notes,
        items: items.map((i) => ({
          productId: i.product._id,
          quantity: i.quantity,
        })),
      };

      const result = await createOrder(payload);

      setCreatedOrderRef(result.order._id);
      clearOrder();
      setStep('success');
    } catch (err: any) {
      setErrorMessage(err.message || 'فشل تقديم الطلب. يرجى التأكد من البيانات والمحاولة مجدداً.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setStep('cart');
    setErrorMessage(null);
    setCreatedOrderRef(null);
    closeDrawer();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end transition-opacity">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={handleResetAndClose} />

      {/* Drawer Container */}
      <div className="relative w-full max-w-lg lg:max-w-md xl:max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-300 container-type:inline-size">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="p-2 bg-sky-100 text-sky-700 rounded-lg">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">قائمة الطلب المباشر</h3>
              <p className="text-xs text-slate-500">
                {items.length === 0
                  ? 'لا توجد منتجات محددة'
                  : `إجمالي المنتجات: ${totalCount} قطعة (${items.length} صنف)`}
              </p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-3 sm:p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-lg transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Indicator */}
        {step !== 'success' && (
          <div className="step-indicator">
            {/* Step 1 */}
            <div className="step-dot">
              <div className={`step-dot-circle ${step === 'cart' ? 'active' : 'completed'}`}>
                {step === 'cart' ? '1' : '✓'}
              </div>
              <span className={`step-label ${step === 'cart' ? 'active' : 'completed'}`}>سلة الطلب</span>
            </div>
            {/* Connector */}
            <div className={`step-connector ${step === 'form' ? 'completed' : ''}`} />
            {/* Step 2 */}
            <div className="step-dot">
              <div className={`step-dot-circle ${step === 'form' ? 'active' : 'idle'}`}>2</div>
              <span className={`step-label ${step === 'form' ? 'active' : ''}`}>بيانات التوصيل</span>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="mx-4 mt-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-2 space-x-reverse text-red-700 text-xs">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="flex-grow overflow-y-auto p-4 sm:p-5">
          {/* STEP 1: SUCCESS CONFIRMATION */}
          {step === 'success' ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-extrabold text-slate-900">تم إرسال الطلب بنجاح!</h4>
                <p className="text-slate-600 text-xs leading-relaxed max-w-sm mx-auto">
                  شكراً لتواصلك مع دينتيك DENTIQ. تم تسجيل طلبك وسيقوم فريق المبيعات والتجهيز الطبي بمراجعته والتواصل معك قريباً.
                </p>
              </div>

              {createdOrderRef && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1 text-slate-700">
                  <p className="text-slate-500">رقم المرجع للطلب:</p>
                  <p className="font-mono font-bold text-sky-700 text-sm">{createdOrderRef}</p>
                </div>
              )}

              <div className="pt-4">
                <button
                  onClick={handleResetAndClose}
                  className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-sky-600/20"
                >
                  العودة للمتجر تصفح المزيد
                </button>
              </div>
            </div>
          ) : step === 'cart' ? (
            /* STEP 2: ITEMS LIST */
            <div className="space-y-4">
              {items.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <p className="text-slate-600 font-medium text-sm">قائمة الطلب فارغة حالياً</p>
                  <p className="text-slate-400 text-xs">اختر المنتجات والمستلزمات من الكتالوج لإضافتها هنا.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product._id}
                      className="flex items-center space-x-3 space-x-reverse bg-slate-50 p-3 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors"
                    >
                      {/* Product Thumbnail */}
                      <div className="relative w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-lg overflow-hidden shrink-0 border border-slate-200">
                        <Image
                          src={
                            product.images && product.images.length > 0 && product.images[0].url
                              ? product.images[0].url
                              : '/photo_2026-07-28_02-11-17.jpg'
                          }
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Details & Qty */}
                      <div className="flex-grow min-w-0">
                        <h4 className="text-xs font-bold text-slate-900 truncate">{product.name}</h4>
                        <p className="text-[11px] text-sky-700 font-semibold mt-0.5">
                          {product.price ? product.price.toLocaleString('ar-IQ') : 0} د.ع للقطعة
                        </p>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-slate-300 rounded-md bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product._id, quantity - 1)}
                              className="w-10 h-10 sm:w-6 sm:h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100"
                              aria-label="إنقاص"
                            >
                              <Minus className="w-4 h-4 sm:w-3 sm:w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-slate-800">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product._id, quantity + 1)}
                              className="w-10 h-10 sm:w-6 sm:h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100"
                              aria-label="زيادة"
                            >
                              <Plus className="w-4 h-4 sm:w-3 sm:w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromOrder(product._id)}
                            className="text-red-500 hover:text-red-700 p-2 sm:p-1 transition-colors"
                            title="حذف المنتج"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* STEP 3: CUSTOMER SHIPPING FORM */
            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <div className="bg-sky-50 p-3 rounded-xl border border-sky-100 flex items-center space-x-2 space-x-reverse text-sky-800 text-xs">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>الرجاء إدخال بيانات التوصيل بدقة لضمان معالجة طلبك وتأكيده سريعاً.</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الاسم الكامل *</label>
                <input
                  type="text"
                  placeholder="د. أحمد علي..."
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.customerName
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-200 focus:ring-sky-500/20 focus:border-sky-500'
                  }`}
                />
                {formErrors.customerName && <p className="text-red-500 text-[11px] mt-1">{formErrors.customerName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">رقم الهاتف *</label>
                <input
                  type="tel"
                  placeholder="07XXXXXXXXX"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.phoneNumber
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-200 focus:ring-sky-500/20 focus:border-sky-500'
                  }`}
                />
                {formErrors.phoneNumber && <p className="text-red-500 text-[11px] mt-1">{formErrors.phoneNumber}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">المدينة *</label>
                  <input
                    type="text"
                    placeholder="بغداد، أربيل..."
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.city
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-200 focus:ring-sky-500/20 focus:border-sky-500'
                    }`}
                  />
                  {formErrors.city && <p className="text-red-500 text-[11px] mt-1">{formErrors.city}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">المنطقة / الحي *</label>
                  <input
                    type="text"
                    placeholder="المنصور، الكرادة..."
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 ${
                      formErrors.area
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-slate-200 focus:ring-sky-500/20 focus:border-sky-500'
                    }`}
                  />
                  {formErrors.area && <p className="text-red-500 text-[11px] mt-1">{formErrors.area}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">عنوان التوصيل التفصيلي *</label>
                <textarea
                  rows={2}
                  placeholder="اسم العيادة / الشارع / المبنى..."
                  value={formData.deliveryAddress}
                  onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                  className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.deliveryAddress
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-slate-200 focus:ring-sky-500/20 focus:border-sky-500'
                  }`}
                />
                {formErrors.deliveryAddress && (
                  <p className="text-red-500 text-[11px] mt-1">{formErrors.deliveryAddress}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ملاحظات إضافية (اختياري)</label>
                <textarea
                  rows={2}
                  placeholder="أي معلومات إضافية للتجهيز..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                />
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        {step !== 'success' && items.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/80 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>تقدير المجموع ({totalCount} قطعة):</span>
              <span className="text-base font-extrabold text-slate-900">
                {estimatedTotal.toLocaleString('ar-IQ')} <span className="text-sky-600 text-xs font-bold">د.ع</span>
              </span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('form')}
                className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-sky-600/20 flex items-center justify-center"
              >
                المتابعة لإدخال بيانات التوصيل <SendHorizontal className="w-4 h-4 mr-2 rotate-180" />
              </button>
            ) : (
              <div className="flex items-center space-x-2 space-x-reverse">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="w-1/3 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl transition-colors"
                >
                  تعديل المواد
                </button>
                <button
                  type="button"
                  onClick={handleSubmitOrder}
                  disabled={loading}
                  className="w-2/3 py-3 bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-sky-600/20 flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 ml-2 animate-spin" /> جاري إرسال الطلب...
                    </>
                  ) : (
                    'تأكيد وإرسال الطلب النهائي'
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
