import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/10 py-10 bg-[#050505] relative z-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Brand */}
        <div className="text-center sm:text-left">
          <a href="#home" className="text-base font-bold text-white tracking-tight hover:text-amber-400 transition-colors font-heading">
            {PERSONAL_INFO.name}
          </a>
          <p className="text-xs text-neutral-400">{PERSONAL_INFO.education}</p>
        </div>

        {/* Center Tagline */}
        <div className="text-xs font-mono tracking-widest text-amber-400/80 uppercase font-semibold text-center">
          AI/ML • FULL-STACK • DEVELOPER
        </div>

        {/* Right Copyright */}
        <div className="text-xs text-neutral-400 text-center sm:text-right">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
        </div>

      </div>
    </footer>
  );
};
