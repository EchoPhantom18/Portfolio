import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import {
  SiReact,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiTailwindcss,
  SiFastapi,
  SiPostgresql,
  SiFlask,
  SiGit,
} from 'react-icons/si';

interface TechChip {
  name: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  duration: number;
  delay: number;
  scale: number;
  opacity: number;
  rotate: number;
}

const CHIPS: TechChip[] = [
  {
    name: 'React',
    icon: SiReact,
    color: '#61DAFB',
    position: { top: '10%', left: '5%' },
    duration: 4.2,
    delay: 0,
    scale: 0.95,
    opacity: 1,
    rotate: -3,
  },
  {
    name: 'TypeScript',
    icon: SiTypescript,
    color: '#3178C6',
    position: { top: '13%', right: '5%' },
    duration: 4.8,
    delay: 0.4,
    scale: 0.95,
    opacity: 0.95,
    rotate: 2,
  },
  {
    name: 'Python',
    icon: SiPython,
    color: '#3776AB',
    position: { top: '35%', right: '3%' },
    duration: 4.0,
    delay: 0.8,
    scale: 1.0,
    opacity: 1,
    rotate: -2,
  },
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    color: '#5FA04E',
    position: { top: '37%', left: '3%' },
    duration: 5.2,
    delay: 1.2,
    scale: 0.95,
    opacity: 0.9,
    rotate: 4,
  },
  {
    name: 'Tailwind',
    icon: SiTailwindcss,
    color: '#06B6D4',
    position: { top: '61%', left: '5%' },
    duration: 4.6,
    delay: 0.6,
    scale: 0.95,
    opacity: 0.95,
    rotate: -3,
  },
  {
    name: 'FastAPI',
    icon: SiFastapi,
    color: '#009688',
    position: { top: '58%', right: '4%' },
    duration: 4.4,
    delay: 1.0,
    scale: 0.95,
    opacity: 1,
    rotate: 3,
  },
  {
    name: 'PostgreSQL',
    icon: SiPostgresql,
    color: '#4169E1',
    position: { top: '80%', left: '10%' },
    duration: 5.4,
    delay: 1.4,
    scale: 0.88,
    opacity: 0.85,
    rotate: -4,
  },
  {
    name: 'Flask',
    icon: SiFlask,
    color: '#FFFFFF',
    position: { top: '78%', right: '8%' },
    duration: 5.0,
    delay: 0.2,
    scale: 0.88,
    opacity: 0.85,
    rotate: 2,
  },
  {
    name: 'Git',
    icon: SiGit,
    color: '#F05032',
    position: { top: '6%', left: '42%' },
    duration: 5.5,
    delay: 1.6,
    scale: 0.85,
    opacity: 0.85,
    rotate: 1,
  },
];

export const HeroVisual: React.FC = () => {
  return (
    <div className="w-full max-w-[360px] sm:max-w-[390px] aspect-[4/5] mx-auto relative flex items-center justify-center">
      {/* Background Soft Blurred Radial Amber Glow matching hero backlight */}
      <div
        className="absolute w-[300px] sm:w-[360px] h-[300px] sm:h-[360px] rounded-full pointer-events-none opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(249,158,26,0.25) 0%, rgba(245,158,11,0.1) 50%, transparent 80%)',
        }}
      />

      {/* Main Frame Container - #0d0c0a dark charcoal frame with border-white/10 */}
      <div className="relative z-10 w-full h-full rounded-3xl border border-white/10 bg-[#0d0c0a]/95 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] flex items-center justify-center p-5">
        
        {/* Ambient Radial Subtle Center Lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />

        {/* Faint Orbit Rings */}
        <div className="absolute w-[180px] sm:w-[210px] h-[180px] sm:h-[210px] rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute w-[270px] sm:w-[310px] h-[270px] sm:h-[310px] rounded-full border border-white/5 pointer-events-none" />

        {/* Central Core Circle with Amber Glow */}
        <div className="relative z-20 flex items-center justify-center">
          {/* Outer Pulsing Amber Glow */}
          <motion.div
            className="absolute w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-amber-500/25 blur-xl"
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Core Central Circle */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-[#171411] border border-amber-500/40 shadow-[0_0_25px_rgba(249,158,26,0.3)] flex items-center justify-center text-amber-400"
          >
            <Code2 className="w-7 sm:w-8 h-7 sm:h-8 text-amber-400" />
          </motion.div>
        </div>

        {/* Floating Tech-Icon Chips */}
        {CHIPS.map((chip) => {
          const Icon = chip.icon;
          return (
            <motion.div
              key={chip.name}
              style={{
                ...chip.position,
                opacity: chip.opacity,
              }}
              className="absolute z-30 flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-2xl bg-[#141210]/95 border border-white/10 backdrop-blur-md shadow-lg hover:border-amber-500/40 transition-all duration-300 pointer-events-auto"
              animate={{
                y: [0, -10, 0],
                rotate: [chip.rotate, chip.rotate + 2, chip.rotate],
                scale: [chip.scale, chip.scale * 1.02, chip.scale],
              }}
              transition={{
                duration: chip.duration,
                delay: chip.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Icon
                className="w-3.5 sm:w-4 h-3.5 sm:h-4 shrink-0"
                style={{ color: chip.color }}
              />
              <span className="text-[11px] sm:text-xs font-medium text-neutral-200 tracking-wide font-sans">
                {chip.name}
              </span>
            </motion.div>
          );
        })}

        {/* Bottom Fade Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d0c0a] via-[#0d0c0a]/50 to-transparent pointer-events-none" />
      </div>

      {/* Bottom Overlapping Badge */}
      <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-[#141210] border border-amber-500/30 text-xs font-semibold text-neutral-200 shadow-xl flex items-center gap-2 whitespace-nowrap">
        <Code2 className="w-3.5 h-3.5 text-amber-400" />
        <span>AI/ML & Full-Stack Engineer</span>
      </div>
    </div>
  );
};
