/**
 * Project Signature: koraplus
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { NewsCard } from '../components/news/NewsCard';
import { Sidebar } from '../components/layout/Sidebar';
import { LayoutGrid, List } from 'lucide-react';

const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { articles, categories } = useData();
  const category = categories.find(c => c.slug === slug);
  const categoryArticles = articles.filter(a => a.categoryId === category?.id);

  if (!category) return <div className="py-20 text-center font-black">القسم غير موجود</div>;

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4 bg-white p-8 rounded border border-slate-200 border-r-4 border-r-slate-900 shadow-sm">
        <div className="flex items-center gap-4">
           <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">{category.name}</h1>
           <div className="w-12 h-px bg-red-600"></div>
        </div>
        <div className="flex items-center gap-3">
           <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4">عرض الشبكة</span>
           <div className="flex items-center gap-2 bg-slate-100 p-1 rounded">
             <button className="p-2 bg-white text-red-600 rounded shadow-sm"><LayoutGrid size={18} /></button>
             <button className="p-2 text-slate-400 hover:text-slate-600"><List size={18} /></button>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 gap-8">
            {categoryArticles.map(article => (
              <NewsCard key={article.id} article={article} variant="horizontal" />
            ))}
          </div>
          
          {categoryArticles.length === 0 && (
            <div className="py-24 text-center bg-slate-50 rounded border-2 border-dashed border-slate-200">
              <p className="text-slate-400 font-black uppercase tracking-widest">لا يوجد أخبار حالياً في هذا القسم</p>
            </div>
          )}

          {/* Pagination Mock */}
          {categoryArticles.length > 0 && (
            <div className="mt-16 flex justify-center gap-3">
              <button className="w-12 h-12 flex items-center justify-center rounded bg-slate-900 text-white font-black shadow-lg shadow-slate-900/20 active:scale-95">١</button>
              <button className="w-12 h-12 flex items-center justify-center rounded bg-white border-2 border-slate-100 text-slate-400 font-black hover:bg-slate-50 transition-all hover:text-slate-900">٢</button>
              <button className="w-12 h-12 flex items-center justify-center rounded bg-white border-2 border-slate-100 text-slate-400 font-black hover:bg-slate-50 transition-all hover:text-slate-900">٣</button>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
