import { motion } from 'framer-motion';
import { Check, Clock, Circle } from 'lucide-react';
import type { TimelineItem } from '../../types/hrms';

interface TimelineProps {
  items: TimelineItem[];
  orientation?: 'vertical' | 'horizontal';
}

const statusIcons = {
  completed: Check,
  current: Clock,
  pending: Circle,
};

const statusColors = {
  completed: 'bg-green-500 border-green-500 text-white',
  current: 'bg-amber-500 border-amber-500 text-white animate-pulse',
  pending: 'bg-transparent border-gray-600 text-gray-600',
};

const connectorColors = {
  completed: 'bg-green-500',
  current: 'bg-gradient-to-r from-green-500 to-gray-700',
  pending: 'bg-gray-700',
};

export function Timeline({ items, orientation = 'vertical' }: TimelineProps) {
  if (orientation === 'horizontal') {
    return (
      <div className="flex items-start justify-between">
        {items.map((item, index) => {
          const Icon = statusIcons[item.status];
          const isLast = index === items.length - 1;
          
          return (
            <div key={item.id} className="flex-1 flex flex-col items-center">
              {/* Step indicator */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    w-10 h-10 rounded-full border-2 flex items-center justify-center z-10
                    ${statusColors[item.status]}
                  `}
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
                
                {/* Connector */}
                {!isLast && (
                  <div className={`
                    absolute top-1/2 left-10 w-[calc(100%+2rem)] h-0.5 -translate-y-1/2
                    ${connectorColors[items[index + 1]?.status === 'completed' ? 'completed' : 'pending']}
                  `} />
                )}
              </div>
              
              {/* Content */}
              <div className="mt-3 text-center max-w-[120px]">
                <p className="text-sm font-medium text-white">{item.title}</p>
                {item.description && (
                  <p className="text-xs text-gray-400 mt-1">{item.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {items.map((item, index) => {
        const Icon = statusIcons[item.status];
        const isLast = index === items.length - 1;
        
        return (
          <div key={item.id} className="flex gap-4">
            {/* Step indicator and connector */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`
                  w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0
                  ${statusColors[item.status]}
                `}
              >
                <Icon className="w-5 h-5" />
              </motion.div>
              
              {!isLast && (
                <div className={`
                  w-0.5 flex-1 min-h-[3rem] my-2
                  ${item.status === 'completed' ? 'bg-green-500' : 'bg-gray-700'}
                `} />
              )}
            </div>
            
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.05 }}
              className="pb-6"
            >
              <p className="text-sm font-medium text-white">{item.title}</p>
              {item.description && (
                <p className="text-sm text-gray-400 mt-1">{item.description}</p>
              )}
              {item.timestamp && (
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(item.timestamp).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              )}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
