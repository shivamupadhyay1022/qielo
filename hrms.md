# HRMS (Human Resource Management System) - Expanded Specifications

## Overview
Enterprise-grade HRMS module for SolCielo Innovacion with 10 core pillars, featuring a Cyber-Organic UI design and Firebase-powered backend infrastructure.

---

# 1️⃣ Core HR (System of Record)

**Purpose:** Centralized employee master data and organizational governance.

## UI Specifications

### Employee Master Database View
```tsx
// Page: /hrms/employees
// Layout: Split-pane (Master-Detail pattern)

Left Panel (40%):
- Search bar with debounced input (glassmorphic)
- Filter chips: Department, Status, Location
- Employee list with virtual scrolling
- Each row: Avatar | Name | Position | Status Badge

Right Panel (60%):
- Employee profile header (cover image + avatar)
- Tab navigation: Overview | Documents | Timeline | Settings
- Quick actions: Edit, Export, Archive
```

### Visual Design
- **Background:** Obsidian (`#020617`) with cyan radial mesh
- **Cards:** `bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10`
- **Status Badges:**
  - Active: `bg-green-500/20 text-green-400 border-green-500/30`
  - Inactive: `bg-red-500/20 text-red-400 border-red-500/30`
  - On-leave: `bg-amber-500/20 text-amber-400 border-amber-500/30`
- **Avatar Group:** Stack with hover expand, `ring-2 ring-[#020617]`

### Motion Specifications
- List items stagger in with `staggerChildren: 0.03`
- Employee card hover: `scale: 1.02` with neon amber glow
- Tab switching: Shared layout ID for sliding indicator
- Profile image: `whileHover={{ scale: 1.05 }}` with spotlight effect

## Backend Schema (Firebase RTDB)

```typescript
// Path: /hrms/employees/{employeeId}
interface Employee {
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
  salary: {
    currency: string;
    amount: number;
    payFrequency: 'monthly' | 'biweekly' | 'weekly';
    payGrade: string;
  };
  
  // Reporting
  managerId: string;
  directReports: string[];
  
  // Metadata
  createdAt: number;
  updatedAt: number;
  createdBy: string;
}

// Path: /hrms/departments/{departmentId}
interface Department {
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

// Path: /hrms/org-chart/{version}
interface OrgChart {
  version: string;
  rootNode: OrgNode;
  lastUpdated: number;
}

interface OrgNode {
  employeeId: string;
  children: OrgNode[];
}
```

## Security Rules

```javascript
{
  "rules": {
    "hrms": {
      "employees": {
        ".indexOn": ["departmentId", "managerId", "employmentStatus"],
        "$employeeId": {
          ".read": "auth != null && (
            root.child('hrms/employees/' + $employeeId + '/managerId').val() === auth.uid ||
            root.child('hrms/employees/' + auth.uid + '/isHR').val() === true ||
            $employeeId === auth.uid
          )",
          ".write": "auth != null && (
            root.child('hrms/employees/' + auth.uid + '/isHRAdmin').val() === true ||
            root.child('hrms/employees/' + auth.uid + '/isSuperAdmin').val() === true
          )"
        }
      },
      "departments": {
        ".read": "auth != null",
        ".write": "auth != null && root.child('hrms/employees/' + auth.uid + '/isHRAdmin').val() === true"
      }
    }
  }
}
```

## API Endpoints (Firebase Functions)

```typescript
// POST /api/hrms/employees
// Create new employee with onboarding workflow trigger

// GET /api/hrms/employees/:id/profile
// Fetch complete employee profile with relationships

// PUT /api/hrms/employees/:id
// Update employee (triggers audit log)

// POST /api/hrms/employees/:id/transfers
// Handle department/position transfers

// GET /api/hrms/org-chart
// Generate real-time org hierarchy
```

---

# 2️⃣ Talent Acquisition (ATS)

**Purpose:** End-to-end recruitment management.

## UI Specifications

### Recruitment Pipeline Board
```tsx
// Page: /hrms/recruitment
// Layout: Kanban-style pipeline with drag-drop

Columns:
1. Sourcing (cyan accent)
2. Screening (blue accent)
3. Interview (amber accent)
4. Offer (purple accent)
5. Hired (green accent)
6. Rejected (red accent)

Card Design:
- Glassmorphic card with candidate photo
- Name | Position | Source
- Score badge (AI match %)
- Quick actions: Schedule, Rate, Move
```

