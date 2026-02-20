import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Activity, TrendingUp, Users, Briefcase } from 'lucide-react';

const stats = [
  { label: 'Active Projects', value: '12', icon: Briefcase, color: 'text-cyan-400' },
  { label: 'Team Members', value: '48', icon: Users, color: 'text-amber-400' },
  { label: 'Tasks Completed', value: '234', icon: Activity, color: 'text-green-400' },
  { label: 'Efficiency', value: '89%', icon: TrendingUp, color: 'text-purple-400' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 300,
      damping: 24,
    },
  },
};

export function Dashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="px-4 pt-4 pb-24"
    >
      <motion.div
        variants={itemVariants}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-white mb-1">Dashboard</h1>
        <p className="text-gray-400">Welcome back! Here's your overview.</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="grid grid-cols-2 gap-4 mb-6"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={stat.label} className="p-4">
              <motion.div
                variants={itemVariants}
                className="flex flex-col"
              >
                <Icon className={`${stat.color} mb-2`} size={24} />
                <span className="text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-sm text-gray-400">{stat.label}</span>
              </motion.div>
            </GlassCard>
          );
        })}
      </motion.div>

      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: item * 0.1 }}
                className="flex items-center space-x-3 p-3 bg-white/5 rounded-2xl"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center">
                  <span className="text-white font-semibold">{item}</span>
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">Activity item {item}</p>
                  <p className="text-gray-400 text-sm">2 hours ago</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
