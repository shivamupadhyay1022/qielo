import { motion } from 'framer-motion';

type StatusType = 
  | 'active' | 'inactive' | 'on-leave' | 'terminated'
  | 'pending' | 'approved' | 'rejected' | 'draft'
  | 'present' | 'absent' | 'wfh' | 'late'
  | 'in-progress' | 'completed' | 'cancelled'
  | 'open' | 'closed' | 'filled'
  | 'high' | 'medium' | 'low' | 'critical'
  | 'ready-now' | 'ready-1yr' | 'ready-2yr' | 'ready-3yr'
  | 'promoter' | 'passive' | 'detractor';

interface StatusBadgeProps {
  status: StatusType;
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
}

const statusConfig: Record<StatusType, { bg: string; text: string; border: string; label: string }> = {
  // Employment status
  active: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', label: 'Active' },
  inactive: { bg: 'bg-gray-500/20', text: 'text-gray-400', border: 'border-gray-500/30', label: 'Inactive' },
  'on-leave': { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30', label: 'On Leave' },
  terminated: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', label: 'Terminated' },
  
  // Workflow status
  pending: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30', label: 'Pending' },
  approved: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', label: 'Approved' },
  rejected: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', label: 'Rejected' },
  draft: { bg: 'bg-gray-500/20', text: 'text-gray-400', border: 'border-gray-500/30', label: 'Draft' },
  
  // Attendance status
  present: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', label: 'Present' },
  absent: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', label: 'Absent' },
  wfh: { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30', label: 'WFH' },
  late: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30', label: 'Late' },
  
  // Progress status
  'in-progress': { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30', label: 'In Progress' },
  completed: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', label: 'Completed' },
  cancelled: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', label: 'Cancelled' },
  
  // Requisition status
  open: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', label: 'Open' },
  closed: { bg: 'bg-gray-500/20', text: 'text-gray-400', border: 'border-gray-500/30', label: 'Closed' },
  filled: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30', label: 'Filled' },
  
  // Priority/Risk levels
  high: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', label: 'High' },
  medium: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30', label: 'Medium' },
  low: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', label: 'Low' },
  critical: { bg: 'bg-red-500/30', text: 'text-red-400', border: 'border-red-500/50', label: 'Critical' },
  
  // Readiness levels
  'ready-now': { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', label: 'Ready Now' },
  'ready-1yr': { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30', label: 'Ready 1yr' },
  'ready-2yr': { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30', label: 'Ready 2yr' },
  'ready-3yr': { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30', label: 'Ready 3yr' },
  
  // eNPS categories
  promoter: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', label: 'Promoter' },
  passive: { bg: 'bg-gray-500/20', text: 'text-gray-400', border: 'border-gray-500/30', label: 'Passive' },
  detractor: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', label: 'Detractor' },
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

export function StatusBadge({ status, size = 'md', pulse = false }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.draft;
  
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full border
        ${config.bg} ${config.text} ${config.border}
        ${sizeClasses[size]}
        ${pulse ? 'animate-pulse' : ''}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.bg.replace('/20', '')}`} />
      {config.label}
    </motion.span>
  );
}