### Requisition Form
```tsx
// Component: RequisitionCreateModal
// Multi-step wizard with progress indicator

Step 1: Position Details
- Job title with auto-suggest
- Department selector (tree dropdown)
- Employment type & level

Step 2: Requirements
- Skills input with tag creation
- Experience range slider
- Qualification checkboxes
- Salary range (confidential toggle)

Step 3: Workflow
- Hiring manager assignment
- Interview panel selection
- Approval chain configuration
```

## Backend Schema

```typescript
// Path: /hrms/requisitions/{reqId}
interface Requisition {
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
  salaryRange: {
    min: number;
    max: number;
    currency: string;
    isConfidential: boolean;
  };
  
  // Workflow
  hiringManagerId: string;
  interviewPanel: string[];
  approvalChain: ApprovalStep[];
  
  // Status
  status: 'draft' | 'pending-approval' | 'approved' | 'rejected' | 'filled' | 'closed';
  createdAt: number;
  targetStartDate: string;
  
  // Metadata
  requestedBy: string;
  approvedBy?: string;
  approvedAt?: number;
}

// Path: /hrms/candidates/{candidateId}
interface Candidate {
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
  source: 'linkedin' | 'referral' | 'job-board' | 'career-site' | 'agency';
  sourceDetail: string;
  resumeUrl: string;
  
  // Pipeline
  stage: 'sourcing' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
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

interface InterviewScore {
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
  recommendation: 'strong-hire' | 'hire' | 'neutral' | 'no-hire' | 'strong-no-hire';
}
```

---

# 3️⃣ Onboarding & Offboarding

**Purpose:** Streamlined employee lifecycle transitions.

## UI Specifications

### Onboarding Dashboard
```tsx
// Page: /hrms/onboarding
// Layout: Timeline with progress visualization

Header:
- New hire count (this week/month)
- Average completion time
- Upcoming start dates

Timeline View:
- Horizontal stepper: Pre-board → Day 1 → Week 1 → Month 1 → Complete
- Each hire as a card with completion percentage ring
- Color coding: On-track (green) | At-risk (amber) | Overdue (red)

Task Assignment:
- Grouped by: IT | HR | Manager | Finance
- Each task: Checkbox | Assignee | Due date | Status
```

## Backend Schema

```typescript
// Path: /hrms/onboarding/{onboardingId}
interface Onboarding {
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
  status: 'pre-boarding' | 'in-progress' | 'completed' | 'cancelled';
  
  // Assets
  assignedAssets: AssetAssignment[];
  
  // Documents
  documentsCollected: string[];
  pendingDocuments: string[];
  
  createdAt: number;
  updatedAt: number;
}

interface OnboardingTask {
  id: string;
  title: string;
  description: string;
  category: 'hr' | 'it' | 'manager' | 'finance' | 'compliance';
  assignedTo: string;
  dueDate: string;
  completedAt?: number;
  completedBy?: string;
  isRequired: boolean;
  dependsOn?: string[];
}

// Path: /hrms/offboarding/{offboardingId}
interface Offboarding {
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
  
  status: 'initiated' | 'in-progress' | 'completed';
  createdAt: number;
}
```

---

# 4️⃣ Time, Attendance & Workforce Management

**Purpose:** Track attendance, manage shifts, and optimize workforce.

## UI Specifications

### Attendance Dashboard
```tsx
// Page: /hrms/attendance
// Layout: Calendar grid with heatmap

Header:
- Today's attendance summary: Present | WFH | On-leave | Absent
- Quick actions: Mark attendance | Request leave | View roster

Calendar View:
- Monthly grid with color-coded days
- Green: Present | Blue: WFH | Yellow: Half-day | Red: Absent | Purple: Leave
- Click day to see team status

Shift Roster:
- Weekly view with employee rows
- Shift blocks with color coding
- Drag to swap shifts
- Conflict highlighting
```

