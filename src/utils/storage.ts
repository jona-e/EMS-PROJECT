import { Employee, AttendanceRecord, LoanItem, Payslip } from '../types';
import { INITIAL_EMPLOYEES, INITIAL_ATTENDANCE, INITIAL_LOANS } from '../data/mockData';

const STORAGE_KEYS = {
  EMPLOYEES: 'tj_mdit_employees_v1',
  ATTENDANCE: 'tj_mdit_attendance_v1',
  LOANS: 'tj_mdit_loans_v1',
  PAYSLIPS: 'tj_mdit_payslips_v1'
};

export function getStoredEmployees(): Employee[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading stored employees', e);
  }
  return INITIAL_EMPLOYEES;
}

export function saveStoredEmployees(employees: Employee[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
  } catch (e) {
    console.error('Error saving employees', e);
  }
}

export function getStoredAttendance(): AttendanceRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading stored attendance', e);
  }
  return INITIAL_ATTENDANCE;
}

export function saveStoredAttendance(attendance: AttendanceRecord[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
  } catch (e) {
    console.error('Error saving attendance', e);
  }
}

export function getStoredLoans(): LoanItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.LOANS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading stored loans', e);
  }
  return INITIAL_LOANS;
}

export function saveStoredLoans(loans: LoanItem[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans));
  } catch (e) {
    console.error('Error saving loans', e);
  }
}

export function getStoredPayslips(): Payslip[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PAYSLIPS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading stored payslips', e);
  }
  return [];
}

export function saveStoredPayslips(payslips: Payslip[]) {
  try {
    localStorage.setItem(STORAGE_KEYS.PAYSLIPS, JSON.stringify(payslips));
  } catch (e) {
    console.error('Error saving payslips', e);
  }
}

export function resetDemoData() {
  localStorage.removeItem(STORAGE_KEYS.EMPLOYEES);
  localStorage.removeItem(STORAGE_KEYS.ATTENDANCE);
  localStorage.removeItem(STORAGE_KEYS.LOANS);
  localStorage.removeItem(STORAGE_KEYS.PAYSLIPS);
  window.location.reload();
}
