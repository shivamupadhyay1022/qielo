// ============================================================================
// HRMS TypeScript Types - Complete Type Definitions
// ============================================================================

// ============================================================================
// 1. CORE HR - Employee & Organization
// ============================================================================

export interface Employee {
  id: string;
  
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  avatarUrl: string;
  
  // Employment Details
  employeeCode: string;
  position: string;
  jobLevel: string;
  departmentId: string;
  locationId: string;
  employmentType: 'full-time' | 'part-time' | 'contract' | 'intern';
  employmentStatus: 'active' | 'inactive' | 'on-leave' | 'terminated';
  hireDate: string;
  probationEndDate: string;
  terminationDate?: string;
  terminationReason?: string;
  
  // Compensation
  salary: SalaryInfo;
  
  // Reporting
  managerId: string;
  directReports: string[];
  
  // Roles & Permissions
  isHR: boolean;
  isHRAdmin: boolean;
  isSuperAdmin: boolean;
  
  // Metadata
  createdAt: number;
  updatedAt: number;
  createdBy: string;
}

export interface SalaryInfo {
  currency: string;
  amount: number;
  payFrequency: 'monthly' | 'biweekly' | 'weekly';
  payGrade: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
  headId: string;
  parentId: string | null;
  costCenter: string;
  locationIds: string[];
  employeeCount: number;
  createdAt: number;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  timezone: string;
  isActive: boolean;
  geoFence?: GeoFence;
}

export interface GeoFence {
  lat: number;
  lng: number;
  radiusMeters: number;
}

export interface OrgNode {
  employeeId: string;
  employee?: Employee;
  children: OrgNode[];
}

export interface OrgChart {
  version: string;
  rootNode: OrgNode;
  lastUpdated: number;
}

// ============================================================================
// 2. TALENT ACQUISITION - Recruitment & ATS
// ============================================================================

export interface Requisition {
  id: string;
  requisitionCode: string;
  title: string;
  departmentId: string;
  locationId: string;
  employmentType: string;
  jobLevel: string;
  
  // Requirements
  requiredSkills: string[];
  preferredSkills: string[];
  minExperience: number;
  maxExperience: number;
  qualifications: string[];
  
  // Compensation
  salaryRange: SalaryRange;
  
  // Workflow
  hiringManagerId: string;
  interviewPanel: string[];
  approvalChain: ApprovalStep[];
  
  // Status
  status: RequisitionStatus;
  createdAt: number;
  targetStartDate: string;
  
  // Metadata
  requestedBy: string;
  approvedBy?: string;
  approvedAt?: number;
}

export type RequisitionStatus = 
  | 'draft' 
  | 'pending-approval' 
  | 'approved' 
  | 'rejected' 
  | 'filled' 
  | 'closed';

export interface SalaryRange {
  min: number;
  max: number;
  currency: string;
  isConfidential: boolean;
}

export interface ApprovalStep {
  order: number;
  approverId: string;
  status: 'pending' | 'approved' | 'rejected';
  comments?: string;
  actedAt?: number;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  
  // Professional
  currentCompany?: string;
  currentPosition?: string;
  experienceYears: number;
  skills: string[];
  
  // Application
  requisitionId: string;
  source: CandidateSource;
  sourceDetail: string;
  resumeUrl: string;
  
  // Pipeline
  stage: CandidateStage;
  stageHistory: StageChange[];
  
  // Scores
  aiMatchScore?: number;
  interviewScores: InterviewScore[];
  overallRating: number;
  
  // Communication
  lastContactedAt?: number;
  nextAction?: string;
  nextActionDate?: string;
  
  createdAt: number;
  updatedAt: number;
}

export type CandidateSource = 
  | 'linkedin' 
  | 'referral' 
  | 'job-board' 
  | 'career-site' 
  | 'agency';

export type CandidateStage = 
  | 'sourcing' 
  | 'screening' 
  | 'interview' 
  | 'offer' 
  | 'hired' 
  | 'rejected';

export interface StageChange {
  from: CandidateStage;
  to: CandidateStage;
  changedBy: string;
  changedAt: number;
  notes?: string;
}

