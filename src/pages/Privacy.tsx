/**
 * Project Signature: koraplus
 */
import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileText, Bell } from 'lucide-react';

const Privacy: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-slate-950 text-white p-12 rounded shadow-2xl border-b-4 border-red-600 mb-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <Shield className="w-16 h-16 text-red-600 mx-auto mb-6" />
            <h1 className="text-4xl font-black mb-4 uppercase tracking-tighter">سياسة الخصوصية</h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs">آخر تحديث: {new Date().toLocaleDateString('ar-EG')}</p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        </div>

        <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-200">
          <div className="prose prose-slate max-w-none text-right" dir="rtl">
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-red-50 p-2 rounded-lg">
                   <Eye className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-xl font-black text-slate-900 m-0">1. المعلومات التي نجمعها</h2>
              </div>
              <p className="text-slate-600 leading-loose mb-4 font-medium">
                نحن في "الكورة+" نحترم خصوصيتك ونلتزم بحمايتها. نقوم بجمع أنواع معينة من المعلومات عند استخدامك لموقعنا:
              </p>
              <ul className="list-none p-0 space-y-3">
                <li className="flex items-start gap-2 text-slate-600 font-medium italic">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 shrink-0"></span>
                  المعلومات التي تقدمها لنا مباشرة عند التسجيل أو الاشتراك في النشرة الإخبارية (مثل الاسم والبريد الإلكتروني).
                </li>
                <li className="flex items-start gap-2 text-slate-600 font-medium italic">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 shrink-0"></span>
                  معلومات الاستخدام التلقائية مثل عنوان IP ونوع المتصفح والصفحات التي تمت زيارتها.
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-red-50 p-2 rounded-lg">
                   <Lock className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-xl font-black text-slate-900 m-0">2. كيف نستخدم معلوماتك</h2>
              </div>
              <p className="text-slate-600 leading-loose mb-4 font-medium">
                نستخدم المعلومات التي نجمعها للأغراض التالية:
              </p>
              <ul className="list-none p-0 space-y-3">
                <li className="flex items-start gap-2 text-slate-600 font-medium italic">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 shrink-0"></span>
                  تقديم وتحسين محتوى "الكورة+" والخدمات الإخبارية.
                </li>
                <li className="flex items-start gap-2 text-slate-600 font-medium italic">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 shrink-0"></span>
                  تخصيص تجربتك على الموقع وإظهار المحتوى الأكثر ملاءمة لك.
                </li>
                <li className="flex items-start gap-2 text-slate-600 font-medium italic">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 shrink-0"></span>
                  التواصل معك بشأن التحديثات أو الأخبار الهامة (إذا كنت قد وافقت على ذلك).
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-red-50 p-2 rounded-lg">
                   <FileText className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-xl font-black text-slate-900 m-0">3. ملفات تعريف الارتباط (Cookies)</h2>
              </div>
              <p className="text-slate-600 leading-loose font-medium">
                نستخدم ملفات تعريف الارتباط لتحسين تجربة التصفح وتحليل حركة المرور على الموقع. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك الخاص، ولكن قد يؤثر ذلك على عمل بعض ميزات الموقع.
              </p>
            </section>

            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-red-50 p-2 rounded-lg">
                   <Bell className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-xl font-black text-slate-900 m-0">4. التغييرات على سياسة الخصوصية</h2>
              </div>
              <p className="text-slate-600 leading-loose font-medium">
                قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سيتم نشر أي تغييرات في هذه الصفحة، ونشجعك على مراجعتها بانتظام للبقاء على اطلاع بكيفية حماية معلوماتك.
              </p>
            </section>

            <div className="mt-16 pt-8 border-t border-slate-100 text-center">
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">لديك أي استفسارات؟</p>
              <a 
                href="mailto:privacy@koraplus.com" 
                className="inline-block bg-slate-900 text-white px-8 py-3 rounded font-black text-sm hover:bg-red-600 transition-all shadow-xl shadow-slate-900/10"
              >
                تواصل مع فريق الخصوصية
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Privacy;
