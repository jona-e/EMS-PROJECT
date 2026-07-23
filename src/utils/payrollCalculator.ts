import { Employee, PayrollDeductions, PayrollEarnings, PayPeriodType, LoanItem } from '../types';

/**
 * Calculates SSS Monthly Contribution based on 2024/2026 SSS Table
 * EE Share: ~4.5%, ER Share: ~9.5% (Total 14%)
 * MSC Floor: ₱4,000, MSC Ceiling: ₱30,000
 */
export function calculateSSS(monthlySalary: number): { employee: number; employer: number } {
  const msc = Math.min(Math.max(monthlySalary, 4000), 30000);
  // SSS EE Share is 4.5% of MSC
  let eeShare = Math.round(msc * 0.045);
  // Cap max EE SSS share at ₱1,350
  if (eeShare > 1350) eeShare = 1350;
  
  // ER Share is 9.5%
  let erShare = Math.round(msc * 0.095);
  if (erShare > 2850) erShare = 2850;

  return { employee: eeShare, employer: erShare };
}

/**
 * Calculates PhilHealth Premium (5% Rate shared 50/50 EE/ER)
 * Floor Salary: ₱10,000 | Ceiling Salary: ₱100,000
 */
export function calculatePhilHealth(monthlySalary: number): { employee: number; employer: number } {
  const cappedSalary = Math.min(Math.max(monthlySalary, 10000), 100000);
  const totalPremium = cappedSalary * 0.05;
  const eeShare = Math.round((totalPremium / 2) * 100) / 100;
  const erShare = eeShare;

  return { employee: eeShare, employer: erShare };
}

/**
 * Calculates Pag-IBIG (HDMF) Contribution
 * 2% for salary > ₱1,500 with max EE cap of ₱200/month
 */
export function calculatePagIbig(monthlySalary: number): { employee: number; employer: number } {
  if (monthlySalary <= 0) return { employee: 0, employer: 0 };
  
  const rate = monthlySalary > 1500 ? 0.02 : 0.01;
  let eeShare = Math.round(monthlySalary * rate);
  if (eeShare > 200) eeShare = 200; // Standard ₱200 max EE contribution
  
  const erShare = 200; // Employer matching ₱200

  return { employee: eeShare, employer: erShare };
}

/**
 * Calculates BIR Withholding Tax based on TRAIN Law Semi-Monthly Tax Table
 */
export function calculateWithholdingTax(taxableIncomeSemiMonthly: number): number {
  const income = taxableIncomeSemiMonthly;

  if (income <= 10417) {
    return 0; // Tax Exempt
  } else if (income <= 16666) {
    return (income - 10417) * 0.15;
  } else if (income <= 33332) {
    return 937.50 + (income - 16667) * 0.20;
  } else if (income <= 83332) {
    return 4270.83 + (income - 33333) * 0.25;
  } else if (income <= 333332) {
    return 16770.83 + (income - 83333) * 0.30;
  } else {
    return 91770.83 + (income - 333333) * 0.35;
  }
}

/**
 * Computes full earnings and deductions for an employee for a specific pay period
 */
