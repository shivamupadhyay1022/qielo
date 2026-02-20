import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, UserPlus, Calendar, DollarSign, Award, BookOpen, 
  BarChart3, Briefcase, Heart, ArrowLeft, Clock, MapPin,
  FileText, TrendingUp, CheckCircle, AlertCircle,
  Plus, ChevronRight, Building2,
  GraduationCap, Zap, PieChart
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { 
  MetricCard, 
  StatusBadge, 
  AvatarStack, 
  ProgressRing,
  SearchFilter,
  DataTable,
  ModuleCard
} from '../components/hrms';
// Note: useAuth can be used for role-based access control when needed
import type { 
  Employee, 
  Department, 
  Requisition, 
  Candidate,
  PayrollRun,
  MetricCardProps
} from '../types/hrms';
import {
  employeeService,
  departmentService,
  requisitionService,
} from '../services/hrms';

type HRMSView = 'dashboard' | 'employees' | 'recruitment' | 'attendance' | 
                'payroll' | 'performance' | 'learning' | 'engagement' | 'analytics';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 },
  },
};

// ============================================================================
// HRMS Dashboard View
// ============================================================================

function HRMSDashboard({ onNavigate }: { onNavigate: (view: HRMSView) => void }) {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeHires: 0,
    attendanceRate: 0,
    pendingLeaves: 0,
    openPositions: 0,
    avgPerformance: 0,
  });
  const [recentHires, setRecentHires] = useState<Employee[]>([]);

  useEffect(() => {
    // Load dashboard data
    const unsubscribeEmployees = employeeService.subscribeToAll((employees) => {
      setStats((prev) => ({ ...prev, totalEmployees: employees.length }));
      setRecentHires(employees.slice(-3).reverse());
    });

    const unsubscribeRequisitions = requisitionService.subscribeByStatus('approved', (reqs) => {
      setStats((prev) => ({ ...prev, openPositions: reqs.length }));
    });

    return () => {
      unsubscribeEmployees();
      unsubscribeRequisitions();
    };
  }, []);

  const metrics: MetricCardProps[] = [
    { title: 'Total Employees', value: stats.totalEmployees, icon: 'users', color: 'cyan', trend: { direction: 'up', value: '12%', isPositive: true } },
    { title: 'Open Positions', value: stats.openPositions, icon: 'briefcase', color: 'amber' },
    { title: 'Attendance Rate', value: '94%', icon: 'clock', color: 'green', trend: { direction: 'up', value: '2%', isPositive: true } },
    { title: 'Avg Performance', value: '4.2/5', icon: 'award', color: 'purple' },
  ];

  const modules = [
    { id: 'employees', title: 'Core HR', description: 'Employee database & org chart', icon: Users, color: 'cyan', stats: { value: stats.totalEmployees, label: 'employees' } },
    { id: 'recruitment', title: 'Recruitment', description: 'ATS & hiring pipeline', icon: UserPlus, color: 'amber', stats: { value: stats.openPositions, label: 'open jobs' } },
    { id: 'attendance', title: 'Attendance', description: 'Time tracking & leaves', icon: Calendar, color: 'green', stats: { value: '94%', label: 'on time' } },
    { id: 'payroll', title: 'Payroll', description: 'Compensation & benefits', icon: DollarSign, color: 'purple', stats: { value: 'Feb', label: 'processed' } },
    { id: 'performance', title: 'Performance', description: 'OKRs & reviews', icon: Award, color: 'pink', stats: { value: 'Q1', label: 'in progress' } },
    { id: 'learning', title: 'Learning', description: 'LMS & training', icon: BookOpen, color: 'blue', stats: { value: '24', label: 'courses' } },
    { id: 'engagement', title: 'Engagement', description: 'Surveys & recognition', icon: Heart, color: 'red', stats: { value: '8.5', label: 'eNPS' } },
    { id: 'analytics', title: 'Analytics', description: 'People insights', icon: BarChart3, color: 'indigo', stats: { value: '12', label: 'reports' } },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-white mb-1">HRMS</h1>
        <p className="text-gray-400">Human Resource Management System</p>
      </motion.div>

      {/* Key Metrics */}
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {metrics.map((metric) => (
          <motion.div key={metric.title} variants={itemVariants}>
            <MetricCard {...metric} />
          </motion.div>
        ))}
      </motion.div>

      {/* Module Grid */}
      <motion.div variants={itemVariants}>
        <h2 className="text-lg font-semibold text-white mb-3">Modules</h2>
      </motion.div>
      
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {modules.map((module) => (
          <motion.div key={module.id} variants={itemVariants}>
            <ModuleCard
              {...module}
              onClick={() => onNavigate(module.id as HRMSView)}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Recent Hires */}
        <motion.div variants={itemVariants}>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Recent Hires</h3>
              <button 
                onClick={() => onNavigate('employees')}
                className="text-cyan-400 text-sm hover:underline"
              >
                View all
              </button>
            </div>
            <div className="space-y-3">
              {recentHires.map((hire, idx) => (
                <motion.div
                  key={hire.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center text-white font-medium">
                    {hire.firstName[0]}{hire.lastName[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{hire.firstName} {hire.lastName}</p>
                    <p className="text-sm text-gray-400">{hire.position}</p>
                  </div>
                  <StatusBadge status="active" size="sm" />
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <GlassCard className="p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Add Employee', icon: UserPlus, color: 'cyan' },
                { label: 'Post Job', icon: Briefcase, color: 'amber' },
                { label: 'Process Payroll', icon: DollarSign, color: 'green' },
                { label: 'Create Survey', icon: FileText, color: 'purple' },
                { label: 'Approve Leaves', icon: CheckCircle, color: 'blue' },
                { label: 'View Reports', icon: PieChart, color: 'pink' },
              ].map((action) => (
                <motion.button
                  key={action.label}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left"
                >
                  <div className={`w-10 h-10 rounded-xl bg-${action.color}-500/20 flex items-center justify-center`}>
                    <action.icon className={`w-5 h-5 text-${action.color}-400`} />
                  </div>
                  <span className="text-sm text-white font-medium">{action.label}</span>
                </motion.button>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}

// ============================================================================
// Employees View
// ============================================================================

function EmployeesView() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [_selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    const unsubscribe = employeeService.subscribeToAll((data) => {
      setEmployees(data);
    });

    const unsubscribeDepts = departmentService.subscribeToAll((data) => {
      setDepartments(data);
    });

    return () => {
      unsubscribe();
      unsubscribeDepts();
    };
  }, []);

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = 
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDept = !filters.department?.length || 
      filters.department.includes(emp.departmentId);
    
    const matchesStatus = !filters.status?.length || 
      filters.status.includes(emp.employmentStatus);
    
    return matchesSearch && matchesDept && matchesStatus;
  });

  const filterGroups = [
    {
      key: 'department',
      label: 'Department',
      options: departments.map((d) => ({ value: d.id, label: d.name })),
    },
    {
      key: 'status',
      label: 'Status',
      options: [
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' },
        { value: 'on-leave', label: 'On Leave' },
      ],
    },
  ];

  const columns = [
    {
      key: 'name',
      title: 'Employee',
      render: (row: Employee) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500/30 to-cyan-500/30 flex items-center justify-center text-white font-medium">
            {row.firstName[0]}{row.lastName[0]}
          </div>
          <div>
            <p className="text-white font-medium">{row.firstName} {row.lastName}</p>
            <p className="text-sm text-gray-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'position',
      title: 'Position',
      render: (row: Employee) => (
        <div>
          <p className="text-white">{row.position}</p>
          <p className="text-sm text-gray-400">
            {departments.find((d) => d.id === row.departmentId)?.name}
          </p>
        </div>
      ),
    },
    {
      key: 'employmentStatus',
      title: 'Status',
      render: (row: Employee) => <StatusBadge status={row.employmentStatus} size="sm" />,
    },
    {
      key: 'hireDate',
      title: 'Joined',
      render: (row: Employee) => (
        <span className="text-gray-400">
          {new Date(row.hireDate).toLocaleDateString()}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Employees</h1>
          <p className="text-gray-400">Manage your workforce</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          Add Employee
        </motion.button>
      </div>

      <SearchFilter
        placeholder="Search employees..."
        filterGroups={filterGroups}
        onSearch={setSearchQuery}
        onFilterChange={setFilters}
      />

      <DataTable
        data={filteredEmployees}
        columns={columns}
        keyExtractor={(row) => row.id}
        onRowClick={setSelectedEmployee}
        selectable
      />
    </div>
  );
}

// ============================================================================
// Recruitment View
// ============================================================================

function RecruitmentView() {
  const [requisitions, setRequisitions] = useState<Requisition[]>([]);
  const [_candidates, _setCandidates] = useState<Candidate[]>([]);
  const [activeTab, setActiveTab] = useState<'jobs' | 'candidates' | 'pipeline'>('jobs');

  useEffect(() => {
    const unsubscribe = requisitionService.subscribeByStatus('approved', (data) => {
      setRequisitions(data);
    });

    return () => unsubscribe();
  }, []);

  const pipelineStages = [
    { id: 'sourcing', title: 'Sourcing', color: 'cyan', count: 12 },
    { id: 'screening', title: 'Screening', color: 'blue', count: 8 },
    { id: 'interview', title: 'Interview', color: 'amber', count: 5 },
    { id: 'offer', title: 'Offer', color: 'purple', count: 3 },
    { id: 'hired', title: 'Hired', color: 'green', count: 2 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Recruitment</h1>
          <p className="text-gray-400">Manage hiring pipeline</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Requisition
        </motion.button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 rounded-2xl bg-white/5">
        {[
          { id: 'jobs', label: 'Job Openings', count: requisitions.length },
          { id: 'candidates', label: 'Candidates', count: 45 },
          { id: 'pipeline', label: 'Pipeline', count: null },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`
              flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${activeTab === tab.id
                ? 'bg-cyan-500 text-white'
                : 'text-gray-400 hover:text-white'
              }
            `}
          >
            {tab.label}
            {tab.count !== null && (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-white/20 text-xs">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Pipeline View */}
      {activeTab === 'pipeline' && (
        <div className="grid grid-cols-5 gap-4">
          {pipelineStages.map((stage) => (
            <GlassCard key={stage.id} className="p-4 min-h-[400px]">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-3 h-3 rounded-full bg-${stage.color}-500`} />
                <span className="text-sm font-medium text-white">{stage.title}</span>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-gray-400">
                  {stage.count}
                </span>
              </div>
              <div className="space-y-2">
                {Array.from({ length: Math.min(stage.count, 4) }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors"
                  >
                    <p className="text-white font-medium text-sm">Candidate {i + 1}</p>
                    <p className="text-xs text-gray-400">Software Engineer</p>
                    <div className="flex items-center gap-2 mt-2">
                      <ProgressRing progress={75 + i * 5} size={24} strokeWidth={3} color={stage.color as 'cyan'} showPercentage={false} />
                      <span className="text-xs text-gray-500">AI Match</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Jobs View */}
      {activeTab === 'jobs' && (
        <div className="grid gap-4">
          {requisitions.map((req, idx) => (
            <motion.div
              key={req.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <GlassCard className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{req.title}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-4 h-4" />
                        Engineering
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        Bangalore
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {req.employmentType}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <AvatarStack
                      users={[
                        { id: '1', name: 'Hiring Manager' },
                        { id: '2', name: 'Recruiter' },
                      ]}
                      size="sm"
                    />
                    <button className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  {req.requiredSkills.slice(0, 4).map((skill) => (
                    <span key={skill} className="px-2 py-1 rounded-full bg-white/5 text-xs text-gray-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Attendance View
// ============================================================================

function AttendanceView() {
  const [currentDate] = useState(new Date());
  const [attendanceStats] = useState({
    present: 142,
    wfh: 23,
    onLeave: 12,
    absent: 3,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Attendance</h1>
          <p className="text-gray-400">
            {currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-xl bg-white/5 text-white font-medium border border-white/10"
          >
            Export Report
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-medium"
          >
            Clock In
          </motion.button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Present', value: attendanceStats.present, color: 'green', icon: CheckCircle },
          { label: 'Work From Home', value: attendanceStats.wfh, color: 'cyan', icon: MapPin },
          { label: 'On Leave', value: attendanceStats.onLeave, color: 'amber', icon: Calendar },
          { label: 'Absent', value: attendanceStats.absent, color: 'red', icon: AlertCircle },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </div>
              <div className={`w-12 h-12 rounded-2xl bg-${stat.color}-500/20 flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Calendar View */}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">February 2025</h3>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white">
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-xs text-gray-500 py-2">
              {day}
            </div>
          ))}
          {Array.from({ length: 28 }).map((_, i) => {
            const day = i + 1;
            const isToday = day === currentDate.getDate();
            const status = day % 7 === 0 ? 'leave' : day % 5 === 0 ? 'wfh' : 'present';
            
            return (
              <motion.div
                key={day}
                whileHover={{ scale: 1.1 }}
                className={`
                  aspect-square rounded-xl flex items-center justify-center text-sm cursor-pointer
                  ${isToday 
                    ? 'bg-cyan-500 text-white font-bold' 
                    : status === 'present'
                      ? 'bg-green-500/20 text-green-400'
                      : status === 'wfh'
                        ? 'bg-cyan-500/20 text-cyan-400'
                        : status === 'leave'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-white/5 text-gray-400'
                  }
                `}
              >
                {day}
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// Payroll View
// ============================================================================

function PayrollView() {
  const [_payrollRuns, _setPayrollRuns] = useState<PayrollRun[]>([]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Payroll</h1>
          <p className="text-gray-400">Manage compensation & process payroll</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white font-medium flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Run Payroll
        </motion.button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Payroll', value: '$1.2M', change: '+5%', trend: 'up' },
          { label: 'Employees', value: '180', change: '+3', trend: 'up' },
          { label: 'Avg Salary', value: '$6,500', change: '+2%', trend: 'up' },
          { label: 'Tax Deductions', value: '$245K', change: '+4%', trend: 'up' },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-4">
            <p className="text-sm text-gray-400">{stat.label}</p>
            <div className="flex items-end gap-2 mt-1">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <span className={`text-xs ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                {stat.change}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Payroll History */}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Payroll History</h3>
          <button className="text-cyan-400 text-sm">View all</button>
        </div>
        <div className="space-y-3">
          {[
            { month: 'February 2025', status: 'processed', amount: '$1,245,000', employees: 180 },
            { month: 'January 2025', status: 'processed', amount: '$1,230,000', employees: 178 },
            { month: 'December 2024', status: 'processed', amount: '$1,280,000', employees: 176 },
          ].map((payroll, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-white font-medium">{payroll.month}</p>
                  <p className="text-sm text-gray-400">{payroll.employees} employees</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-medium">{payroll.amount}</p>
                <StatusBadge status="approved" size="sm" />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// Performance View
// ============================================================================

function PerformanceView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Performance</h1>
          <p className="text-gray-400">OKRs, reviews & 360° feedback</p>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-xl bg-white/5 text-white font-medium border border-white/10"
          >
            Review Cycle
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-pink-600 text-white font-medium"
          >
            Start Review
          </motion.button>
        </div>
      </div>

      {/* Active Cycle Card */}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Active Cycle</p>
            <h2 className="text-xl font-bold text-white">Q1 2025 Performance Review</h2>
            <p className="text-sm text-gray-400 mt-1">Jan 1 - Mar 31, 2025</p>
          </div>
          <ProgressRing progress={65} size={80} strokeWidth={8} color="pink" />
        </div>
        <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t border-white/10">
          {[
            { label: 'Goal Setting', completed: 180, total: 180, status: 'completed' },
            { label: 'Self Review', completed: 156, total: 180, status: 'in-progress' },
            { label: 'Manager Review', completed: 89, total: 180, status: 'in-progress' },
            { label: 'Calibration', completed: 0, total: 180, status: 'pending' },
          ].map((stage) => (
            <div key={stage.label}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">{stage.label}</span>
                <span className="text-white">{Math.round((stage.completed / stage.total) * 100)}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 mt-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(stage.completed / stage.total) * 100}%` }}
                  className={`h-full rounded-full ${
                    stage.status === 'completed' ? 'bg-green-500' :
                    stage.status === 'in-progress' ? 'bg-pink-500' : 'bg-gray-600'
                  }`}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">{stage.completed}/{stage.total}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 9-Box Grid */}
      <div className="grid lg:grid-cols-2 gap-4">
        <GlassCard className="p-4">
          <h3 className="text-lg font-semibold text-white mb-4">9-Box Talent Grid</h3>
          <div className="aspect-square relative">
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1">
              {Array.from({ length: 9 }).map((_, i) => {
                const row = Math.floor(i / 3);
                const col = i % 3;
                const potential = ['High', 'Medium', 'Low'][row];
                const performance = ['Low', 'Medium', 'High'][col];
                const count = Math.floor(Math.random() * 20) + 5;
                
                return (
                  <div
                    key={i}
                    className={`
                      rounded-xl flex flex-col items-center justify-center
                      ${row === 0 && col === 2 ? 'bg-green-500/30' :
                        row === 0 && col === 1 ? 'bg-green-500/20' :
                        row === 1 && col === 2 ? 'bg-cyan-500/20' :
                        row === 1 && col === 1 ? 'bg-white/10' :
                        'bg-white/5'
                      }
                    `}
                  >
                    <span className="text-2xl font-bold text-white">{count}</span>
                    <span className="text-xs text-gray-400">{potential} / {performance}</span>
                  </div>
                );
              })}
            </div>
            <div className="absolute -left-8 top-1/2 -rotate-90 text-xs text-gray-400 whitespace-nowrap">
              Potential →
            </div>
            <div className="absolute bottom-[-24px] left-1/2 -translate-x-1/2 text-xs text-gray-400">
              Performance →
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h3 className="text-lg font-semibold text-white mb-4">My Goals</h3>
          <div className="space-y-4">
            {[
              { title: 'Launch Q2 Product Feature', progress: 75, due: 'Mar 15' },
              { title: 'Reduce API Latency by 30%', progress: 45, due: 'Mar 31' },
              { title: 'Mentor 2 Junior Developers', progress: 90, due: 'Mar 31' },
            ].map((goal) => (
              <div key={goal.title}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-white">{goal.title}</span>
                  <span className="text-gray-400">{goal.due}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${goal.progress}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-cyan-500"
                    />
                  </div>
                  <span className="text-sm text-cyan-400">{goal.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ============================================================================
// Learning View
// ============================================================================

function LearningView() {
  const [activeTab, setActiveTab] = useState<'my-learning' | 'catalog' | 'skills'>('my-learning');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Learning</h1>
          <p className="text-gray-400">Courses, certifications & skills</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Course
        </motion.button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 rounded-2xl bg-white/5">
        {[
          { id: 'my-learning', label: 'My Learning', count: 3 },
          { id: 'catalog', label: 'Catalog', count: 48 },
          { id: 'skills', label: 'Skills Matrix', count: null },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`
              flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${activeTab === tab.id
                ? 'bg-blue-500 text-white'
                : 'text-gray-400 hover:text-white'
              }
            `}
          >
            {tab.label}
            {tab.count !== null && (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-white/20 text-xs">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* My Learning */}
      {activeTab === 'my-learning' && (
        <div className="grid gap-4">
          {[
            { title: 'Advanced React Patterns', progress: 75, due: 'Feb 28', category: 'Technical' },
            { title: 'Leadership Fundamentals', progress: 30, due: 'Mar 15', category: 'Management' },
            { title: 'Data Privacy Compliance', progress: 0, due: 'Mar 31', category: 'Compliance' },
          ].map((course) => (
            <GlassCard key={course.title} className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-white font-medium">{course.title}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-gray-400">
                      {course.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">Due: {course.due}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden max-w-[200px]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${course.progress}%` }}
                        className="h-full rounded-full bg-blue-500"
                      />
                    </div>
                    <span className="text-sm text-blue-400">{course.progress}%</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-xl bg-blue-500/20 text-blue-400 text-sm font-medium"
                >
                  {course.progress === 0 ? 'Start' : 'Continue'}
                </motion.button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Catalog */}
      {activeTab === 'catalog' && (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <GlassCard key={i} className="p-4">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 mb-4 flex items-center justify-center">
                <BookOpen className="w-10 h-10 text-blue-400" />
              </div>
              <h3 className="text-white font-medium">Course Title {i + 1}</h3>
              <p className="text-sm text-gray-400 mt-1">Intermediate • 4 hours</p>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span className="text-xs text-gray-400">{120 + i * 15}</span>
                </div>
                <span className="text-xs text-amber-400">★ {4.5 + i * 0.1}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Engagement View
// ============================================================================

function EngagementView() {
  const [eNPS] = useState(42);
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Engagement</h1>
          <p className="text-gray-400">Surveys, recognition & feedback</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-medium flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Send Recognition
        </motion.button>
      </div>

      {/* eNPS Card */}
      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard className="p-6 lg:col-span-1">
          <h3 className="text-lg font-semibold text-white mb-4">Employee NPS</h3>
          <div className="flex items-center justify-center">
            <div className="relative">
              <ProgressRing progress={(eNPS + 100) / 2} size={150} strokeWidth={12} color="green" showPercentage={false} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-white">{eNPS}</span>
                <span className="text-sm text-gray-400">Score</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-6 text-center">
            <div>
              <p className="text-lg font-bold text-green-400">68</p>
              <p className="text-xs text-gray-400">Promoters</p>
            </div>
            <div>
              <p className="text-lg font-bold text-gray-400">89</p>
              <p className="text-xs text-gray-400">Passives</p>
            </div>
            <div>
              <p className="text-lg font-bold text-red-400">23</p>
              <p className="text-xs text-gray-400">Detractors</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Recognition Wall</h3>
          <div className="space-y-4 max-h-[300px] overflow-y-auto">
            {[
              { from: 'Alex M.', to: 'Sarah L.', message: 'Outstanding work on the Q1 deliverables!', category: 'excellence', time: '2h ago' },
              { from: 'John D.', to: 'Team Alpha', message: 'Great collaboration on the product launch', category: 'teamwork', time: '4h ago' },
              { from: 'Emily R.', to: 'Mike T.', message: 'Innovative solution to the caching problem', category: 'innovation', time: '6h ago' },
              { from: 'David K.', to: 'Lisa P.', message: 'Exceptional leadership during the crisis', category: 'leadership', time: '1d ago' },
            ].map((rec, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-3 rounded-xl bg-white/5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500/30 to-pink-500/30 flex items-center justify-center text-white text-sm font-medium">
                    {rec.from[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white">
                      <span className="font-medium">{rec.from}</span> recognized{' '}
                      <span className="font-medium">{rec.to}</span>
                    </p>
                    <p className="text-sm text-gray-400 mt-1">{rec.message}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        rec.category === 'excellence' ? 'bg-amber-500/20 text-amber-400' :
                        rec.category === 'teamwork' ? 'bg-cyan-500/20 text-cyan-400' :
                        rec.category === 'innovation' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {rec.category}
                      </span>
                      <span className="text-xs text-gray-500">{rec.time}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Active Surveys */}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Active Surveys</h3>
          <button className="text-cyan-400 text-sm">Create Survey</button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { title: 'Weekly Pulse', responses: 156, total: 180, daysLeft: 2 },
            { title: 'Q1 Engagement', responses: 89, total: 180, daysLeft: 14 },
            { title: 'Benefits Feedback', responses: 45, total: 180, daysLeft: 7 },
          ].map((survey) => (
            <div key={survey.title} className="p-4 rounded-xl bg-white/5">
              <h4 className="text-white font-medium">{survey.title}</h4>
              <div className="flex items-center gap-2 mt-2">
                <ProgressRing 
                  progress={(survey.responses / survey.total) * 100} 
                  size={40} 
                  strokeWidth={4} 
                  color="cyan" 
                />
                <div>
                  <p className="text-sm text-white">{survey.responses}/{survey.total}</p>
                  <p className="text-xs text-gray-400">{survey.daysLeft} days left</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// Analytics View
// ============================================================================

function AnalyticsView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-gray-400">People insights & reports</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium flex items-center gap-2"
        >
          <FileText className="w-4 h-4" />
          Generate Report
        </motion.button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Headcount', value: '180', change: '+12%', trend: 'up', icon: Users },
          { label: 'Attrition Rate', value: '8.5%', change: '-2%', trend: 'up', icon: TrendingUp },
          { label: 'Time to Hire', value: '18 days', change: '-3 days', trend: 'up', icon: Clock },
          { label: 'Cost per Hire', value: '$4,200', change: '-5%', trend: 'up', icon: DollarSign },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <span className={`text-xs ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.change} vs last period
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-indigo-400" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-4">
        <GlassCard className="p-4">
          <h3 className="text-lg font-semibold text-white mb-4">Headcount Trends</h3>
          <div className="h-48 flex items-end justify-between gap-2">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, i) => {
              const height = 40 + i * 10 + Math.random() * 20;
              return (
                <div key={month} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-indigo-500 to-cyan-500"
                  />
                  <span className="text-xs text-gray-400">{month}</span>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h3 className="text-lg font-semibold text-white mb-4">Department Distribution</h3>
          <div className="space-y-3">
            {[
              { name: 'Engineering', count: 65, color: 'bg-cyan-500' },
              { name: 'Product', count: 25, color: 'bg-purple-500' },
              { name: 'Sales', count: 35, color: 'bg-amber-500' },
              { name: 'Marketing', count: 20, color: 'bg-pink-500' },
              { name: 'HR & Operations', count: 15, color: 'bg-green-500' },
              { name: 'Finance', count: 10, color: 'bg-blue-500' },
            ].map((dept) => (
              <div key={dept.name}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-400">{dept.name}</span>
                  <span className="text-white">{dept.count}</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(dept.count / 65) * 100}%` }}
                    className={`h-full rounded-full ${dept.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Predictive Insights */}
      <GlassCard className="p-4">
        <h3 className="text-lg font-semibold text-white mb-4">AI-Powered Insights</h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { 
              title: 'Attrition Risk', 
              description: '12 employees identified with high flight risk',
              action: 'View Details',
              color: 'red'
            },
            { 
              title: 'Hiring Forecast', 
              description: 'Q2 demand suggests +8 headcount needed in Engineering',
              action: 'Plan Hiring',
              color: 'amber'
            },
            { 
              title: 'Skills Gap', 
              description: 'AI/ML skills shortage affecting 3 projects',
              action: 'View Training',
              color: 'cyan'
            },
          ].map((insight) => (
            <div key={insight.title} className={`p-4 rounded-xl bg-${insight.color}-500/10 border border-${insight.color}-500/20`}>
              <div className={`w-10 h-10 rounded-xl bg-${insight.color}-500/20 flex items-center justify-center mb-3`}>
                <Zap className={`w-5 h-5 text-${insight.color}-400`} />
              </div>
              <h4 className="text-white font-medium">{insight.title}</h4>
              <p className="text-sm text-gray-400 mt-1">{insight.description}</p>
              <button className={`text-sm text-${insight.color}-400 mt-3 hover:underline`}>
                {insight.action}
              </button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ============================================================================
// Main HRMS Component
// ============================================================================

export function HRMS() {
  const [currentView, setCurrentView] = useState<HRMSView>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <HRMSDashboard onNavigate={setCurrentView} />;
      case 'employees':
        return <EmployeesView />;
      case 'recruitment':
        return <RecruitmentView />;
      case 'attendance':
        return <AttendanceView />;
      case 'payroll':
        return <PayrollView />;
      case 'performance':
        return <PerformanceView />;
      case 'learning':
        return <LearningView />;
      case 'engagement':
        return <EngagementView />;
      case 'analytics':
        return <AnalyticsView />;
      default:
        return <HRMSDashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="px-4 pt-4 pb-24 min-h-screen"
    >
      <AnimatePresence mode="wait">
        {currentView !== 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mb-4"
          >
            <button
              onClick={() => setCurrentView('dashboard')}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to HRMS
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