### Clock-in Widget
```tsx
// Component: ClockInCard (Mobile-first)

Visual Design:
- Large circular button with pulse animation
- Current time display (digital)
- Location status: GPS indicator
- Today's stats: Clocked in at | Break duration | Current session

States:
- Ready: Gray ring, "Tap to Clock In"
- Active: Green pulsing ring, timer running
- On-break: Amber ring, break timer
```

## Backend Schema

```typescript
// Path: /hrms/attendance/{employeeId}/{date}
interface AttendanceRecord {
  employeeId: string;
  date: string;
  
  // Sessions
  sessions: WorkSession[];
  
  // Calculations
  totalWorkMinutes: number;
  totalBreakMinutes: number;
  
  // Status
  status: 'present' | 'absent' | 'on-leave' | 'wfh' | 'half-day' | 'late';
  
  // Location
  locationSource: 'biometric' | 'gps' | 'manual' | 'web';
  geoLocation?: {
    lat: number;
    lng: number;
    accuracy: number;
  };
  isWithinGeofence: boolean;
  
  // Metadata
  notes?: string;
  approvedBy?: string;
  approvedAt?: number;
}

interface WorkSession {
  id: string;
  clockInAt: number;
  clockInLocation?: GeoPoint;
  clockOutAt?: number;
  clockOutLocation?: GeoPoint;
  breaks: Break[];
}

interface Break {
  id: string;
  breakType: 'lunch' | 'short' | 'tea';
  startedAt: number;
  endedAt?: number;
  durationMinutes: number;
}

// Path: /hrms/shifts/{shiftId}
interface Shift {
  id: string;
  name: string;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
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

// Path: /hrms/leave-requests/{requestId}
interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveType: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity' | 'bereavement' | 'unpaid';
  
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
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  approverId?: string;
  approvedAt?: number;
  approvalNotes?: string;
  
  // Balance impact
  balanceBefore: number;
  balanceAfter: number;
  
  createdAt: number;
  updatedAt: number;
}
```

---

# 5️⃣ Payroll & Compensation Management

**Purpose:** Accurate, compliant payroll processing.

## UI Specifications

### Payroll Dashboard
```tsx
// Page: /hrms/payroll
// Layout: Data table with action menu

Summary Cards:
- Total Payroll Amount (current month)
- Employees Processed
- Pending Approvals
- Discrepancies Flagged

Payroll Table:
- Employee | Basic | Allowances | Deductions | Net Pay | Status | Actions
- Expandable row: Detailed breakdown
- Bulk actions: Approve, Regenerate, Export

Payslip Viewer:
- Glassmorphic modal with payslip preview
- Download PDF | Email | Print
- Historical payslips dropdown
```

### Salary Structure Configurator
```tsx
// Component: SalaryStructureBuilder
// Visual component builder

Structure Blocks:
- Basic Salary (base)
- Fixed Allowances (HRA, Transport, etc.)
- Variable Components (Bonus, Incentives)
- Deductions (Tax, Insurance, PF)
- Net Pay calculation preview

Validation:
- Real-time CTC calculation
- Compliance warnings (min wage, tax slabs)
```

## Backend Schema

