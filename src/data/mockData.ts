import { Company, Employee, AttendanceRecord, LoanItem } from '../types';

export const INITIAL_COMPANIES: Company[] = [
  {
    id: 'TRIPLE_J',
    name: 'Triple J Enterprises',
    tagline: 'Construction, Logistics & Heavy Engineering Solutions',
    code: 'TJ',
    address: 'Triple J Building, EDSA cor. Aurora Blvd, Quezon City, Metro Manila',
    tin: '008-234-981-000',
    contact: '(02) 8921-4500',
    email: 'hr@triplejenterprises.ph',
    primaryColor: '#0284c7', // Sky blue
    logoLetter: 'TJ'
  },
  {
    id: 'MD_IT_SOLUTIONS',
    name: 'MD IT SOLUTIONS Inc.',
    tagline: 'Enterprise Software, Cloud & Cybersecurity Services',
    code: 'MDIT',
    address: '18th Floor, MD IT Tower, Bonifacio Global City, Taguig, Metro Manila',
    tin: '441-892-310-000',
    contact: '(02) 8888-9000',
    email: 'careers@mditsolutions.ph',
    primaryColor: '#7c3aed', // Purple violet
    logoLetter: 'MD'
  }
];

export const INITIAL_EMPLOYEES: Employee[] = [
  // TRIPLE J EMPLOYEES
  {
    id: 'emp-1',
    employeeCode: 'TJ-2026-101',
    companyId: 'TRIPLE_J',
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    email: 'juan.delacruz@triplejenterprises.ph',
    phone: '0917-123-4567',
    department: 'Engineering & Ops',
    position: 'Senior Civil Engineer',
    employmentType: 'FULL_TIME',
    dateHired: '2022-03-15',
    monthlyBasicSalary: 48000,
    allowances: {
      transportation: 3000,
      rice: 2000,
      communication: 1500
    },
    bankName: 'BDO Unibank',
    bankAccountNo: '1023-4451-9981',
    govNumbers: {
      sss: '34-8910234-1',
      philHealth: '12-00984123-9',
      pagIbig: '1210-9842-1102',
      tin: '234-901-882-000'
    },
    biometricRegistered: true,
    biometricType: 'BOTH',
    pinCode: '1001',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'emp-2',
    employeeCode: 'TJ-2026-102',
    companyId: 'TRIPLE_J',
    firstName: 'Rodrigo',
    lastName: 'Santos',
    email: 'rodrigo.santos@triplejenterprises.ph',
    phone: '0918-234-5678',
    department: 'Operations',
    position: 'Site Operations Manager',
    employmentType: 'FULL_TIME',
    dateHired: '2021-01-10',
    monthlyBasicSalary: 55000,
    allowances: {
      transportation: 4000,
      rice: 2000,
      communication: 2000
    },
    bankName: 'BPI',
    bankAccountNo: '0012-8821-44',
    govNumbers: {
      sss: '34-5510291-8',
      philHealth: '12-44981122-1',
      pagIbig: '1210-5512-9901',
      tin: '190-221-889-000'
    },
    biometricRegistered: true,
    biometricType: 'FINGERPRINT',
    pinCode: '1002',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'emp-3',
    employeeCode: 'TJ-2026-103',
    companyId: 'TRIPLE_J',
    firstName: 'Teresa',
    lastName: 'Mendoza',
    email: 'teresa.mendoza@triplejenterprises.ph',
    phone: '0922-345-6789',
    department: 'Logistics',
    position: 'Logistics Coordinator',
    employmentType: 'FULL_TIME',
    dateHired: '2023-06-01',
    monthlyBasicSalary: 28000,
    allowances: {
      transportation: 1500,
      rice: 2000,
      communication: 1000
    },
    bankName: 'Metrobank',
    bankAccountNo: '620-3-62011928-1',
    govNumbers: {
      sss: '04-1290381-4',
      philHealth: '08-11223344-5',
      pagIbig: '1210-4491-0022',
      tin: '312-884-112-000'
    },
    biometricRegistered: true,
    biometricType: 'FACE_ID',
    pinCode: '1003',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'emp-4',
    employeeCode: 'TJ-2026-104',
    companyId: 'TRIPLE_J',
    firstName: 'Efren',
    lastName: 'Reyes',
    email: 'efren.reyes@triplejenterprises.ph',
    phone: '0927-456-7890',
    department: 'Heavy Equipment',
    position: 'Equipment Maintenance Lead',
    employmentType: 'FULL_TIME',
    dateHired: '2020-08-15',
    monthlyBasicSalary: 34000,
    allowances: {
      transportation: 2000,
      rice: 2000,
      communication: 1000
    },
    bankName: 'UnionBank',
    bankAccountNo: '1092-8823-1120',
    govNumbers: {
      sss: '33-9081233-9',
      philHealth: '11-88991122-0',
      pagIbig: '1210-3344-9081',
      tin: '211-009-332-000'
    },
    biometricRegistered: true,
    biometricType: 'FINGERPRINT',
    pinCode: '1004',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250'
  },

  // MD IT SOLUTIONS EMPLOYEES
  {
    id: 'emp-5',
    employeeCode: 'MD-2026-201',
    companyId: 'MD_IT_SOLUTIONS',
    firstName: 'Maria',
    lastName: 'Santos',
    email: 'maria.santos@mditsolutions.ph',
    phone: '0917-888-1122',
    department: 'Software Engineering',
    position: 'Lead Full Stack Architect',
    employmentType: 'FULL_TIME',
    dateHired: '2021-04-01',
    monthlyBasicSalary: 75000,
    allowances: {
      transportation: 3000,
      rice: 2500,
      communication: 2500
    },
    bankName: 'UnionBank',
    bankAccountNo: '1099-2381-0021',
    govNumbers: {
      sss: '34-9910283-7',
      philHealth: '12-90118823-4',
      pagIbig: '1210-9901-8823',
      tin: '441-209-110-000'
    },
    biometricRegistered: true,
    biometricType: 'BOTH',
    pinCode: '2001',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'emp-6',
    employeeCode: 'MD-2026-202',
    companyId: 'MD_IT_SOLUTIONS',
    firstName: 'Angelo',
    lastName: 'Reyes',
    email: 'angelo.reyes@mditsolutions.ph',
    phone: '0918-999-3344',
    department: 'Cybersecurity',
    position: 'Information Security Specialist',
    employmentType: 'FULL_TIME',
    dateHired: '2022-09-15',
    monthlyBasicSalary: 62000,
    allowances: {
      transportation: 2500,
      rice: 2000,
      communication: 2000
    },
    bankName: 'BDO Unibank',
    bankAccountNo: '0091-8823-4122',
    govNumbers: {
      sss: '34-1102938-2',
      philHealth: '12-33441122-8',
      pagIbig: '1210-4411-9082',
      tin: '401-882-901-000'
    },
    biometricRegistered: true,
    biometricType: 'FACE_ID',
    pinCode: '2002',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'emp-7',
    employeeCode: 'MD-2026-203',
    companyId: 'MD_IT_SOLUTIONS',
    firstName: 'Patricia',
    lastName: 'Cruz',
    email: 'patricia.cruz@mditsolutions.ph',
    phone: '0922-888-5566',
    department: 'DevOps & Cloud',
    position: 'Senior DevOps Lead',
    employmentType: 'FULL_TIME',
    dateHired: '2023-02-10',
    monthlyBasicSalary: 68000,
    allowances: {
      transportation: 3000,
      rice: 2000,
      communication: 2000
    },
    bankName: 'BPI',
    bankAccountNo: '0081-3329-10',
    govNumbers: {
      sss: '34-2290118-3',
      philHealth: '12-88110022-1',
      pagIbig: '1210-8811-3091',
      tin: '410-901-228-000'
    },
    biometricRegistered: true,
    biometricType: 'BOTH',
    pinCode: '2003',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'emp-8',
    employeeCode: 'MD-2026-204',
    companyId: 'MD_IT_SOLUTIONS',
    firstName: 'Marco',
    lastName: 'Villanueva',
    email: 'marco.villanueva@mditsolutions.ph',
    phone: '0927-777-1234',
    department: 'IT Support',
    position: 'L2 Helpdesk Engineer',
    employmentType: 'PROBATIONARY',
    dateHired: '2025-11-01',
    monthlyBasicSalary: 30000,
    allowances: {
      transportation: 1500,
      rice: 2000,
      communication: 1000
    },
    bankName: 'GCash / CIMB',
    bankAccountNo: '0927-777-1234',
    govNumbers: {
      sss: '34-8811029-0',
      philHealth: '12-44119900-3',
      pagIbig: '1210-1122-9901',
      tin: '422-901-118-000'
    },
    biometricRegistered: false,
    biometricType: 'NONE',
    pinCode: '2004',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250'
  }
];