export interface InterviewScore {
  round: number;
  interviewerId: string;
  scheduledAt: number;
  completedAt?: number;
  ratings: {
    technical: number;
    communication: number;
    cultureFit: number;
    problemSolving: number;
  };
  notes: string;
  recommendation: InterviewRecommendation;
}

export type InterviewRecommendation = 
  | 'strong-hire' 
  | 'hire' 
  | 'neutral' 
  | 'no-hire' 
  | 'strong-no-hire';

// ============================================================================
// 3. ONBOARDING & OFFBOARDING
// ============================================================================

export interface Onboarding {
  id: string;
  employeeId: string;
  requisitionId: string;
  
  // Timeline
  startDate: string;
  expectedCompletionDate: string;
  actualCompletionDate?: string;
  
  // Tasks
  tasks: OnboardingTask[];
  completionPercentage: number;
  
  // Status
  status: OnboardingStatus;
  
  // Assets
  assignedAssets: AssetAssignment[];
  
  // Documents
  documentsCollected: string[];
  pendingDocuments: string[];
  
  createdAt: number;
  updatedAt: number;
}

export type OnboardingStatus = 
  | 'pre-boarding' 
  | 'in-progress' 
  | 'completed' 
  | 'cancelled';

export interface OnboardingTask {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  assignedTo: string;
  dueDate: string;
  completedAt?: number;
  completedBy?: string;
  isRequired: boolean;
  dependsOn?: string[];
}

export type TaskCategory = 'hr' | 'it' | 'manager' | 'finance' | 'compliance';

export interface AssetAssignment {
  assetId: string;
  assetName: string;
  assetType: string;
  serialNumber: string;
  assignedAt: number;
  assignedBy: string;
  returnDueDate?: string;
  returnedAt?: number;
}

export interface Offboarding {
  id: string;
  employeeId: string;
  
  // Timeline
  resignationDate: string;
  lastWorkingDate: string;
  noticePeriodDays: number;
  
  // Tasks
  tasks: OffboardingTask[];
  
  // Assets
  assetsToReturn: AssetReturn[];
  
  // Knowledge Transfer
  ktAssignee: string;
  ktStatus: 'pending' | 'in-progress' | 'completed';
  ktDocuments: string[];
  
  // Settlement
  finalSettlementAmount?: number;
  settlementStatus: 'pending' | 'processed';
  
  // Exit
  exitInterviewCompleted: boolean;
  exitInterviewNotes?: string;
  
  status: OffboardingStatus;
  createdAt: number;
}

export type OffboardingStatus = 'initiated' | 'in-progress' | 'completed';

export interface OffboardingTask {
  id: string;
  title: string;
  category: TaskCategory;
  assignedTo: string;
  dueDate: string;
  completedAt?: number;
  isRequired: boolean;
}

export interface AssetReturn {
  assetId: string;
  assetName: string;
  condition: 'good' | 'damaged' | 'missing';
  returnedAt?: number;
  notes?: string;
}

// ============================================================================
// 4. TIME, ATTENDANCE & WORKFORCE
// ============================================================================

export interface AttendanceRecord {
  employeeId: string;
  date: string;
  
  // Sessions
  sessions: WorkSession[];
  
  // Calculations
  totalWorkMinutes: number;
  totalBreakMinutes: number;
  
  // Status
  status: AttendanceStatus;
  
  // Location
  locationSource: LocationSource;
  geoLocation?: GeoLocation;
  isWithinGeofence: boolean;
  
  // Metadata
  notes?: string;
  approvedBy?: string;
  approvedAt?: number;
}

export type AttendanceStatus = 
  | 'present' 
  | 'absent' 
  | 'on-leave' 
  | 'wfh' 
  | 'half-day' 
  | 'late';

export type LocationSource = 'biometric' | 'gps' | 'manual' | 'web';

export interface GeoLocation {
  lat: number;
  lng: number;
  accuracy: number;
}

export interface WorkSession {
  id: string;
  clockInAt: number;
  clockInLocation?: GeoLocation;
  clockOutAt?: number;
  clockOutLocation?: GeoLocation;
  breaks: Break[];
}

export interface Break {
  id: string;
  breakType: 'lunch' | 'short' | 'tea';
  startedAt: number;
  endedAt?: number;
  durationMinutes: number;
}

export interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  breakDurationMinutes: number;
  
  // Configuration
  gracePeriodMinutes: number;
  isNightShift: boolean;
  applicableDepartments: string[];
  applicableLocations: string[];
  
  // Roster
  assignedEmployees: string[];
  rotationPattern?: 'fixed' | 'weekly' | 'biweekly' | 'monthly';
  
  createdAt: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveType: LeaveType;
  
  // Duration
  startDate: string;
  endDate: string;
  durationDays: number;
  isHalfDay: boolean;
  halfDayType?: 'first' | 'second';
  
  // Reason
  reason: string;
  attachments?: string[];
  
  // Workflow
  status: LeaveStatus;
  approverId?: string;
  approvedAt?: number;
  approvalNotes?: string;
  
  // Balance impact
  balanceBefore: number;
  balanceAfter: number;
  
  createdAt: number;
  updatedAt: number;
}

export type LeaveType = 
  | 'annual' 
  | 'sick' 
  | 'personal' 
  | 'maternity' 
  | 'paternity' 
  | 'bereavement' 
  | 'unpaid';

export type LeaveStatus = 
  | 'pending' 
  | 'approved' 
  | 'rejected' 
  | 'cancelled';

export interface LeaveBalance {
  employeeId: string;
  year: number;
  balances: {
    [key in LeaveType]: {
      total: number;
      used: number;
      remaining: number;
    }
  };
}

// ============================================================================
// 5. PAYROLL & COMPENSATION
// ============================================================================

export interface PayrollRun {
  id: string;
  payPeriod: PayPeriod;
  
  // Summary
  totalEmployees: number;
  totalGrossAmount: number;
  totalDeductions: number;
  totalNetAmount: number;
  
  // Status
  status: PayrollStatus;
  processedBy: string;
  processedAt: number;
  approvedBy?: string;
  approvedAt?: number;
  
  // Employee payslips
  payslips: string[];
  
  // Disbursement
  disbursementDate?: string;
  disbursementMethod: 'bank-transfer' | 'cheque' | 'cash';
  
  createdAt: number;
}

export interface PayPeriod {
  month: number;
  year: number;
  startDate: string;
  endDate: string;
}

export type PayrollStatus = 
  | 'draft' 
  | 'processing' 
  | 'pending-approval' 
  | 'approved' 
  | 'disbursed' 
  | 'closed';

export interface Payslip {
  id: string;
  payrollRunId: string;
  employeeId: string;
  
  // Earnings
  earnings: Earnings;
  
  // Deductions
  deductions: Deductions;
  
  // Summary
  grossSalary: number;
  netSalary: number;
  
  // Attendance impact
  daysWorked: number;
  daysInMonth: number;
  lopDays: number;
  
  // YTD
  yearToDate: YearToDate;
  
  // Metadata
  generatedAt: number;
  generatedBy: string;
  status: 'draft' | 'final' | 'disbursed';
}

export interface Earnings {
  basicSalary: number;
  houseRentAllowance: number;
  conveyanceAllowance: number;
  medicalAllowance: number;
  specialAllowance: number;
  otherAllowances: Record<string, number>;
  totalEarnings: number;
}

export interface Deductions {
  providentFund: number;
  professionalTax: number;
  incomeTax: number;
  insurance: number;
  loanRepayments: number;
  otherDeductions: Record<string, number>;
  totalDeductions: number;
}

export interface YearToDate {
  grossEarnings: number;
  totalTax: number;
  pfContribution: number;
}

export interface SalaryStructure {
  id: string;
  name: string;
  description: string;
  effectiveFrom: string;
  effectiveTo?: string;
  
  // Components
  components: SalaryComponent[];
  
  // Applicability
  applicableJobLevels: string[];
  applicableDepartments: string[];
  applicableLocations: string[];
  
  isActive: boolean;
  createdAt: number;
}

export interface SalaryComponent {
  id: string;
  name: string;
  type: 'earning' | 'deduction';
  category: 'fixed' | 'variable' | 'statutory';
  calculationType: 'percentage' | 'fixed' | 'formula';
  calculationValue: number;
  calculationBase?: string;
  isTaxable: boolean;
  isPfApplicable: boolean;
  displayOrder: number;
}

