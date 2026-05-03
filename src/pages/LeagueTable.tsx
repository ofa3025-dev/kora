/**
 * Project Signature: koraplus
 */
import React from 'react';
import { useData } from '../context/DataContext';
import { Sidebar } from '../components/layout/Sidebar';
import { LayoutDashboard } from 'lucide-react';

const LeagueTable: React.FC = () => {
  const { leagueTable } = useData();
  const sortedTable = [...leagueTable].sort((a,b) => a.position - b.position);

  return (
    <div className="container mx-auto px-4 py-10" dir="rtl">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3 space-y-8">
          <div className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
            <div className="bg-slate-900 text-white px-8 py-6">
              <h1 className="text-2xl font-black flex items-center gap-3">
                <LayoutDashboard size={28} className="text-red-600" /> جدول ترتيب الدوري المصري 2026/2025
              </h1>
              <p className="text-slate-400 text-xs font-bold mt-2 mr-10 uppercase tracking-widest">EGYPTIAN PREMIER LEAGUE STANDINGS</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-black text-slate-500 border-b border-slate-100 uppercase tracking-widest">
                    <th className="py-4 px-6 text-center">المركز</th>
                    <th className="py-4 px-6">النادي</th>
                    <th className="py-4 px-6 text-center">لعب</th>
                    <th className="py-4 px-6 text-center">فوز</th>
                    <th className="py-4 px-6 text-center">تعادل</th>
                    <th className="py-4 px-6 text-center">خسارة</th>
                    <th className="py-4 px-6 text-center">له</th>
                    <th className="py-4 px-6 text-center">عليه</th>
                    <th className="py-4 px-6 text-center">+/-</th>
                    <th className="py-4 px-6 text-center">النقاط</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {sortedTable.map((team) => (
                    <tr key={team.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="py-5 px-6 text-center">
                        <span className={`w-8 h-8 inline-flex items-center justify-center rounded-lg font-black text-sm shadow-sm ${team.position <= 3 ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                          {team.position}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-3">
                          <img src={team.logo} alt="" className="w-8 h-8 object-contain group-hover:scale-110 transition-transform" />
                          <span className="font-black text-slate-900 text-base">{team.name}</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center font-bold text-slate-500">{team.played}</td>
                      <td className="py-5 px-6 text-center font-bold text-slate-500">{Math.floor(team.points / 3)}</td>
                      <td className="py-5 px-6 text-center font-bold text-slate-500">{team.points % 3}</td>
                      <td className="py-5 px-6 text-center font-bold text-slate-500">{team.played - Math.floor(team.points/3) - (team.points%3)}</td>
                      <td className="py-5 px-6 text-center font-bold text-slate-400">0</td>
                      <td className="py-5 px-6 text-center font-bold text-slate-400">0</td>
                      <td className="py-5 px-6 text-center font-bold text-slate-400">0</td>
                      <td className="py-5 px-6 text-center">
                        <span className="bg-slate-900 text-white px-3 py-1 rounded font-black text-base">{team.points}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex gap-6">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-600 rounded-sm"></span>
                <span className="text-[10px] font-black text-slate-500">المربع الذهبي (دوري الأبطال / الكونفدرالية)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/3">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default LeagueTable;
