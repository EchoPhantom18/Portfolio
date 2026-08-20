import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const FloatingOrb: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 60 };
  const orbX = useSpring(mouseX, springConfig);
  const orbY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Offset to center the orb on cursor slightly delayed
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
      {/* Dynamic Cursor-following Floating Orb */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full opacity-60 mix-blend-screen filter blur-[90px]"
        style={{
          x: orbX,
          y: orbY,
          background: 'radial-gradient(circle, rgba(168,85,247,0.7) 0%, rgba(139,92,246,0.4) 50%, rgba(3,0,11,0) 80%)',
        }}
        animate={{
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Ambient background pulsing orb 1 */}
      <motion.div
        className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-30 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, rgba(3,0,11,0) 70%)'
        }}
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.2, 0.9, 1]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Ambient background pulsing orb 2 */}
      <motion.div
        className="absolute bottom-10 right-10 w-[600px] h-[600px] rounded-full opacity-20 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, rgba(124,58,237,0.2) 50%, rgba(3,0,11,0) 80%)'
        }}
        animate={{
          x: [0, -70, 50, 0],
          y: [0, 50, -50, 0],
          scale: [1, 1.1, 0.95, 1]
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};
