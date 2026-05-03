/**
 * Project Signature: koraplus
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Article, Category } from '../../types';
import { NewsCard } from '../news/NewsCard';
import { ChevronLeft } from 'lucide-react';

interface SectionBlockProps {
  category: Category;
  articles: Article[];
}

export const SectionBlock: React.FC<SectionBlockProps> = ({ category, articles }) => {
  if (articles.length === 0) return null;

  const mainArticle = articles[0];
  const sideArticles = articles.slice(1, 4);

  return (
    <section className="mb-14">
      <div className="flex items-center justify-between mb-8 border-b-2 border-slate-900 pb-2">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">{category.name}</h2>
          <div className="w-8 h-px bg-red-600"></div>
        </div>
        <Link 
          to={`/category/${category.slug}`} 
          className="text-[10px] font-black text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors uppercase tracking-widest"
        >
          شاهد جميع الأخبار <ChevronLeft size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 xl:col-span-7">
          <NewsCard article={mainArticle} variant="large" />
        </div>
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
          {sideArticles.map(article => (
            <NewsCard key={article.id} article={article} variant="simple" />
          ))}
        </div>
      </div>
    </section>
  );
};