export function computeEmployeePayroll(
  employee: Employee,
  payPeriodType: PayPeriodType,
  daysWorked: number = 11,
  lateMinutes: number = 0,
  overtimeHours: number = 0,
  nightDiffHours: number = 0,
  loans: LoanItem[] = []
): { earnings: PayrollEarnings; deductions: PayrollDeductions; netPay: number } {
  const isSemiMonthly = payPeriodType !== 'MONTHLY';
  const divisor = isSemiMonthly ? 2 : 1;

  // Basic Calculations
  const monthlySalary = employee.monthlyBasicSalary;
  const dailyRate = monthlySalary / 22; // 22 working days/month
  const hourlyRate = dailyRate / 8; // 8 hours/day

  const basicPayForPeriod = (monthlySalary / divisor);
  const overtimePay = Math.round(overtimeHours * hourlyRate * 1.25 * 100) / 100;
  const nightDiffPay = Math.round(nightDiffHours * hourlyRate * 0.10 * 100) / 100;
  
  // Total Allowances for period
  const totalMonthlyAllowances = 
    (employee.allowances.transportation || 0) + 
    (employee.allowances.rice || 0) + 
    (employee.allowances.communication || 0);
  const periodAllowances = totalMonthlyAllowances / divisor;

  const grossPay = basicPayForPeriod + overtimePay + nightDiffPay + periodAllowances;

  // Monthly statutory contributions computed and split per pay period
  const sssMonthly = calculateSSS(monthlySalary);
  const philHealthMonthly = calculatePhilHealth(monthlySalary);
  const pagIbigMonthly = calculatePagIbig(monthlySalary);

  const sssEE = Math.round((sssMonthly.employee / divisor) * 100) / 100;
  const sssER = Math.round((sssMonthly.employer / divisor) * 100) / 100;

  const philHealthEE = Math.round((philHealthMonthly.employee / divisor) * 100) / 100;
  const philHealthER = Math.round((philHealthMonthly.employer / divisor) * 100) / 100;

  const pagIbigEE = Math.round((pagIbigMonthly.employee / divisor) * 100) / 100;
  const pagIbigER = Math.round((pagIbigMonthly.employer / divisor) * 100) / 100;

  // Late and Absent Penalties
  const latePenalty = Math.round((lateMinutes * (hourlyRate / 60)) * 100) / 100;
  const expectedDays = isSemiMonthly ? 11 : 22;
  const absentDays = Math.max(0, expectedDays - daysWorked);
  const absentDeduction = Math.round(absentDays * dailyRate * 100) / 100;

  // Taxable Income Calculation
  // Taxable Income = Gross Pay - Non-taxable Statutory Contributions - Allowances - Late/Absences
  const statutoryDeductionsForTax = sssEE + philHealthEE + pagIbigEE;
  const taxableIncome = Math.max(0, grossPay - statutoryDeductionsForTax - latePenalty - absentDeduction);

  // Withholding Tax
  const withholdingTax = isSemiMonthly 
    ? Math.round(calculateWithholdingTax(taxableIncome) * 100) / 100
    : Math.round(calculateWithholdingTax(taxableIncome / 2) * 2 * 100) / 100;

  // Active Loans Deduction Matching
  let sssLoanDeduction = 0;
  let pagIbigLoanDeduction = 0;
  let companyAdvanceDeduction = 0;

  loans.forEach(loan => {
    if (loan.employeeId === employee.id && loan.status === 'ACTIVE' && loan.remainingBalance > 0) {
      const deduction = Math.min(loan.deductionPerPayPeriod, loan.remainingBalance);
      if (loan.type === 'SSS_LOAN') sssLoanDeduction += deduction;
      else if (loan.type === 'PAGIBIG_LOAN') pagIbigLoanDeduction += deduction;
      else companyAdvanceDeduction += deduction;
    }
  });

  const totalDeductions = Math.round(
    (sssEE + philHealthEE + pagIbigEE + withholdingTax + 
    sssLoanDeduction + pagIbigLoanDeduction + companyAdvanceDeduction + 
    latePenalty + absentDeduction) * 100
  ) / 100;

  const netPay = Math.max(0, Math.round((grossPay - totalDeductions) * 100) / 100);

  const earnings: PayrollEarnings = {
    basicPay: Math.round(basicPayForPeriod * 100) / 100,
    overtimePay,
    nightDiffPay,
    holidayPay: 0,
    allowancesTotal: Math.round(periodAllowances * 100) / 100,
    adjustments: 0,
    grossPay: Math.round(grossPay * 100) / 100
  };

  const deductions: PayrollDeductions = {
    sssEmployee: sssEE,
    sssEmployer: sssER,
    philHealthEmployee: philHealthEE,
    philHealthEmployer: philHealthER,
    pagIbigEmployee: pagIbigEE,
    pagIbigEmployer: pagIbigER,
    withholdingTax,
    sssLoanDeduction,
    pagIbigLoanDeduction,
    companyAdvanceDeduction,
    latePenaltyDeduction: latePenalty,
    absentDeduction,
    totalDeductions
  };

  return { earnings, deductions, netPay };
}

/**
 * Converts Philippine Pesos numerical amount into words
 * e.g., 25,430.50 -> "Twenty-Five Thousand Four Hundred Thirty Pesos & 50/100 Cents Only"
 */
export function numberToPesosWords(amount: number): string {
  if (amount <= 0) return 'Zero Pesos Only';

  const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 
                 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function convertGroup(n: number): string {
    let str = '';
    if (n >= 100) {
      str += units[Math.floor(n / 100)] + ' Hundred ';
      n %= 100;
    }
    if (n >= 20) {
      str += tens[Math.floor(n / 10)] + ' ';
      n %= 10;
    }
    if (n > 0) {
      str += units[n] + ' ';
    }
    return str;
  }

  const pesos = Math.floor(amount);
  const cents = Math.round((amount - pesos) * 100);

  let result = '';

  if (pesos >= 1000000) {
    result += convertGroup(Math.floor(pesos / 1000000)) + 'Million ';
  }
  const thousands = Math.floor((pesos % 1000000) / 1000);
  if (thousands > 0) {
    result += convertGroup(thousands) + 'Thousand ';
  }
  const remainder = pesos % 1000;
  if (remainder > 0) {
    result += convertGroup(remainder);
  }

  result = result.trim() + ' Pesos';

  if (cents > 0) {
    result += ` & ${cents}/100 Centavos`;
  }

  return result + ' Only';
}
