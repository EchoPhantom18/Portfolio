import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { Mail, Sparkles, ArrowDownRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { HeroVisual } from './HeroVisual';

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#050505]">
      {/* Background Ambient Radial Warm Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] md:w-[900px] h-[700px] md:h-[900px] amber-glow-bg rounded-full blur-[140px] pointer-events-none opacity-80" />
      <div className="absolute top-1/4 right-10 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-12 relative z-10">
        
        {/* LEFT COLUMN: INTRO & TYPOGRAPHY (UNTOUCHED) */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-start text-left space-y-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-semibold tracking-wider uppercase shadow-[0_0_15px_rgba(245,158,11,0.15)]">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{PERSONAL_INFO.education}</span>
          </div>

          {/* Name Header */}
          <div className="space-y-1">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05] font-heading">
              Tanmay <br />
              <span className="text-gradient-amber">Varma</span>
            </h1>
            <p className="text-base sm:text-lg font-semibold text-amber-400/90 pt-1 tracking-wide">
              {PERSONAL_INFO.role}
            </p>
          </div>

          {/* Short Professional Description Quote */}
          <p className="text-sm sm:text-base text-neutral-300 font-normal max-w-lg leading-relaxed border-l-2 border-amber-500/40 pl-4 py-1">
            "{PERSONAL_INFO.description}"
          </p>

          {/* Social Links & Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs sm:text-sm shadow-[0_0_30px_rgba(245,158,11,0.4)] transition-all transform hover:-translate-y-0.5"
            >
              View Projects
            </a>
            
            <a
              href="#contact"
              className="px-6 py-3 rounded-full glass-card text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm transition-all hover:border-amber-500/40"
            >
              Get in Touch
            </a>

            {/* Social Icons Row */}
            <div className="flex items-center gap-3 pl-2 border-l border-neutral-800">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/40 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/40 transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.email}
                aria-label="Send Email"
                className="p-2.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/40 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Location & Status Tag */}
          <div className="pt-2 flex items-center gap-2 text-xs text-neutral-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{PERSONAL_INFO.university}</span>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: ANIMATED FLOATING TECH-STACK VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="lg:col-span-6 flex flex-col items-center justify-center relative mt-6 lg:mt-0"
        >
          <HeroVisual />
        </motion.div>

      </div>

      {/* Bottom Scroll Cue */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center text-neutral-500 text-xs">
        <a href="#about" className="flex flex-col items-center hover:text-amber-400 transition-colors gap-1">
          <span className="text-[10px] uppercase tracking-widest text-neutral-400">Scroll</span>
          <ArrowDownRight className="w-4 h-4 text-amber-400 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
