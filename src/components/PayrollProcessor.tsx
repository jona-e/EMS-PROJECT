import React, { useState } from 'react';
import { Employee, CompanyId, PayPeriodType, LoanItem, Payslip, AttendanceRecord } from '../types';
import { INITIAL_COMPANIES } from '../data/mockData';
import { computeEmployeePayroll, numberToPesosWords } from '../utils/payrollCalculator';
import { 
  Calculator, 
  DollarSign, 
  FileText, 
  CheckCircle2, 
  HelpCircle, 
  ChevronRight, 
  Building2, 
  Info,
  ShieldCheck,
  Percent,
  Receipt,
  Download,
  Printer
} from 'lucide-react';

interface PayrollProcessorProps {
  employees: Employee[];
  loans: LoanItem[];
  attendanceRecords: AttendanceRecord[];
  selectedCompany: CompanyId | 'ALL';
  onGeneratePayslip: (payslip: Payslip) => void;
  onOpenPayslipModal: (payslip: Payslip) => void;
}

export const PayrollProcessor: React.FC<PayrollProcessorProps> = ({
  employees,
  loans,
  attendanceRecords,
  selectedCompany,
  onGeneratePayslip,
  onOpenPayslipModal
}) => {
  const [payPeriodType, setPayPeriodType] = useState<PayPeriodType>('SEMI_MONTHLY_1ST');
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [activeRefTab, setActiveRefTab] = useState<'SUMMARY' | 'SSS' | 'PHILHEALTH' | 'PAGIBIG' | 'BIR_TAX'>('SUMMARY');

  // Filter relevant employees
  const targetEmployees = employees.filter(e => selectedCompany === 'ALL' || e.companyId === selectedCompany);

  // Compute live payroll for each target employee
  const payrollItems = targetEmployees.map((emp) => {
    // Calculate attendance metrics for employee
    const empAttendance = attendanceRecords.filter(a => a.employeeId === emp.id);
    const totalLateMins = empAttendance.reduce((acc, curr) => acc + (curr.lateMinutes || 0), 0);
    const totalOTHours = empAttendance.reduce((acc, curr) => acc + (curr.overtimeHours || 0), 0);
    const daysWorked = Math.min(11, empAttendance.length > 0 ? empAttendance.length + 8 : 11);

    const calculation = computeEmployeePayroll(
      emp,
      payPeriodType,
      daysWorked,
      totalLateMins,
      totalOTHours,
      0, // Night diff
      loans
    );

    const company = INITIAL_COMPANIES.find(c => c.id === emp.companyId)!;

    const payslipObj: Payslip = {
      id: `ps-${emp.id}-${selectedYear}-${selectedMonth}-${payPeriodType}`,
      payPeriodId: `${selectedYear}-${selectedMonth}-${payPeriodType}`,
      payPeriodLabel: payPeriodType === 'SEMI_MONTHLY_1ST' 
        ? `July 1 - 15, ${selectedYear} (1st Half)`
        : payPeriodType === 'SEMI_MONTHLY_2ND'
        ? `July 16 - 31, ${selectedYear} (2nd Half)`
        : `July ${selectedYear} Full Month`,
      payDate: payPeriodType === 'SEMI_MONTHLY_1ST' ? `2026-07-15` : `2026-07-30`,
      employee: emp,
      company,
      daysWorked,
      lateMinutesTotal: totalLateMins,
      overtimeHoursTotal: totalOTHours,
      earnings: calculation.earnings,
      deductions: calculation.deductions,
      netPay: calculation.netPay,
      netPayInWords: numberToPesosWords(calculation.netPay),
      processedAt: new Date().toISOString(),
      status: 'APPROVED'
    };

    return {
      employee: emp,
      company,
      calculation,
      payslipObj
    };
  });

  // Batch Metrics
  const totalGross = payrollItems.reduce((acc, item) => acc + item.calculation.earnings.grossPay, 0);
  const totalSSS = payrollItems.reduce((acc, item) => acc + item.calculation.deductions.sssEmployee, 0);
  const totalPhilHealth = payrollItems.reduce((acc, item) => acc + item.calculation.deductions.philHealthEmployee, 0);
  const totalPagIbig = payrollItems.reduce((acc, item) => acc + item.calculation.deductions.pagIbigEmployee, 0);
  const totalTax = payrollItems.reduce((acc, item) => acc + item.calculation.deductions.withholdingTax, 0);
  const totalLoans = payrollItems.reduce((acc, item) => 
    acc + item.calculation.deductions.sssLoanDeduction + 
          item.calculation.deductions.pagIbigLoanDeduction + 
          item.calculation.deductions.companyAdvanceDeduction, 0);
  const totalNet = payrollItems.reduce((acc, item) => acc + item.calculation.netPay, 0);

  const handleProcessBatch = () => {
    payrollItems.forEach(item => {
      onGeneratePayslip(item.payslipObj);
    });
    alert(`Batch Payroll successfully computed for ${payrollItems.length} employees! Total Net Payout: ₱${totalNet.toLocaleString()}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Pay Period Controls */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Philippine Statutory Payroll Engine
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
              SSS • PhilHealth • Pag-IBIG • BIR TRAIN Law
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Automated government tax withholdings, statutory contributions, loan deductions, and gross-to-net payroll computation.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={payPeriodType}
            onChange={(e) => setPayPeriodType(e.target.value as PayPeriodType)}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold rounded-xl px-3.5 py-2.5 focus:ring-2 focus:ring-purple-500 cursor-pointer"
          >
            <option value="SEMI_MONTHLY_1ST">1st Half (1st - 15th of Month)</option>
            <option value="SEMI_MONTHLY_2ND">2nd Half (16th - End of Month)</option>
            <option value="MONTHLY">Full Monthly Payroll</option>
          </select>

          <button
            onClick={handleProcessBatch}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center space-x-2 transition-all shadow-lg shadow-purple-950/50 active:scale-95"
          >
            <Calculator className="w-4 h-4" />
            <span>Process Batch Payroll</span>
          </button>
        </div>
      </div>

      {/* Batch Financial KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 text-xs">
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
          <span className="text-[10px] text-slate-400 font-medium block">Total Gross Pay</span>
          <p className="text-sm font-bold text-white mt-1 font-mono">₱{totalGross.toLocaleString()}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
          <span className="text-[10px] text-sky-400 font-medium block">SSS EE Share</span>
          <p className="text-sm font-bold text-sky-400 mt-1 font-mono">₱{totalSSS.toLocaleString()}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
          <span className="text-[10px] text-emerald-400 font-medium block">PhilHealth EE</span>
          <p className="text-sm font-bold text-emerald-400 mt-1 font-mono">₱{totalPhilHealth.toLocaleString()}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
          <span className="text-[10px] text-amber-400 font-medium block">Pag-IBIG EE</span>
          <p className="text-sm font-bold text-amber-400 mt-1 font-mono">₱{totalPagIbig.toLocaleString()}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
          <span className="text-[10px] text-rose-400 font-medium block">BIR Withholding Tax</span>
          <p className="text-sm font-bold text-rose-400 mt-1 font-mono">₱{totalTax.toLocaleString()}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
          <span className="text-[10px] text-purple-400 font-medium block">Loan Deductions</span>
          <p className="text-sm font-bold text-purple-400 mt-1 font-mono">₱{totalLoans.toLocaleString()}</p>
        </div>

        <div className="bg-emerald-950/40 border border-emerald-500/40 p-3.5 rounded-xl col-span-2 sm:col-span-1">
          <span className="text-[10px] text-emerald-300 font-bold block">NET PAYOUT TOTAL</span>
          <p className="text-base font-bold text-emerald-400 mt-0.5 font-mono">₱{totalNet.toLocaleString()}</p>
        </div>
      </div>

      {/* Statutory Reference & Explanation Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center space-x-2 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveRefTab('SUMMARY')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeRefTab === 'SUMMARY' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            📋 Payroll Register Batch Table
          </button>
          <button
            onClick={() => setActiveRefTab('SSS')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeRefTab === 'SSS' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🛡️ SSS Contribution Table (14%)
          </button>
          <button
            onClick={() => setActiveRefTab('PHILHEALTH')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeRefTab === 'PHILHEALTH' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🏥 PhilHealth Premium Rate (5%)
          </button>
          <button
            onClick={() => setActiveRefTab('PAGIBIG')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeRefTab === 'PAGIBIG' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🏠 Pag-IBIG HDMF (2% Capped)
          </button>
          <button
            onClick={() => setActiveRefTab('BIR_TAX')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeRefTab === 'BIR_TAX' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🏛️ BIR TRAIN Law Tax Brackets
          </button>
        </div>

        {/* Tab 1: Payroll Register Table */}
        {activeRefTab === 'SUMMARY' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Employee</th>
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Basic (Prorated)</th>
                  <th className="py-3 px-4">OT & Allowances</th>
                  <th className="py-3 px-4 text-emerald-400">Gross Pay</th>
                  <th className="py-3 px-4">SSS (EE)</th>
                  <th className="py-3 px-4">PhilHealth</th>
                  <th className="py-3 px-4">Pag-IBIG</th>
                  <th className="py-3 px-4">BIR Tax</th>
                  <th className="py-3 px-4">Loans</th>
                  <th className="py-3 px-4 text-emerald-400 font-bold">NET TAKE-HOME</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {payrollItems.map(({ employee, company, calculation, payslipObj }) => (
                  <tr key={employee.id} className="hover:bg-slate-800/50 transition-colors">
                    
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <img
                          src={employee.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                          alt={employee.firstName}
                          className="w-7 h-7 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-100">{employee.firstName} {employee.lastName}</p>
                          <p className="text-[10px] font-mono text-slate-400">{employee.employeeCode}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-semibold text-[11px] text-slate-300">
                      {company.code}
                    </td>

                    <td className="py-3 px-4 font-mono">
                      ₱{calculation.earnings.basicPay.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 font-mono text-sky-400">
                      +₱{(calculation.earnings.overtimePay + calculation.earnings.allowancesTotal).toLocaleString()}
                    </td>

                    <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                      ₱{calculation.earnings.grossPay.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 font-mono text-slate-400">
                      -₱{calculation.deductions.sssEmployee.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 font-mono text-slate-400">
                      -₱{calculation.deductions.philHealthEmployee.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 font-mono text-slate-400">
                      -₱{calculation.deductions.pagIbigEmployee.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 font-mono text-rose-400">
                      -₱{calculation.deductions.withholdingTax.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 font-mono text-purple-400">
                      -₱{(calculation.deductions.sssLoanDeduction + calculation.deductions.pagIbigLoanDeduction + calculation.deductions.companyAdvanceDeduction).toLocaleString()}
                    </td>

                    <td className="py-3 px-4 font-mono font-extrabold text-emerald-400 text-sm">
                      ₱{calculation.netPay.toLocaleString()}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => onOpenPayslipModal(payslipObj)}
                        className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg flex items-center space-x-1 shadow transition-all mx-auto"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Payslip</span>
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: SSS Reference */}
        {activeRefTab === 'SSS' && (
          <div className="p-6 space-y-4 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              🛡️ Philippine Social Security System (SSS) Contribution Schedule
            </h3>
            <p className="text-slate-400">
              Pursuant to RA 11199 (Social Security Act of 2018), the total contribution rate is <strong>14%</strong> (Employee share: 4.5%, Employer share: 9.5%). 
              The minimum Monthly Salary Credit (MSC) is ₱4,000, and maximum MSC is ₱30,000 (Maximum EE share capped at ₱1,350/mo).
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
              <div className="flex justify-between border-b border-slate-800 pb-1 text-slate-400 font-bold">
                <span>Monthly Basic Salary Bracket</span>
                <span>Employee Share (4.5%)</span>
                <span>Employer Share (9.5%)</span>
                <span>Total Monthly Contribution</span>
              </div>
              <div className="flex justify-between">
                <span>Below ₱4,250 (Floor: ₱4,000)</span>
                <span>₱180.00</span>
                <span>₱380.00</span>
                <span>₱560.00</span>
              </div>
              <div className="flex justify-between">
                <span>₱15,000 (Mid-level Bracket)</span>
                <span>₱675.00</span>
                <span>₱1,425.00</span>
                <span>₱2,100.00</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>₱29,750 and Above (Max Ceiling: ₱30,000)</span>
                <span>₱1,350.00 (Max EE)</span>
                <span>₱2,850.00</span>
                <span>₱4,200.00</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: PhilHealth Reference */}
        {activeRefTab === 'PHILHEALTH' && (
          <div className="p-6 space-y-4 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              🏥 PhilHealth Premium Rate (Universal Health Care Act)
            </h3>
            <p className="text-slate-400">
              The premium contribution rate is set at <strong>5.0%</strong> shared equally between employee (2.5%) and employer (2.5%).
              Salary floor is ₱10,000 (₱250 EE share) and salary ceiling is ₱100,000 (₱2,500 EE max share).
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
              <div className="flex justify-between border-b border-slate-800 pb-1 text-slate-400 font-bold">
                <span>Salary Floor / Range</span>
                <span>Total Premium (5%)</span>
                <span>Employee Share (2.5%)</span>
                <span>Employer Share (2.5%)</span>
              </div>
              <div className="flex justify-between">
                <span>₱10,000.00 and below</span>
                <span>₱500.00</span>
                <span>₱250.00</span>
                <span>₱250.00</span>
              </div>
              <div className="flex justify-between">
                <span>₱48,000.00 (e.g. Sr. Engineer)</span>
                <span>₱2,400.00</span>
                <span>₱1,200.00</span>
                <span>₱1,200.00</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>₱100,000.00 and above (Max Capped)</span>
                <span>₱5,000.00</span>
                <span>₱2,500.00</span>
                <span>₱2,500.00</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Pag-IBIG Reference */}
        {activeRefTab === 'PAGIBIG' && (
          <div className="p-6 space-y-4 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              🏠 Pag-IBIG (HDMF) Contribution Scheme
            </h3>
            <p className="text-slate-400">
              Standard employee rate is <strong>2.0%</strong> for salaries above ₱1,500 with the maximum employee monthly cap set at <strong>₱200.00</strong> (matched by ₱200 employer share).
            </p>
          </div>
        )}

        {/* Tab 5: BIR TRAIN Law Tax Brackets */}
        {activeRefTab === 'BIR_TAX' && (
          <div className="p-6 space-y-4 text-xs text-slate-300">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              🏛️ BIR TRAIN Law Semi-Monthly Withholding Tax Brackets
            </h3>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2">
              <div className="flex justify-between border-b border-slate-800 pb-1 text-slate-400 font-bold">
                <span>Semi-Monthly Taxable Income</span>
                <span>Prescribed Withholding Tax Rate</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>₱10,417.00 & Below (₱250k Annual)</span>
                <span>0.00 (TAX EXEMPT)</span>
              </div>
              <div className="flex justify-between">
                <span>₱10,417.00 – ₱16,666.00</span>
                <span>15% in excess over ₱10,417.00</span>
              </div>
              <div className="flex justify-between">
                <span>₱16,667.00 – ₱33,332.00</span>
                <span>₱937.50 + 20% in excess over ₱16,667.00</span>
              </div>
              <div className="flex justify-between">
                <span>₱33,333.00 – ₱83,332.00</span>
                <span>₱4,270.83 + 25% in excess over ₱33,333.00</span>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
