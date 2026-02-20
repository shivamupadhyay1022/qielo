import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Briefcase, Users2, User } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import type { NavigationTab } from '../types';

const navItems = [
  { id: 'dashboard' as NavigationTab, icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'hrms' as NavigationTab, icon: Users, label: 'HRMS' },
  { id: 'ppm' as NavigationTab, icon: Briefcase, label: 'PPM' },
  { id: 'crm' as NavigationTab, icon: Users2, label: 'CRM' },
  { id: 'profile' as NavigationTab, icon: User, label: 'Profile' },
];

export function BottomNav() {
  const { activeTab, setActiveTab } = useNavigation();

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-xl border-t border-white/10 safe-area-inset-bottom"
    >
      <div className="flex justify-around items-center py-3 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-cyan-500/20 rounded-2xl"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <motion.div
                animate={{
                  color: isActive ? '#F59E0B' : '#9CA3AF',
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <Icon size={24} strokeWidth={2} />
              </motion.div>
              <motion.span
                animate={{
                  color: isActive ? '#F59E0B' : '#9CA3AF',
                }}
                className="text-xs mt-1 font-medium"
              >
                {item.label}
              </motion.span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