// ============================================================================
// 6. PERFORMANCE MANAGEMENT
// ============================================================================

export interface PerformanceCycle {
  id: string;
  name: string;
  type: 'annual' | 'quarterly' | 'half-yearly';
  
  // Timeline
  goalSettingStart: string;
  goalSettingEnd: string;
  selfReviewStart: string;
  selfReviewEnd: string;
  managerReviewStart: string;
  managerReviewEnd: string;
  calibrationStart: string;
  calibrationEnd: string;
  feedbackReleaseDate: string;
  
  // Status
  status: CycleStatus;
  
  // Configuration
  ratingScale: RatingScale;
  competencies: Competency[];
  
  createdAt: number;
}

export type CycleStatus = 
  | 'planning' 
  | 'goal-setting' 
  | 'self-review' 
  | 'manager-review' 
  | 'calibration' 
  | 'completed';

export interface RatingScale {
  levels: RatingLevel[];
}

export interface RatingLevel {
  level: number;
  label: string;
  description: string;
}

export interface Competency {
  id: string;
  name: string;
  description: string;
  weightage: number;
}

export interface PerformanceReview {
  id: string;
  cycleId: string;
  employeeId: string;
  managerId: string;
  
  // Goals
  goals: PerformanceGoal[];
  goalsWeightage: number;
  
  // Competencies
  competencies: CompetencyRating[];
  competenciesWeightage: number;
  
  // 360° Feedback
  feedbackProviders: string[];
  feedbackResponses: FeedbackResponse[];
  
  // Ratings
  selfRating?: number;
  managerRating?: number;
  calibratedRating?: number;
  finalRating?: number;
  
  // Positioning
  performanceLevel: 'low' | 'medium' | 'high';
  potentialLevel: 'low' | 'medium' | 'high';
  nineBoxPosition: [number, number];
  
  // Status
  status: ReviewStatus;
  
  // Development
  strengths: string[];
  developmentAreas: string[];
  trainingRecommendations: string[];
  
  // PIP
  requiresPip: boolean;
  pipDetails?: PipDetails;
  
  createdAt: number;
  updatedAt: number;
}

export type ReviewStatus = 
  | 'goal-setting' 
  | 'self-review' 
  | 'manager-review' 
  | 'calibrated' 
  | 'finalized';

export interface PerformanceGoal {
  id: string;
  title: string;
  description: string;
  type: 'okr' | 'kpi' | 'development';
  weightage: number;
  
  // Target
  targetValue: number;
  actualValue?: number;
  unit: string;
  
  // Progress
  progressPercentage: number;
  milestones: Milestone[];
  
  // Alignment
  alignedToOrgObjective?: string;
  
  // Ratings
  selfRating?: number;
  managerRating?: number;
  comments?: string;
}

export interface Milestone {
  id: string;
  title: string;
  dueDate: string;
  completedAt?: number;
  status: 'pending' | 'completed';
}

export interface CompetencyRating {
  competencyId: string;
  selfRating?: number;
  managerRating?: number;
  comments?: string;
}

export interface FeedbackResponse {
  providerId: string;
  relationship: 'peer' | 'subordinate' | 'manager' | 'cross-functional';
  submittedAt: number;
  strengths: string[];
  improvements: string[];
  overallFeedback: string;
}

export interface PipDetails {
  objectives: string[];
  duration: number;
  checkinFrequency: 'weekly' | 'biweekly';
  startDate: string;
  endDate: string;
}

// ============================================================================
// 7. LEARNING & DEVELOPMENT
// ============================================================================

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  
  // Content
  content: CourseContent[];
  durationMinutes: number;
  format: CourseFormat;
  
  // Configuration
  level: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  isMandatory: boolean;
  
  // Skills
  skillsCovered: string[];
  
  // Meta
  instructorId?: string;
  thumbnailUrl: string;
  resources: Resource[];
  
  // Stats
  enrollmentCount: number;
  completionCount: number;
  averageRating: number;
  
  isActive: boolean;
  createdAt: number;
}

