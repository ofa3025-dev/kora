/**
 * Project Signature: koraplus
 */

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  authorId: string;
  categoryId: string;
  publishedAt: string;
  imageUrl: string;
  readTime: string;
  tags: string[];
  isBreaking?: boolean;
  isFeatured?: boolean;
  views: number;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  role: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Video {
  id: string;
  title: string;
  youtubeUrl: string;
  thumbnail: string;
  publishedAt: string;
}

export interface Comment {
  id: string;
  articleId: string;
  userName: string;
  content: string;
  date: string;
}

export interface Match {
  id: string;
  homeTeam: string;
  homeLogo?: string;
  awayTeam: string;
  awayLogo?: string;
  score: string;
  time: string;
  league: string;
  isLive: boolean;
}

export interface AdConfig {
  id: string;
  name: string;
  imageUrl?: string;
  link?: string;
  htmlCode?: string;
  isActive: boolean;
}

export interface SiteSettings {
  name: string;
  logo: string;
  ads: {
    sidebarTop?: AdConfig;
    articleMiddle1?: AdConfig;
    articleMiddle2?: AdConfig;
  };
}

export interface LeagueTeam {
  id: string;
  name: string;
  logo: string;
  played: number;
  points: number;
  position: number;
}
