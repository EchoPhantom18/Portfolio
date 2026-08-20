import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { SOCIAL_LINKS } from '../data/portfolioData';

export const SocialSidebar: React.FC = () => {
  const socialItems = [
    { key: 'github', icon: GithubIcon, url: SOCIAL_LINKS.github, label: 'GitHub' },
    { key: 'linkedin', icon: LinkedinIcon, url: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { key: 'email', icon: Mail, url: SOCIAL_LINKS.email, label: 'Email' },
  ].filter(item => item.url && item.url.trim().length > 0);

  if (socialItems.length === 0) return null;

  return (
    <motion.aside
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-6"
    >
      <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-amber-500/40 to-amber-500/80" />

      <div className="flex flex-col items-center gap-4 p-2.5 rounded-full glass-card border border-amber-500/20 shadow-xl">
        {socialItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.key}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="group relative p-2 rounded-full text-neutral-400 hover:text-amber-400 transition-colors"
            >
              <Icon className="w-4 h-4 relative z-10 group-hover:scale-110 transition-transform" />
            </a>
          );
        })}
      </div>

      <div className="w-[1px] h-16 bg-gradient-to-t from-transparent via-amber-500/40 to-amber-500/80" />
    </motion.aside>
  );
};
