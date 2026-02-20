import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'sol' | 'cielo' | 'none';
  onClick?: () => void;
}

export function GlassCard({ children, className = '', glowColor = 'none', onClick }: GlassCardProps) {
  const glowClasses = {
    sol: 'shadow-neon-sol hover:shadow-lg',
    cielo: 'shadow-neon-cielo hover:shadow-lg',
    none: '',
  };

  return (
    <motion.div
      whileHover={{ scale: onClick ? 1.02 : 1, y: onClick ? -2 : 0 }}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`
        bg-white/5 
        backdrop-blur-xl 
        border border-white/10 
        rounded-[2rem]
        ${glowClasses[glowColor]}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
