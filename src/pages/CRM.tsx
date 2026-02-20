import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Users, DollarSign, TrendingUp, Building2, Star } from 'lucide-react';

const metrics = [
  { label: 'Total Clients', value: '156', icon: Users, color: 'text-cyan-400' },
  { label: 'MRR', value: '$48.5K', icon: DollarSign, color: 'text-green-400' },
  { label: 'Growth', value: '+23%', icon: TrendingUp, color: 'text-amber-400' },
  { label: 'Avg Health', value: '4.8/5', icon: Star, color: 'text-purple-400' },
];

const recentClients = [
  { name: 'TechCorp Inc', status: 'active', health: 5, mrr: '$12,000' },
  { name: 'InnovateLabs', status: 'active', health: 4, mrr: '$8,500' },
  { name: 'DataFlow', status: 'at-risk', health: 3, mrr: '$5,200' },
];

export function CRM() {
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
        <h1 className="text-3xl font-bold text-white mb-1">CRM</h1>
        <p className="text-gray-400">Customer Relationship Management</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-4 mb-6"
      >
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <GlassCard key={metric.label} className="p-4">
              <Icon className={`${metric.color} mb-2`} size={24} />
              <span className="text-2xl font-bold text-white">{metric.value}</span>
              <span className="text-sm text-gray-400">{metric.label}</span>
            </GlassCard>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Clients</h2>
          <div className="space-y-4">
            {recentClients.map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-white/5 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                    <Building2 className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{client.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      client.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {client.status}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-amber-400 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < client.health ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-400">{client.mrr}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
