/**
 * Project Signature: koraplus
 */
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Clock, Eye, Share2, Facebook, MessageSquare, Send } from 'lucide-react';
import { XIcon } from '../components/icons/SocialIcons';
import { Sidebar } from '../components/layout/Sidebar';
import { AdBanner } from '../components/common/AdBanner';
import { AdSpace } from '../components/common/AdSpace';

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { articles, authors, categories, siteSettings } = useData();
  const ad1 = siteSettings.ads?.articleMiddle1;
  const ad2 = siteSettings.ads?.articleMiddle2;
  
  const article = articles.find(a => a.id === id);
  const author = authors.find(a => a.id === article?.authorId);
  const category = categories.find(c => c.id === article?.categoryId);
  
  const relatedArticles = articles
    .filter(a => a.categoryId === article?.categoryId && a.id !== article?.id)
    .slice(0, 3);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) return <div className="container mx-auto px-4 py-20 text-center font-bold">الخبر غير موجود</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <article className="lg:col-span-8 bg-white p-6 md:p-8 rounded shadow-sm border border-slate-200 border-r-4 border-r-slate-900">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8 border-b border-slate-100 pb-4">
            <Link to="/" className="hover:text-red-600 transition-colors">الرئيسية</Link>
            <span className="opacity-30">/</span>
            <Link to={`/category/${category?.slug}`} className="hover:text-red-600 transition-colors">{category?.name}</Link>
            <span className="hidden sm:inline opacity-30">/</span>
            <span className="text-slate-800 hidden sm:inline line-clamp-1 max-w-[200px]">{article.title}</span>
          </nav>

          <header className="mb-10">
            <h1 className="text-3xl md:text-5xl font-black text-slate-950 leading-[1.1] mb-8 tracking-tighter">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 py-6 border-y border-slate-100 mb-10">
              <div className="flex items-center gap-4">
                <img src={author?.avatar} alt={author?.name} className="w-12 h-12 rounded bg-slate-100 border-2 border-slate-50 shadow-sm" />
                <div>
                  <p className="text-xs font-black text-slate-900 leading-none mb-1">{author?.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{author?.role}</p>
                </div>
              </div>
              <div className="h-10 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex flex-col gap-1 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5"><Clock size={14} className="text-red-600" /> {article.readTime}</span>
                  <span className="opacity-30">|</span>
                  <span className="flex items-center gap-1.5"><Eye size={14} className="text-red-600" /> {article.views} مشاهدة</span>
                </div>
                <span>تم النشر في: {new Date(article.publishedAt).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
            </div>

            <div className="relative group">
              <img 
                src={article.imageUrl} 
                alt={article.title} 
                className="w-full h-auto rounded group-hover:brightness-90 transition-all duration-700 shadow-2xl"
              />
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] skew-x-[-10deg]">
                <span className="block skew-x-[10deg]">حصرى</span>
              </div>
            </div>
          </header>

          <div className="prose prose-slate max-w-none text-slate-800 leading-[1.8] space-y-8 text-justify font-medium">
             <p className="font-black text-xl text-slate-900 border-r-4 border-red-600 pr-6 leading-normal py-2 bg-slate-50 italic">
               {article.summary}
             </p>
             
             {/* Content with Ads Inserted */}
             <div className="whitespace-pre-line text-lg first-letter:text-5xl first-letter:font-black first-letter:text-red-600 first-letter:ml-3 first-letter:float-right">
               {article.content.split('\n').map((paragraph, index) => (
                 <React.Fragment key={index}>
                    <p className="mb-6">{paragraph}</p>
                    {/* Insert Ad after the first paragraph */}
                    {index === 0 && ad1?.isActive && (
                      <div className="my-10">
                        <AdSpace ad={ad1} label="مساحة إعلانية (1)" />
                      </div>
                    )}
                    {index === 2 && ad2?.isActive && (
                      <div className="my-10">
                        <AdSpace ad={ad2} label="مساحة إعلانية (2)" />
                      </div>
                    )}
                 </React.Fragment>
               ))}
             </div>
          </div>

          {/* Social Share */}
          <div className="flex flex-wrap items-center justify-between gap-6 mt-16 pt-10 border-t-2 border-slate-900">
            <div className="flex items-center gap-4">
              <span className="text-xs font-black text-slate-900 uppercase tracking-widest">شارك الخبر:</span>
              <div className="flex gap-2">
                <button className="w-10 h-10 flex items-center justify-center bg-slate-900 text-white rounded hover:bg-red-600 transition-all group active:scale-90">
                  <Facebook size={18} className="group-hover:scale-110 transition-transform" />
                </button>
                <button className="w-10 h-10 flex items-center justify-center bg-slate-900 text-white rounded hover:bg-red-600 transition-all group active:scale-90">
                  <XIcon size={16} className="group-hover:scale-110 transition-transform" />
                </button>
                <button className="w-10 h-10 flex items-center justify-center bg-slate-900 text-white rounded hover:bg-red-600 transition-all group active:scale-90">
                  <MessageSquare size={18} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span key={tag} className="text-[9px] font-black bg-slate-100 text-slate-500 px-3 py-1 rounded-none uppercase tracking-widest border border-slate-200">#{tag}</span>
              ))}
            </div>
          </div>

          {/* Author Box */}
          <div className="mt-16 bg-slate-950 rounded p-10 flex flex-col md:flex-row gap-8 items-center md:items-start text-white relative overflow-hidden group">
            <img src={author?.avatar} alt={author?.name} className="w-28 h-28 rounded object-cover border-4 border-slate-800 shadow-2xl relative z-10 skew-x-[-3deg] group-hover:skew-x-0 transition-transform duration-500" />
            <div className="relative z-10 text-center md:text-right">
              <h3 className="text-xs font-black mb-4 uppercase tracking-[0.3em] text-red-600">عن الكاتب</h3>
              <p className="font-black text-2xl mb-2 tracking-tighter">{author?.name}</p>
              <p className="text-sm text-slate-400 leading-relaxed font-bold">{author?.bio}</p>
              <div className="mt-6 flex justify-center md:justify-start gap-4">
                 <button className="text-[10px] font-black text-white bg-red-600 px-6 py-2 rounded-none hover:bg-red-700 transition-all uppercase tracking-widest flex items-center gap-2">
                   المزيد من المقالات
                 </button>
              </div>
            </div>
            <div className="absolute -right-12 -bottom-12 text-white/5 pointer-events-none select-none">
              <UserIcon size={240} />
            </div>
          </div>

          {/* Related News */}
          <div className="mt-20">
            <div className="flex items-center gap-4 mb-10 border-b-2 border-slate-900 pb-3">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">أخبار ذات صلة</h3>
              <div className="w-12 h-px bg-red-600"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map(rel => (
                <Link key={rel.id} to={`/news/${rel.id}`} className="group block">
                  <div className="aspect-video rounded overflow-hidden mb-4 shadow-md bg-slate-100 italic">
                    <img src={rel.imageUrl} alt={rel.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <h4 className="font-black text-xs text-slate-900 group-hover:text-red-600 line-clamp-3 transition-colors leading-[1.6]">{rel.title}</h4>
                </Link>
              ))}
            </div>
          </div>

          {/* Comments Section */}
          <div className="mt-20">
             <div className="flex items-center gap-4 mb-10 border-b-2 border-slate-900 pb-3">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">التعليقات (0)</h3>
              <div className="w-12 h-px bg-red-600"></div>
            </div>
            <div className="bg-slate-50 rounded p-12 text-center border-2 border-dashed border-slate-200">
               <Send className="mx-auto mb-6 text-slate-300" size={48} />
               <p className="text-slate-500 font-black text-sm uppercase tracking-widest mb-6">كن أول من يعلق على هذا الخبر الحصري</p>
               <button className="bg-slate-900 text-white px-10 py-4 rounded-none font-black text-[11px] uppercase tracking-[0.2em] hover:bg-red-600 transition-all shadow-xl active:scale-95">أضف تعليقاً الآن</button>
            </div>
          </div>
        </article>

        <div className="lg:col-span-4">
          <Sidebar />
          <AdBanner className="mt-8" size="vertical" />
        </div>
      </div>
    </div>
  );
};

const UserIcon = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default NewsDetail;
