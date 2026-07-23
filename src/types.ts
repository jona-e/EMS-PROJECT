export type CompanyId = 'TRIPLE_J' | 'MD_IT_SOLUTIONS';

export interface Company {
  id: CompanyId;
  name: string;
  tagline: string;
  code: string;
  address: string;
  tin: string;
  contact: string;
  email: string;
  primaryColor: string;
  logoLetter: string;
}

export type Role = 'ADMIN' | 'EMPLOYEE';

export type EmploymentType = 'FULL_TIME' | 'PROBATIONARY' | 'CONTRACTUAL' | 'PART_TIME';

export interface GovernmentNumbers {
  sss: string;
  philHealth: string;
  pagIbig: string;
  tin: string;
}

export interface LoanItem {
  id: string;
  employeeId: string;
  type: 'SSS_LOAN' | 'PAGIBIG_LOAN' | 'COMPANY_ADVANCE' | 'EMERGENCY_LOAN';
  title: string;
  totalAmount: number;
  remainingBalance: number;
  monthlyAmortization: number;
  deductionPerPayPeriod: number; // For semi-monthly
  startDate: string;
  status: 'ACTIVE' | 'PAID' | 'PENDING';
}

export interface Employee {
  id: string;
  employeeCode: string; // e.g. TJ-2026-101 or MD-2026-201
  companyId: CompanyId;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  employmentType: EmploymentType;
  dateHired: string;
  
  // Compensation
  monthlyBasicSalary: number;
  allowances: {
    transportation: number;
    rice: number;
    communication: number;
  };
  bankName: string;
  bankAccountNo: string;

  // Statutory Info
  govNumbers: GovernmentNumbers;

  // Biometrics
  biometricRegistered: boolean;
  biometricType: 'FINGERPRINT' | 'FACE_ID' | 'BOTH' | 'NONE';
  pinCode: string;
  avatarUrl?: string;

  // Active Loans linked
  loans?: LoanItem[];
}

export type AttendanceStatus = 'ON_TIME' | 'LATE' | 'HALF_DAY' | 'ABSENT' | 'OVERTIME' | 'ON_LEAVE';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  companyId: CompanyId;
  date: string; // YYYY-MM-DD
  timeIn: string; // HH:mm format or ISO
  timeOut?: string;
  breakStart?: string;
  breakEnd?: string;
  status: AttendanceStatus;
  lateMinutes: number;
  overtimeHours: number;
  workHours: number;
  verificationMethod: 'FINGERPRINT' | 'FACE_ID' | 'PIN_CODE' | 'MANUAL_HR';
  notes?: string;
  verificationPhoto?: string;
}

export type PayPeriodType = 'SEMI_MONTHLY_1ST' | 'SEMI_MONTHLY_2ND' | 'MONTHLY';

export interface PayPeriod {
  id: string;
  year: number;
  month: number; // 1-12
  type: PayPeriodType;
  startDate: string;
  endDate: string;
  payDate: string;
  label: string;
}

export interface PayrollDeductions {
  sssEmployee: number;
  sssEmployer: number;
  philHealthEmployee: number;
  philHealthEmployer: number;
  pagIbigEmployee: number;
  pagIbigEmployer: number;
  withholdingTax: number;
  sssLoanDeduction: number;
  pagIbigLoanDeduction: number;
  companyAdvanceDeduction: number;
  latePenaltyDeduction: number;
  absentDeduction: number;
  totalDeductions: number;
}

export interface PayrollEarnings {
  basicPay: number;
  overtimePay: number;
  nightDiffPay: number;
  holidayPay: number;
  allowancesTotal: number;
  adjustments: number;
  grossPay: number;
}

export interface Payslip {
  id: string;
  payPeriodId: string;
  payPeriodLabel: string;
  payDate: string;
  employee: Employee;
  company: Company;
  daysWorked: number;
  lateMinutesTotal: number;
  overtimeHoursTotal: number;
  earnings: PayrollEarnings;
  deductions: PayrollDeductions;
  netPay: number;
  netPayInWords: string;
  processedAt: string;
  status: 'DRAFT' | 'APPROVED' | 'PAID';
}

export interface UserSession {
  role: Role;
  employeeId?: string;
  companyId?: CompanyId | 'ALL';
  isLoggedIn: boolean;
  name: string;
  email: string;
}
