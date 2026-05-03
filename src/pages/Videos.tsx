/**
 * Project Signature: koraplus
 */
import React, { useState, useEffect } from 'react';
import { videos as initialVideos } from '../data/mockData';
import { Sidebar } from '../components/layout/Sidebar';
import { Play, Youtube, Calendar } from 'lucide-react';
import { getYouTubeThumbnail } from '../lib/youtube';
import { motion } from 'motion/react';

const Videos: React.FC = () => {
  const [videos, setVideos] = useState(initialVideos);

  useEffect(() => {
    const saved = localStorage.getItem('koraplus_videos');
    if (saved) {
      setVideos(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4 bg-slate-950 text-white p-8 rounded shadow-2xl border-b-4 border-red-600">
        <div className="flex items-center gap-4">
           <div className="bg-red-600 p-3 rounded-lg shadow-lg shadow-red-600/40">
             <Youtube size={28} className="text-white" />
           </div>
           <h1 className="text-3xl font-black uppercase tracking-tighter">فيديوهات <span className="text-red-500">كورة بلس</span></h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((video, index) => {
              const thumbnail = video.thumbnail || getYouTubeThumbnail(video.youtubeUrl) || '';
              
              return (
                <motion.div 
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all group"
                >
                  <a 
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full cursor-pointer"
                  >
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={thumbnail} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        alt={video.title} 
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all">
                         <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 active:scale-95 transition-all">
                            <Play size={28} fill="currentColor" />
                         </div>
                      </div>
                    </div>
                    <div className="p-5">
                       <h3 className="font-black text-slate-900 line-clamp-2 leading-relaxed mb-4 group-hover:text-red-600 transition-colors h-12">{video.title}</h3>
                       <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                          <div className="flex items-center gap-2 text-slate-400">
                             <Calendar size={12} />
                             <span className="text-[10px] font-bold">{new Date(video.publishedAt).toLocaleDateString('ar-EG')}</span>
                          </div>
                          <div className="flex items-center gap-3">
                             <span className="text-[10px] font-black text-white bg-red-600 px-3 py-1.5 rounded-full shadow-lg shadow-red-600/20 group-hover:bg-red-700">فتح في يوتيوب</span>
                          </div>
                       </div>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </div>
          
          {videos.length === 0 && (
            <div className="py-24 text-center bg-white rounded border border-slate-200">
              <Youtube size={64} className="mx-auto text-slate-100 mb-6" />
              <p className="text-slate-400 font-black uppercase tracking-widest">لا يوجد فيديوهات منشورة حالياً</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default Videos;
