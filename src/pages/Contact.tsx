/**
 * Project Signature: koraplus
 */
import React from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Instagram } from 'lucide-react';
import { XIcon } from '../components/icons/SocialIcons';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="text-4xl font-black text-gray-900 mb-4">اتصل <span className="text-red-600">بنا</span></h1>
          <p className="text-gray-500 font-medium">نسعد دائماً بتواصلكم معنا، سواء للاستفسار، المقترحات، أو للإعلان.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-6 group hover:translate-x-2 transition-transform">
               <div className="p-4 bg-red-50 text-red-600 rounded-2xl group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Mail size={24} />
               </div>
               <div>
                  <h3 className="font-black text-gray-900 mb-2 uppercase tracking-tighter">البريد الإلكتروني</h3>
                  <p className="text-sm text-gray-500 font-medium">info@koraplus.com</p>
                  <p className="text-sm text-gray-500 font-medium">ads@koraplus.com</p>
               </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-6 group hover:translate-x-2 transition-transform">
               <div className="p-4 bg-red-50 text-red-600 rounded-2xl group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Phone size={24} />
               </div>
               <div>
                  <h3 className="font-black text-gray-900 mb-2 uppercase tracking-tighter">اتصل بنا</h3>
                  <p className="text-sm text-gray-500 font-medium" dir="ltr">+20 123 456 7890</p>
                  <p className="text-sm text-gray-500 font-medium" dir="ltr">+20 100 000 0000</p>
               </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-6 group hover:translate-x-2 transition-transform">
               <div className="p-4 bg-red-50 text-red-600 rounded-2xl group-hover:bg-red-600 group-hover:text-white transition-all">
                  <MapPin size={24} />
               </div>
               <div>
                  <h3 className="font-black text-gray-900 mb-2 uppercase tracking-tighter">العنوان</h3>
                  <p className="text-sm text-gray-500 font-medium">القاهرة، جمهورية مصر العربية</p>
                  <p className="text-sm text-gray-500 font-medium">المعادي، برج النيل ٤</p>
               </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl text-white">
               <h3 className="font-black mb-6 uppercase tracking-tighter text-red-500">تابعنا على</h3>
               <div className="flex gap-4">
                  <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-red-600 transition-all"><Facebook size={20} /></a>
                  <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-red-600 transition-all"><XIcon size={18} /></a>
                  <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-red-600 transition-all"><Instagram size={20} /></a>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-10 rounded-3xl border border-gray-100 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-2 h-full bg-red-600"></div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-2">الاسم بالكامل</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all" placeholder="أدخل اسمك هنا..." />
                </div>
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all" placeholder="example@domain.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-black text-gray-700 mb-2">موضوع الرسالة</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all" placeholder="عن ماذا تود الحديث؟" />
              </div>
              <div>
                <label className="block text-sm font-black text-gray-700 mb-2">نص الرسالة</label>
                <textarea rows={5} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all" placeholder="اكتب رسالتك بالتفصيل هنا..."></textarea>
              </div>
              <button type="submit" className="w-full bg-red-600 text-white py-4 rounded-xl font-black flex items-center justify-center gap-3 shadow-lg shadow-red-600/30 hover:bg-red-700 transition-all group">
                إرسال الرسالة <Send size={20} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
