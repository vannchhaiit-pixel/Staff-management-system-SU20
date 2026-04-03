/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ContractType {
  FULL_TIME = "Full-Time",
  PART_TIME = "Part-Time",
  CONTRACT = "Contract",
}

export enum EmployeeRole {
  ADMIN = "Admin",
  MANAGER = "Manager",
  EMPLOYEE = "Employee",
}

export enum LeaveStatus {
  PENDING = "Pending",
  APPROVED = "Approved",
  REJECTED = "Rejected",
}

export interface PersonalData {
  name: string;
  address: string;
  phone: string;
  emergencyContact: string;
  identification: string;
}

export interface JobInfo {
  role: string;
  department: string;
  reportingTo: string;
  hireDate: string;
  contractType: ContractType;
}

export interface PerformanceRecord {
  id: string;
  date: string;
  review: string;
  achievement: string;
  rating: number;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  clockIn: string | null;
  clockOut: string | null;
  overtime: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: "Sick" | "Vacation" | "Parental" | "Personal";
  startDate: string;
  endDate: string;
  status: LeaveStatus;
  reason: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  position: string;
  status: "Applied" | "Interviewing" | "Offered" | "Hired" | "Rejected";
  appliedDate: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  month: string;
  baseSalary: number;
  overtimePay: number;
  taxDeduction: number;
  netPay: number;
}
