import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GraduationCap, Cpu, ShieldCheck, User } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 w-full overflow-hidden bg-[#050505]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Compact Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl p-8 sm:p-10 border border-amber-500/20 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Accent Glow Corner */}
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />

          {/* Section Heading */}
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
            <User className="w-4 h-4" />
            <span>Introduction</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading mb-6">
            ABOUT <span className="text-gradient-amber">ME</span>
          </h2>

          {/* Crisp, Direct Statement */}
          <p className="text-lg sm:text-xl text-neutral-200 font-normal leading-relaxed mb-8">
            {PERSONAL_INFO.aboutText}
          </p>

          {/* Quick Highlight Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 text-xs text-neutral-300">
              <GraduationCap className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="font-semibold text-white">GLA University</div>
                <div className="text-[11px] text-neutral-400">Mathura, UP</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 text-xs text-neutral-300">
              <Cpu className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="font-semibold text-white">AI & ML Focus</div>
                <div className="text-[11px] text-neutral-400">Intelligence & Code</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 text-xs text-neutral-300">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="font-semibold text-white">Full-Stack & Tools</div>
                <div className="text-[11px] text-neutral-400">Practical Solutions</div>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