export const INITIAL_LOANS: LoanItem[] = [
  {
    id: 'loan-1',
    employeeId: 'emp-1', // Juan Dela Cruz
    type: 'SSS_LOAN',
    title: 'SSS Salary Loan 2025',
    totalAmount: 30000,
    remainingBalance: 12500,
    monthlyAmortization: 1500,
    deductionPerPayPeriod: 750,
    startDate: '2025-01-15',
    status: 'ACTIVE'
  },
  {
    id: 'loan-2',
    employeeId: 'emp-1', // Juan Dela Cruz
    type: 'COMPANY_ADVANCE',
    title: 'Emergency Medical Cash Advance',
    totalAmount: 10000,
    remainingBalance: 2000,
    monthlyAmortization: 2000,
    deductionPerPayPeriod: 1000,
    startDate: '2026-05-01',
    status: 'ACTIVE'
  },
  {
    id: 'loan-3',
    employeeId: 'emp-5', // Maria Santos
    type: 'PAGIBIG_LOAN',
    title: 'Pag-IBIG Multi-Purpose Loan',
    totalAmount: 45000,
    remainingBalance: 22500,
    monthlyAmortization: 2250,
    deductionPerPayPeriod: 1125,
    startDate: '2025-06-01',
    status: 'ACTIVE'
  },
  {
    id: 'loan-4',
    employeeId: 'emp-6', // Angelo Reyes
    type: 'SSS_LOAN',
    title: 'SSS Salary Calamity Loan',
    totalAmount: 20000,
    remainingBalance: 8000,
    monthlyAmortization: 1000,
    deductionPerPayPeriod: 500,
    startDate: '2025-08-15',
    status: 'ACTIVE'
  }
];

