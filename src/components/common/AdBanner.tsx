/**
 * Project Signature: koraplus
 */
import React from 'react';
import { AdSense } from './AdSense';

interface AdBannerProps {
  label?: string;
  className?: string;
  size?: 'horizontal' | 'square' | 'vertical';
  adClient?: string;
  adSlot?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({ 
  label = 'مساحة إعلانية', 
  className = '',
  size = 'horizontal',
  adClient,
  adSlot
}) => {
  const sizeClasses = {
    horizontal: 'w-full min-h-24',
    square: 'w-full aspect-square',
    vertical: 'w-full min-h-[600px]'
  };

  return (
    <div className={`flex flex-col items-center justify-center bg-slate-100 border border-slate-200 rounded-none overflow-hidden ${sizeClasses[size]} ${className}`}>
      {adClient && adSlot ? (
        <AdSense adClient={adClient} adSlot={adSlot} className="w-full h-full" />
      ) : (
        <>
          <span className="text-[10px] text-slate-400 mb-2 font-bold uppercase tracking-[0.2em]">{label}</span>
          <div className="text-slate-300 font-black opacity-40 select-none text-xl md:text-3xl tracking-tighter">ADVERTISING SPACE</div>
        </>
      )}
    </div>
  );
};