```typescript
// Path: /hrms/payroll-runs/{payrollRunId}
interface PayrollRun {
  id: string;
  payPeriod: {
    month: number;
    year: number;
    startDate: string;
    endDate: string;
  };
  
  // Summary
  totalEmployees: number;
  totalGrossAmount: number;
  totalDeductions: number;
  totalNetAmount: number;
  
  // Status
  status: 'draft' | 'processing' | 'pending-approval' | 'approved' | 'disbursed' | 'closed';
  processedBy: string;
  processedAt: number;
  approvedBy?: string;
  approvedAt?: number;
  
  // Employee payslips
  payslips: string[]; // references to payslip IDs
  
  // Disbursement
  disbursementDate?: string;
  disbursementMethod: 'bank-transfer' | 'cheque' | 'cash';
  
  createdAt: number;
}

// Path: /hrms/payslips/{payslipId}
interface Payslip {
  id: string;
  payrollRunId: string;
  employeeId: string;
  
  // Earnings
  earnings: {
    basicSalary: number;
    houseRentAllowance: number;
    conveyanceAllowance: number;
    medicalAllowance: number;
    specialAllowance: number;
    otherAllowances: Record<string, number>;
    totalEarnings: number;
  };
  
  // Deductions
  deductions: {
    providentFund: number;
    professionalTax: number;
    incomeTax: number;
    insurance: number;
    loanRepayments: number;
    otherDeductions: Record<string, number>;
    totalDeductions: number;
  };
  
  // Summary
  grossSalary: number;
  netSalary: number;
  
  // Attendance impact
  daysWorked: number;
  daysInMonth: number;
  lopDays: number;
  
  // YTD
  yearToDate: {
    grossEarnings: number;
    totalTax: number;
    pfContribution: number;
  };
  
  // Metadata
  generatedAt: number;
  generatedBy: string;
  status: 'draft' | 'final' | 'disbursed';
}

// Path: /hrms/salary-structures/{structureId}
interface SalaryStructure {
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

interface SalaryComponent {
  id: string;
  name: string;
  type: 'earning' | 'deduction';
  category: 'fixed' | 'variable' | 'statutory';
  calculationType: 'percentage' | 'fixed' | 'formula';
  calculationValue: number;
  calculationBase?: string; // e.g., 'basic' for percentage of basic
  isTaxable: boolean;
  isPfApplicable: boolean;
  displayOrder: number;
}
```

---

# 6️⃣ Performance Management

**Purpose:** Drive employee growth through structured feedback.

## UI Specifications

### Performance Dashboard
```tsx
// Page: /hrms/performance
// Layout: Dashboard with 9-box grid

Header:
- Current cycle: Q1 2025 (Progress: 65%)
- Quick stats: Goals set | Reviews completed | PIPs active

9-Box Grid:
- X-axis: Performance (Low to High)
- Y-axis: Potential (Low to High)
- Employee dots positioned by rating
- Color-coded zones with count badges
- Click dot to view employee profile

Goals Section:
- My Goals: Progress bars with milestones
- Team Goals: Collapsible list
- Org OKRs: Tree view alignment
```

### Performance Review Form
```tsx
// Component: PerformanceReviewWizard
// Multi-section form

Sections:
1. Goal Achievement (OKRs)
   - Each goal with slider (0-100%)
   - Self-assessment text area
   - Manager assessment

2. Competency Rating
   - Grid of competencies
   - 5-point scale with descriptions
   - Evidence/examples input

3. 360° Feedback Summary
   - Collapsible feedback from peers
   - Anonymous indicator

4. Overall Rating
   - Calculated recommendation
   - Manager override with justification

5. Development Plan
   - Training recommendations
   - Career path suggestions
```

## Backend Schema

```typescript
// Path: /hrms/performance-cycles/{cycleId}
interface PerformanceCycle {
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
  status: 'planning' | 'goal-setting' | 'self-review' | 'manager-review' | 'calibration' | 'completed';
  
  // Configuration
  ratingScale: RatingScale;
  competencies: Competency[];
  
  createdAt: number;
}

interface RatingScale {
  levels: {
    level: number;
    label: string;
    description: string;
  }[];
}

// Path: /hrms/performance-reviews/{reviewId}
interface PerformanceReview {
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
  nineBoxPosition: [number, number]; // [performance, potential]
  
  // Status
  status: 'goal-setting' | 'self-review' | 'manager-review' | 'calibrated' | 'finalized';
  
  // Development
  strengths: string[];
  developmentAreas: string[];
  trainingRecommendations: string[];
  
  // PIP
  requiresPip: boolean;
  pipDetails?: {
    objectives: string[];
    duration: number;
    checkinFrequency: 'weekly' | 'biweekly';
  };
  
  createdAt: number;
  updatedAt: number;
}

interface PerformanceGoal {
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
```

---

# 7️⃣ Learning & Development (LMS)

**Purpose:** Enable continuous employee growth.

## UI Specifications

### Learning Dashboard
```tsx
// Page: /hrms/learning
// Layout: Card grid with progress tracking

My Learning Section:
- In-progress courses (horizontal scroll)
- Each card: Course image | Title | Progress bar | Due date
- Overdue indicator (red pulse)

Course Catalog:
- Filter sidebar: Category | Level | Duration | Format
- Grid of course cards
- Hover: Preview overlay with quick enroll

Skills Matrix:
- Radar chart visualization
- Current vs Target skills
- Gap analysis with recommended courses
```

