import React, { useState } from 'react';
import { Payslip } from '../types';
import { 
  X, 
  Printer, 
  Download, 
  Mail, 
  CheckCircle2, 
  Building2, 
  ShieldCheck, 
  DollarSign, 
  FileText,
  Lock
} from 'lucide-react';

interface PayslipViewerProps {
  payslip: Payslip | null;
  onClose: () => void;
}

export const PayslipViewer: React.FC<PayslipViewerProps> = ({
  payslip,
  onClose
}) => {
  const [emailSent, setEmailSent] = useState(false);

  if (!payslip) return null;

  const { employee, company, earnings, deductions, netPay, netPayInWords } = payslip;

  const handlePrint = () => {
    window.print();
  };

  const handleSendEmail = () => {
    setEmailSent(true);
    setTimeout(() => setEmailSent(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto print:bg-white print:p-0">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl my-6 overflow-hidden shadow-2xl text-white print:bg-white print:text-black print:border-none print:shadow-none print:w-full">
        
        {/* Top Control Bar (Hidden on Print) */}
        <div className="bg-slate-950 px-6 py-3 border-b border-slate-800 flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-sky-400" />
            <span className="font-bold text-xs text-white">Official Payslip Document</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSendEmail}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 flex items-center space-x-1 transition-all"
            >
              <Mail className="w-3.5 h-3.5 text-sky-400" />
              <span>{emailSent ? 'Sent to Email!' : 'Email Payslip'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all shadow"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Download PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Payslip Document Body */}
        <div className="p-8 space-y-6 print:p-4 print:text-black font-sans">
          
          {/* Header & Logo */}
          <div className="flex items-start justify-between border-b border-slate-700 pb-4 print:border-black">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg text-white print:bg-black print:text-white ${
                company.id === 'TRIPLE_J' ? 'bg-sky-600' : 'bg-purple-600'
              }`}>
                {company.logoLetter}
              </div>
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-white print:text-black">
                  {company.name}
                </h2>
                <p className="text-xs text-slate-400 print:text-gray-600">
                  {company.address}
                </p>
                <p className="text-[10px] font-mono text-slate-500 print:text-gray-500 mt-0.5">
                  TIN: {company.tin} • {company.contact}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs uppercase font-mono font-bold px-3 py-1 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30 print:border-black print:text-black">
                PAYSLIP
              </span>
              <p className="text-xs font-mono font-bold text-slate-300 print:text-black mt-2">
                Pay Period: {payslip.payPeriodLabel}
              </p>
              <p className="text-[10px] font-mono text-slate-400 print:text-gray-600">
                Pay Date: {payslip.payDate}
              </p>
            </div>
          </div>

          {/* Employee & Statutory ID Box */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 grid grid-cols-2 gap-4 text-xs print:bg-gray-100 print:border-black print:text-black">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400 print:text-gray-600 font-semibold">Employee ID:</span>
                <span className="font-mono font-bold text-white print:text-black">{employee.employeeCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 print:text-gray-600 font-semibold">Employee Name:</span>
                <span className="font-bold text-white print:text-black">{employee.firstName} {employee.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 print:text-gray-600 font-semibold">Department:</span>
                <span className="text-slate-200 print:text-black">{employee.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 print:text-gray-600 font-semibold">Position:</span>
                <span className="text-slate-200 print:text-black">{employee.position}</span>
              </div>
            </div>

            <div className="space-y-1 font-mono text-[11px] border-l border-slate-800 pl-4 print:border-gray-400">
              <div className="flex justify-between">
                <span className="text-slate-400 print:text-gray-600 font-sans font-semibold">SSS No:</span>
                <span className="text-slate-200 print:text-black">{employee.govNumbers.sss}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 print:text-gray-600 font-sans font-semibold">PhilHealth:</span>
                <span className="text-slate-200 print:text-black">{employee.govNumbers.philHealth}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 print:text-gray-600 font-sans font-semibold">Pag-IBIG MID:</span>
                <span className="text-slate-200 print:text-black">{employee.govNumbers.pagIbig}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 print:text-gray-600 font-sans font-semibold">BIR TIN:</span>
                <span className="text-slate-200 print:text-black">{employee.govNumbers.tin}</span>
              </div>
            </div>
          </div>

          {/* Itemized Table: Earnings vs Deductions */}
          <div className="grid grid-cols-2 gap-6 text-xs">
            
            {/* EARNINGS */}
            <div className="space-y-2">
              <h3 className="font-bold text-emerald-400 print:text-emerald-800 text-xs border-b border-slate-700 pb-1 uppercase tracking-wider">
                EARNINGS
              </h3>
              
              <div className="space-y-1.5 font-mono text-[11px] text-slate-300 print:text-black">
                <div className="flex justify-between">
                  <span>Basic Salary Pay:</span>
                  <span>₱{earnings.basicPay.toLocaleString()}</span>
                </div>
                {earnings.overtimePay > 0 && (
                  <div className="flex justify-between text-sky-400 print:text-black">
                    <span>Overtime Pay ({payslip.overtimeHoursTotal} hrs):</span>
                    <span>₱{earnings.overtimePay.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Transportation Allowance:</span>
                  <span>₱{(employee.allowances.transportation / 2).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Rice Allowance:</span>
                  <span>₱{(employee.allowances.rice / 2).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Communication Allowance:</span>
                  <span>₱{(employee.allowances.communication / 2).toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-700 font-bold flex justify-between text-emerald-400 print:text-black text-xs font-mono">
                <span>GROSS EARNINGS:</span>
                <span>₱{earnings.grossPay.toLocaleString()}</span>
              </div>
            </div>

            {/* DEDUCTIONS */}
            <div className="space-y-2">
              <h3 className="font-bold text-rose-400 print:text-rose-800 text-xs border-b border-slate-700 pb-1 uppercase tracking-wider">
                STATUTORY & LOAN DEDUCTIONS
              </h3>

              <div className="space-y-1.5 font-mono text-[11px] text-slate-300 print:text-black">
                <div className="flex justify-between">
                  <span>SSS EE Contribution:</span>
                  <span>₱{deductions.sssEmployee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>PhilHealth EE Share:</span>
                  <span>₱{deductions.philHealthEmployee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pag-IBIG Contribution:</span>
                  <span>₱{deductions.pagIbigEmployee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-rose-400 print:text-black">
                  <span>BIR Withholding Tax:</span>
                  <span>₱{deductions.withholdingTax.toLocaleString()}</span>
                </div>
                {deductions.sssLoanDeduction > 0 && (
                  <div className="flex justify-between text-purple-400 print:text-black">
                    <span>SSS Loan Deduction:</span>
                    <span>₱{deductions.sssLoanDeduction.toLocaleString()}</span>
                  </div>
                )}
                {deductions.pagIbigLoanDeduction > 0 && (
                  <div className="flex justify-between text-purple-400 print:text-black">
                    <span>Pag-IBIG Loan Deduction:</span>
                    <span>₱{deductions.pagIbigLoanDeduction.toLocaleString()}</span>
                  </div>
                )}
                {deductions.companyAdvanceDeduction > 0 && (
                  <div className="flex justify-between text-purple-400 print:text-black">
                    <span>Company Advance:</span>
                    <span>₱{deductions.companyAdvanceDeduction.toLocaleString()}</span>
                  </div>
                )}
                {deductions.latePenaltyDeduction > 0 && (
                  <div className="flex justify-between text-amber-400 print:text-black">
                    <span>Late Deductions ({payslip.lateMinutesTotal}m):</span>
                    <span>₱{deductions.latePenaltyDeduction.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-700 font-bold flex justify-between text-rose-400 print:text-black text-xs font-mono">
                <span>TOTAL DEDUCTIONS:</span>
                <span>₱{deductions.totalDeductions.toLocaleString()}</span>
              </div>
            </div>

          </div>

          {/* NET TAKE HOME PAY BOX */}
          <div className="bg-emerald-950/40 border-2 border-emerald-500/50 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-2 print:bg-gray-100 print:border-black">
            <div>
              <span className="text-xs uppercase font-extrabold text-emerald-400 print:text-black block">
                NET TAKE-HOME PAY
              </span>
              <p className="text-xs italic text-slate-300 print:text-black mt-1 font-serif">
                "{netPayInWords}"
              </p>
            </div>

            <div className="text-right">
              <span className="text-2xl font-black font-mono text-emerald-400 print:text-black">
                ₱{netPay.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Signatures & Certification Block */}
          <div className="pt-6 grid grid-cols-2 gap-8 text-[11px] text-slate-400 print:text-black">
            <div className="border-t border-slate-700 pt-2 text-center print:border-black">
              <p className="font-bold text-slate-200 print:text-black">HR & Payroll Department</p>
              <p className="text-[10px] text-slate-500 print:text-gray-600 mt-0.5">Approved & Certified Correct</p>
            </div>
            <div className="border-t border-slate-700 pt-2 text-center print:border-black">
              <p className="font-bold text-slate-200 print:text-black">{employee.firstName} {employee.lastName}</p>
              <p className="text-[10px] text-slate-500 print:text-gray-600 mt-0.5">Employee Acknowledgment Signature</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
