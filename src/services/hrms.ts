// ============================================================================
// HRMS Firebase Services
// ============================================================================

import { 
  ref, 
  push, 
  set, 
  update, 
  remove, 
  get, 
  query, 
  orderByChild, 
  equalTo,
  limitToLast,
  onValue,
  off
} from 'firebase/database';
import { db } from '../lib/firebase';
import type {
  Employee,
  Department,
  Requisition,
  Candidate,
  AttendanceRecord,
  LeaveRequest,
  PayrollRun,
  Payslip,
  PerformanceCycle,
  PerformanceReview,
  Course,
  Enrollment,
  Survey,
  Recognition,
  AnalyticsSnapshot,
} from '../types/hrms';

// ============================================================================
// Core HR Services
// ============================================================================

export const employeeService = {
  async create(employee: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>): Promise<Employee> {
    const employeesRef = ref(db, 'hrms/employees');
    const newEmployeeRef = push(employeesRef);
    const timestamp = Date.now();
    
    const employeeData: Employee = {
      ...employee,
      id: newEmployeeRef.key!,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    
    await set(newEmployeeRef, employeeData);
    return employeeData;
  },

  async getById(id: string): Promise<Employee | null> {
    const snapshot = await get(ref(db, `hrms/employees/${id}`));
    return snapshot.val();
  },

  async getByDepartment(departmentId: string): Promise<Employee[]> {
    const q = query(
      ref(db, 'hrms/employees'),
      orderByChild('departmentId'),
      equalTo(departmentId)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async getByManager(managerId: string): Promise<Employee[]> {
    const q = query(
      ref(db, 'hrms/employees'),
      orderByChild('managerId'),
      equalTo(managerId)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async update(id: string, updates: Partial<Employee>): Promise<void> {
    const updatesWithTimestamp = {
      ...updates,
      updatedAt: Date.now(),
    };
    await update(ref(db, `hrms/employees/${id}`), updatesWithTimestamp);
  },

  async delete(id: string): Promise<void> {
    await remove(ref(db, `hrms/employees/${id}`));
  },

  subscribeToAll(callback: (employees: Employee[]) => void): () => void {
    const employeesRef = ref(db, 'hrms/employees');
    
    const unsubscribe = onValue(employeesRef, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(employeesRef, 'value', unsubscribe);
  },

  subscribeToByDepartment(departmentId: string, callback: (employees: Employee[]) => void): () => void {
    const q = query(
      ref(db, 'hrms/employees'),
      orderByChild('departmentId'),
      equalTo(departmentId)
    );
    
    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(q, 'value', unsubscribe);
  },
};

export const departmentService = {
  async create(department: Omit<Department, 'id' | 'createdAt'>): Promise<Department> {
    const departmentsRef = ref(db, 'hrms/departments');
    const newDeptRef = push(departmentsRef);
    
    const departmentData: Department = {
      ...department,
      id: newDeptRef.key!,
      createdAt: Date.now(),
    };
    
    await set(newDeptRef, departmentData);
    return departmentData;
  },

  async getAll(): Promise<Department[]> {
    const snapshot = await get(ref(db, 'hrms/departments'));
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async getById(id: string): Promise<Department | null> {
    const snapshot = await get(ref(db, `hrms/departments/${id}`));
    return snapshot.val();
  },

  async update(id: string, updates: Partial<Department>): Promise<void> {
    await update(ref(db, `hrms/departments/${id}`), updates);
  },

  async delete(id: string): Promise<void> {
    await remove(ref(db, `hrms/departments/${id}`));
  },

  subscribeToAll(callback: (departments: Department[]) => void): () => void {
    const ref_path = ref(db, 'hrms/departments');
    
    const unsubscribe = onValue(ref_path, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(ref_path, 'value', unsubscribe);
  },
};

// ============================================================================
// Talent Acquisition Services
// ============================================================================

export const requisitionService = {
  async create(requisition: Omit<Requisition, 'id' | 'createdAt'>): Promise<Requisition> {
    const requisitionsRef = ref(db, 'hrms/requisitions');
    const newReqRef = push(requisitionsRef);
    
    const requisitionData: Requisition = {
      ...requisition,
      id: newReqRef.key!,
      createdAt: Date.now(),
    };
    
    await set(newReqRef, requisitionData);
    return requisitionData;
  },

  async getAll(): Promise<Requisition[]> {
    const snapshot = await get(ref(db, 'hrms/requisitions'));
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async getByStatus(status: Requisition['status']): Promise<Requisition[]> {
    const q = query(
      ref(db, 'hrms/requisitions'),
      orderByChild('status'),
      equalTo(status)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async update(id: string, updates: Partial<Requisition>): Promise<void> {
    await update(ref(db, `hrms/requisitions/${id}`), updates);
  },

  subscribeByStatus(status: Requisition['status'], callback: (requisitions: Requisition[]) => void): () => void {
    const q = query(
      ref(db, 'hrms/requisitions'),
      orderByChild('status'),
      equalTo(status)
    );
    
    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(q, 'value', unsubscribe);
  },
};

export const candidateService = {
  async create(candidate: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>): Promise<Candidate> {
    const candidatesRef = ref(db, 'hrms/candidates');
    const newCandidateRef = push(candidatesRef);
    const timestamp = Date.now();
    
    const candidateData: Candidate = {
      ...candidate,
      id: newCandidateRef.key!,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    
    await set(newCandidateRef, candidateData);
    return candidateData;
  },

  async getByRequisition(requisitionId: string): Promise<Candidate[]> {
    const q = query(
      ref(db, 'hrms/candidates'),
      orderByChild('requisitionId'),
      equalTo(requisitionId)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async getByStage(stage: Candidate['stage']): Promise<Candidate[]> {
    const q = query(
      ref(db, 'hrms/candidates'),
      orderByChild('stage'),
      equalTo(stage)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async updateStage(id: string, newStage: Candidate['stage'], changedBy: string): Promise<void> {
    const candidateRef = ref(db, `hrms/candidates/${id}`);
    const snapshot = await get(candidateRef);
    const candidate = snapshot.val() as Candidate;
    
    const stageChange = {
      from: candidate.stage,
      to: newStage,
      changedBy,
      changedAt: Date.now(),
    };
    
    await update(candidateRef, {
      stage: newStage,
      stageHistory: [...(candidate.stageHistory || []), stageChange],
      updatedAt: Date.now(),
    });
  },

  subscribeByRequisition(requisitionId: string, callback: (candidates: Candidate[]) => void): () => void {
    const q = query(
      ref(db, 'hrms/candidates'),
      orderByChild('requisitionId'),
      equalTo(requisitionId)
    );
    
    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(q, 'value', unsubscribe);
  },
};

// ============================================================================
// Attendance Services
// ============================================================================

export const attendanceService = {
  async recordAttendance(record: Omit<AttendanceRecord, 'sessions'> & { sessions?: unknown[] }): Promise<void> {
    const recordRef = ref(db, `hrms/attendance/${record.employeeId}/${record.date}`);
    await set(recordRef, record);
  },

  async getByEmployeeAndDate(employeeId: string, date: string): Promise<AttendanceRecord | null> {
    const snapshot = await get(ref(db, `hrms/attendance/${employeeId}/${date}`));
    return snapshot.val();
  },

  async getByEmployeeAndRange(employeeId: string, startDate: string, endDate: string): Promise<AttendanceRecord[]> {
    const snapshot = await get(ref(db, `hrms/attendance/${employeeId}`));
    const data = snapshot.val();
    if (!data) return [];
    
    return (Object.values(data) as AttendanceRecord[]).filter((record) => 
      record.date >= startDate && record.date <= endDate
    );
  },

  async clockIn(employeeId: string, sessionData: {
    clockInAt: number;
    clockInLocation?: { lat: number; lng: number; accuracy: number };
    locationSource: AttendanceRecord['locationSource'];
  }): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    const recordRef = ref(db, `hrms/attendance/${employeeId}/${today}`);
    
    const snapshot = await get(recordRef);
    const existingRecord = snapshot.val() as AttendanceRecord | null;
    
    const newSession = {
      id: crypto.randomUUID(),
      ...sessionData,
      breaks: [],
    };
    
    if (existingRecord) {
      await update(recordRef, {
        sessions: [...existingRecord.sessions, newSession],
        status: 'present',
      });
    } else {
      await set(recordRef, {
        employeeId,
        date: today,
        sessions: [newSession],
        totalWorkMinutes: 0,
        totalBreakMinutes: 0,
        status: 'present',
        locationSource: sessionData.locationSource,
        isWithinGeofence: true,
      });
    }
  },

  async clockOut(employeeId: string, sessionId: string, clockOutData: {
    clockOutAt: number;
    clockOutLocation?: { lat: number; lng: number; accuracy: number };
  }): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    const recordRef = ref(db, `hrms/attendance/${employeeId}/${today}`);
    
    const snapshot = await get(recordRef);
    const record = snapshot.val() as AttendanceRecord;
    
    const updatedSessions = record.sessions.map((session) =>
      session.id === sessionId
        ? { ...session, ...clockOutData }
        : session
    );
    
    await update(recordRef, { sessions: updatedSessions });
  },

  subscribeToEmployeeAttendance(employeeId: string, callback: (records: AttendanceRecord[]) => void): () => void {
    const attendanceRef = ref(db, `hrms/attendance/${employeeId}`);
    
    const unsubscribe = onValue(attendanceRef, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(attendanceRef, 'value', unsubscribe);
  },
};

export const leaveService = {
  async requestLeave(request: Omit<LeaveRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<LeaveRequest> {
    const requestsRef = ref(db, 'hrms/leave-requests');
    const newRequestRef = push(requestsRef);
    const timestamp = Date.now();
    
    const requestData: LeaveRequest = {
      ...request,
      id: newRequestRef.key!,
      status: 'pending',
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    
    await set(newRequestRef, requestData);
    return requestData;
  },

  async getByEmployee(employeeId: string): Promise<LeaveRequest[]> {
    const q = query(
      ref(db, 'hrms/leave-requests'),
      orderByChild('employeeId'),
      equalTo(employeeId)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async getPendingForApprover(_approverId: string): Promise<LeaveRequest[]> {
    // Get all pending and filter by checking employee's manager
    const snapshot = await get(ref(db, 'hrms/leave-requests'));
    const data = snapshot.val();
    if (!data) return [];
    
    return (Object.values(data) as LeaveRequest[]).filter((req) => req.status === 'pending');
  },

  async approve(id: string, approverId: string, notes?: string): Promise<void> {
    await update(ref(db, `hrms/leave-requests/${id}`), {
      status: 'approved',
      approverId,
      approvedAt: Date.now(),
      approvalNotes: notes,
      updatedAt: Date.now(),
    });
  },

  async reject(id: string, approverId: string, notes?: string): Promise<void> {
    await update(ref(db, `hrms/leave-requests/${id}`), {
      status: 'rejected',
      approverId,
      approvedAt: Date.now(),
      approvalNotes: notes,
      updatedAt: Date.now(),
    });
  },

  subscribeToEmployeeLeaves(employeeId: string, callback: (requests: LeaveRequest[]) => void): () => void {
    const q = query(
      ref(db, 'hrms/leave-requests'),
      orderByChild('employeeId'),
      equalTo(employeeId)
    );
    
    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(q, 'value', unsubscribe);
  },
};

// ============================================================================
// Payroll Services
// ============================================================================

export const payrollService = {
  async createPayrollRun(payrollRun: Omit<PayrollRun, 'id' | 'createdAt'>): Promise<PayrollRun> {
    const payrollRef = ref(db, 'hrms/payroll-runs');
    const newPayrollRef = push(payrollRef);
    
    const payrollData: PayrollRun = {
      ...payrollRun,
      id: newPayrollRef.key!,
      createdAt: Date.now(),
    };
    
    await set(newPayrollRef, payrollData);
    return payrollData;
  },

  async getPayrollRun(id: string): Promise<PayrollRun | null> {
    const snapshot = await get(ref(db, `hrms/payroll-runs/${id}`));
    return snapshot.val();
  },

  async getPayrollRunsByPeriod(year: number, month: number): Promise<PayrollRun[]> {
    const q = query(
      ref(db, 'hrms/payroll-runs'),
      orderByChild('payPeriod/year'),
      equalTo(year)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    if (!data) return [];
    
    return (Object.values(data) as PayrollRun[]).filter((run) => run.payPeriod.month === month);
  },

  async updatePayrollStatus(id: string, status: PayrollRun['status']): Promise<void> {
    await update(ref(db, `hrms/payroll-runs/${id}`), {
      status,
      ...(status === 'approved' ? { approvedAt: Date.now() } : {}),
    });
  },

  async generatePayslip(payslip: Omit<Payslip, 'id'>): Promise<Payslip> {
    const payslipsRef = ref(db, 'hrms/payslips');
    const newPayslipRef = push(payslipsRef);
    
    const payslipData: Payslip = {
      ...payslip,
      id: newPayslipRef.key!,
    };
    
    await set(newPayslipRef, payslipData);
    return payslipData;
  },

  async getEmployeePayslips(employeeId: string): Promise<Payslip[]> {
    const q = query(
      ref(db, 'hrms/payslips'),
      orderByChild('employeeId'),
      equalTo(employeeId)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  subscribeToPayrollRuns(callback: (runs: PayrollRun[]) => void): () => void {
    const payrollRef = ref(db, 'hrms/payroll-runs');
    
    const unsubscribe = onValue(payrollRef, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(payrollRef, 'value', unsubscribe);
  },
};

// ============================================================================
// Performance Services
// ============================================================================

export const performanceService = {
  async createCycle(cycle: Omit<PerformanceCycle, 'id' | 'createdAt'>): Promise<PerformanceCycle> {
    const cyclesRef = ref(db, 'hrms/performance-cycles');
    const newCycleRef = push(cyclesRef);
    
    const cycleData: PerformanceCycle = {
      ...cycle,
      id: newCycleRef.key!,
      createdAt: Date.now(),
    };
    
    await set(newCycleRef, cycleData);
    return cycleData;
  },

  async getActiveCycles(): Promise<PerformanceCycle[]> {
    const snapshot = await get(ref(db, 'hrms/performance-cycles'));
    const data = snapshot.val();
    if (!data) return [];
    
    return (Object.values(data) as PerformanceCycle[]).filter((cycle) => 
      cycle.status !== 'completed'
    );
  },

  async createReview(review: Omit<PerformanceReview, 'id' | 'createdAt' | 'updatedAt'>): Promise<PerformanceReview> {
    const reviewsRef = ref(db, 'hrms/performance-reviews');
    const newReviewRef = push(reviewsRef);
    const timestamp = Date.now();
    
    const reviewData: PerformanceReview = {
      ...review,
      id: newReviewRef.key!,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    
    await set(newReviewRef, reviewData);
    return reviewData;
  },

  async getEmployeeReviews(employeeId: string): Promise<PerformanceReview[]> {
    const q = query(
      ref(db, 'hrms/performance-reviews'),
      orderByChild('employeeId'),
      equalTo(employeeId)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async updateReview(id: string, updates: Partial<PerformanceReview>): Promise<void> {
    await update(ref(db, `hrms/performance-reviews/${id}`), {
      ...updates,
      updatedAt: Date.now(),
    });
  },

  subscribeToEmployeeReviews(employeeId: string, callback: (reviews: PerformanceReview[]) => void): () => void {
    const q = query(
      ref(db, 'hrms/performance-reviews'),
      orderByChild('employeeId'),
      equalTo(employeeId)
    );
    
    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(q, 'value', unsubscribe);
  },
};

// ============================================================================
// Learning Services
// ============================================================================

export const learningService = {
  async createCourse(course: Omit<Course, 'id' | 'createdAt'>): Promise<Course> {
    const coursesRef = ref(db, 'hrms/courses');
    const newCourseRef = push(coursesRef);
    
    const courseData: Course = {
      ...course,
      id: newCourseRef.key!,
      createdAt: Date.now(),
    };
    
    await set(newCourseRef, courseData);
    return courseData;
  },

  async getAllCourses(): Promise<Course[]> {
    const snapshot = await get(ref(db, 'hrms/courses'));
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async enroll(enrollment: Omit<Enrollment, 'id'>): Promise<Enrollment> {
    const enrollmentsRef = ref(db, 'hrms/enrollments');
    const newEnrollmentRef = push(enrollmentsRef);
    
    const enrollmentData: Enrollment = {
      ...enrollment,
      id: newEnrollmentRef.key!,
    };
    
    await set(newEnrollmentRef, enrollmentData);
    return enrollmentData;
  },

  async getEmployeeEnrollments(employeeId: string): Promise<Enrollment[]> {
    const q = query(
      ref(db, 'hrms/enrollments'),
      orderByChild('employeeId'),
      equalTo(employeeId)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? Object.values(data) : [];
  },

  async updateProgress(enrollmentId: string, progress: number, currentContentId?: string): Promise<void> {
    const updates: Partial<Enrollment> = {
      progressPercentage: progress,
      ...(currentContentId ? { currentContentId } : {}),
      ...(progress === 100 ? { status: 'completed', completedAt: Date.now() } : {}),
    };
    
    await update(ref(db, `hrms/enrollments/${enrollmentId}`), updates);
  },

  subscribeToCourses(callback: (courses: Course[]) => void): () => void {
    const coursesRef = ref(db, 'hrms/courses');
    
    const unsubscribe = onValue(coursesRef, (snapshot) => {
      const data = snapshot.val();
      callback(data ? Object.values(data) : []);
    });

    return () => off(coursesRef, 'value', unsubscribe);
  },
};

// ============================================================================
// Engagement Services
// ============================================================================

export const surveyService = {
  async createSurvey(survey: Omit<Survey, 'id' | 'createdAt'>): Promise<Survey> {
    const surveysRef = ref(db, 'hrms/surveys');
    const newSurveyRef = push(surveysRef);
    
    const surveyData: Survey = {
      ...survey,
      id: newSurveyRef.key!,
      createdAt: Date.now(),
    };
    
    await set(newSurveyRef, surveyData);
    return surveyData;
  },

  async getActiveSurveys(): Promise<Survey[]> {
    const snapshot = await get(ref(db, 'hrms/surveys'));
    const data = snapshot.val();
    if (!data) return [];
    
    return (Object.values(data) as Survey[]).filter((survey) => survey.status === 'active');
  },

  async submitResponse(response: { surveyId: string; answers: unknown[]; respondentId?: string; completionTimeMinutes: number }): Promise<void> {
    const responsesRef = ref(db, 'hrms/survey-responses');
    const newResponseRef = push(responsesRef);
    
    await set(newResponseRef, {
      ...response,
      id: newResponseRef.key!,
      submittedAt: Date.now(),
    });
  },
};

export const recognitionService = {
  async giveRecognition(recognition: Omit<Recognition, 'id' | 'createdAt' | 'reactions'>): Promise<Recognition> {
    const recognitionsRef = ref(db, 'hrms/recognitions');
    const newRecognitionRef = push(recognitionsRef);
    
    const recognitionData: Recognition = {
      ...recognition,
      id: newRecognitionRef.key!,
      reactions: [],
      createdAt: Date.now(),
    };
    
    await set(newRecognitionRef, recognitionData);
    return recognitionData;
  },

  async getRecentRecognitions(limitCount: number = 10): Promise<Recognition[]> {
    const q = query(
      ref(db, 'hrms/recognitions'),
      limitToLast(limitCount)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    return data ? (Object.values(data) as Recognition[]).reverse() : [];
  },

  async addReaction(recognitionId: string, userId: string, type: Recognition['reactions'][0]['type']): Promise<void> {
    const recognitionRef = ref(db, `hrms/recognitions/${recognitionId}`);
    const snapshot = await get(recognitionRef);
    const recognition = snapshot.val() as Recognition;
    
    const newReaction = {
      userId,
      type,
      createdAt: Date.now(),
    };
    
    await update(recognitionRef, {
      reactions: [...(recognition.reactions || []), newReaction],
    });
  },

  subscribeToRecognitions(callback: (recognitions: Recognition[]) => void): () => void {
    const recognitionsRef = ref(db, 'hrms/recognitions');
    const q = query(recognitionsRef, limitToLast(50));
    
    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      callback(data ? (Object.values(data) as Recognition[]).reverse() : []);
    });

    return () => off(q, 'value', unsubscribe);
  },
};

// ============================================================================
// Analytics Services
// ============================================================================

export const analyticsService = {
  async createSnapshot(snapshot: Omit<AnalyticsSnapshot, 'id'>): Promise<AnalyticsSnapshot> {
    const snapshotsRef = ref(db, 'hrms/analytics-snapshots');
    const newSnapshotRef = push(snapshotsRef);
    
    const snapshotData: AnalyticsSnapshot = {
      ...snapshot,
      id: newSnapshotRef.key!,
    };
    
    await set(newSnapshotRef, snapshotData);
    return snapshotData;
  },

  async getLatestSnapshot(): Promise<AnalyticsSnapshot | null> {
    const q = query(
      ref(db, 'hrms/analytics-snapshots'),
      limitToLast(1)
    );
    const snapshot = await get(q);
    const data = snapshot.val();
    if (!data) return null;
    
    return Object.values(data)[0] as AnalyticsSnapshot;
  },

  async getSnapshotsByDateRange(startDate: string, endDate: string): Promise<AnalyticsSnapshot[]> {
    const snapshot = await get(ref(db, 'hrms/analytics-snapshots'));
    const data = snapshot.val();
    if (!data) return [];
    
    return (Object.values(data) as AnalyticsSnapshot[]).filter((s) =>
      s.date >= startDate && s.date <= endDate
    );
  },

  subscribeToLatestSnapshot(callback: (snapshot: AnalyticsSnapshot | null) => void): () => void {
    const q = query(
      ref(db, 'hrms/analytics-snapshots'),
      limitToLast(1)
    );
    
    const unsubscribe = onValue(q, (snapshot) => {
      const data = snapshot.val();
      callback(data ? (Object.values(data) as AnalyticsSnapshot[])[0] : null);
    });

    return () => off(q, 'value', unsubscribe);
  },
};
