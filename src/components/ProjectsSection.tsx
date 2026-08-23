import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, type Project } from '../data/portfolioData';
import { ExternalLink, ShieldCheck, Brain, Activity, FileText, ArrowUpRight, BarChart3 } from 'lucide-react';
import { GithubIcon } from './Icons';

export const ProjectsSection: React.FC = () => {
  const getProjectIcon = (id: string) => {
    switch (id) {
      case 'dependguard':
        return <ShieldCheck className="w-4 h-4 text-amber-400" />;
      case 'mind-mirror':
        return <Brain className="w-4 h-4 text-amber-400" />;
      case 'medivoice':
        return <Activity className="w-4 h-4 text-amber-400" />;
      case 'resume-parser-ai':
        return <FileText className="w-4 h-4 text-amber-400" />;
      case 'salessphere':
        return <BarChart3 className="w-4 h-4 text-amber-400" />;
      default:
        return <Brain className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <section id="projects" className="relative py-24 w-full overflow-hidden bg-[#050505]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
            <span className="w-8 h-[2px] bg-amber-500" />
            <span>Featured Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            PROJECTS & <span className="text-gradient-amber">APPLICATIONS</span>
          </h2>
          <p className="text-sm text-neutral-400 mt-3 font-normal">
            Practical software solutions spanning AI engineering, security tools, and full-stack web platforms.
          </p>
        </motion.div>

        {/* Compact Glass Project Cards Grid (2x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project: Project, idx: number) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-white/10 flex flex-col justify-between group hover:border-amber-500/30 transition-all"
            >
              <div>
                {/* Header: Project Number & Category Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-extrabold text-amber-500/40 font-mono tracking-tighter group-hover:text-amber-400 transition-colors">
                    {project.number}
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold">
                    {getProjectIcon(project.id)}
                    <span>{project.category}</span>
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-bold text-white group-hover:text-amber-300 transition-colors mb-2 flex items-center justify-between font-heading">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-amber-400" />
                </h3>

                {/* Crisp 1-2 line description */}
                <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-normal">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-neutral-900/90 border border-neutral-800 text-neutral-300 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-bold transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] flex items-center gap-1.5"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-amber-400" />
                  <span>GitHub</span>
                </a>
              </div>

            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};
