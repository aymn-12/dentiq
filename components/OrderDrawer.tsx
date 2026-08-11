'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useOrder } from '../context/OrderContext';
import { createOrder } from '../lib/api';
import { CustomerInfo, OrderPayload } from '../types';
import { validateCustomerInfo, sanitizeInput } from '../lib/validation';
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
  Info,
} from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Stepper } from '@/components/ui/stepper';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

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
    const validation = validateCustomerInfo(formData);
    setFormErrors(validation.errors);
    return validation.isValid;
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
        customerName: sanitizeInput(formData.customerName),
        phoneNumber: sanitizeInput(formData.phoneNumber),
        city: sanitizeInput(formData.city),
        area: sanitizeInput(formData.area),
        deliveryAddress: sanitizeInput(formData.deliveryAddress),
        notes: formData.notes ? sanitizeInput(formData.notes) : '',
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

  const activeStepNumber = step === 'cart' ? 1 : step === 'form' ? 2 : 3;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end transition-opacity">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={handleResetAndClose} />

      {/* Drawer Container */}
      <div className="relative w-full max-w-lg lg:max-w-md xl:max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 h-full shadow-2xl flex flex-col z-10 border-r border-slate-100 dark:border-slate-800 animate-in slide-in-from-left duration-300">
        {/* Mobile Pull Handle */}
        <div className="w-12 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto my-2 shrink-0 sm:hidden" />

        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-800/80">
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="p-2 bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 rounded-xl shadow-xs">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">قائمة الطلب المباشر</h3>
              <p className="text-[11px] sm:text-xs text-slate-500">
                {items.length === 0
                  ? 'لا توجد منتجات محددة'
                  : `إجمالي المنتجات: ${totalCount} قطعة (${items.length} صنف)`}
              </p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2.5 sm:p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-xl transition-colors touch-active"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* React Bits Stepper Progress Bar */}
        {step !== 'success' && (
          <Stepper
            initialStep={activeStepNumber}
            stepTitles={['سلة الطلب', 'بيانات التوصيل']}
            disableStepIndicators={items.length === 0}
            onStepChange={(s) => {
              if (s === 1) setStep('cart');
              if (s === 2 && items.length > 0) setStep('form');
            }}
          >
            <div />
            <div />
          </Stepper>
        )}

        {/* Error Alert using shadcn/ui */}
        {errorMessage && (
          <div className="mx-4 mt-4">
            <Alert variant="destructive" className="text-right">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <AlertTitle className="text-red-950 font-bold text-xs">تعذر إكمال الطلب</AlertTitle>
              <AlertDescription className="text-red-800 text-xs mt-1 leading-relaxed">
                {errorMessage}
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Content Body */}
        <div className="flex-grow overflow-y-auto p-4 sm:p-5">
          {/* STEP 1: SUCCESS CONFIRMATION USING SHADCN/UI ALERT */}
          {step === 'success' ? (
            <div className="py-4 space-y-4 animate-in fade-in zoom-in-95 duration-300">
              <Alert variant="success" className="text-right shadow-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <AlertTitle className="text-emerald-950 font-bold text-base">
                  تم إرسال وتأكيد الطلب بنجاح!
                </AlertTitle>
                <AlertDescription className="text-emerald-800 text-xs mt-1.5 leading-relaxed">
                  شكراً لتواصلك مع متجر دينتيك DENTIQ. تم تسجيل طلبك بنجاح وسيقوم فريق التجهيزات الطبية بمراجعته والتواصل معك لتأكيد الشحن قريباً.
                </AlertDescription>
              </Alert>

              {createdOrderRef && (
                <Alert variant="clinical" className="text-right">
                  <Info className="w-5 h-5 text-sky-600" />
                  <AlertTitle className="text-sky-950 font-bold text-xs">
                    رقم المرجع الخاص بطلبك:
                  </AlertTitle>
                  <AlertDescription className="font-mono font-bold text-sky-700 text-sm text-right mt-1">
                    #{createdOrderRef}
                  </AlertDescription>
                </Alert>
              )}

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-right">
                <p className="text-xs font-bold text-slate-700">خطوات المتابعة القادمة:</p>
                <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc list-inside">
                  <li>سيتم التواصل معك عبر الهاتف للتأكيد المباشر.</li>
                  <li>يتم تجهيز المنتجات المطلوبة وتغليفها طبياً.</li>
                  <li>توصيل سريع ومباشر للعنوان المحدد.</li>
                </ul>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleResetAndClose}
                  className="w-full py-3.5 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl transition-all shadow-md touch-active"
                >
                  إغلاق والعودة للمتجر
                </button>
              </div>
            </div>
          ) : step === 'cart' ? (
            /* STEP 1: ITEMS LIST */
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
                          {product.price ? product.price.toLocaleString('en-US') : 0} د.ع للقطعة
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
            /* STEP 2: CUSTOMER SHIPPING FORM */
            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <div className="bg-sky-50 dark:bg-sky-950/40 p-3 rounded-xl border border-sky-100 dark:border-sky-800 flex items-center space-x-2 space-x-reverse text-sky-800 dark:text-sky-300 text-xs">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>الرجاء إدخال بيانات التوصيل بدقة لضمان معالجة طلبك وتأكيده سريعاً.</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">الاسم الكامل *</label>
                <Input
                  type="text"
                  placeholder="د. أحمد علي..."
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className={`w-full text-xs ${
                    formErrors.customerName ? 'border-red-500 focus-visible:ring-red-500' : ''
                  }`}
                />
                {formErrors.customerName && <p className="text-red-500 text-[11px] mt-1">{formErrors.customerName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">رقم الهاتف *</label>
                <Input
                  type="tel"
                  placeholder="07XXXXXXXXX"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className={`w-full text-xs ${
                    formErrors.phoneNumber ? 'border-red-500 focus-visible:ring-red-500' : ''
                  }`}
                />
                {formErrors.phoneNumber && <p className="text-red-500 text-[11px] mt-1">{formErrors.phoneNumber}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">المدينة *</label>
                  <Input
                    type="text"
                    placeholder="بغداد، أربيل..."
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className={`w-full text-xs ${
                      formErrors.city ? 'border-red-500 focus-visible:ring-red-500' : ''
                    }`}
                  />
                  {formErrors.city && <p className="text-red-500 text-[11px] mt-1">{formErrors.city}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">المنطقة / الحي *</label>
                  <Input
                    type="text"
                    placeholder="المنصور، الكرادة..."
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className={`w-full text-xs ${
                      formErrors.area ? 'border-red-500 focus-visible:ring-red-500' : ''
                    }`}
                  />
                  {formErrors.area && <p className="text-red-500 text-[11px] mt-1">{formErrors.area}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">عنوان التوصيل التفصيلي *</label>
                <Textarea
                  rows={2}
                  placeholder="اسم العيادة / الشارع / المبنى..."
                  value={formData.deliveryAddress}
                  onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                  className={`w-full text-xs min-h-[60px] resize-none ${
                    formErrors.deliveryAddress ? 'border-red-500 focus-visible:ring-red-500' : ''
                  }`}
                />
                {formErrors.deliveryAddress && (
                  <p className="text-red-500 text-[11px] mt-1">{formErrors.deliveryAddress}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">ملاحظات إضافية (اختياري)</label>
                <Textarea
                  rows={2}
                  placeholder="أي معلومات إضافية للتجهيز..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full text-xs min-h-[60px] resize-none"
                />
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        {step !== 'success' && items.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/90 backdrop-blur-md space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-bold">تقدير المجموع ({totalCount} قطعة):</span>
              <span className="text-base sm:text-lg font-black text-slate-900 font-mono">
                {estimatedTotal.toLocaleString('en-US')} <span className="text-sky-600 text-xs font-bold font-sans">د.ع</span>
              </span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('form')}
                className="w-full py-3.5 sm:py-3 bg-gradient-to-r from-sky-600 via-sky-600 to-sky-700 hover:from-sky-500 hover:to-sky-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-sky-600/25 flex items-center justify-center glow-sky-sm touch-active"
              >
                المتابعة لإدخال بيانات التوصيل <SendHorizontal className="w-4 h-4 mr-2 rotate-180" />
              </button>
            ) : (
              <div className="flex items-center space-x-2 space-x-reverse">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="w-1/3 py-3 bg-slate-200/80 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl transition-colors touch-active"
                >
                  تعديل المواد
                </button>
                <button
                  type="button"
                  onClick={handleSubmitOrder}
                  disabled={loading}
                  className="w-2/3 py-3.5 sm:py-3 bg-gradient-to-r from-sky-600 via-sky-600 to-sky-700 hover:from-sky-500 hover:to-sky-700 disabled:bg-sky-400 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-sky-600/25 flex items-center justify-center glow-sky-sm touch-active"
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
