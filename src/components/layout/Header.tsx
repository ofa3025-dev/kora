/**
 * Project Signature: koraplus
 */
import React from 'react';
import { Search, Facebook, Instagram, Youtube, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { XIcon } from '../icons/SocialIcons';
import { useData } from '../../context/DataContext';

export const Header: React.FC = () => {
  const { siteSettings } = useData();
  const currentDate = new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());

  return (
    <div dir="rtl" className="flex flex-col">
      {/* Top Utility Bar */}
      <div className="bg-slate-900 text-white py-1.5 px-6 flex justify-between items-center text-[11px] border-b border-slate-700">
        <div className="flex gap-4 items-center">
          <span className="opacity-80">{currentDate}</span>
          <span className="w-px h-3 bg-slate-600 hidden md:block"></span>
          <Link to="/about" className="hover:text-red-500 hidden md:block">من نحن</Link>
          <Link to="/contact" className="hover:text-red-500 hidden md:block">اتصل بنا</Link>
        </div>
        <div className="flex gap-4 items-center">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="بحث في الأخبار..." 
              className="bg-slate-800 border border-slate-700 rounded px-2 py-0.5 text-[10px] w-32 md:w-48 focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <Facebook size={14} className="cursor-pointer hover:text-red-500" />
            <XIcon size={12} className="cursor-pointer hover:text-red-500" />
            <Instagram size={14} className="cursor-pointer hover:text-red-500" />
            <Youtube size={14} className="cursor-pointer hover:text-red-500" />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-slate-200 py-6 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-red-600 text-white p-2.5 font-black text-2xl md:text-3xl skew-x-[-12deg] shadow-lg shadow-red-600/20">
              <span className="block skew-x-[12deg]">{siteSettings.name.split(' ')[0]}</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-slate-800 leading-none">
                {siteSettings.name.toUpperCase()}
              </h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">THE PULSE OF ARAB FOOTBALL</p>
            </div>
          </Link>
          
          <div className="hidden lg:flex w-[468px] h-[60px] bg-slate-50 border border-slate-200 items-center justify-center text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center px-4">
            مساحة إعلانية تجارية 468x60
          </div>

          <div className="flex items-center gap-3">
             <Link to="/admin" className="p-2.5 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-slate-700 group">
                <User size={20} className="group-hover:scale-110 transition-transform" />
             </Link>
          </div>
        </div>
      </header>
    </div>
  );
};