### Course Player
```tsx
// Page: /hrms/learning/course/:id
// Layout: Split view

Left (70%):
- Video player with chapters
- Interactive elements overlay
- Navigation: Previous | Next | Complete

Right (30%):
- Course outline (collapsible)
- Progress indicator
- Resources download
- Discussion/comments
```

## Backend Schema

```typescript
// Path: /hrms/courses/{courseId}
interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  
  // Content
  content: CourseContent[];
  durationMinutes: number;
  format: 'video' | 'document' | 'interactive' | 'live';
  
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

// Path: /hrms/enrollments/{enrollmentId}
interface Enrollment {
  id: string;
  courseId: string;
  employeeId: string;
  
  // Progress
  status: 'enrolled' | 'in-progress' | 'completed' | 'dropped';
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

// Path: /hrms/skills-matrix/{employeeId}
interface SkillsMatrix {
  employeeId: string;
  lastUpdated: number;
  
  skills: {
    skillId: string;
    skillName: string;
    category: string;
    currentLevel: number; // 1-5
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
  }[];
}
```

---

# 8️⃣ Succession Planning & Talent Management

**Purpose:** Build leadership pipeline and reduce flight risk.

## UI Specifications

### Succession Pipeline View
```tsx
// Page: /hrms/succession
// Layout: Org-tree with risk indicators

Visual Design:
- Org chart with position nodes
- Each node: Position | Incumbent | Readiness meter
- Risk colors: Green (stable) | Yellow (watch) | Red (critical)
- Hover: Candidate list with readiness%

Talent Pool:
- Horizontal section below org chart
- Filterable by: Readiness | Potential | Performance
- Drag candidates to positions
```

## Backend Schema

```typescript
// Path: /hrms/succession-positions/{positionId}
interface SuccessionPosition {
  id: string;
  positionId: string;
  incumbentId: string;
  
  // Risk Analysis
  riskOfLoss: 'low' | 'medium' | 'high' | 'critical';
  riskFactors: string[];
  flightRiskScore: number; // 0-100
  
  // Candidates
  candidates: SuccessionCandidate[];
  
  // Timeline
  expectedVacancyDate?: string;
  criticality: 'critical' | 'important' | 'standard';
  
  updatedAt: number;
}

interface SuccessionCandidate {
  employeeId: string;
  readinessLevel: 'ready-now' | 'ready-1yr' | 'ready-2yr' | 'ready-3yr';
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

// Path: /hrms/talent-pools/{poolId}
interface TalentPool {
  id: string;
  name: string;
  description: string;
  criteria: {
    jobLevels: string[];
    departments: string[];
    minPerformanceRating: number;
    minPotentialRating: number;
    highPotentialOnly: boolean;
  };
  
  members: {
    employeeId: string;
    addedAt: number;
    addedBy: string;
    notes?: string;
  }[];
  
  createdAt: number;
}
```

---

# 9️⃣ Employee Engagement & Experience

**Purpose:** Measure and improve workplace satisfaction.

## UI Specifications

### Engagement Dashboard
```tsx
// Page: /hrms/engagement
// Layout: Analytics dashboard with pulse

Header:
- eNPS score (large display with trend)
- Participation rate gauge
- Sentiment distribution chart

Pulse Surveys:
- Active surveys list
- Response progress rings
- Quick action: Send reminder

Recognition Wall:
- Feed of peer recognitions
- Kudos cards with reactions
- Leaderboard: Top givers | Top receivers
```

### Survey Builder
```tsx
// Component: SurveyBuilder
// Drag-drop interface

Question Types:
- eNPS (0-10 scale)
- Rating (1-5 stars)
- Multiple choice
- Text response
- Matrix/grid

Settings:
- Anonymity toggle
- Recurring schedule
- Target audience selector
```

## Backend Schema