export type CourseFormat = 'video' | 'document' | 'interactive' | 'live';

export interface CourseContent {
  id: string;
  title: string;
  type: 'video' | 'document' | 'quiz' | 'assignment';
  durationMinutes?: number;
  contentUrl?: string;
  order: number;
}

export interface Resource {
  id: string;
  name: string;
  type: string;
  url: string;
}

export interface Enrollment {
  id: string;
  courseId: string;
  employeeId: string;
  
  // Progress
  status: EnrollmentStatus;
  progressPercentage: number;
  currentContentId?: string;
  completedContentIds: string[];
  
  // Timeline
  enrolledAt: number;
  startedAt?: number;
  completedAt?: number;
  dueDate?: string;
  
  // Assessment
  assessmentScore?: number;
  passed: boolean;
  
  // Certificate
  certificateUrl?: string;
  issuedAt?: number;
}

export type EnrollmentStatus = 
  | 'enrolled' 
  | 'in-progress' 
  | 'completed' 
  | 'dropped';

export interface SkillsMatrix {
  employeeId: string;
  lastUpdated: number;
  skills: SkillEntry[];
}

export interface SkillEntry {
  skillId: string;
  skillName: string;
  category: string;
  currentLevel: number;
  targetLevel: number;
  verifiedLevel?: number;
  verifiedBy?: string;
  verifiedAt?: number;
  
  // Evidence
  certifications: string[];
  coursesCompleted: string[];
  projectsApplied: string[];
  
  // Gaps
  gap: number;
  recommendedCourses: string[];
}

// ============================================================================
// 8. SUCCESSION PLANNING
// ============================================================================

export interface SuccessionPosition {
  id: string;
  positionId: string;
  incumbentId: string;
  
  // Risk Analysis
  riskOfLoss: 'low' | 'medium' | 'high' | 'critical';
  riskFactors: string[];
  flightRiskScore: number;
  
  // Candidates
  candidates: SuccessionCandidate[];
  
  // Timeline
  expectedVacancyDate?: string;
  criticality: 'critical' | 'important' | 'standard';
  
  updatedAt: number;
}

export interface SuccessionCandidate {
  employeeId: string;
  readinessLevel: ReadinessLevel;
  readinessScore: number;
  
  // Assessment
  performanceRating: number;
  potentialRating: number;
  keyStrengths: string[];
  developmentNeeds: string[];
  
  // Development
  developmentPlanId?: string;
  retentionRisk: 'low' | 'medium' | 'high';
  
  addedAt: number;
  addedBy: string;
}

export type ReadinessLevel = 
  | 'ready-now' 
  | 'ready-1yr' 
  | 'ready-2yr' 
  | 'ready-3yr';

export interface TalentPool {
  id: string;
  name: string;
  description: string;
  criteria: TalentCriteria;
  members: TalentPoolMember[];
  createdAt: number;
}

export interface TalentCriteria {
  jobLevels: string[];
  departments: string[];
  minPerformanceRating: number;
  minPotentialRating: number;
  highPotentialOnly: boolean;
}

export interface TalentPoolMember {
  employeeId: string;
  addedAt: number;
  addedBy: string;
  notes?: string;
}

// ============================================================================
// 9. EMPLOYEE ENGAGEMENT
// ============================================================================

export interface Survey {
  id: string;
  title: string;
  description: string;
  type: SurveyType;
  
  // Questions
  questions: SurveyQuestion[];
  
  // Targeting
  targetAudience: TargetAudience;
  
  // Schedule
  isAnonymous: boolean;
  startDate: string;
  endDate: string;
  isRecurring: boolean;
  recurrencePattern?: 'weekly' | 'monthly' | 'quarterly';
  
  // Status
  status: SurveyStatus;
  
  createdAt: number;
}

export type SurveyType = 
  | 'pulse' 
  | 'engagement' 
  | 'onboarding' 
  | 'exit' 
  | 'custom';

export type SurveyStatus = 'draft' | 'active' | 'paused' | 'closed';

export interface SurveyQuestion {
  id: string;
  type: QuestionType;
  question: string;
  isRequired: boolean;
  options?: string[];
  scale?: { min: number; max: number; labels: string[] };
}