// Generate recent attendance records for current pay period
export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att-1',
    employeeId: 'emp-1',
    companyId: 'TRIPLE_J',
    date: '2026-07-20',
    timeIn: '07:54 AM',
    timeOut: '05:05 PM',
    status: 'ON_TIME',
    lateMinutes: 0,
    overtimeHours: 0,
    workHours: 8,
    verificationMethod: 'FINGERPRINT',
    notes: 'Verified via Terminal 01'
  },
  {
    id: 'att-2',
    employeeId: 'emp-1',
    companyId: 'TRIPLE_J',
    date: '2026-07-21',
    timeIn: '08:18 AM',
    timeOut: '07:30 PM',
    status: 'OVERTIME',
    lateMinutes: 18,
    overtimeHours: 2.5,
    workHours: 10.5,
    verificationMethod: 'FACE_ID',
    notes: 'Approved OT for bridge design blueprint'
  },
  {
    id: 'att-3',
    employeeId: 'emp-5',
    companyId: 'MD_IT_SOLUTIONS',
    date: '2026-07-20',
    timeIn: '08:00 AM',
    timeOut: '05:00 PM',
    status: 'ON_TIME',
    lateMinutes: 0,
    overtimeHours: 0,
    workHours: 8,
    verificationMethod: 'FINGERPRINT'
  },
  {
    id: 'att-4',
    employeeId: 'emp-5',
    companyId: 'MD_IT_SOLUTIONS',
    date: '2026-07-21',
    timeIn: '08:02 AM',
    timeOut: '08:15 PM',
    status: 'OVERTIME',
    lateMinutes: 2,
    overtimeHours: 3.25,
    workHours: 11.25,
    verificationMethod: 'FACE_ID',
    notes: 'BGC Data Center Server Deployment'
  },
  {
    id: 'att-5',
    employeeId: 'emp-2',
    companyId: 'TRIPLE_J',
    date: '2026-07-21',
    timeIn: '08:25 AM',
    timeOut: '05:00 PM',
    status: 'LATE',
    lateMinutes: 25,
    overtimeHours: 0,
    workHours: 7.5,
    verificationMethod: 'PIN_CODE',
    notes: 'Heavy traffic at Cubao'
  }
];
