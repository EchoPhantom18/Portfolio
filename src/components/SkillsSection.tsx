import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Code, Globe, Brain, Wrench, CheckCircle2 } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming':
        return <Code className="w-5 h-5 text-amber-400" />;
      case 'Web Development':
        return <Globe className="w-5 h-5 text-amber-400" />;
      case 'AI / ML':
        return <Brain className="w-5 h-5 text-amber-400" />;
      case 'Tools':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Code className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="skills" className="relative py-20 w-full overflow-hidden bg-[#050505]">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
            <span className="w-8 h-[2px] bg-amber-500" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            TECHNICAL <span className="text-gradient-amber">SKILLS</span>
          </h2>
        </motion.div>

        {/* 4 Categorized Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((catGroup, idx) => (
            <motion.div
              key={catGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-amber-500/15 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/10">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                    {getCategoryIcon(catGroup.category)}
                  </div>
                  <h3 className="text-xl font-bold text-white font-heading">
                    {catGroup.category}
                  </h3>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {catGroup.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-200 text-xs sm:text-sm font-medium hover:border-amber-500/40 hover:text-amber-300 transition-all flex items-center gap-1.5 cursor-default group"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 opacity-70 group-hover:opacity-100 transition-opacity" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
