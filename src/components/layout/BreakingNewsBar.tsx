/**
 * Project Signature: koraplus
 */
import React from 'react';
import { motion } from 'motion/react';
import { useData } from '../../context/DataContext';

export const BreakingNewsBar: React.FC = () => {
  const { articles } = useData();

  const breakingNews = articles.filter(a => a.isBreaking);

  if (breakingNews.length === 0) return null;

  return (
    <div className="bg-slate-100 border-b border-slate-200 py-1.5 overflow-hidden">
      <div className="container mx-auto px-6 flex items-center gap-0 h-full">
        <div className="bg-red-600 text-white px-4 py-1.5 font-black text-xs whitespace-nowrap shadow-sm z-10">
          عاجل
        </div>
        <div className="flex-1 overflow-hidden relative">
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: '-100%' }}
            transition={{ 
              repeat: Infinity, 
              duration: 35, 
              ease: "linear" 
            }}
            className="flex gap-12 whitespace-nowrap py-1 font-medium text-slate-700"
          >
            {breakingNews.map(news => (
               <div key={news.id} className="flex items-center gap-4">
                 <span className="text-xs font-bold hover:text-red-600 cursor-pointer">
                   {news.title}
                 </span>
                 <span className="text-slate-300">|</span>
               </div>
            ))}
            {/* Repeat for continuous scroll effect */}
            {breakingNews.map(news => (
               <div key={`${news.id}-repeat`} className="flex items-center gap-4">
                 <span className="text-xs font-bold hover:text-red-600 cursor-pointer">
                   {news.title}
                 </span>
                 <span className="text-slate-300">|</span>
               </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
