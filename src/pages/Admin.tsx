/**
 * Project Signature: koraplus
 */
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, FileText, Users, MessageSquare, Plus, Edit, Trash2, 
  TrendingUp, BarChart3, Settings, Save, Globe, Share2, Facebook, Instagram, Youtube, Video as VideoIcon
} from 'lucide-react';
import { 
    articles as initialArticles, 
    authors as initialAuthors, 
    videos as initialVideos,
    liveMatches as initialLiveMatches
} from '../data/mockData';
import { XIcon } from '../components/icons/SocialIcons';
import { Video, Match, SiteSettings } from '../types';
import { getYouTubeThumbnail } from '../lib/youtube';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Radio } from 'lucide-react';
import { useData } from '../context/DataContext';

type Tab = 'overview' | 'articles' | 'authors' | 'videos' | 'matches' | 'stats' | 'comments' | 'settings';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const { 
    articles, setArticles, 
    authors, setAuthors, 
    videos, setVideos, 
    matches, setMatches,
    categories, setCategories,
    siteSettings, setSiteSettings,
    leagueTable, setLeagueTable,
    clearCache
  } = useData();
  
  const [articleSearch, setArticleSearch] = useState('');
  const [articleCategoryFilter, setArticleCategoryFilter] = useState('all');

  const getCategoryName = (id: string) => categories.find(c => c.id === id)?.name || id;
  const maxViews = Math.max(...articles.map(a => a.views || 0), 1000);
  
  // Articles Form State
  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<any>(null);
  const [articleForm, setArticleForm] = useState({
    title: '',
    categoryId: '1',
    authorId: 'a1',
    imageUrl: '',
    content: '',
    isFeatured: false,
    isBreaking: false
  });

  // Authors Form State
  const [isAuthorModalOpen, setIsAuthorModalOpen] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState<any>(null);
  const [authorForm, setAuthorForm] = useState({
    name: '',
    role: '',
    avatar: '',
    bio: ''
  });

  // Videos Form State
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [videoForm, setVideoForm] = useState({
    title: '',
    youtubeUrl: '',
    thumbnail: ''
  });

  // Matches Form State
  const [isMatchModalOpen, setIsMatchModalOpen] = useState(false);
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);
  const [matchForm, setMatchForm] = useState({
    homeTeam: '',
    homeLogo: '',
    awayTeam: '',
    awayLogo: '',
    score: '0 - 0',
    time: '0\'',
    league: '',
    isLive: true
  });

  const [socialLinks, setSocialLinks] = useState({
    facebook: 'https://facebook.com/koraplus',
    twitter: 'https://x.com/koraplus',
    instagram: 'https://instagram.com/koraplus',
    youtube: 'https://youtube.com/koraplus'
  });

  const [settingsForm, setSettingsForm] = useState({
    name: siteSettings.name,
    logo: siteSettings.logo,
    ads: siteSettings.ads
  });

  const handleUpdateAd = (adKey: keyof SiteSettings['ads'], field: string, value: any) => {
    setSettingsForm(prev => ({
      ...prev,
      ads: {
        ...prev.ads,
        [adKey]: {
          ...(prev.ads?.[adKey] || { id: adKey, name: '', imageUrl: '', link: '', isActive: true }),
          [field]: value
        }
      }
    }));
  };

  const [leagueTableForm, setLeagueTableForm] = useState(leagueTable);

  const [comments, setComments] = useState([
    { id: 'c1', user: 'أحمد علي', text: 'مقال رائع جداً، بالتوفيق للأهلي المحلي.', article: 'الأهلي يستعد لمواجهة مصيرية', date: '2026-05-02' },
    { id: 'c2', user: 'محمود حسن', text: 'أتوقع فوز ليفربول اليوم بنتيجة كبيرة.', article: 'نجم المنتخب المحترف يتألق', date: '2026-05-02' },
    { id: 'c3', user: 'ياسر خالد', text: 'تحكيم سيء جداً في مباراة أمس.', article: 'انطلاق الجولة العشرين', date: '2026-05-01' },
  ]);

  // Articles Handlers
  const openAddArticle = () => {
    setEditingArticle(null);
    setArticleForm({
      title: '',
      categoryId: '1',
      authorId: 'a1',
      imageUrl: '',
      content: '',
      isFeatured: false,
      isBreaking: false
    });
    setIsArticleModalOpen(true);
  };

  const openEditArticle = (article: any) => {
    setEditingArticle(article);
    setArticleForm({
      title: article.title,
      categoryId: article.categoryId,
      authorId: article.authorId,
      imageUrl: article.imageUrl,
      content: article.content,
      isFeatured: article.isFeatured || false,
      isBreaking: article.isBreaking || false
    });
    setIsArticleModalOpen(true);
  };

  const saveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingArticle) {
        setArticles(prev => {
          const updated = prev.map(a => a.id === editingArticle.id ? { 
            ...a, 
            ...articleForm, 
            summary: articleForm.content.substring(0, 150) + '...' 
          } : a);
          return updated;
        });
        alert('تم تحديث المقال بنجاح!');
      } else {
        const newArticle = {
          ...articleForm,
          summary: articleForm.content.substring(0, 150) + '...',
          id: Math.random().toString(36).substr(2, 9),
          publishedAt: new Date().toISOString(),
          views: 0,
          readTime: '3 دقائق',
          tags: []
        };
        setArticles(prev => [newArticle, ...prev]);
        alert('تم إضافة المقال بنجاح وسوف يظهر في الصفحة الرئيسية.');
      }
      setIsArticleModalOpen(false);
      // Reset form
      setArticleForm({
        title: '',
        categoryId: '1',
        authorId: 'a1',
        imageUrl: '',
        content: '',
        isFeatured: false,
        isBreaking: false
      });
    } catch (error) {
      console.error('Error saving article:', error);
      alert('حدث خطأ أثناء حفظ المقال، يرجى المحاولة مرة أخرى.');
    }
  };

  const deleteArticle = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المقال؟')) {
      setArticles(prev => prev.filter(a => a.id !== id));
    }
  };

  // Authors Handlers
  const openAddAuthor = () => {
    setEditingAuthor(null);
    setAuthorForm({
      name: '',
      role: '',
      avatar: '',
      bio: ''
    });
    setIsAuthorModalOpen(true);
  };

  const openEditAuthor = (author: any) => {
    setEditingAuthor(author);
    setAuthorForm({
      name: author.name,
      role: author.role,
      avatar: author.avatar,
      bio: author.bio
    });
    setIsAuthorModalOpen(true);
  };

  const saveAuthor = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAuthor) {
      setAuthors(prev => prev.map(a => a.id === editingAuthor.id ? { ...a, ...authorForm } : a));
    } else {
      const newAuthor = {
        ...authorForm,
        id: 'a' + Math.random().toString(36).substr(2, 9),
      };
      setAuthors(prev => [...prev, newAuthor]);
    }
    setIsAuthorModalOpen(false);
  };

  const deleteAuthor = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الكاتب؟')) {
      setAuthors(prev => prev.filter(a => a.id !== id));
    }
  };

  const deleteComment = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا التعليق؟')) {
      setComments(prev => prev.filter(c => c.id !== id));
    }
  };

  // Videos Handlers
  const openAddVideo = () => {
    setEditingVideo(null);
    setVideoForm({ title: '', youtubeUrl: '', thumbnail: '' });
    setIsVideoModalOpen(true);
  };

  const openEditVideo = (video: Video) => {
    setEditingVideo(video);
    setVideoForm({
      title: video.title,
      youtubeUrl: video.youtubeUrl,
      thumbnail: video.thumbnail
    });
    setIsVideoModalOpen(true);
  };

  const saveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingVideo) {
      setVideos(prev => prev.map(v => v.id === editingVideo.id ? { ...v, ...videoForm } : v));
      alert('تم تحديث الفيديو بنجاح!');
    } else {
      const newVideo: Video = {
        ...videoForm,
        id: 'v' + Math.random().toString(36).substr(2, 9),
        publishedAt: new Date().toISOString()
      };
      setVideos(prev => [newVideo, ...prev]);
      alert('تم إضافة الفيديو بنجاح!');
    }
    setIsVideoModalOpen(false);
  };

  const deleteVideo = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الفيديو؟')) {
      setVideos(prev => prev.filter(v => v.id !== id));
    }
  };

  // Matches Handlers
  const openAddMatch = () => {
    setEditingMatch(null);
    setMatchForm({
      homeTeam: '',
      homeLogo: '',
      awayTeam: '',
      awayLogo: '',
      score: '0 - 0',
      time: '0\'',
      league: '',
      isLive: true
    });
    setIsMatchModalOpen(true);
  };

  const openEditMatch = (match: Match) => {
    setEditingMatch(match);
    setMatchForm({
      homeTeam: match.homeTeam,
      homeLogo: match.homeLogo || '',
      awayTeam: match.awayTeam,
      awayLogo: match.awayLogo || '',
      score: match.score,
      time: match.time,
      league: match.league,
      isLive: match.isLive
    });
    setIsMatchModalOpen(true);
  };

  const saveMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMatch) {
      setMatches(prev => prev.map(m => m.id === editingMatch.id ? { ...m, ...matchForm } : m));
      alert('تم تحديث المباراة بنجاح!');
    } else {
      const newMatch: Match = {
        id: Math.random().toString(36).substr(2, 9),
        ...matchForm
      };
      setMatches(prev => [newMatch, ...prev]);
      alert('تم إضافة المباراة بنجاح!');
    }
    setIsMatchModalOpen(false);
  };

  const deleteMatch = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه المباراة؟')) {
      setMatches(prev => prev.filter(m => m.id !== id));
    }
  };

  const totalViews = articles.reduce((sum, article) => sum + (article.views || 0), 0);

  const stats = [
    { label: 'إجمالي الأخبار', value: articles.length.toString(), icon: <FileText className="text-blue-600" />, trend: articles.length > initialArticles.length ? `+${articles.length - initialArticles.length}` : 'ثابت' },
    { label: 'مشاهدات المقالات', value: totalViews.toLocaleString('ar-EG'), icon: <BarChart3 className="text-purple-600" />, trend: 'مباشر' },
    { label: 'كُتّاب المحتوى', value: authors.length.toString(), icon: <Users className="text-green-600" />, trend: authors.length > initialAuthors.length ? `+${authors.length - initialAuthors.length}` : 'ثابت' },
    { label: 'متوسط المشاهدات', value: Math.round(totalViews / (articles.length || 1)).toString(), icon: <TrendingUp className="text-orange-600" />, trend: 'نمو' },
  ];

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSiteSettings(settingsForm);
    alert('تم حفظ إعدادات الموقع بنجاح!');
  };

  const handleUpdateLeagueTeam = (id: string, field: string, value: any) => {
    setLeagueTableForm(leagueTableForm.map(team => 
      team.id === id ? { ...team, [field]: value } : team
    ));
  };

  const handleSaveLeague = () => {
    setLeagueTable(leagueTableForm);
    alert('تم حفظ جدول الدوري بنجاح!');
  };

  const articlesSortedByDate = [...articles].sort((a,b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .filter(a => {
      const matchesSearch = a.title.toLowerCase().includes(articleSearch.toLowerCase());
      const matchesCategory = articleCategoryFilter === 'all' || a.categoryId === articleCategoryFilter;
      return matchesSearch && matchesCategory;
    });

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 text-right">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-slate-50 rounded-lg">{stat.icon}</div>
                    <div className={`text-[10px] font-black px-2 py-0.5 rounded-full ${stat.trend.includes('+') ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'}`}>
                      {stat.trend}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Table Container */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden text-right">
              <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
                 <h3 className="font-black text-slate-900">آخر الأخبار المضافة</h3>
                 <button onClick={() => setActiveTab('articles')} className="text-xs font-bold text-red-600 underline">عرض الكل</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <th className="px-6 py-4">عنوان الخبر</th>
                      <th className="px-6 py-4 text-center">القسم</th>
                      <th className="px-6 py-4 text-center">المشاهدات</th>
                      <th className="px-6 py-4 text-center">التاريخ</th>
                      <th className="px-6 py-4 text-center">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {articlesSortedByDate.slice(0, 5).map(item => (
                      <tr key={item.id} className="text-sm hover:bg-slate-50/50 transition-all font-medium">
                        <td className="px-6 py-5 font-bold text-slate-900 max-w-xs truncate">{item.title}</td>
                        <td className="px-6 py-5 text-center text-slate-600 font-bold">{getCategoryName(item.categoryId)}</td>
                        <td className="px-6 py-5 text-center font-black">
                           <div className="flex flex-col items-center justify-center gap-1.5">
                             <div className="flex items-center gap-1.5">
                               <TrendingUp size={12} className={item.views > 1000 ? 'text-green-500' : 'text-slate-300'} />
                               {item.views}
                             </div>
                             <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                               <div 
                                 className="h-full bg-red-600 rounded-full" 
                                 style={{ width: `${Math.min((item.views / maxViews) * 100, 100)}%` }}
                               />
                             </div>
                           </div>
                        </td>
                        <td className="px-6 py-5 text-center text-slate-500 text-xs">{new Date(item.publishedAt).toLocaleDateString('ar-EG')}</td>
                        <td className="px-6 py-5">
                          <div className="flex items-center justify-center gap-3">
                             <button onClick={() => openEditArticle(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-all"><Edit size={16} /></button>
                             <button onClick={() => deleteArticle(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition-all"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      case 'articles':
        return (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-right">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
              <h2 className="text-xl font-black text-slate-900">إدارة المقالات</h2>
              <button 
                onClick={openAddArticle}
                className="bg-red-600 text-white px-6 py-2.5 rounded font-black text-xs flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
              >
                <Plus size={16} /> إضافة مقال جديد
              </button>
            </div>
            {/* Search filter placeholder */}
            <div className="mb-6 flex gap-4">
              <input 
                type="text" 
                placeholder="ابحث عن مقال..." 
                value={articleSearch}
                onChange={(e) => setArticleSearch(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-all" 
              />
              <select 
                value={articleCategoryFilter}
                onChange={(e) => setArticleCategoryFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-all"
              >
                <option value="all">كل الأقسام</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-4">
              {articlesSortedByDate.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded border border-dashed border-slate-200">
                  <p className="text-slate-400 font-bold">لا يوجد مقالات تطابق هذا البحث أو لم يتم إضافة أي مقالات بعد.</p>
                </div>
              ) : (
                articlesSortedByDate.map(article => (
                  <div key={article.id} className="flex flex-col md:flex-row md:items-center gap-6 p-4 border border-slate-100 rounded hover:bg-slate-50 transition-all group">
                    <img src={article.imageUrl} className="w-full md:w-32 h-20 object-cover rounded" alt="" />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[10px] font-black text-red-600 uppercase tracking-wider">{getCategoryName(article.categoryId)}</span>
                        {article.isFeatured && <span className="bg-orange-100 text-orange-600 px-2 py-0.5 text-[8px] font-black rounded uppercase">مميز</span>}
                        {article.isBreaking && <span className="bg-red-100 text-red-600 px-2 py-0.5 text-[8px] font-black rounded uppercase">عاجل</span>}
                      </div>
                      <h3 className="font-bold text-slate-900 group-hover:text-red-600 transition-colors">{article.title}</h3>
                      <div className="flex items-center gap-4 mt-2 text-[10px] text-slate-400 font-bold uppercase">
                        <span>{new Date(article.publishedAt).toLocaleDateString('ar-EG')}</span>
                        <span>• {article.views} مشاهدة</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                       <button onClick={() => openEditArticle(article)} className="p-2.5 bg-slate-100 text-slate-600 rounded hover:bg-blue-600 hover:text-white transition-all"><Edit size={16} /></button>
                       <button onClick={() => deleteArticle(article.id)} className="p-2.5 bg-slate-100 text-slate-600 rounded hover:bg-red-600 hover:text-white transition-all"><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      case 'authors':
        return (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-right">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
              <h2 className="text-xl font-black text-slate-900">إدارة الكُتاب</h2>
              <button 
                onClick={openAddAuthor}
                className="bg-slate-900 text-white px-6 py-2.5 rounded font-black text-xs flex items-center gap-2 hover:bg-slate-800 transition-all"
              >
                <Plus size={16} /> إضافة كاتب جديد
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {authors.map(author => (
                <div key={author.id} className="flex items-center gap-4 p-4 border border-slate-100 rounded hover:border-red-600 transition-all group">
                   <img src={author.avatar} className="w-16 h-16 rounded grayscale group-hover:grayscale-0 transition-all object-cover border-2 border-white shadow-md" alt="" />
                   <div className="flex-1">
                      <h4 className="font-black text-slate-900 group-hover:text-red-600 transition-colors">{author.name}</h4>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{author.role}</p>
                   </div>
                   <div className="flex gap-1">
                      <button onClick={() => openEditAuthor(author)} className="p-2 text-slate-400 hover:text-blue-600"><Edit size={16} /></button>
                      <button onClick={() => deleteAuthor(author.id)} className="p-2 text-slate-400 hover:text-red-600"><Trash2 size={16} /></button>
                   </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'videos':
        return (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-right">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
              <h2 className="text-xl font-black text-slate-900">إدارة الفيديوهات</h2>
              <button 
                onClick={openAddVideo}
                className="bg-red-600 text-white px-6 py-2.5 rounded font-black text-xs flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
              >
                <Plus size={16} /> إضافة فيديو جديد
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map(video => (
                <div key={video.id} className="border border-slate-100 rounded-lg overflow-hidden hover:shadow-md transition-all group">
                   <div className="aspect-video relative">
                      <img src={video.thumbnail || `https://img.youtube.com/vi/${video.youtubeUrl.split('v=')[1]?.split('&')[0]}/maxresdefault.jpg`} className="w-full h-full object-cover" alt="" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white"><Youtube size={24} /></div>
                      </div>
                   </div>
                   <div className="p-4">
                      <h4 className="font-bold text-slate-900 line-clamp-2 mb-3 text-sm h-10">{video.title}</h4>
                      <div className="flex justify-between items-center">
                         <span className="text-[10px] text-slate-400 font-bold">{new Date(video.publishedAt).toLocaleDateString('ar-EG')}</span>
                         <div className="flex gap-2">
                            <button onClick={() => openEditVideo(video)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit size={14} /></button>
                            <button onClick={() => deleteVideo(video.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                         </div>
                      </div>
                   </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'matches':
        return (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-right">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
              <h2 className="text-xl font-black text-slate-900">إدارة المباريات المباشرة</h2>
              <button 
                onClick={openAddMatch}
                className="bg-red-600 text-white px-6 py-2.5 rounded font-black text-xs flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
              >
                <Plus size={16} /> إضافة مباراة جديدة
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matches.map(match => (
                <div key={match.id} className="border border-slate-100 rounded-lg p-5 hover:shadow-md transition-all group relative">
                   <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-black bg-slate-100 px-2 py-1 rounded text-slate-500">{match.league}</span>
                      {match.isLive && (
                        <span className="text-[10px] font-black text-red-600 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
                          {match.time}
                        </span>
                      )}
                   </div>
                   <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="flex-1 text-center">
                        <div className="w-10 h-10 mx-auto mb-2 bg-slate-50 rounded-full flex items-center justify-center p-1 border border-slate-100">
                          {match.homeLogo ? <img src={match.homeLogo} alt="" className="w-full h-full object-contain" /> : <div className="w-full h-full bg-slate-200 rounded-full" />}
                        </div>
                        <div className="font-black text-sm">{match.homeTeam}</div>
                      </div>
                      <div className="bg-slate-900 text-white px-3 py-1.5 rounded font-black text-xs">{match.score}</div>
                      <div className="flex-1 text-center">
                        <div className="w-10 h-10 mx-auto mb-2 bg-slate-50 rounded-full flex items-center justify-center p-1 border border-slate-100">
                          {match.awayLogo ? <img src={match.awayLogo} alt="" className="w-full h-full object-contain" /> : <div className="w-full h-full bg-slate-200 rounded-full" />}
                        </div>
                        <div className="font-black text-sm">{match.awayTeam}</div>
                      </div>
                   </div>
                   <div className="flex justify-end gap-2 pt-4 border-t border-slate-50">
                      <button onClick={() => openEditMatch(match)} className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:bg-blue-50 px-2 py-1 rounded transition-colors">
                        <Edit size={12} /> تعديل
                      </button>
                      <button onClick={() => deleteMatch(match.id)} className="text-xs font-bold text-red-600 flex items-center gap-1 hover:bg-red-50 px-2 py-1 rounded transition-colors">
                        <Trash2 size={12} /> حذف
                      </button>
                   </div>
                </div>
              ))}
            </div>
            {matches.length === 0 && (
              <div className="py-20 text-center text-slate-400">
                <Radio className="mx-auto mb-4 opacity-20" size={48} />
                <p className="font-bold">لا يوجد مباريات حالياً</p>
              </div>
            )}
          </div>
        );
      case 'comments':
        return (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-right">
            <h2 className="text-xl font-black text-slate-900 mb-8 pb-4 border-b border-slate-100">إدارة التعليقات</h2>
            <div className="space-y-4">
              {comments.map(comment => (
                <div key={comment.id} className="p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-all group">
                   <div className="flex justify-between items-start">
                      <div className="space-y-1">
                         <h4 className="font-black text-slate-900 text-sm">{comment.user}</h4>
                         <p className="text-xs text-slate-500 font-medium">على مقال: <span className="text-red-600">{comment.article}</span></p>
                      </div>
                      <button onClick={() => deleteComment(comment.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                   </div>
                   <p className="mt-3 text-sm text-slate-700 leading-relaxed">{comment.text}</p>
                   <p className="mt-2 text-[10px] text-slate-400 font-bold">{comment.date}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'stats':
        const categoryStats = categories.map(cat => ({
          name: cat.name,
          count: articles.filter(a => a.categoryId === cat.id).length,
          views: articles.filter(a => a.categoryId === cat.id).reduce((s, a) => s + (a.views || 0), 0)
        }));
        const totalViewsStats = categoryStats.reduce((s, c) => s + c.views, 0);

        return (
          <div className="space-y-8 text-right">
             <div className="bg-white p-8 rounded-lg border border-slate-200 shadow-sm">
                <h2 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                  <BarChart3 size={20} className="text-red-600" /> تحليل المحتوى والأداء
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   {/* Categories count chart */}
                   <div className="space-y-6">
                      <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">توزيع المقالات حسب الأقسام</h3>
                      <div className="space-y-4">
                         {categoryStats.map(stat => (
                           <div key={stat.name} className="space-y-1.5">
                              <div className="flex justify-between text-xs font-black">
                                 <span>{stat.name}</span>
                                 <span>{stat.count} مقال</span>
                              </div>
                              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                 <div 
                                   className="h-full bg-slate-950 rounded-full" 
                                   style={{ width: `${(stat.count / articles.length) * 100}%` }}
                                 />
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                   {/* Views share chart */}
                   <div className="space-y-6">
                      <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">تحليل المشاهدات (حصة السوق)</h3>
                      <div className="space-y-4">
                         {categoryStats.map(stat => (
                           <div key={stat.name} className="space-y-1.5">
                              <div className="flex justify-between text-xs font-black">
                                 <span>{stat.name}</span>
                                 <span>{Math.round((stat.views / (totalViewsStats || 1)) * 100)}%</span>
                              </div>
                              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                 <div 
                                   className="h-full bg-red-600 rounded-full" 
                                   style={{ width: `${(stat.views / (totalViewsStats || 1)) * 100}%` }}
                                 />
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 text-white p-6 rounded-lg shadow-xl shadow-slate-900/20">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">أعلى كاتب مشاهدة</p>
                   <p className="text-lg font-black">{authors[0]?.name || 'غير متوفر'}</p>
                </div>
                <div className="bg-white p-6 rounded-lg border border-slate-200">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">معدل المقالات الأسبوعي</p>
                   <p className="text-lg font-black text-slate-900">12 خبر / أسبوع</p>
                </div>
                <div className="bg-white p-6 rounded-lg border border-slate-200">
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">نسبة الارتداد</p>
                   <p className="text-lg font-black text-slate-600">42%</p>
                </div>
             </div>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 text-right">
            <div className="mb-10 pb-4 border-b border-slate-100">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <Settings size={20} className="text-red-600" /> إعدادات الموقع والودجات
              </h2>
            </div>
            
            <div className="space-y-12">
              {/* Site Identity Config */}
              <section className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Globe size={16} className="text-blue-600" /> هوية الموقع
                </h3>
                <form onSubmit={handleSaveSettings} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 block mr-1 uppercase">اسم الموقع</label>
                    <input 
                      type="text" 
                      value={settingsForm.name} 
                      onChange={(e) => setSettingsForm({...settingsForm, name: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-all font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 block mr-1 uppercase">رابط الشعار (اختياري)</label>
                    <input 
                      type="text" 
                      value={settingsForm.logo} 
                      onChange={(e) => setSettingsForm({...settingsForm, logo: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-all" 
                      dir="ltr"
                    />
                  </div>
                  <div className="md:col-span-2 flex justify-end">
                    <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded font-black text-[10px] flex items-center gap-2 hover:bg-blue-700 transition-all">
                      <Save size={14} /> حفظ الهوية
                    </button>
                  </div>
                </form>
              </section>

              {/* Ads Management section */}
              <section className="bg-white p-6 rounded-lg border border-slate-200 mt-12">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <TrendingUp size={16} className="text-green-600" /> إدارة المساحات الإعلانية
                </h3>
                <div className="space-y-8">
                  {[
                    { key: 'sidebarTop', label: 'إعلان الشريط الجانبي (أعلى)' },
                    { key: 'articleMiddle1', label: 'إعلان وسط المقال (1)' },
                    { key: 'articleMiddle2', label: 'إعلان وسط المقال (2)' }
                  ].map((ad) => (
                    <div key={ad.key} className="p-5 bg-slate-50 rounded border border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <label className="text-xs font-black text-slate-700 uppercase tracking-wider">{ad.label}</label>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-slate-500">حالة الإعلان:</span>
                          <button 
                            onClick={() => handleUpdateAd(ad.key as any, 'isActive', !settingsForm.ads?.[ad.key as keyof typeof settingsForm.ads]?.isActive)}
                            className={`px-3 py-1 rounded-full text-[9px] font-black uppercase transition-all ${settingsForm.ads?.[ad.key as keyof typeof settingsForm.ads]?.isActive ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-500'}`}
                          >
                            {settingsForm.ads?.[ad.key as keyof typeof settingsForm.ads]?.isActive ? 'نشط' : 'معطل'}
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-500">كود الإعلان (HTML)</label>
                          <textarea 
                            value={settingsForm.ads?.[ad.key as keyof typeof settingsForm.ads]?.htmlCode || ''} 
                            onChange={(e) => handleUpdateAd(ad.key as any, 'htmlCode', e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-xs focus:outline-none focus:border-red-600 transition-all font-mono min-h-[100px]" 
                            dir="ltr"
                            placeholder="<ins class='adsbygoogle' ...></ins>"
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500">أو رابط الصورة (اختياري)</label>
                            <input 
                              type="text" 
                              value={settingsForm.ads?.[ad.key as keyof typeof settingsForm.ads]?.imageUrl || ''} 
                              onChange={(e) => handleUpdateAd(ad.key as any, 'imageUrl', e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-xs focus:outline-none focus:border-red-600 transition-all font-medium" 
                              dir="ltr"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500">رابط التوجيه (اختياري)</label>
                            <input 
                              type="text" 
                              value={settingsForm.ads?.[ad.key as keyof typeof settingsForm.ads]?.link || ''} 
                              onChange={(e) => handleUpdateAd(ad.key as any, 'link', e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-xs focus:outline-none focus:border-red-600 transition-all font-medium" 
                              dir="ltr"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Maintenance Section */}
              <section className="bg-red-50 p-6 rounded-lg border border-red-100 mt-12 text-right">
                <h3 className="text-sm font-black text-red-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Trash2 size={16} /> منطقة الخطر (الصيانة)
                </h3>
                <p className="text-xs text-red-700 font-bold mb-6">إذا واجهت مشاكل في ظهور البيانات أو الحفظ، يمكنك مسح ذاكرة التخزين المحلية والبدء من جديد بالبيانات الافتراضية.</p>
                <div className="flex justify-start">
                  <button 
                    onClick={clearCache}
                    className="bg-red-600 text-white px-6 py-2.5 rounded font-black text-[10px] hover:bg-red-700 transition-all flex items-center gap-2"
                  >
                    <Trash2 size={14} /> مسح ذاكرة التخزين (Reset)
                  </button>
                </div>
              </section>

              {/* League Table Widget management */}
              <section className="border-t border-slate-100 pt-8">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <LayoutDashboard size={16} className="text-red-600" /> ودجت جدول الدوري (أهم 4 فرق)
                </h3>
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase text-center border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-4">مركز</th>
                        <th className="py-3 px-4 text-right">الفريق</th>
                        <th className="py-3 px-4">لعب</th>
                        <th className="py-3 px-4">نقاط</th>
                        <th className="py-3 px-4 text-right">رابط الشعار</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {leagueTableForm.map((team) => (
                        <tr key={team.id}>
                          <td className="py-3 px-4 text-center">
                            <input 
                              type="number" 
                              value={team.position} 
                              onChange={(e) => handleUpdateLeagueTeam(team.id, 'position', parseInt(e.target.value))}
                              className="w-10 text-center bg-slate-50 border border-slate-100 rounded py-1 font-black"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input 
                              type="text" 
                              value={team.name} 
                              onChange={(e) => handleUpdateLeagueTeam(team.id, 'name', e.target.value)}
                              className="w-full bg-slate-50 border border-slate-100 rounded px-2 py-1 font-black"
                            />
                          </td>
                          <td className="py-3 px-4 text-center">
                            <input 
                              type="number" 
                              value={team.played} 
                              onChange={(e) => handleUpdateLeagueTeam(team.id, 'played', parseInt(e.target.value))}
                              className="w-12 text-center bg-slate-50 border border-slate-100 rounded py-1 font-bold"
                            />
                          </td>
                          <td className="py-3 px-4 text-center">
                            <input 
                              type="number" 
                              value={team.points} 
                              onChange={(e) => handleUpdateLeagueTeam(team.id, 'points', parseInt(e.target.value))}
                              className="w-12 text-center bg-slate-50 border border-slate-100 rounded py-1 font-black"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input 
                              type="text" 
                              value={team.logo} 
                              onChange={(e) => handleUpdateLeagueTeam(team.id, 'logo', e.target.value)}
                              className="w-full bg-slate-50 border border-slate-100 rounded px-2 py-1 font-medium"
                              dir="ltr"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 flex justify-end">
                  <button onClick={handleSaveLeague} className="bg-red-600 text-white px-8 py-3 rounded font-black text-[10px] flex items-center gap-2 hover:bg-red-700 transition-all">
                    <Save size={14} /> حفظ جدول الدوري
                  </button>
                </div>
              </section>

              {/* Social Links Section */}
              <section className="border-t border-slate-100 pt-8">
                <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Share2 size={16} /> روابط التواصل الاجتماعي
                </h3>
                <form onSubmit={(e) => { e.preventDefault(); alert('تم حفظ الروابط'); }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 block mr-1 uppercase">رابط فيسبوك</label>
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded p-1 group focus-within:border-red-600 transition-all">
                       <div className="bg-slate-200 p-2 rounded text-blue-600 group-focus-within:bg-blue-600 group-focus-within:text-white transition-all"><Facebook size={18} /></div>
                       <input 
                        type="url" 
                        value={socialLinks.facebook} 
                        onChange={(e) => setSocialLinks({...socialLinks, facebook: e.target.value})}
                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2" 
                        dir="ltr"
                       />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 block mr-1 uppercase">رابط X (تويتر سابقاً)</label>
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded p-1 group focus-within:border-red-600 transition-all">
                       <div className="bg-slate-200 p-2 rounded text-slate-900 group-focus-within:bg-slate-900 group-focus-within:text-white transition-all"><XIcon size={16} /></div>
                       <input 
                        type="url" 
                        value={socialLinks.twitter} 
                        onChange={(e) => setSocialLinks({...socialLinks, twitter: e.target.value})}
                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2" 
                        dir="ltr"
                       />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 block mr-1 uppercase">رابط انستجرام</label>
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded p-1 group focus-within:border-red-600 transition-all">
                       <div className="bg-slate-200 p-2 rounded text-pink-600 group-focus-within:bg-pink-600 group-focus-within:text-white transition-all"><Instagram size={18} /></div>
                       <input 
                        type="url" 
                        value={socialLinks.instagram} 
                        onChange={(e) => setSocialLinks({...socialLinks, instagram: e.target.value})}
                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2" 
                        dir="ltr"
                       />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 block mr-1 uppercase">رابط يوتيوب</label>
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded p-1 group focus-within:border-red-600 transition-all">
                       <div className="bg-slate-200 p-2 rounded text-red-600 group-focus-within:bg-red-600 group-focus-within:text-white transition-all"><Youtube size={18} /></div>
                       <input 
                        type="url" 
                        value={socialLinks.youtube} 
                        onChange={(e) => setSocialLinks({...socialLinks, youtube: e.target.value})}
                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2" 
                        dir="ltr"
                       />
                    </div>
                  </div>
                </form>
              </section>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex" dir="rtl">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-slate-950 text-white shrink-0 hidden lg:block border-l border-slate-900">
        <div className="p-10 border-b border-white/5">
          <Link to="/" className="block group">
            <div className="bg-red-600 text-white p-2.5 font-black text-2xl skew-x-[-12deg] w-fit shadow-lg shadow-red-600/20 mb-4 group-hover:bg-red-700 transition-all">
               <span className="block skew-x-[12deg]">الكورة+</span>
            </div>
          </Link>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">لوحة التحكم الإدارية</p>
        </div>
        <nav className="p-6 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-4 w-full px-5 py-4 rounded transition-all text-sm font-black ${activeTab === 'overview' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
          >
            <LayoutDashboard size={20} /> نظرة عامة
          </button>
          <button 
            onClick={() => setActiveTab('articles')}
            className={`flex items-center gap-4 w-full px-5 py-4 rounded transition-all text-sm font-black ${activeTab === 'articles' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
          >
            <FileText size={20} /> إدارة المقالات
          </button>
          <button 
            onClick={() => setActiveTab('authors')}
            className={`flex items-center gap-4 w-full px-5 py-4 rounded transition-all text-sm font-black ${activeTab === 'authors' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
          >
            <Users size={20} /> إدارة الكُتّاب
          </button>
          <button 
            onClick={() => setActiveTab('videos')}
            className={`flex items-center gap-4 w-full px-5 py-4 rounded transition-all text-sm font-black ${activeTab === 'videos' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
          >
            <VideoIcon size={20} /> الفيديوهات
          </button>
          <button 
            onClick={() => setActiveTab('matches')}
            className={`flex items-center gap-4 w-full px-5 py-4 rounded transition-all text-sm font-black ${activeTab === 'matches' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
          >
            <Radio size={20} /> المباريات المباشرة
          </button>
          <button 
            onClick={() => setActiveTab('comments')}
            className={`flex items-center gap-4 w-full px-5 py-4 rounded transition-all text-sm font-black ${activeTab === 'comments' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
          >
            <MessageSquare size={20} /> التعليقات
          </button>
          <button 
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-4 w-full px-5 py-4 rounded transition-all text-sm font-black ${activeTab === 'stats' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
          >
            <BarChart3 size={20} /> الإحصاءات
          </button>
          <div className="pt-6 mt-6 border-t border-white/5">
            <button 
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-4 w-full px-5 py-4 rounded transition-all text-sm font-black ${activeTab === 'settings' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
            >
              <Settings size={20} /> إعدادات الموقع
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-10 py-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">
           <h1 className="text-xl font-black text-slate-900 uppercase tracking-tighter">
             {activeTab === 'overview' && 'نظرة عامة'}
             {activeTab === 'articles' && 'إدارة المقالات'}
             {activeTab === 'authors' && 'إدارة الكُتّاب'}
             {activeTab === 'videos' && 'إدارة الفيديوهات'}
             {activeTab === 'comments' && 'إدارة التعليقات'}
             {activeTab === 'stats' && 'الإحصائيات'}
             {activeTab === 'settings' && 'إعدادات الموقع'}
           </h1>
           <div className="flex items-center gap-6">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-slate-50 flex items-center justify-center text-slate-400"><Users size={20} /></div>
                <div className="hidden sm:block">
                   <p className="text-xs font-black text-slate-900 leading-none">محمد أحمد</p>
                   <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">مدير الموقع</p>
                </div>
             </div>
             <button 
                onClick={openAddArticle}
                className="bg-slate-900 text-white px-6 py-2.5 rounded font-black text-xs flex items-center gap-2 hover:bg-red-600 transition-all shadow-md active:scale-95"
              >
                <Plus size={16} /> إضافة سريعة
              </button>
           </div>
        </header>

        <div className="p-10">
          {renderContent()}
        </div>
      </main>

      {/* Shared Modals */}
      {isArticleModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-lg">{editingArticle ? 'تعديل مقال' : 'إضافة مقال جديد'}</h3>
              <button onClick={() => setIsArticleModalOpen(false)} className="text-slate-400 hover:text-slate-600"><Plus className="rotate-45" /></button>
            </div>
            <form onSubmit={saveArticle} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">عنوان المقال</label>
                <input 
                  type="text" 
                  required 
                  value={articleForm.title} 
                  onChange={(e) => setArticleForm({...articleForm, title: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 block">القسم</label>
                  <select 
                    value={articleForm.categoryId} 
                    onChange={(e) => setArticleForm({...articleForm, categoryId: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600"
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 block">الكاتب</label>
                  <select 
                    value={articleForm.authorId} 
                    onChange={(e) => setArticleForm({...articleForm, authorId: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600"
                  >
                    {authors.map(author => (
                      <option key={author.id} value={author.id}>{author.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">صورة المقال (رفع من الجهاز)</label>
                <div className="flex gap-4 items-center">
                  <label className="flex-1 cursor-pointer bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg p-4 text-center hover:border-red-600 transition-all">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setArticleForm({...articleForm, imageUrl: reader.result as string});
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden" 
                    />
                    <div className="flex flex-col items-center gap-1">
                      <Plus size={20} className="text-slate-400" />
                      <span className="text-[10px] font-black text-slate-500">اضغط لرفع صورة</span>
                    </div>
                  </label>
                  {articleForm.imageUrl && (
                    <div className="w-24 h-16 rounded overflow-hidden border border-slate-200 shrink-0">
                      <img src={articleForm.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">محتوى المقال</label>
                <textarea 
                  required 
                  rows={6} 
                  value={articleForm.content} 
                  onChange={(e) => setArticleForm({...articleForm, content: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600"
                />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="isFeatured"
                  checked={articleForm.isFeatured} 
                  onChange={(e) => setArticleForm({...articleForm, isFeatured: e.target.checked})}
                  className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-600" 
                />
                <label htmlFor="isFeatured" className="text-sm font-bold text-slate-700 cursor-pointer">مقالة مميزة (تظهر في الواجهة الرئيسية)</label>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="isBreaking"
                  checked={articleForm.isBreaking} 
                  onChange={(e) => setArticleForm({...articleForm, isBreaking: e.target.checked})}
                  className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-600" 
                />
                <label htmlFor="isBreaking" className="text-sm font-bold text-slate-700 cursor-pointer">خبر عاجل (يظهر في شريط الأخبار)</label>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-red-600 text-white py-3 rounded font-black text-sm hover:bg-red-700">حفظ</button>
                <button type="button" onClick={() => setIsArticleModalOpen(false)} className="flex-1 bg-slate-100 text-slate-900 py-3 rounded font-black text-sm hover:bg-slate-200">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isAuthorModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-lg">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-lg">{editingAuthor ? 'تعديل كاتب' : 'إضافة كاتب جديد'}</h3>
              <button onClick={() => setIsAuthorModalOpen(false)} className="text-slate-400 hover:text-slate-600"><Plus className="rotate-45" /></button>
            </div>
            <form onSubmit={saveAuthor} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">اسم الكاتب</label>
                <input 
                  type="text" 
                  required 
                  value={authorForm.name} 
                  onChange={(e) => setAuthorForm({...authorForm, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">الدور الوظيفي</label>
                <input 
                  type="text" 
                  required 
                  value={authorForm.role} 
                  onChange={(e) => setAuthorForm({...authorForm, role: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">رابط الصورة (Avatar)</label>
                <input 
                  type="url" 
                  required 
                  value={authorForm.avatar} 
                  onChange={(e) => setAuthorForm({...authorForm, avatar: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">المعلومات الشخصية</label>
                <textarea 
                  required 
                  rows={3} 
                  value={authorForm.bio} 
                  onChange={(e) => setAuthorForm({...authorForm, bio: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-red-600 text-white py-3 rounded font-black text-sm hover:bg-red-700">حفظ</button>
                <button type="button" onClick={() => setIsAuthorModalOpen(false)} className="flex-1 bg-slate-100 text-slate-900 py-3 rounded font-black text-sm hover:bg-slate-200">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-lg">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-lg">{editingVideo ? 'تعديل فيديو' : 'إضافة فيديو جديد'}</h3>
              <button onClick={() => setIsVideoModalOpen(false)} className="text-slate-400 hover:text-slate-600"><Plus className="rotate-45" /></button>
            </div>
            <form onSubmit={saveVideo} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">عنوان الفيديو</label>
                <input 
                  type="text" 
                  required 
                  value={videoForm.title} 
                  onChange={(e) => setVideoForm({...videoForm, title: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">رابط يوتيوب</label>
                <input 
                  type="url" 
                  required 
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={videoForm.youtubeUrl} 
                  onChange={(e) => setVideoForm({...videoForm, youtubeUrl: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                />
                <p className="text-[10px] text-slate-400 font-bold">سيتم استخراج الصورة المصغرة تلقائياً من الرابط</p>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">رابط صورة مخصص (اختياري)</label>
                <input 
                  type="url" 
                  value={videoForm.thumbnail} 
                  onChange={(e) => setVideoForm({...videoForm, thumbnail: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                />
              </div>
              
              {videoForm.youtubeUrl && (videoForm.youtubeUrl.includes('v=') || videoForm.youtubeUrl.includes('youtu.be/')) && (
                <div className="aspect-video w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-50 relative group">
                  <img 
                    src={videoForm.thumbnail || getYouTubeThumbnail(videoForm.youtubeUrl) || ''} 
                    alt="Preview" 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                     <Youtube size={48} className="text-red-500" />
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-red-600 text-white py-3 rounded font-black text-sm hover:bg-red-700">حفظ</button>
                <button type="button" onClick={() => setIsVideoModalOpen(false)} className="flex-1 bg-slate-100 text-slate-900 py-3 rounded font-black text-sm hover:bg-slate-200">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isMatchModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg w-full max-w-lg my-8">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-lg">{editingMatch ? 'تعديل مباراة' : 'إضافة مباراة جديدة'}</h3>
              <button onClick={() => setIsMatchModalOpen(false)} className="text-slate-400 hover:text-slate-600"><Plus className="rotate-45" /></button>
            </div>
            <form onSubmit={saveMatch} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 block">الفريق المضيف</label>
                  <input 
                    type="text" 
                    required 
                    value={matchForm.homeTeam} 
                    onChange={(e) => setMatchForm({...matchForm, homeTeam: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 block">شعار المضيف (رابط)</label>
                  <input 
                    type="text" 
                    value={matchForm.homeLogo} 
                    onChange={(e) => setMatchForm({...matchForm, homeLogo: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                    dir="ltr"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 block">الفريق الضيف</label>
                  <input 
                    type="text" 
                    required 
                    value={matchForm.awayTeam} 
                    onChange={(e) => setMatchForm({...matchForm, awayTeam: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 block">شعار الضيف (رابط)</label>
                  <input 
                    type="text" 
                    value={matchForm.awayLogo} 
                    onChange={(e) => setMatchForm({...matchForm, awayLogo: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                    dir="ltr"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 block">النتيجة (مثلاً: 0 - 0)</label>
                  <input 
                    type="text" 
                    required 
                    value={matchForm.score} 
                    onChange={(e) => setMatchForm({...matchForm, score: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-center" 
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 block">الوقت (مثلاً: '75)</label>
                  <input 
                    type="text" 
                    required 
                    value={matchForm.time} 
                    onChange={(e) => setMatchForm({...matchForm, time: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-center" 
                    dir="ltr"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-700 block">اسم البطولة</label>
                <input 
                  type="text" 
                  required 
                  value={matchForm.league} 
                  onChange={(e) => setMatchForm({...matchForm, league: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-red-600" 
                />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="isLive"
                  checked={matchForm.isLive} 
                  onChange={(e) => setMatchForm({...matchForm, isLive: e.target.checked})}
                  className="w-4 h-4 rounded border-slate-300 text-red-600 focus:ring-red-600" 
                />
                <label htmlFor="isLive" className="text-sm font-bold text-slate-700 cursor-pointer">مباراة مباشرة الآن</label>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-red-600 text-white py-3 rounded font-black text-sm hover:bg-red-700">حفظ</button>
                <button type="button" onClick={() => setIsMatchModalOpen(false)} className="flex-1 bg-slate-100 text-slate-900 py-3 rounded font-black text-sm hover:bg-slate-200">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
