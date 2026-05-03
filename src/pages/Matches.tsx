/**
 * Project Signature: koraplus
 */
import React from 'react';
import { useData } from '../context/DataContext';
import { Sidebar } from '../components/layout/Sidebar';
import { Calendar, Clock, Radio } from 'lucide-react';
import { motion } from 'motion/react';

const Matches: React.FC = () => {
  const { matches } = useData();

  return (
    <div className="container mx-auto px-4 py-10" dir="rtl">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3 space-y-8">
          <div className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
            <div className="bg-red-600 text-white px-8 py-5 flex justify-between items-center">
              <h1 className="text-2xl font-black flex items-center gap-3">
                <Calendar size={28} /> مباريات اليوم
              </h1>
              <div className="bg-white/20 px-4 py-1 rounded-full text-xs font-bold">
                {new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {matches.map((match, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={match.id} 
                  className="p-4 md:p-5 hover:bg-slate-50 transition-colors group"
                >
                  <div className="text-center mb-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] bg-slate-100 px-3 py-1 rounded">
                      {match.league}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between gap-2 md:gap-6">
                    {/* Team A */}
                    <div className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-14 h-14 md:w-16 md:h-16 bg-white border border-slate-100 rounded-xl shadow-sm p-2.5 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <img src={match.homeLogo} alt={match.homeTeam} className="w-full h-full object-contain" />
                      </div>
                      <span className="font-black text-slate-900 text-xs md:text-base">{match.homeTeam}</span>
                    </div>

                    {/* Score / Time */}
                    <div className="flex flex-col items-center justify-center gap-2">
                      {match.isLive ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-3 md:gap-4 bg-slate-900 text-white px-4 md:px-8 py-2 md:py-3 rounded-lg shadow-xl">
                            {(() => {
                              const parts = (match.score || '0 - 0').split('-');
                              return (
                                <>
                                  <span className="text-2xl md:text-4xl font-black tabular-nums">{parts[0]?.trim() || '0'}</span>
                                  <span className="text-red-600 font-bold text-lg md:text-xl animate-pulse">:</span>
                                  <span className="text-2xl md:text-4xl font-black tabular-nums">{parts[1]?.trim() || '0'}</span>
                                </>
                              );
                            })()}
                          </div>
                          <div className="flex items-center justify-center gap-2 bg-red-600 text-white text-[9px] font-black py-0.5 rounded-full px-3 animate-pulse uppercase tracking-widest mx-auto w-fit">
                            <Radio size={8} /> مباشر
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5">
                          <div className="bg-slate-100 text-slate-800 px-5 py-2.5 rounded-lg font-black text-lg md:text-xl tracking-tighter">
                            {match.time}
                          </div>
                          <div className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                            <Clock size={10} /> توقيت القاهرة
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Team B */}
                    <div className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-14 h-14 md:w-16 md:h-16 bg-white border border-slate-100 rounded-xl shadow-sm p-2.5 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <img src={match.awayLogo} alt={match.awayTeam} className="w-full h-full object-contain" />
                      </div>
                      <span className="font-black text-slate-900 text-xs md:text-base">{match.awayTeam}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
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

export default Matches;
