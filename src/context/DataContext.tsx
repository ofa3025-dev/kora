/**
 * Project Signature: koraplus
 */
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Article, Match, Video, Author, SiteSettings, LeagueTeam, Category } from '../types';
import { 
  articles as initialArticles, 
  authors as initialAuthors, 
  liveMatches as initialLiveMatches,
  videos as initialVideos,
  categories as initialCategories
} from '../data/mockData';

const initialSiteSettings: SiteSettings = {
  name: 'كورة بلس',
  logo: '/logo.svg',
  ads: {
    sidebarTop: { id: 'ad1', name: 'إعلان جانبي', htmlCode: '<div style="background: #f1f5f9; padding: 20px; border: 1px dashed #cbd5e1; font-weight: bold; color: #64748b;">كود إعلان HTML هنا (مثل Adsense)</div>', isActive: true },
    articleMiddle1: { id: 'ad2', name: 'إعلان مقال 1', imageUrl: 'https://placehold.co/728x90?text=إعلان+أفقي+1', link: '#', isActive: true },
    articleMiddle2: { id: 'ad3', name: 'إعلان مقال 2', imageUrl: 'https://placehold.co/728x90?text=إعلان+أفقي+2', link: '#', isActive: true },
  }
};

const initialLeagueTable: LeagueTeam[] = [
  { id: '1', name: 'الأهلي', logo: 'https://upload.wikimedia.org/wikipedia/en/a/af/Al_Ahly_SC_logo.svg', played: 20, points: 52, position: 1 },
  { id: '2', name: 'بيراميدز', logo: 'https://upload.wikimedia.org/wikipedia/en/7/70/Pyramids_FC_logo.svg', played: 21, points: 48, position: 2 },
  { id: '3', name: 'الزمالك', logo: 'https://upload.wikimedia.org/wikipedia/en/0/04/ZamalekSC.png', played: 20, points: 45, position: 3 },
  { id: '4', name: 'المصري', logo: 'https://upload.wikimedia.org/wikipedia/en/e/e0/Al_Masry_SC_logo.svg', played: 22, points: 38, position: 4 },
];

interface DataContextType {
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  matches: Match[];
  setMatches: React.Dispatch<React.SetStateAction<Match[]>>;
  authors: Author[];
  setAuthors: React.Dispatch<React.SetStateAction<Author[]>>;
  videos: Video[];
  setVideos: React.Dispatch<React.SetStateAction<Video[]>>;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  siteSettings: SiteSettings;
  setSiteSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  leagueTable: LeagueTeam[];
  setLeagueTable: React.Dispatch<React.SetStateAction<LeagueTeam[]>>;
  clearCache: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem('koraplus_articles');
    try {
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : initialArticles;
    } catch {
      return initialArticles;
    }
  });

  const [authors, setAuthors] = useState<Author[]>(() => {
    const saved = localStorage.getItem('koraplus_authors');
    try {
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : initialAuthors;
    } catch {
      return initialAuthors;
    }
  });

  const [matches, setMatches] = useState<Match[]>(() => {
    const saved = localStorage.getItem('koraplus_matches');
    try {
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : initialLiveMatches;
    } catch {
      return initialLiveMatches;
    }
  });

  const [videos, setVideos] = useState<Video[]>(() => {
    const saved = localStorage.getItem('koraplus_videos');
    try {
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : initialVideos;
    } catch {
      return initialVideos;
    }
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('koraplus_categories');
    try {
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : initialCategories;
    } catch {
      return initialCategories;
    }
  });

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('koraplus_settings');
    try {
      const parsed = saved ? JSON.parse(saved) : null;
      return (parsed && parsed.name) ? parsed : initialSiteSettings;
    } catch {
      return initialSiteSettings;
    }
  });

  const [leagueTable, setLeagueTable] = useState<LeagueTeam[]>(() => {
    const saved = localStorage.getItem('koraplus_league');
    try {
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : initialLeagueTable;
    } catch {
      return initialLeagueTable;
    }
  });

  const clearCache = () => {
    if (window.confirm('هل أنت متأكد من مسح جميع البيانات المخزنة والبدء من جديد؟ سيتم حذف جميع المقالات المضافة يدوياً.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('koraplus_articles', JSON.stringify(articles));
    } catch (e) {
      console.error('Failed to save articles to localStorage:', e);
      if (e instanceof Error && e.name === 'QuotaExceededError') {
        alert('لم يتم حفظ التغييرات لأن حجم البيانات (خصوصاً الصور) كبير جداً. يرجى استخدام صور أصغر حجماً.');
      }
    }
  }, [articles]);

  useEffect(() => {
    try {
      localStorage.setItem('koraplus_authors', JSON.stringify(authors));
    } catch (e) {
      console.error('Failed to save authors to localStorage:', e);
    }
  }, [authors]);

  useEffect(() => {
    try {
      localStorage.setItem('koraplus_matches', JSON.stringify(matches));
    } catch (e) {
      console.error('Failed to save matches to localStorage:', e);
    }
  }, [matches]);

  useEffect(() => {
    try {
      localStorage.setItem('koraplus_videos', JSON.stringify(videos));
    } catch (e) {
      console.error('Failed to save videos to localStorage:', e);
    }
  }, [videos]);

  useEffect(() => {
    try {
      localStorage.setItem('koraplus_settings', JSON.stringify(siteSettings));
    } catch (e) {
      console.error('Failed to save settings to localStorage:', e);
    }
  }, [siteSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('koraplus_league', JSON.stringify(leagueTable));
    } catch (e) {
      console.error('Failed to save league table to localStorage:', e);
    }
  }, [leagueTable]);

  useEffect(() => {
    try {
      localStorage.setItem('koraplus_categories', JSON.stringify(categories));
    } catch (e) {
      console.error('Failed to save categories to localStorage:', e);
    }
  }, [categories]);

  return (
    <DataContext.Provider value={{ 
      articles, setArticles, 
      matches, setMatches, 
      authors, setAuthors, 
      videos, setVideos,
      categories, setCategories,
      siteSettings, setSiteSettings,
      leagueTable, setLeagueTable,
      clearCache
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