```typescript
// Path: /hrms/surveys/{surveyId}
interface Survey {
  id: string;
  title: string;
  description: string;
  type: 'pulse' | 'engagement' | 'onboarding' | 'exit' | 'custom';
  
  // Questions
  questions: SurveyQuestion[];
  
  // Targeting
  targetAudience: {
    departments?: string[];
    jobLevels?: string[];
    locations?: string[];
    tenureMonths?: { min?: number; max?: number };
  };
  
  // Schedule
  isAnonymous: boolean;
  startDate: string;
  endDate: string;
  isRecurring: boolean;
  recurrencePattern?: 'weekly' | 'monthly' | 'quarterly';
  
  // Status
  status: 'draft' | 'active' | 'paused' | 'closed';
  
  createdAt: number;
}

// Path: /hrms/survey-responses/{responseId}
interface SurveyResponse {
  id: string;
  surveyId: string;
  respondentId?: string; // null if anonymous
  
  answers: {
    questionId: string;
    answer: string | number | string[];
  }[];
  
  // eNPS Calculation
  enpsScore?: number; // 0-10
  enpsCategory?: 'promoter' | 'passive' | 'detractor';
  
  submittedAt: number;
  completionTimeMinutes: number;
}

// Path: /hrms/recognitions/{recognitionId}
interface Recognition {
  id: string;
  senderId: string;
  recipientId: string;
  
  // Content
  category: 'teamwork' | 'innovation' | 'leadership' | 'customer-focus' | 'excellence';
  message: string;
  points: number;
  
  // Visibility
  isPublic: boolean;
  
  // Reactions
  reactions: {
    userId: string;
    type: 'like' | 'celebrate' | 'support' | 'love';
    createdAt: number;
  }[];
  
  createdAt: number;
}
```

---

# 🔟 HR Analytics & People Intelligence

**Purpose:** Data-driven workforce decisions.

## UI Specifications

### Analytics Dashboard
```tsx
// Page: /hrms/analytics
// Layout: Grid of metric cards and charts

Header Metrics:
- Headcount (with trend)
- Attrition Rate (with prediction)
- Time to Hire (average)
- Cost per Hire

Chart Section:
- Headcount trends (line chart)
- Department distribution (donut chart)
- Age/Tenure distribution (histogram)
- Salary spread (box plot)

Predictive Insights:
- Attrition risk list (top 10)
- Hiring forecast cards
- Skills gap heatmap
```

### Custom Report Builder
```tsx
// Component: ReportBuilder
// Query builder interface

Dimensions:
- Employee attributes (dropdown)
- Time periods (date range)
- Metrics selector (checkboxes)

Visualization:
- Chart type selector
- Preview panel
- Export options
```

## Backend Schema

```typescript
// Path: /hrms/analytics-snapshots/{snapshotId}
interface AnalyticsSnapshot {
  id: string;
  date: string;
  
  // Headcount
  headcount: {
    total: number;
    byDepartment: Record<string, number>;
    byLocation: Record<string, number>;
    byJobLevel: Record<string, number>;
    byEmploymentType: Record<string, number>;
  };
  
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

// Path: /hrms/predictions/{predictionId}
interface Prediction {
  id: string;
  type: 'attrition' | 'hiring-demand' | 'skill-gap';
  modelVersion: string;
  
  // Prediction data
  predictions: {
    entityId: string;
    entityType: 'employee' | 'department' | 'role';
    probability: number;
    confidence: number;
    factors: {
      name: string;
      weight: number;
    }[];
    recommendedActions?: string[];
  }[];
  
  generatedAt: number;
  validUntil: number;
}
```

---

# 📱 Mobile-First Component Library

## Core Components

### GlassCard
```tsx
// Glassmorphic container
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  spotlight?: boolean;
  gradient?: 'amber' | 'cyan' | 'none';
}

// Usage: <GlassCard hover spotlight gradient="amber">...</GlassCard>
```

### NeonButton
```tsx
// Primary action button with glow
interface NeonButtonProps {
  variant: 'sol' | 'cielo' | 'outline';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick: () => void;
  loading?: boolean;
}

// Effects: hover:scale-105, active:scale-95, drop-shadow glow
```

### DataTable
```tsx
// Responsive data table
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (row: T) => void;
  selectable?: boolean;
  actions?: TableAction<T>[];
  pagination?: boolean;
}
```

### MetricCard
```tsx
// KPI display card
interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: {
    direction: 'up' | 'down';
    value: string;
    isPositive: boolean;
  };
  icon: LucideIcon;
  color: 'amber' | 'cyan' | 'green' | 'red' | 'purple';
}
```

