import { motion } from 'framer-motion';

interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: 'amber' | 'cyan' | 'green' | 'red' | 'purple' | 'pink' | 'blue';
  showPercentage?: boolean;
  className?: string;
}

const colorClasses = {
  amber: { stroke: '#F59E0B', bg: '#F59E0B20' },
  cyan: { stroke: '#06B6D4', bg: '#06B6D420' },
  green: { stroke: '#22C55E', bg: '#22C55E20' },
  red: { stroke: '#EF4444', bg: '#EF444420' },
  purple: { stroke: '#A855F7', bg: '#A855F720' },
  pink: { stroke: '#EC4899', bg: '#EC489920' },
  blue: { stroke: '#3B82F6', bg: '#3B82F620' },
};

export function ProgressRing({
  progress,
  size = 60,
  strokeWidth = 4,
  color = 'cyan',
  showPercentage = true,
  className = '',
}: ProgressRingProps) {
  const colors = colorClasses[color];
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.bg}
          strokeWidth={strokeWidth}
        />
        
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      
      {showPercentage && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute text-sm font-semibold text-white"
        >
          {Math.round(progress)}%
        </motion.span>
      )}
    </div>
  );
}
