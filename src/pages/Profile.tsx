import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Settings, Bell, Shield, LogOut, Mail, Phone, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Profile() {
  const { user, signOut } = useAuth();

  const settingsItems = [
    { icon: Settings, label: 'Settings', color: 'text-gray-400' },
    { icon: Bell, label: 'Notifications', color: 'text-cyan-400' },
    { icon: Shield, label: 'Privacy & Security', color: 'text-green-400' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 pt-4 pb-24"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-white mb-1">Profile</h1>
        <p className="text-gray-400">Account & preferences</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <GlassCard className="p-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-500 to-cyan-500 mx-auto mb-4 flex items-center justify-center"
          >
            <span className="text-4xl font-bold text-white">
              {user?.displayName?.charAt(0) || user?.email?.charAt(0) || 'U'}
            </span>
          </motion.div>
          <h2 className="text-xl font-semibold text-white mb-1">
            {user?.displayName || 'User'}
          </h2>
          <p className="text-gray-400 mb-4">{user?.email}</p>
          <div className="flex justify-center gap-6 text-sm">
            <div className="text-center">
              <p className="text-white font-semibold">48</p>
              <p className="text-gray-400">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-white font-semibold">156</p>
              <p className="text-gray-400">Tasks</p>
            </div>
            <div className="text-center">
              <p className="text-white font-semibold">2.4y</p>
              <p className="text-gray-400">Tenure</p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <Mail className="text-cyan-400" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-white">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <Phone className="text-green-400" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Phone</p>
                <p className="text-white">+1 234 567 890</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <MapPin className="text-amber-400" size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="text-white">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-2">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="w-full flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <Icon className={item.color} size={20} />
                <span className="flex-1 text-left text-white">{item.label}</span>
              </motion.button>
            );
          })}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            onClick={signOut}
            className="w-full flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-colors text-red-400"
          >
            <LogOut size={20} />
            <span className="flex-1 text-left">Sign Out</span>
          </motion.button>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