### Timeline
```tsx
// Vertical/horizontal timeline
interface TimelineProps {
  items: TimelineItem[];
  orientation: 'vertical' | 'horizontal';
  currentStep?: number;
}
```

### AvatarStack
```tsx
// Overlapping avatar group
interface AvatarStackProps {
  users: { id: string; name: string; avatar?: string }[];
  max?: number;
  size?: 'sm' | 'md' | 'lg';
}
```

---

# 🔐 Security & Compliance

## RBAC Permissions Matrix

| Feature | Employee | Manager | HR | HR Admin | Super Admin |
|---------|----------|---------|-----|----------|-------------|
| View Own Profile | ✅ | ✅ | ✅ | ✅ | ✅ |
| Edit Own Profile | ✅ | ✅ | ✅ | ✅ | ✅ |
| View Team | ❌ | ✅ | ✅ | ✅ | ✅ |
| View All Employees | ❌ | ❌ | ✅ | ✅ | ✅ |
| Manage Employees | ❌ | ❌ | ❌ | ✅ | ✅ |
| Run Payroll | ❌ | ❌ | ❌ | ✅ | ✅ |
| Approve Payroll | ❌ | ❌ | ❌ | ❌ | ✅ |
| Configure System | ❌ | ❌ | ❌ | ❌ | ✅ |

## Audit Logging

```typescript
// Path: /hrms/audit-logs/{logId}
interface AuditLog {
  id: string;
  timestamp: number;
  actorId: string;
  actorRole: string;
  
  action: 'create' | 'update' | 'delete' | 'view' | 'export' | 'approve';
  resourceType: 'employee' | 'payroll' | 'performance' | 'recruitment' | 'config';
  resourceId: string;
  
  changes?: {
    field: string;
    oldValue: unknown;
    newValue: unknown;
  }[];
  
  ipAddress: string;
  userAgent: string;
}
```

## GDPR Compliance

- **Data Retention:** Auto-delete ex-employee data after 7 years
- **Right to Erasure:** `/api/hrms/gdpr/erase-request`
- **Data Export:** `/api/hrms/gdpr/export-data`
- **Consent Management:** Track consent for data processing
- **Anonymization:** Option to anonymize rather than delete

---

# 🔄 Integrations

## External Services

### Biometric Devices
```typescript
// Webhook: /webhooks/biometric/attendance
interface BiometricWebhookPayload {
  deviceId: string;
  employeeCode: string;
  timestamp: number;
  type: 'check-in' | 'check-out';
  locationId: string;
}
```

### Job Boards
- LinkedIn Jobs API
- Indeed Publisher API
- Naukri API (India)
- Glassdoor API

### Background Verification
- First Advantage
- HireRight
- SpringVerify

### Payroll Partners
- ADP
- Paychex
- RazorpayX (India)
- Wise (International)

### Calendar
- Google Calendar API
- Microsoft Graph API

---

# 📊 Firebase Indexes

```json
{
  "rules": {
    "hrms": {
      "employees": {
        ".indexOn": ["departmentId", "managerId", "employmentStatus", "hireDate"]
      },
      "attendance": {
        ".indexOn": ["employeeId", "date", "status"]
      },
      "leave-requests": {
        ".indexOn": ["employeeId", "status", "startDate"]
      },
      "payroll-runs": {
        ".indexOn": ["payPeriod/month", "payPeriod/year", "status"]
      },
      "candidates": {
        ".indexOn": ["requisitionId", "stage", "aiMatchScore"]
      },
      "performance-reviews": {
        ".indexOn": ["cycleId", "employeeId", "status"]
      }
    }
  }
}
```

---

# 🚀 Implementation Phases

## Phase 1: Core HR (MVP)
- Employee master database
- Basic org chart
- Document management
- Self-service portal

## Phase 2: Operations
- Attendance tracking
- Leave management
- Basic payroll
- Recruitment (simple)

## Phase 3: Growth
- Performance management
- Learning management
- Advanced analytics
- Mobile app

## Phase 4: Optimization
- AI-powered features
- Predictive analytics
- Succession planning
- Advanced integrations
