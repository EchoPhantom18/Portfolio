import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const getIcon = (badge?: string) => {
    switch (badge) {
      case 'Undergraduate':
        return <GraduationCap className="w-5 h-5 text-amber-400" />;
      case 'Certification':
        return <Award className="w-5 h-5 text-amber-400" />;
      default:
        return <Briefcase className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="experience" className="relative py-24 w-full overflow-hidden bg-[#050505]">
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
            <span className="w-8 h-[2px] bg-amber-500" />
            <span>Background & Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            EXPERIENCE & <span className="text-gradient-amber">EDUCATION</span>
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-amber-500/30 ml-4 sm:ml-8 space-y-10">
          {EXPERIENCE_TIMELINE.map((item, index) => (
            <motion.div
              key={item.role + index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative pl-8 sm:pl-10 group"
            >
              {/* Bullet Node */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#050505] border-2 border-amber-500 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.5)] group-hover:scale-110 transition-transform">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              </div>

              {/* Timeline Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-amber-500/30 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.period}</span>
                  </div>

                  {item.badge && (
                    <span className="px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-start gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 shrink-0 mt-1">
                    {getIcon(item.badge)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white font-heading">
                      {item.role}
                    </h3>
                    <div className="text-sm font-medium text-amber-400/90">
                      {item.organization}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-neutral-300 font-normal leading-relaxed mt-3 pt-3 border-t border-white/10">
                  {item.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
