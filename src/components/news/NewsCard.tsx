/**
 * Project Signature: koraplus
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Eye } from 'lucide-react';
import { Article } from '../../types';
import { useData } from '../../context/DataContext';

interface NewsCardProps {
  article: Article;
  variant?: 'large' | 'horizontal' | 'simple';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'large' }) => {
  const { categories } = useData();
  const category = categories.find(c => c.id === article.categoryId);

  if (variant === 'simple') {
    return (
      <Link to={`/news/${article.id}`} className="group flex gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
        <div className="flex-1">
          <h4 className="text-xs font-bold text-slate-800 line-clamp-2 group-hover:text-red-600 transition-colors leading-normal">
            {article.title}
          </h4>
          <div className="flex items-center gap-3 mt-1.5 text-[9px] text-slate-400 font-bold uppercase">
            <span className="flex items-center gap-1"><Clock size={10} /> {article.readTime}</span>
            <span className="flex items-center gap-1"><Eye size={10} /> {article.views}</span>
          </div>
        </div>
        <div className="w-16 h-12 overflow-hidden rounded bg-slate-200">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link to={`/news/${article.id}`} className="group flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-none border border-slate-200 border-r-4 border-r-slate-900 shadow-sm hover:shadow-md transition-all">
        <div className="w-full sm:w-40 h-28 overflow-hidden rounded-sm shrink-0 bg-slate-200">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="flex flex-col py-0.5">
          <span className="text-[10px] font-black text-red-600 uppercase mb-1 block tracking-wider">{category?.name}</span>
          <h3 className="text-base font-black text-slate-900 group-hover:text-red-600 transition-colors mb-2 leading-tight">
            {article.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
            {article.summary}
          </p>
          <div className="flex items-center gap-4 mt-auto text-[10px] font-bold text-slate-400 uppercase">
             <span>{new Date(article.publishedAt).toLocaleDateString('ar-EG')}</span>
             <span className="hidden sm:inline opacity-30">|</span>
             <span className="flex items-center gap-1.5"><Clock size={12} /> {article.readTime}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/news/${article.id}`} className="group block relative overflow-hidden rounded-lg shadow-xl aspect-video">
       <img 
        src={article.imageUrl} 
        alt={article.title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-6 flex flex-col justify-end">
        <span className="bg-red-600 text-white px-2 py-0.5 text-[10px] font-black rounded-none w-fit mb-3 uppercase tracking-widest">
          {category?.name}
        </span>
        <h2 className="text-white text-xl md:text-2xl font-black leading-tight group-hover:text-red-200 transition-colors">
          {article.title}
        </h2>
        <div className="flex items-center gap-4 mt-4 text-slate-300 text-[10px] font-bold uppercase tracking-wider">
          <span className="flex items-center gap-1.5"><Clock size={14} className="text-red-500" /> {article.readTime}</span>
          <span className="hidden sm:inline opacity-30">|</span>
          <span className="flex items-center gap-1.5"><Eye size={14} className="text-red-500" /> {article.views} مشاهدة</span>
        </div>
      </div>
    </Link>
  );
};
