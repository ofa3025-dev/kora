/**
 * Project Signature: koraplus
 */
import React, { useState } from 'react';
import { Search as SearchIcon, FileQuestion } from 'lucide-react';
import { useData } from '../context/DataContext';
import { NewsCard } from '../components/news/NewsCard';

const Search: React.FC = () => {
  const { articles } = useData();
  const [query, setQuery] = useState('');
  const results = query ? articles.filter(a => a.title.includes(query) || a.summary.includes(query)) : [];

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
       <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-12">
          <div className="max-w-2xl mx-auto text-center">
             <h1 className="text-3xl font-black text-gray-900 mb-6 uppercase tracking-tighter">
               ابحث في <span className="text-red-600 italic">الكورة بلس</span>
             </h1>
             <div className="relative group">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="عن ماذا تبحث؟ (مثلاً: الأهلي، الدوري الإنجليزي...)"
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-12 py-5 text-lg font-bold focus:outline-none focus:border-red-600 focus:bg-white transition-all shadow-sm"
                />
                <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-600 transition-colors" size={24} />
             </div>
          </div>
       </div>

       <div className="space-y-8">
          {query && results.length > 0 && (
             <h2 className="text-xl font-black text-gray-900 border-b-2 border-red-600 inline-block pb-1">
               نتائج البحث عن: "{query}" ({results.length})
             </h2>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {results.map(article => (
                <NewsCard key={article.id} article={article} variant="horizontal" />
             ))}
          </div>

          {query && results.length === 0 && (
             <div className="py-24 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <FileQuestion className="mx-auto mb-4 text-gray-300" size={64} />
                <p className="text-xl font-bold text-gray-500 mb-2">عذراً، لم نجد نتائج تطابق بحثك</p>
                <p className="text-sm text-gray-400">حاول البحث بكلمات مفتاحية أخرى أو تحقق من الأخطاء الإملائية.</p>
             </div>
          )}

          {!query && (
             <div className="py-24 text-center">
                <p className="text-gray-400 font-bold italic">ادخل كلمة البحث أعلاه لاستعراض النتائج</p>
             </div>
          )}
       </div>
    </div>
  );
};

export default Search;
