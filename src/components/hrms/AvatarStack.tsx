import { motion } from 'framer-motion';
import { User } from 'lucide-react';

interface UserInfo {
  id: string;
  name: string;
  avatar?: string;
}

interface AvatarStackProps {
  users: UserInfo[];
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showNames?: boolean;
}

const sizeClasses = {
  sm: { container: 'w-6 h-6', text: 'text-xs', ring: 'ring-1' },
  md: { container: 'w-8 h-8', text: 'text-sm', ring: 'ring-2' },
  lg: { container: 'w-10 h-10', text: 'text-base', ring: 'ring-2' },
};

export function AvatarStack({ users, max = 4, size = 'md', showNames = false }: AvatarStackProps) {
  const displayUsers = users.slice(0, max);
  const remainingCount = users.length - max;
  const sizeClass = sizeClasses[size];

  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {displayUsers.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.1, zIndex: 10 }}
            className={`
              relative rounded-full overflow-hidden
              ${sizeClass.container}
              ${sizeClass.ring} ring-[#020617]
              bg-gradient-to-br from-gray-700 to-gray-900
              cursor-pointer
            `}
            title={user.name}
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <User className="w-1/2 h-1/2 text-gray-400" />
              </div>
            )}
          </motion.div>
        ))}
        
        {remainingCount > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`
              ${sizeClass.container}
              ${sizeClass.ring} ring-[#020617]
              rounded-full bg-gradient-to-br from-amber-500/30 to-cyan-500/30
              flex items-center justify-center
              text-xs font-medium text-white
            `}
          >
            +{remainingCount}
          </motion.div>
        )}
      </div>
      
      {showNames && users.length > 0 && (
        <span className="ml-3 text-sm text-gray-400">
          {users.length === 1 
            ? users[0].name 
            : `${users.length} people`
          }
        </span>
      )}
    </div>
  );
}
