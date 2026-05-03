/**
 * Project Signature: koraplus
 */
import React from 'react';
import { useData } from '../context/DataContext';
import { Facebook, Instagram, Mail } from 'lucide-react';
import { XIcon } from '../components/icons/SocialIcons';

const Authors: React.FC = () => {
  const { authors } = useData();
  return (
    <div className="container mx-auto px-4 py-12">
       <header className="mb-16 text-center">
          <h1 className="text-4xl font-black text-gray-900 mb-4 inline-block relative">
            فريق <span className="text-red-600">التحرير</span>
          </h1>
          <p className="text-gray-500 font-medium max-w-2xl mx-auto mt-4">نعتز بوجود نخبة من أكفأ المحررين والمحللين الرياضيين الذين يسهرون على تقديم أدق التفاصيل لك.</p>
       </header>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {authors.map(author => (
             <div key={author.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col items-center text-center relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 left-0 w-full h-24 bg-slate-900"></div>
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45"></div>

                <div className="relative z-10 pt-4">
                   <img src={author.avatar} alt={author.name} className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-xl mb-6 group-hover:scale-105 transition-transform" />
                   <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tighter">{author.name}</h2>
                   <p className="text-red-600 font-black text-xs mb-6 px-3 py-1 bg-red-50 rounded-full inline-block">{author.role}</p>
                   <p className="text-gray-600 text-sm leading-relaxed mb-8 font-medium italic">"{author.bio}"</p>
                   
                   <div className="flex gap-4 justify-center pt-6 border-t border-gray-50 w-full">
                      <a href="#" className="p-2 text-gray-400 hover:text-blue-600 transition-colors"><Facebook size={20} /></a>
                      <a href="#" className="p-2 text-gray-400 hover:text-slate-900 transition-colors"><XIcon size={18} /></a>
                      <a href="#" className="p-2 text-gray-400 hover:text-pink-600 transition-colors"><Instagram size={20} /></a>
                      <a href="#" className="p-2 text-gray-400 hover:text-red-600 transition-colors"><Mail size={20} /></a>
                   </div>
                   
                   <button className="mt-8 bg-slate-900 text-white w-full py-3 rounded-xl font-bold text-sm hover:bg-red-600 transition-all shadow-md">
                     مشاهدة كافة المقالات
                   </button>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

export default Authors;
