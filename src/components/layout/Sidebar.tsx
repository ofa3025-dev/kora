/**
 * Project Signature: koraplus
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { articles as initialArticles, authors as staticAuthors, liveMatches as initialLiveMatches } from '../../data/mockData';
import { NewsCard } from '../news/NewsCard';
import { AdBanner } from '../common/AdBanner';
import { Mail, Radio } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { AdSpace } from '../common/AdSpace';

export const Sidebar: React.FC = () => {
  const { matches, articles, authors, leagueTable, siteSettings } = useData();
  const sidebarAd = siteSettings.ads?.sidebarTop;

  const mostRead = [...articles].sort((a,b) => b.views - a.views).slice(0, 5);
  const featuredWriters = authors.slice(0, 3);
  const topTeams = [...leagueTable].sort((a,b) => a.position - b.position).slice(0, 4);

  return (
    <aside className="space-y-8 text-right">
      <AdSpace ad={sidebarAd} label="إعلان" />
      {/* Live Matches Section */}
      <section className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
        <div className="bg-red-600 text-white px-5 py-3 text-sm font-black flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Radio size={16} className="animate-pulse" />
            <span className="uppercase tracking-widest">مباريات مباشرة</span>
          </div>
          <Link to="/matches" className="text-[10px] text-white/70 underline cursor-pointer font-bold hover:text-white">جدول المباريات</Link>
        </div>
        <div className="divide-y divide-slate-100">
          {matches.map((match) => (
            <div key={match.id} className="p-4 hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[9px] font-black text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{match.league}</span>
                <span className="text-[10px] font-black text-red-600 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
                  {match.time}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 text-center">
                  <div className="w-8 h-8 mx-auto mb-2 bg-slate-100 rounded-full flex items-center justify-center p-1">
                    {match.homeLogo ? (
                      <img src={match.homeLogo} alt="" className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full bg-slate-200 rounded-full" />
                    )}
                  </div>
                  <p className="text-[11px] font-black text-slate-900 mb-1">{match.homeTeam}</p>
                </div>
                <div className="bg-slate-900 text-white px-3 py-1 rounded font-black text-xs min-w-[60px] text-center">
                  {match.score}
                </div>
                <div className="flex-1 text-center">
                  <div className="w-8 h-8 mx-auto mb-2 bg-slate-100 rounded-full flex items-center justify-center p-1">
                    {match.awayLogo ? (
                      <img src={match.awayLogo} alt="" className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full bg-slate-200 rounded-full" />
                    )}
                  </div>
                  <p className="text-[11px] font-black text-slate-900 mb-1">{match.awayTeam}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* League Table Widget */}
      <section className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
        <div className="bg-slate-800 text-white px-5 py-3 text-sm font-black flex justify-between items-center">
          <span className="uppercase tracking-widest">ترتيب الدوري المصري</span>
          <Link to="/league-table" className="text-[10px] text-slate-400 underline cursor-pointer font-bold hover:text-red-500">الجدول بالكامل</Link>
        </div>
        <div className="p-0">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase text-center border-b border-slate-100">
              <tr>
                <th className="py-2 px-3">مركز</th>
                <th className="py-2 text-right">الفريق</th>
                <th className="py-2">لعب</th>
                <th className="py-2">نقاط</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {topTeams.map((team) => (
                <tr key={team.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 text-center">
                    <span className={`w-5 h-5 inline-flex items-center justify-center rounded-full font-black text-[10px] ${team.position === 1 ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {team.position}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <img src={team.logo} alt="" className="w-5 h-5 object-contain" />
                      <span className="font-black text-slate-900">{team.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-center font-bold text-slate-500">{team.played}</td>
                  <td className="py-3 text-center font-black text-slate-900">{team.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Most Read */}
      <section className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
        <div className="bg-slate-900 text-white px-5 py-3 text-sm font-black flex justify-between items-center">
          <span className="uppercase tracking-widest">الأكثر قراءة</span>
          <span className="text-[10px] text-slate-400 underline cursor-pointer font-bold hover:text-red-500">شاهد الكل</span>
        </div>
        <div className="p-4 space-y-4">
          {mostRead.map((article, idx) => (
             <div key={article.id} className="group">
                <div className="flex gap-4 items-start group-hover:bg-slate-50 p-2 -m-2 rounded transition-colors">
                   <span className="text-2xl font-black text-slate-100 group-hover:text-red-100 transition-colors leading-none">0{idx + 1}</span>
                   <div className="flex-1">
                      <Link to={`/news/${article.id}`} className="text-xs font-black text-slate-900 leading-tight group-hover:text-red-600 block mb-1">
                        {article.title}
                      </Link>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{article.views.toLocaleString()} مشاهدة</span>
                   </div>
                </div>
                {idx < mostRead.length - 1 && <div className="h-px bg-slate-100 mt-4"></div>}
             </div>
          ))}
        </div>
      </section>

      {/* Ad */}
      <AdBanner size="square" label="إعلان ممول" className="bg-slate-50 border-dashed border-slate-300" />

      {/* Authors / Opinion */}
      <section className="bg-white p-6 rounded border border-slate-200 border-r-4 border-r-slate-900 shadow-sm">
        <h3 className="text-sm font-black text-slate-900 mb-6 pb-2 border-b border-slate-100 uppercase tracking-widest">
          نخبة <span className="text-red-600">الكُتّاب</span>
        </h3>
        <div className="space-y-6">
          {featuredWriters.map(author => (
            <div key={author.id} className="flex gap-4 items-center group cursor-pointer">
              <img src={author.avatar} alt={author.name} className="w-12 h-12 rounded-lg object-cover border-2 border-slate-50 shadow-sm group-hover:border-red-500 transition-colors" />
              <div>
                <h4 className="text-sm font-black text-slate-900 group-hover:text-red-600">{author.name}</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{author.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-slate-900 text-white p-6 rounded relative overflow-hidden">
        <div className="relative z-10">
          <Mail className="mb-4 text-red-600" size={28} />
          <h3 className="text-base font-black mb-2 uppercase tracking-tighter">النشرة الإخبارية</h3>
          <p className="text-[11px] text-slate-400 mb-6 font-medium leading-relaxed">اشترك لتصلك أهم الأخبار الرياضية الحصرية فور صدورها.</p>
          <div className="flex flex-col gap-2">
            <input 
              type="email" 
              placeholder="بريدك الإلكتروني" 
              className="bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 text-xs px-3 py-3 rounded focus:outline-none focus:border-red-600 transition-all font-bold"
            />
            <button className="bg-red-600 text-white px-4 py-3 rounded text-xs font-black hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95">
              اشتراك الآن
            </button>
          </div>
        </div>
        <Mail className="absolute -bottom-8 -left-8 text-white/5" size={140} />
      </section>
    </aside>
  );
};
