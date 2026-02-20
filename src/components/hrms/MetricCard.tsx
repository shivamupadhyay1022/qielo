import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  Calendar, 
  Award, 
  BookOpen,
  Briefcase,
  BarChart3,
  Clock,
  Heart
} from 'lucide-react';
import type { MetricCardProps } from '../../types/hrms';

const iconMap = {
  users: Users,
  'dollar-sign': DollarSign,
  calendar: Calendar,
  award: Award,
  'book-open': BookOpen,
  briefcase: Briefcase,
  'bar-chart': BarChart3,
  clock: Clock,
  heart: Heart,
};

const colorClasses = {
  amber: {
    bg: 'from-amber-500/20 to-amber-500/5',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    glow: 'shadow-neon-sol',
    iconBg: 'bg-amber-500/20',
  },
  cyan: {
    bg: 'from-cyan-500/20 to-cyan-500/5',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    glow: 'shadow-neon-cielo',
    iconBg: 'bg-cyan-500/20',
  },
  green: {
    bg: 'from-green-500/20 to-green-500/5',
    border: 'border-green-500/30',
    text: 'text-green-400',
    glow: 'shadow-[0_0_20px_-5px_rgba(34,197,94,0.6)]',
    iconBg: 'bg-green-500/20',
  },
  red: {
    bg: 'from-red-500/20 to-red-500/5',
    border: 'border-red-500/30',
    text: 'text-red-400',
    glow: 'shadow-[0_0_20px_-5px_rgba(239,68,68,0.6)]',
    iconBg: 'bg-red-500/20',
  },
  purple: {
    bg: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    glow: 'shadow-[0_0_20px_-5px_rgba(168,85,247,0.6)]',
    iconBg: 'bg-purple-500/20',
  },
};

export function MetricCard({ title, value, trend, icon, color }: MetricCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] || BarChart3;
  const colors = colorClasses[color];

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative overflow-hidden rounded-[2rem] 
        bg-gradient-to-br ${colors.bg}
        border ${colors.border}
        backdrop-blur-xl
        ${colors.glow}
        transition-all duration-300
      `}
    >
      {/* Spotlight Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      <div className="relative p-6">
        {/* Icon and Title Row */}
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-2xl ${colors.iconBg}`}>
            <Icon className={`w-6 h-6 ${colors.text}`} />
          </div>
          {trend && (
            <div className={`
              flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium
              ${trend.isPositive 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
              }
            `}>
              {trend.isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {trend.value}
            </div>
          )}
        </div>

        {/* Value */}
        <div className={`text-3xl font-bold text-white mb-1 ${colors.glow}`}>
          {value}
        </div>

        {/* Title */}
        <p className="text-gray-400 text-sm">{title}</p>
      </div>
    </motion.div>
  );
}
