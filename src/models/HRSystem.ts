/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Candidate, 
  ContractType, 
  EmployeeRole, 
  JobInfo, 
  LeaveRequest, 
  LeaveStatus, 
  PersonalData, 
  AttendanceRecord,
  PayrollRecord,
  PerformanceRecord
} from "../types";

/**
 * Represents an Employee in the system.
 */
export class Employee {
  id: string;
  personalData: PersonalData;
  jobInfo: JobInfo;
  performanceRecords: PerformanceRecord[] = [];
  documents: string[] = [];
  leaveRequests: LeaveRequest[] = [];
  attendance: AttendanceRecord[] = [];
  payroll: PayrollRecord[] = [];
  role: EmployeeRole;

  constructor(id: string, personal: PersonalData, job: JobInfo, role: EmployeeRole = EmployeeRole.EMPLOYEE) {
    this.id = id;
    this.personalData = personal;
    this.jobInfo = job;
    this.role = role;
  }

  addPerformanceRecord(record: PerformanceRecord) {
    this.performanceRecords.push(record);
  }

  addLeaveRequest(request: LeaveRequest) {
    this.leaveRequests.push(request);
  }

  addAttendance(record: AttendanceRecord) {
    this.attendance.push(record);
  }

  addPayroll(record: PayrollRecord) {
    this.payroll.push(record);
  }
}

/**
 * Manages recruitment processes.
 */
class RecruitmentManager {
  candidates: Candidate[] = [];
  jobPostings: { id: string; title: string; department: string; status: "Open" | "Closed" }[] = [];

  addCandidate(candidate: Candidate) {
    this.candidates.push(candidate);
  }

  updateCandidateStatus(id: string, status: Candidate["status"]) {
    const candidate = this.candidates.find(c => c.id === id);
    if (candidate) candidate.status = status;
  }

  addJobPosting(title: string, department: string) {
    this.jobPostings.push({
      id: Math.random().toString(36).substr(2, 9),
      title,
      department,
      status: "Open"
    });
  }
}

/**
 * Manages attendance and time tracking.
 */
class AttendanceManager {
  records: AttendanceRecord[] = [];

  clockIn(employeeId: string) {
    const today = new Date().toISOString().split('T')[0];
    const record: AttendanceRecord = {
      id: Math.random().toString(36).substr(2, 9),
      employeeId,
      date: today,
      clockIn: new Date().toLocaleTimeString(),
      clockOut: null,
      overtime: 0
    };
    this.records.push(record);
    return record;
  }

  clockOut(employeeId: string) {
    const today = new Date().toISOString().split('T')[0];
    const record = this.records.find(r => r.employeeId === employeeId && r.date === today && !r.clockOut);
    if (record) {
      record.clockOut = new Date().toLocaleTimeString();
      // Simple overtime calculation (if clock out is after 5 PM)
      const now = new Date();
      if (now.getHours() > 17) {
        record.overtime = now.getHours() - 17;
      }
    }
  }
}

/**
 * Manages payroll calculations.
 */
class PayrollManager {
  calculateNetPay(base: number, overtimeHours: number): PayrollRecord {
    const overtimePay = overtimeHours * (base / 160) * 1.5; // Simple 1.5x rate
    const gross = base + overtimePay;
    const tax = gross * 0.15; // Simple 15% tax
    return {
      id: Math.random().toString(36).substr(2, 9),
      employeeId: "", // To be filled
      month: new Date().toLocaleString('default', { month: 'long' }),
      baseSalary: base,
      overtimePay,
      taxDeduction: tax,
      netPay: gross - tax
    };
  }
}

/**
 * Central HR System (Singleton)
 */
export class HRSystem {
  private static instance: HRSystem;
  employees: Map<string, Employee> = new Map();
  recruitment: RecruitmentManager = new RecruitmentManager();
  attendance: AttendanceManager = new AttendanceManager();
  payroll: PayrollManager = new PayrollManager();
  
  private constructor() {
    this.seedData();
  }

  public static getInstance(): HRSystem {
    if (!HRSystem.instance) {
      HRSystem.instance = new HRSystem();
    }
    return HRSystem.instance;
  }

  addEmployee(employee: Employee) {
    this.employees.set(employee.id, employee);
  }

  getEmployee(id: string): Employee | undefined {
    return this.employees.get(id);
  }

  getAllEmployees(): Employee[] {
    return Array.from(this.employees.values());
  }

  private seedData() {
    // Seed some initial data for demonstration
    const emp1 = new Employee(
      "EMP001",
      {
        name: "John Doe",
        address: "123 Tech Lane, Silicon Valley",
        phone: "+1 555-0101",
        emergencyContact: "Jane Doe (+1 555-0102)",
        identification: "ID-987654321"
      },
      {
        role: "Senior Software Engineer",
        department: "Engineering",
        reportingTo: "Sarah Smith",
        hireDate: "2022-01-15",
        contractType: ContractType.FULL_TIME
      },
      EmployeeRole.ADMIN
    );

    const emp2 = new Employee(
      "EMP002",
      {
        name: "Alice Johnson",
        address: "456 Creative Ave, New York",
        phone: "+1 555-0201",
        emergencyContact: "Bob Johnson (+1 555-0202)",
        identification: "ID-123456789"
      },
      {
        role: "Product Designer",
        department: "Design",
        reportingTo: "Sarah Smith",
        hireDate: "2023-03-10",
        contractType: ContractType.FULL_TIME
      }
    );

    this.addEmployee(emp1);
    this.addEmployee(emp2);

    this.recruitment.addJobPosting("Frontend Developer", "Engineering");
    this.recruitment.addJobPosting("UX Researcher", "Design");
    
    this.recruitment.addCandidate({
      id: "CAN001",
      name: "Michael Brown",
      email: "michael@example.com",
      position: "Frontend Developer",
      status: "Interviewing",
      appliedDate: "2024-03-20"
    });
  }
}
