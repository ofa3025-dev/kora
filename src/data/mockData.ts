/**
 * Project Signature: koraplus
 */
import { Article, Author, Category, Video, Match } from '../types';

export const categories: Category[] = [
  { id: '1', name: 'الأهلي', slug: 'ahly' },
  { id: '2', name: 'بطولات محلية', slug: 'local' },
  { id: '3', name: 'بطولات إفريقية', slug: 'african' },
  { id: '4', name: 'بطولات عالمية', slug: 'international' },
  { id: '5', name: 'ألعاب الصالات', slug: 'hall-games' },
  { id: '7', name: 'فيديوهات', slug: 'videos' },
  { id: '6', name: 'تقارير', slug: 'reports' },
];

export const authors: Author[] = [
  {
    id: 'a1',
    name: 'محمد أحمد',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    bio: 'محلل رياضي متخصص في الكرة الإفريقية وصحفي لدى الكورة بلس.',
    role: 'كبير المحررين'
  },
  {
    id: 'a2',
    name: 'سارة محمود',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    bio: 'ناقدة رياضية مهتمة بأخبار ألعاب الصالات والرياضات النسائية.',
    role: 'محررة رياضية'
  },
  {
    id: 'a3',
    name: 'ياسين علي',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    bio: 'كاتب رأي وخبير في الانتقالات الدولية.',
    role: 'كاتب مقال'
  }
];

export const articles: Article[] = [
  {
    id: '1',
    title: 'الأهلي يستعد لمواجهة مصيرية في دوري أبطال إفريقيا',
    summary: 'يدخل النادي الأهلي معسكراً مغلقاً استعداداً لمواجهة قوية في ربع نهائي البطولة القارية وسط تفاؤل جماهيري كبير.',
    content: `القاهرة - الكورة بلس: يواصل الفريق الأول لكرة القدم بالنادي الأهلي تدريباته المكثفة استعداداً للموقعة المرتقبة في دوري أبطال إفريقيا. ومن المقرر أن يخوض الفريق مرانه الختامي مساء غدٍ الخميس على ستاد القاهرة الدولي.

وأكد المدير الفني للفريق أن جميع اللاعبين في حالة بدنية وفنية ممتازة، باستثناء بعض الغيابات الطفيفة بسبب الإصابات العضلية. ويسعى المارد الأحمر لتحقيق نتيجة إيجابية في مباراة الذهاب لتسهيل مهمة العودة.

من جانبه، أعلن الجهاز الطبي عن جاهزية صانع ألعاب الفريق للمشاركة أساسياً بعد تعافيه تماماً من الإصابة التي لحقت به مؤخراً.`,
    authorId: 'a1',
    categoryId: '1',
    publishedAt: '2026-05-02T10:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
    readTime: '4 دقائق',
    tags: ['الأهلي', 'دوري أبطال إفريقيا', 'كرة قدم'],
    isFeatured: true,
    views: 1540
  },
  {
    id: '2',
    title: 'انطلاق الجولة العشرين من الدوري المحلي غداً بلقاءات نارية',
    summary: 'تفتتح مواجهات الجولة العشرين من الدوري بثلاث مباريات هامة تؤثر بشكل مباشر على صراع المربع الذهبي والهبوط.',
    content: 'تفاصيل الخبر حول الدوري المحلي...',
    authorId: 'a2',
    categoryId: '2',
    publishedAt: '2026-05-02T11:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80',
    readTime: '3 دقائق',
    tags: ['الدوري المحلي', 'مباريات اليوم'],
    isBreaking: true,
    views: 890
  },
  {
    id: '3',
    title: 'نجم المنتخب المحترف يتألق في الملاعب الأوروبية ويسجل ثنائية',
    summary: 'قاد محترفنا المصري فريقه لتحقيق فوز ثمين بعد تسجيله هدفين رائعين في الجولة الأخيرة من الدوري الإنجليزي.',
    content: 'تفاصيل تألق المحترف...',
    authorId: 'a3',
    categoryId: '4',
    publishedAt: '2026-05-01T22:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1624891156641-751c7b4c138b?w=800&q=80',
    readTime: '5 دقائق',
    tags: ['المحترفين', 'الدوري الإنجليزي'],
    views: 2100
  },
  {
    id: '4',
    title: 'تعديلات جديدة في لوائح كرة اليد الإفريقية للموسم المقبل',
    summary: 'الاتحاد الإفريقي لكرة اليد يعلن عن حزمة من التغييرات في نظام البطولات لزيادة التنافسية والجذب التسويقي.',
    content: 'تفاصيل لوائح كرة اليد...',
    authorId: 'a2',
    categoryId: '5',
    publishedAt: '2026-05-02T09:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1544411047-c491e34a2450?w=800&q=80',
    readTime: '3 دقائق',
    tags: ['كرة اليد', 'ألعاب الصالات'],
    views: 450
  }
];

export const liveMatches: Match[] = [
  { 
    id: '1', 
    homeTeam: 'الأهلي', 
    homeLogo: 'https://upload.wikimedia.org/wikipedia/en/a/af/Al_Ahly_SC_logo.svg',
    awayTeam: 'كايزر تشيفز', 
    awayLogo: 'https://upload.wikimedia.org/wikipedia/en/d/da/Kaizer_Chiefs_Logo.png',
    score: '2 - 0', 
    time: '75\'', 
    league: 'دوري أبطال إفريقيا', 
    isLive: true 
  },
  { 
    id: '2', 
    homeTeam: 'الزمالك', 
    homeLogo: 'https://upload.wikimedia.org/wikipedia/en/0/04/ZamalekSC.png',
    awayTeam: 'سيراميكا كليوباترا', 
    awayLogo: 'https://upload.wikimedia.org/wikipedia/ar/7/7f/Ceramica_Cleopatra_FC_logo.png',
    score: '1 - 1', 
    time: '32\'', 
    league: 'الدوري المصري', 
    isLive: true 
  },
  { 
    id: '3', 
    homeTeam: 'ليفربول', 
    homeLogo: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',
    awayTeam: 'مانشستر سيتي', 
    awayLogo: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
    score: '0 - 0', 
    time: '12\'', 
    league: 'الدوري الإنجليزي', 
    isLive: true 
  },
];

export const videos: Video[] = [
  {
    id: 'v1',
    title: 'تتويج الأهلي بلقب دوري أبطال إفريقيا للمرة الـ12 في تاريخه.. لقطات حصرية',
    youtubeUrl: 'https://www.youtube.com/watch?v=8mG_W0Y_Y0A',
    thumbnail: 'https://img.youtube.com/vi/8mG_W0Y_Y0A/hqdefault.jpg',
    publishedAt: '2026-05-02T18:00:00Z'
  },
  {
    id: 'v2',
    title: 'أجمل أهداف محمد صلاح مع ليفربول في الدوري الإنجليزي.. سحر الفرعون',
    youtubeUrl: 'https://www.youtube.com/watch?v=kYI2_Tf1Ics',
    thumbnail: 'https://img.youtube.com/vi/kYI2_Tf1Ics/hqdefault.jpg',
    publishedAt: '2026-05-02T15:30:00Z'
  }
];
