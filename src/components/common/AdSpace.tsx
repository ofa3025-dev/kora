import React, { useEffect, useRef } from 'react';
import { AdConfig } from '../../types';

interface AdSpaceProps {
  ad?: AdConfig;
  className?: string;
  label?: string;
}

export const AdSpace: React.FC<AdSpaceProps> = ({ ad, className = '', label }) => {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ad?.isActive && ad.htmlCode && adRef.current) {
      // Re-execute scripts if any are present in the HTML code
      const scripts = adRef.current.querySelectorAll('script');
      scripts.forEach((oldScript) => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach((attr) => {
          const attribute = attr as Attr;
          newScript.setAttribute(attribute.name, attribute.value);
        });
        newScript.appendChild(document.createTextNode(oldScript.innerHTML));
        oldScript.parentNode?.replaceChild(newScript, oldScript);
      });
    }
  }, [ad?.htmlCode, ad?.isActive]);

  if (!ad || !ad.isActive) return null;

  return (
    <div className={`text-center ${className}`}>
      {ad.htmlCode ? (
        <div 
          ref={adRef}
          className="flex justify-center overflow-hidden" 
          dangerouslySetInnerHTML={{ __html: ad.htmlCode }} 
        />
      ) : ad.imageUrl ? (
        <a 
          href={ad.link || '#'} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="block overflow-hidden rounded bg-slate-50 border border-slate-100 transition-all hover:bg-slate-100"
        >
          <img 
            src={ad.imageUrl} 
            alt={ad.name} 
            className="w-full h-auto mx-auto" 
            referrerPolicy="no-referrer" 
          />
        </a>
      ) : null}
      {label && (
        <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-2">
          {label}
        </p>
      )}
    </div>
  );
};