export type QuestionType = 
  | 'enps' 
  | 'rating' 
  | 'multiple-choice' 
  | 'single-choice' 
  | 'text' 
  | 'matrix';

export interface TargetAudience {
  departments?: string[];
  jobLevels?: string[];
  locations?: string[];
  tenureMonths?: { min?: number; max?: number };
}

export interface SurveyResponse {
  id: string;
  surveyId: string;
  respondentId?: string;
  
  answers: Answer[];
  
  // eNPS Calculation
  enpsScore?: number;
  enpsCategory?: 'promoter' | 'passive' | 'detractor';
  
  submittedAt: number;
  completionTimeMinutes: number;
}

export interface Answer {
  questionId: string;
  answer: string | number | string[];
}

export interface Recognition {
  id: string;
  senderId: string;
  recipientId: string;
  
  // Content
  category: RecognitionCategory;
  message: string;
  points: number;
  
  // Visibility
  isPublic: boolean;
  
  // Reactions
  reactions: Reaction[];
  
  createdAt: number;
}

export type RecognitionCategory = 
  | 'teamwork' 
  | 'innovation' 
  | 'leadership' 
  | 'customer-focus' 
  | 'excellence';

export interface Reaction {
  userId: string;
  type: 'like' | 'celebrate' | 'support' | 'love';
  createdAt: number;
}

// ============================================================================
// 10. HR ANALYTICS
// ============================================================================

export interface AnalyticsSnapshot {
  id: string;
  date: string;
  
  // Headcount
  headcount: HeadcountMetrics;
  
  // Movement
  newHires: number;
  terminations: number;
  transfers: number;
  promotions: number;
  
  // Attrition
  attritionRate: number;
  voluntaryAttrition: number;
  involuntaryAttrition: number;
  
  // Recruitment
  timeToFill: number;
  timeToHire: number;
  costPerHire: number;
  offerAcceptanceRate: number;
  
  // Performance
  performanceDistribution: Record<string, number>;
  highPotentialCount: number;
  
  // Engagement
  enpsScore: number;
  surveyParticipationRate: number;
  
  generatedAt: number;
}

export interface HeadcountMetrics {
  total: number;
  byDepartment: Record<string, number>;
  byLocation: Record<string, number>;
  byJobLevel: Record<string, number>;
  byEmploymentType: Record<string, number>;
}

export interface Prediction {
  id: string;
  type: PredictionType;
  modelVersion: string;
  predictions: PredictionItem[];
  generatedAt: number;
  validUntil: number;
}

export type PredictionType = 'attrition' | 'hiring-demand' | 'skill-gap';

export interface PredictionItem {
  entityId: string;
  entityType: 'employee' | 'department' | 'role';
  probability: number;
  confidence: number;
  factors: PredictionFactor[];
  recommendedActions?: string[];
}

export interface PredictionFactor {
  name: string;
  weight: number;
}

// ============================================================================
// AUDIT & COMPLIANCE
// ============================================================================

export interface AuditLog {
  id: string;
  timestamp: number;
  actorId: string;
  actorRole: string;
  
  action: AuditAction;
  resourceType: ResourceType;
  resourceId: string;
  
  changes?: FieldChange[];
  
  ipAddress: string;
  userAgent: string;
}

export type AuditAction = 
  | 'create' 
  | 'update' 
  | 'delete' 
  | 'view' 
  | 'export' 
  | 'approve';

export type ResourceType = 
  | 'employee' 
  | 'payroll' 
  | 'performance' 
  | 'recruitment' 
  | 'config';

export interface FieldChange {
  field: string;
  oldValue: unknown;
  newValue: unknown;
}

// ============================================================================
// UI COMPONENT PROPS
// ============================================================================

export interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: {
    direction: 'up' | 'down';
    value: string;
    isPositive: boolean;
  };
  icon: string;
  color: 'amber' | 'cyan' | 'green' | 'red' | 'purple';
}

export interface DataTableColumn<T> {
  key: keyof T | string;
  title: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  render?: (row: T) => React.ReactNode;
}

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp: number;
  status: 'completed' | 'current' | 'pending';
  icon?: string;
  color?: string;
}
