import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, ArrowLeft, AlertTriangle, Mail, FileText, Clock, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية | DENTIQ دينتيك',
  description: 'سياسة خصوصية منصة دينتيك DENTIQ — كيف نجمع ونستخدم ونحمي بياناتك الشخصية.',
};

const sections = [
  {
    icon: FileText,
    title: 'المعلومات التي نجمعها',
    content: [
      'البيانات التي تقدمها عند تقديم الطلب: الاسم، رقم الهاتف، المدينة، المنطقة، عنوان التوصيل، والملاحظات.',
      'بيانات الاستخدام: الصفحات التي تزورها، المنتجات التي تتصفحها، ومدة الزيارة.',
      'البيانات التقنية: عنوان IP، نوع المتصفح، نظام التشغيل، وبيانات الجهاز.',
      'نحن لا نجمع أي معلومات مالية أو بيانات بطاقات ائتمان.',
    ],
  },
  {
    icon: Shield,
    title: 'كيف نستخدم بياناتك',
    content: [
      'معالجة وتأكيد طلباتك وتنسيق التوصيل مع فريق العمليات.',
      'التواصل معك بخصوص حالة طلبك أو للاستفسارات الطبية.',
      'تحسين تجربة الاستخدام وتطوير خدمات المنصة.',
      'الإبلاغ عن الإحصائيات الداخلية (مجمّعة وغير مُعرِّفة شخصياً).',
      'الامتثال للالتزامات القانونية والتنظيمية المعمول بها.',
    ],
  },
  {
    icon: CheckCircle2,
    title: 'مشاركة البيانات مع أطراف ثالثة',
    content: [
      'لا نبيع أو نؤجر أو نشارك بياناتك الشخصية لأطراف ثالثة تجارية.',
      'قد نشارك بياناتك مع شركاء التوصيل والخدمات اللوجستية لإتمام طلبك فقط.',
      'قد تُفصح عن البيانات بأمر قضائي أو بموجب إلزام قانوني نافذ.',
      'أي شريك خدمي يلتزم بسياسة خصوصية مماثلة وحماية بياناتك.',
    ],
  },
  {
    icon: Clock,
    title: 'مدة الاحتفاظ بالبيانات',
    content: [
      'نحتفظ ببيانات الطلبات لمدة 3 سنوات لأغراض المراجعة والضمان.',
      'بيانات الاستخدام تُحذف تلقائياً بعد 12 شهراً من آخر نشاط.',
      'يمكنك طلب حذف بياناتك في أي وقت عبر التواصل بالبريد الإلكتروني أدناه.',
    ],
  },
  {
    icon: AlertTriangle,
    title: 'ملفات تعريف الارتباط (Cookies)',
    content: [
      'نستخدم ملفات تعريف الارتباط الضرورية لتشغيل المنصة (مثل جلسة الطلب).',
      'ملفات تحليلية مجهولة الهوية لفهم أنماط الاستخدام وتحسين الأداء.',
      'لا نستخدم ملفات تتبع تجارية أو إعلانية.',
      'يمكنك تعطيل ملفات تعريف الارتباط من إعدادات متصفحك.',
    ],
  },
  {
    icon: Shield,
    title: 'أمان البيانات',
    content: [
      'نستخدم بروتوكول HTTPS المشفّر لجميع الاتصالات مع المنصة.',
      'بياناتك مخزّنة على خوادم آمنة مع تشفير AES-256.',
      'الوصول إلى البيانات مقيّد بموظفين معتمدين فقط بحسب الحاجة.',
      'نجري مراجعات أمنية دورية للكشف عن الثغرات ومعالجتها.',
    ],
  },
];

export default function PrivacyPage() {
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
            <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-800 flex items-center justify-center shrink-0 mt-1">
              <Shield className="w-6 h-6 text-sky-600 dark:text-sky-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                سياسة الخصوصية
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
        <div className="bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900 rounded-2xl p-6 text-right">
          <p className="text-sm text-sky-800 dark:text-sky-300 leading-relaxed font-medium">
            تُقدّم هذه السياسة شرحاً وافياً لكيفية قيام منصة <strong>دينتيك DENTIQ</strong> بجمع
            المعلومات واستخدامها وحمايتها. باستخدامك للمنصة، فإنك توافق على الشروط المذكورة أدناه.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 text-right transition-colors duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5 text-sky-600 dark:text-sky-400" />
                  </div>
                  <h2 className="text-base font-black text-slate-900 dark:text-white">{section.title}</h2>
                </div>
                <ul className="space-y-2.5">
                  {section.content.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Contact */}
        <div className="bg-slate-900 dark:bg-slate-900 border border-slate-800 rounded-2xl p-6 text-right space-y-3">
          <h3 className="text-white font-bold text-sm">للاستفسار أو طلب حذف البيانات</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            إذا كان لديك أي سؤال حول سياسة الخصوصية، أو ترغب في الوصول إلى بياناتك أو تصحيحها أو حذفها،
            يُرجى التواصل معنا مباشرة.
          </p>
          <a
            href="mailto:privacy@dentiq.iq"
            className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 font-bold text-sm transition-colors"
          >
            <Mail className="w-4 h-4" /> privacy@dentiq.iq
          </a>
        </div>

        {/* Link to DMCA */}
        <div className="text-center text-xs text-slate-400 dark:text-slate-500 pb-4">
          اطّلع أيضاً على{' '}
          <Link href="/dmca" className="text-sky-600 dark:text-sky-400 hover:text-sky-700 font-bold underline underline-offset-2">
            سياسة حقوق الملكية الفكرية DMCA
          </Link>
        </div>
      </div>
    </div>
  );
}
