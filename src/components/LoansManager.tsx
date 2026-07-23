import React, { useState } from 'react';
import { LoanItem, Employee, CompanyId } from '../types';
import { 
  CreditCard, 
  PlusCircle, 
  Search, 
  CheckCircle2, 
  X, 
  DollarSign, 
  Building2, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { INITIAL_COMPANIES } from '../data/mockData';

interface LoansManagerProps {
  loans: LoanItem[];
  employees: Employee[];
  selectedCompany: CompanyId | 'ALL';
  onAddLoan: (loan: LoanItem) => void;
}

export const LoansManager: React.FC<LoansManagerProps> = ({
  loans,
  employees,
  selectedCompany,
  onAddLoan
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id || '');
  const [loanType, setLoanType] = useState<'SSS_LOAN' | 'PAGIBIG_LOAN' | 'COMPANY_ADVANCE' | 'EMERGENCY_LOAN'>('SSS_LOAN');
  const [title, setTitle] = useState('SSS Salary Loan 2026');
  const [totalAmount, setTotalAmount] = useState(20000);
  const [monthlyAmortization, setMonthlyAmortization] = useState(1000);

  const filteredLoans = loans.filter((loan) => {
    const emp = employees.find(e => e.id === loan.employeeId);
    if (!emp) return false;
    return selectedCompany === 'ALL' || emp.companyId === selectedCompany;
  });

  const totalActiveBalance = filteredLoans.reduce((acc, curr) => acc + curr.remainingBalance, 0);

  const handleSaveLoan = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find(e => e.id === selectedEmpId);
    if (!emp) return;

    const newLoan: LoanItem = {
      id: `loan-${Date.now()}`,
      employeeId: emp.id,
      type: loanType,
      title,
      totalAmount: Number(totalAmount),
      remainingBalance: Number(totalAmount),
      monthlyAmortization: Number(monthlyAmortization),
      deductionPerPayPeriod: Number(monthlyAmortization) / 2,
      startDate: new Date().toISOString().split('T')[0],
      status: 'ACTIVE'
    };

    onAddLoan(newLoan);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Employee Loans & Salary Cash Advances
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
              Automatic Payroll Amortization
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track SSS Salary Loans, Pag-IBIG Multi-Purpose Loans, and Emergency Company Cash Advances.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-2 transition-all shadow-lg shadow-purple-950/50 hover:shadow-purple-900/30 active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Register New Employee Loan</span>
        </button>
      </div>

      {/* KPI Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 font-medium block">Total Active Outstanding Loans</span>
          <p className="text-2xl font-bold font-mono text-purple-400 mt-1">
            ₱{totalActiveBalance.toLocaleString()}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {filteredLoans.length} active loan accounts deducting semi-monthly
          </p>
        </div>
      </div>

      {/* Loans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredLoans.map((loan) => {
          const emp = employees.find(e => e.id === loan.employeeId);
          const company = INITIAL_COMPANIES.find(c => c.id === emp?.companyId);
          const progress = Math.min(100, Math.round(((loan.totalAmount - loan.remainingBalance) / loan.totalAmount) * 100));

          return (
            <div key={loan.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    loan.type === 'SSS_LOAN'
                      ? 'bg-sky-500/10 text-sky-400 border-sky-500/20'
                      : loan.type === 'PAGIBIG_LOAN'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                  }`}>
                    {loan.type.replace('_', ' ')}
                  </span>
                  <h3 className="font-bold text-white text-sm mt-1.5">{loan.title}</h3>
                  <p className="text-xs text-slate-400">
                    {emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown'} ({company?.code})
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Remaining</span>
                  <span className="font-mono font-bold text-purple-400 text-sm">
                    ₱{loan.remainingBalance.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-[11px] text-slate-400 font-mono mb-1">
                  <span>Paid: ₱{(loan.totalAmount - loan.remainingBalance).toLocaleString()}</span>
                  <span>Total: ₱{loan.totalAmount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-purple-500 h-full transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>
              </div>

              {/* Amortization Footer */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300 font-mono">
                <span>Monthly Amortization: ₱{loan.monthlyAmortization.toLocaleString()}</span>
                <span className="text-emerald-400 font-semibold">
                  Semi-monthly: ₱{(loan.deductionPerPayPeriod).toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Loan Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white">Register New Employee Loan</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLoan} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Employee</label>
                <select
                  value={selectedEmpId}
                  onChange={(e) => setSelectedEmpId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      [{emp.employeeCode}] {emp.firstName} {emp.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Loan Category</label>
                  <select
                    value={loanType}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      setLoanType(val);
                      if (val === 'SSS_LOAN') setTitle('SSS Salary Loan');
                      else if (val === 'PAGIBIG_LOAN') setTitle('Pag-IBIG Multi-Purpose Loan');
                      else setTitle('Company Emergency Cash Advance');
                    }}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="SSS_LOAN">SSS Salary Loan</option>
                    <option value="PAGIBIG_LOAN">Pag-IBIG Loan</option>
                    <option value="COMPANY_ADVANCE">Company Emergency Advance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Loan Title / Description</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Total Approved Amount (₱)</label>
                  <input
                    type="number"
                    required
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-purple-300 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Monthly Amortization (₱)</label>
                  <input
                    type="number"
                    required
                    value={monthlyAmortization}
                    onChange={(e) => setMonthlyAmortization(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-emerald-400 font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end space-x-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-4 py-2 rounded-xl"
                >
                  Save Loan Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
