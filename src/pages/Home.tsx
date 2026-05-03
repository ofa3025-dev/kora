/**
 * Project Signature: koraplus
 */
import React, { useState, useEffect } from 'react';
import { NewsCard } from '../components/news/NewsCard';
import { Sidebar } from '../components/layout/Sidebar';
import { AdBanner } from '../components/common/AdBanner';
import { SectionBlock } from '../components/layout/SectionBlock';
import { useData } from '../context/DataContext';

const Home: React.FC = () => {
  const { articles, categories } = useData();

  const sortedArticles = [...articles].sort((a,b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  const featuredOnly = articles.filter(a => a.isFeatured).sort((a,b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  
  const featuredNews = featuredOnly.length > 0 
    ? featuredOnly.slice(0, 1) 
    : sortedArticles.slice(0, 1);
  const latestNews = sortedArticles.filter(a => !featuredNews.find(f => f.id === a.id)).slice(0, 4);
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Top Banner */}
      <AdBanner className="mb-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8">
          {/* Main Hero News */}
          <section className="mb-12">
            <div className="grid grid-cols-1 gap-6">
              {featuredNews.map(article => (
                <NewsCard key={article.id} article={article} variant="large" />
              ))}
            </div>
          </section>

          {/* Latest News Grid */}
          <section className="mb-14">
            <div className="flex items-center gap-3 mb-8 border-b-2 border-slate-900 pb-2">
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">أحدث الأخبار</h2>
              <div className="w-8 h-px bg-red-600"></div>
            </div>
            <div className="space-y-6">
              {latestNews.map(article => (
                <NewsCard key={article.id} article={article} variant="horizontal" />
              ))}
            </div>
          </section>

          {/* Ad Middle */}
          <AdBanner className="mb-12" label="مساحة إعلانية - منتصف الصفحة" />

          {/* Categorized Sections */}
          {categories.slice(0, 3).map(cat => (
            <SectionBlock 
              key={cat.id} 
              category={cat} 
              articles={articles.filter(a => a.categoryId === cat.id)} 
            />
          ))}
        </div>

        {/* Sidebar Area */}
        <div className="lg:col-span-4">
          <Sidebar />
        </div>
      </div>

      {/* Remaining Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
        <div className="lg:col-span-12">
          {categories.slice(3).map(cat => (
             <SectionBlock 
              key={cat.id} 
              category={cat} 
              articles={articles.filter(a => a.categoryId === cat.id)} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
