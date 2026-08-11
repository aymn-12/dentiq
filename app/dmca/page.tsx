import type { Metadata } from 'next';
import Link from 'next/link';
import { Copyright, ArrowLeft, AlertTriangle, Mail, FileText, ShieldCheck, Scale, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'حقوق الملكية الفكرية DMCA | DENTIQ دينتيك',
  description: 'سياسة حقوق الملكية الفكرية DMCA لمنصة دينتيك DENTIQ — حماية المحتوى وإجراءات الإبلاغ عن الانتهاكات.',
};

const steps = [
  { num: '01', title: 'تقديم الإشعار', desc: 'أرسل إشعار DMCA رسمياً عبر البريد الإلكتروني المخصص يتضمن جميع المعلومات المطلوبة.' },
  { num: '02', title: 'المراجعة', desc: 'يراجع فريقنا القانوني الإشعار خلال 48 ساعة ويتحقق من صحة الادعاء.' },
  { num: '03', title: 'الإجراء', desc: 'في حال ثبت الانتهاك، يُزال المحتوى فوراً ويُبلَّغ المستخدم المخالف.' },
  { num: '04', title: 'الرد المضاد', desc: 'يحق للمستخدم تقديم رد مضاد خلال 10 أيام عمل إذا اعتقد أن الإزالة كانت خاطئة.' },
];

const requiredInfo = [
  'توقيع إلكتروني أو مادي لشخص مُخوَّل بالتصرف نيابةً عن مالك حق النشر.',
  'وصف دقيق للعمل المحمي بحقوق النشر الذي يُدّعى انتهاكه.',
  'وصف دقيق للمادة المنتهِكة وموقعها على المنصة (رابط URL إن أمكن).',
  'معلومات الاتصال: الاسم، العنوان، رقم الهاتف، والبريد الإلكتروني.',
  'بيان يُفيد بأن الشاكي يعتقد بحسن نية أن الاستخدام غير مُرخَّص.',
  'بيان بأن المعلومات الواردة في الإشعار دقيقة وصحيحة تحت طائلة العقوبة.',
];

export default function DmcaPage() {
  return (
    <div className="min-h-screen bg-slate-50/40 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">

      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-700 transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5 rotate-180" /> العودة للرئيسية
          </Link>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-900 flex items-center justify-center shrink-0 mt-1">
              <Copyright className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                حقوق الملكية الفكرية — DMCA
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                آخر تحديث: {new Date().toLocaleDateString('ar-IQ', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">

        {/* Intro */}
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-2xl p-6 text-right">
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed font-medium">
            تحترم منصة <strong>دينتيك DENTIQ</strong> حقوق الملكية الفكرية وتلتزم بأحكام قانون الألفية الثالثة
            للحقوق الرقمية (<strong>DMCA</strong>). إذا كنت تعتقد أن أياً من محتوياتنا ينتهك
            حقوق ملكيتك الفكرية، يُرجى اتباع الإجراءات الموضحة أدناه.
          </p>
        </div>

        {/* What we protect */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 text-right transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            </div>
            <h2 className="text-base font-black text-slate-900 dark:text-white">ما الذي يحميه هذا القانون؟</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              'الصور والمحتوى المرئي',
              'النصوص والأوصاف المكتوبة',
              'العلامات التجارية والشعارات',
              'الرسومات والتصاميم الجرافيكية',
              'المواصفات التقنية الحصرية',
              'الكتالوجات والأدلة المنشورة',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl px-4 py-3 border border-transparent dark:border-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Required info */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 text-right transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            </div>
            <h2 className="text-base font-black text-slate-900 dark:text-white">المعلومات المطلوبة في إشعار DMCA</h2>
          </div>
          <ul className="space-y-3">
            {requiredInfo.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Process Steps */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5 text-right transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center shrink-0">
              <Scale className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            </div>
            <h2 className="text-base font-black text-slate-900 dark:text-white">إجراءات معالجة الإشعار</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((step) => (
              <div key={step.num} className="relative bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-800">
                <span className="text-3xl font-black text-slate-200 dark:text-slate-700 absolute top-4 left-4 font-mono leading-none">
                  {step.num}
                </span>
                <div className="relative space-y-1.5">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">{step.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Counter Notice */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 text-right transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-base font-black text-slate-900 dark:text-white">الرد المضاد (Counter Notice)</h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            إذا أُزيل محتواك بموجب إشعار DMCA وتعتقد أن الإزالة كانت خاطئة أو نتيجة تعريف خاطئ،
            يحق لك تقديم رد مضاد رسمي خلال <strong>10 أيام عمل</strong> من استلام إشعار الإزالة.
            يجب أن يتضمن الرد المضاد:
          </p>
          <ul className="space-y-2">
            {[
              'توقيعك الإلكتروني أو الفيزيائي.',
              'وصف المحتوى المُزال وموقعه قبل الإزالة.',
              'بيان تحت طائلة العقوبة بأنك تعتقد بحسن نية أن المحتوى أُزيل بالخطأ.',
              'موافقتك على اختصاص المحكمة المحلية.',
              'معلومات الاتصال الكاملة.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Warning */}
        <div className="flex items-start gap-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-2xl p-5 text-right">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-bold text-red-800 dark:text-red-300">تحذير: إشعارات DMCA الكاذبة</p>
            <p className="text-xs text-red-700 dark:text-red-400 leading-relaxed">
              تقديم إشعار DMCA كاذب أو مضلل عمداً قد يُعرّضك للمسؤولية القانونية وفقاً
              للمادة 512(f) من قانون DMCA، بما في ذلك التعويضات والأتعاب القانونية.
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-slate-900 rounded-2xl p-6 text-right space-y-3">
          <h3 className="text-white font-bold text-sm">وكيل DMCA المعتمد — تواصل معنا</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            لإرسال إشعار DMCA رسمي أو الاستفسار عن أي انتهاك مشتبه به، تواصل مع فريقنا القانوني مباشرة.
            نلتزم بالرد خلال <strong className="text-slate-200">48 ساعة عمل</strong>.
          </p>
          <a
            href="mailto:dmca@dentiq.iq"
            className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 font-bold text-sm transition-colors"
          >
            <Mail className="w-4 h-4" /> dmca@dentiq.iq
          </a>
        </div>

        {/* Link to Privacy */}
        <div className="text-center text-xs text-slate-400 dark:text-slate-500 pb-4">
          اطّلع أيضاً على{' '}
          <Link href="/privacy" className="text-sky-600 dark:text-sky-400 hover:text-sky-700 font-bold underline underline-offset-2">
            سياسة الخصوصية
          </Link>
        </div>

      </div>
    </div>
  );
}
