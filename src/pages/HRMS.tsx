import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { UserPlus, Users, Calendar, DollarSign, Award, BookOpen, BarChart3 } from 'lucide-react';

const hrmsModules = [
  { id: 'core', title: 'Core HR', icon: Users, description: 'Employee master data', color: 'from-amber-500' },
  { id: 'recruitment', title: 'Recruitment', icon: UserPlus, description: 'ATS & hiring', color: 'from-cyan-500' },
  { id: 'attendance', title: 'Attendance', icon: Calendar, description: 'Time tracking', color: 'from-green-500' },
  { id: 'payroll', title: 'Payroll', icon: DollarSign, description: 'Compensation', color: 'from-purple-500' },
  { id: 'performance', title: 'Performance', icon: Award, description: 'OKRs & reviews', color: 'from-pink-500' },
  { id: 'learning', title: 'Learning', icon: BookOpen, description: 'LMS & training', color: 'from-blue-500' },
  { id: 'analytics', title: 'Analytics', icon: BarChart3, description: 'People insights', color: 'from-indigo-500' },
  { id: 'onboarding', title: 'Onboarding', icon: Users, description: 'New hire flow', color: 'from-red-500' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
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

export function HRMS() {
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
        <h1 className="text-3xl font-bold text-white mb-1">HRMS</h1>
        <p className="text-gray-400">Human Resource Management System</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="grid grid-cols-2 gap-4"
      >
        {hrmsModules.map((module) => {
          const Icon = module.icon;
          return (
            <GlassCard key={module.id} className="p-4">
              <motion.div
                variants={itemVariants}
                className="flex flex-col h-full"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${module.color} to-transparent flex items-center justify-center mb-3`}>
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-white font-semibold mb-1">{module.title}</h3>
                <p className="text-gray-400 text-sm">{module.description}</p>
              </motion.div>
            </GlassCard>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
