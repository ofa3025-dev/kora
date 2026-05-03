/**
 * Project Signature: koraplus
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import { XIcon } from '../icons/SocialIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-red-600">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & About */}
          <div className="col-span-1 lg:col-span-1">
            <div className="bg-red-600 text-white p-3 font-black text-2xl w-fit skew-x-[-12deg] mb-8 shadow-lg shadow-red-600/20">
              <span className="block skew-x-[12deg]">الكورة+</span>
            </div>
            <p className="text-xs leading-relaxed mb-8 text-slate-400 font-bold uppercase tracking-wider">
              النبض الحقيقي للكرة العربية والمصرية. تغطية شاملة، تحليلات عميقة، وسرعة في نقل الخبر والحدث الرقمي.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-slate-800 rounded hover:bg-red-600 transition-colors"><Facebook size={16} /></a>
              <a href="#" className="p-2.5 bg-slate-800 rounded hover:bg-red-600 transition-colors"><XIcon size={14} /></a>
              <a href="#" className="p-2.5 bg-slate-800 rounded hover:bg-red-600 transition-colors"><Instagram size={16} /></a>
              <a href="#" className="p-2.5 bg-slate-800 rounded hover:bg-red-600 transition-colors"><Youtube size={16} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-black mb-8 pb-2 border-b border-slate-700 inline-block uppercase tracking-widest text-xs">أقسام الموقع</h3>
            <ul className="grid grid-cols-1 gap-y-4">
              <li><Link to="/category/ahly" className="hover:text-red-500 transition-colors text-[11px] font-bold uppercase tracking-wider">الأهلي</Link></li>
              <li><Link to="/category/local" className="hover:text-red-500 transition-colors text-[11px] font-bold uppercase tracking-wider">الدوري المحلي</Link></li>
              <li><Link to="/category/african" className="hover:text-red-500 transition-colors text-[11px] font-bold uppercase tracking-wider">الكرة الإفريقية</Link></li>
              <li><Link to="/category/international" className="hover:text-red-500 transition-colors text-[11px] font-bold uppercase tracking-wider">العالمية</Link></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-white font-black mb-8 pb-2 border-b border-slate-700 inline-block uppercase tracking-widest text-xs">روابط هامة</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-red-500 transition-colors text-[11px] font-bold uppercase tracking-wider">من نحن</Link></li>
              <li><Link to="/authors" className="hover:text-red-500 transition-colors text-[11px] font-bold uppercase tracking-wider">كُتّابنا</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition-colors text-[11px] font-bold uppercase tracking-wider">اتصل بنا</Link></li>
              <li><Link to="/privacy" className="hover:text-red-500 transition-colors text-[11px] font-bold uppercase tracking-wider">سياسة الخصوصية</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-black mb-8 pb-2 border-b border-slate-700 inline-block uppercase tracking-widest text-xs">تواصل معنا</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-wider">
                <Mail size={16} className="text-red-500" />
                <span>info@koraplus.com</span>
              </li>
              <li className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-wider">
                <Phone size={16} className="text-red-500" />
                <span dir="ltr">+20 123 456 7890</span>
              </li>
              <li className="flex items-start gap-4 text-[11px] font-bold uppercase tracking-wider">
                <MapPin size={16} className="text-red-500 mt-1" />
                <span>القاهرة، جمهورية مصر العربية</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          <p>© {new Date().getFullYear()} جميع الحقوق محفوظة لجريدة الكورة بلس</p>
          <div className="flex gap-6">
            <span className="opacity-50">Project Signature: koraplus</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
