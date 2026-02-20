import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Kanban, Calendar, BarChart, Users, Clock, CheckCircle } from 'lucide-react';

const projects = [
  { id: 1, name: 'SaaS Platform', status: 'in-progress', progress: 75, priority: 'high', team: 8 },
  { id: 2, name: 'Mobile App', status: 'planning', progress: 25, priority: 'medium', team: 5 },
  { id: 3, name: 'Data Analytics', status: 'completed', progress: 100, priority: 'low', team: 3 },
  { id: 4, name: 'Security Audit', status: 'in-progress', progress: 60, priority: 'urgent', team: 4 },
];

type ViewType = 'kanban' | 'gantt' | 'list';

export function PPM() {
  const [viewType, setViewType] = useState<ViewType>('list');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'in-progress': return 'text-cyan-400';
      case 'planning': return 'text-amber-400';
      default: return 'text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-red-400';
      case 'high': return 'text-orange-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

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
        <h1 className="text-3xl font-bold text-white mb-1">PPM</h1>
        <p className="text-gray-400">Project & Portfolio Management</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3 mb-6 overflow-x-auto pb-2"
      >
        {[
          { id: 'list' as ViewType, icon: BarChart, label: 'List' },
          { id: 'kanban' as ViewType, icon: Kanban, label: 'Kanban' },
          { id: 'gantt' as ViewType, icon: Calendar, label: 'Timeline' },
        ].map((view) => {
          const Icon = view.icon;
          return (
            <motion.button
              key={view.id}
              onClick={() => setViewType(view.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-medium transition-all ${
                viewType === view.id
                  ? 'bg-gradient-to-r from-amber-500 to-cyan-500 text-white'
                  : 'bg-white/5 text-gray-400'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={18} />
              {view.label}
            </motion.button>
          );
        })}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={viewType}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          {projects.map((project, index) => (
            <GlassCard key={project.id} className="p-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">{project.name}</h3>
                    <div className="flex gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full bg-white/5 ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full bg-white/5 ${getPriorityColor(project.priority)}`}>
                        {project.priority}
                      </span>
                    </div>
                  </div>
                  {project.status === 'completed' && (
                    <CheckCircle className="text-green-400" size={24} />
                  )}
                </div>

                <div className="mb-3">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-amber-500 to-cyan-500 rounded-full"
                    />
                  </div>
                </div>

                <div className="flex gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{project.team} members</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>2 weeks left</span>
                  </div>
                </div>
              </motion.div>
            </GlassCard>
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
