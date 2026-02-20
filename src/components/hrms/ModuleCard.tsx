import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ModuleCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  stats?: {
    label: string;
    value: string | number;
  };
  onClick?: () => void;
}

const colorMap: Record<string, { from: string; to: string; glow: string }> = {
  amber: { from: 'from-amber-500', to: 'to-orange-600', glow: 'shadow-neon-sol' },
  cyan: { from: 'from-cyan-500', to: 'to-blue-600', glow: 'shadow-neon-cielo' },
  green: { from: 'from-green-500', to: 'to-emerald-600', glow: 'shadow-[0_0_20px_-5px_rgba(34,197,94,0.6)]' },
  purple: { from: 'from-purple-500', to: 'to-violet-600', glow: 'shadow-[0_0_20px_-5px_rgba(168,85,247,0.6)]' },
  pink: { from: 'from-pink-500', to: 'to-rose-600', glow: 'shadow-[0_0_20px_-5px_rgba(236,72,153,0.6)]' },
  blue: { from: 'from-blue-500', to: 'to-indigo-600', glow: 'shadow-[0_0_20px_-5px_rgba(59,130,246,0.6)]' },
  indigo: { from: 'from-indigo-500', to: 'to-purple-600', glow: 'shadow-[0_0_20px_-5px_rgba(99,102,241,0.6)]' },
  red: { from: 'from-red-500', to: 'to-pink-600', glow: 'shadow-[0_0_20px_-5px_rgba(239,68,68,0.6)]' },
};

export function ModuleCard({
  title,
  description,
  icon: Icon,
  color,
  stats,
  onClick,
}: ModuleCardProps) {
  const colors = colorMap[color] || colorMap.cyan;

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-[2rem] p-5
        bg-gradient-to-br from-white/5 to-white/[0.02]
        backdrop-blur-xl border border-white/10
        cursor-pointer group
        transition-all duration-300
        hover:border-white/20
        ${colors.glow} hover:shadow-lg
      `}
    >
      {/* Gradient overlay on hover */}
      <div className={`
        absolute inset-0 bg-gradient-to-br ${colors.from}/10 ${colors.to}/5
        opacity-0 group-hover:opacity-100 transition-opacity duration-300
      `} />
      
      <div className="relative">
        {/* Icon */}
        <div className={`
          w-12 h-12 rounded-2xl mb-4
          bg-gradient-to-br ${colors.from} ${colors.to}
          flex items-center justify-center
          shadow-lg
        `}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        
        {/* Content */}
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        <p className="text-sm text-gray-400 mb-3">{description}</p>
        
        {/* Stats */}
        {stats && (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">{stats.value}</p>
              <p className="text-xs text-gray-500">{stats.label}</p>
            </div>
          </div>
        )}
        
        {/* Arrow indicator */}
        <motion.div
          initial={{ x: -10, opacity: 0 }}
          whileHover={{ x: 0, opacity: 1 }}
          className="absolute top-5 right-5"
        >
          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
        </motion.div>
      </div>
    </motion.div>
  );
}
