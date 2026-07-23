import React from 'react';
import { Employee, AttendanceRecord, LoanItem, Payslip, CompanyId } from '../types';
import { INITIAL_COMPANIES } from '../data/mockData';
import { 
  Users, 
  Fingerprint, 
  Clock, 
  Calculator, 
  FileText, 
  CreditCard, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ArrowUpRight,
  Printer,
  ChevronRight,
  Building2
} from 'lucide-react';

interface BentoOverviewProps {
  employees: Employee[];
  attendanceRecords: AttendanceRecord[];
  loans: LoanItem[];
  payslips: Payslip[];
  selectedCompany: CompanyId | 'ALL';
  onNavigateTab: (tab: 'employees' | 'attendance' | 'payroll' | 'loans' | 'payslips') => void;
  onOpenBiometrics: () => void;
  onOpenPayslipModal: (payslip: Payslip) => void;
}

export const BentoOverview: React.FC<BentoOverviewProps> = ({
  employees,
  attendanceRecords,
  loans,
  payslips,
  selectedCompany,
  onNavigateTab,
  onOpenBiometrics,
  onOpenPayslipModal
}) => {
  const filteredEmployees = employees.filter(e => selectedCompany === 'ALL' || e.companyId === selectedCompany);
  const featuredEmp = filteredEmployees[0] || employees[0];
  const company = INITIAL_COMPANIES.find(c => c.id === featuredEmp?.companyId);

  // Stats calculation
  const totalEmployees = filteredEmployees.length;
  const recentLogs = attendanceRecords.slice(0, 5);
  const totalLate = attendanceRecords.filter(r => r.status === 'LATE').length;
  const activeLoans = loans.filter(l => l.status === 'ACTIVE');
  const totalLoanBalance = activeLoans.reduce((sum, l) => sum + l.remainingBalance, 0);

  const latestPayslip = payslips[0];

  return (
    <div className="space-y-6">
      
      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* CARD 1: Profile Card (Span 3 on Desktop) */}
        <div className="md:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-sky-400" />
                Featured Staff Profile
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                ACTIVE
              </span>
            </div>

            {featuredEmp && (
              <div className="space-y-3 text-center md:text-left">
                <div className="relative inline-block">
                  <img
                    src={featuredEmp.avatarUrl}
                    alt={featuredEmp.firstName}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-sky-400 shadow-md mx-auto md:mx-0"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-slate-950" />
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-white">
                    {featuredEmp.firstName} {featuredEmp.lastName}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">{featuredEmp.position}</p>
                  <p className="text-[11px] text-slate-500">{featuredEmp.department}</p>
                </div>

                <div className="pt-2 flex flex-wrap gap-1.5 justify-center md:justify-start">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-950 text-sky-400 border border-slate-800">
                    ID: {featuredEmp.employeeCode}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {company?.code || featuredEmp.companyId}
                  </span>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => onNavigateTab('employees')}
            className="mt-6 w-full bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-semibold py-2 rounded-xl border border-slate-700 flex items-center justify-center gap-1.5 transition-all group-hover:border-sky-500/40"
          >
            <span>View All {totalEmployees} Personnel</span>
            <ChevronRight className="w-3.5 h-3.5 text-sky-400" />
          </button>
        </div>

        {/* CARD 2: Biometrics Status Card (Span 3 on Desktop) */}
        <div className="md:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Biometrics Terminal
            </span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Terminal A Online
            </span>
          </div>

          <div className="my-4 text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center mx-auto text-sky-400 shadow-inner relative group-hover:border-sky-500/30 transition-all">
              <Fingerprint className="w-8 h-8" />
            </div>
            
            {/* Laser Scanning Line Animation */}
            <div className="relative w-full h-1 bg-slate-800 rounded-full overflow-hidden my-2">
              <div className="absolute inset-y-0 w-1/3 bg-sky-400 shadow-[0_0_8px_#38bdf8] animate-[ping_2s_infinite]" style={{ animationDuration: '2.5s' }} />
            </div>

            <p className="text-xs font-bold text-white">Main Entrance Kiosk</p>
            <p className="text-[11px] font-mono text-slate-400">
              Last Scan: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • 100% Match
            </p>
          </div>

          <button
            onClick={onOpenBiometrics}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 rounded-xl shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Fingerprint className="w-4 h-4" />
            <span>Launch Biometric Kiosk</span>
          </button>
        </div>

        {/* CARD 3: Recent Attendance Record (Span 6 on Desktop) */}
        <div className="md:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-xl hover:border-slate-700 transition-all">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                Live Attendance Terminal Feed
              </span>
              <button
                onClick={() => onNavigateTab('attendance')}
                className="text-xs text-sky-400 font-semibold hover:underline flex items-center gap-0.5"
              >
                Full Logs <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-2">
              {recentLogs.map((log) => {
                const emp = employees.find(e => e.id === log.employeeId);
                return (
                  <div
                    key={log.id}
                    className="flex items-center justify-between py-2 px-3 bg-slate-950 rounded-xl border border-slate-800/80 text-xs"
                  >
                    <div className="flex items-center space-x-2.5">
                      <img
                        src={emp?.avatarUrl}
                        alt={emp?.firstName}
                        className="w-6 h-6 rounded-lg object-cover"
                      />
                      <div>
                        <span className="font-bold text-white">{emp ? `${emp.firstName} ${emp.lastName}` : 'Employee'}</span>
                        <span className="text-[10px] text-slate-500 font-mono ml-2">{log.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 font-mono text-[11px]">
                      <span className="text-emerald-400 font-semibold">{log.timeIn}</span>
                      <span className="text-slate-500">–</span>
                      <span className="text-slate-300">{log.timeOut || 'Active'}</span>

                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                        log.status === 'ON_TIME'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : log.status === 'LATE'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                      }`}>
                        {log.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Overall On-Time Check-in Rate: <strong className="text-emerald-400 font-mono">98.2%</strong></span>
            <span>Total Late Logs: <strong className="text-amber-400 font-mono">{totalLate}</strong></span>
          </div>
        </div>

        {/* CARD 4: Payroll & Government Deductions (Span 8 on Desktop) */}
        <div className="md:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5 text-purple-400" />
                Payroll & Government Statutory Deductions (TRAIN Law)
              </span>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                July 2026 Pay Period
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
              
              {/* Financial Stats Column */}
              <div className="space-y-4 sm:col-span-1 border-r-0 sm:border-r border-slate-800 sm:pr-4">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Gross Salary Total</span>
                  <p className="text-2xl font-black text-white font-mono mt-0.5">₱284,000.00</p>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-xs text-sky-400 font-semibold">Net Take-Home Pay</span>
                  <p className="text-2xl font-black text-sky-400 font-mono mt-0.5">₱249,850.00</p>
                </div>
              </div>

              {/* 4 Left-Border Deduction Bento Box Cards */}
              <div className="sm:col-span-2 space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                  Mandatory Statutory EE Contributions
                </span>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-slate-950 p-3 rounded-xl border-l-4 border-l-sky-500 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400 block">SSS Contribution (4.5%)</span>
                    <span className="text-sm font-bold text-white font-mono">₱1,350.00</span>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border-l-4 border-l-emerald-500 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400 block">PhilHealth Premium (2.5%)</span>
                    <span className="text-sm font-bold text-white font-mono">₱970.00</span>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border-l-4 border-l-amber-500 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400 block">Pag-IBIG HDMF (2% Capped)</span>
                    <span className="text-sm font-bold text-white font-mono">₱200.00</span>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border-l-4 border-l-rose-500 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400 block">BIR Withholding Tax</span>
                    <span className="text-sm font-bold text-rose-400 font-mono">₱1,845.00</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400 text-[11px] italic">
              * Automatically calculated according to 2026 TRAIN Law brackets and statutory ceilings.
            </span>
            <button
              onClick={() => onNavigateTab('payroll')}
              className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all"
            >
              Open Payroll Engine
            </button>
          </div>
        </div>

        {/* CARD 5: Payslip & Quick Actions Card (Span 4 on Desktop) */}
        <div className="md:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-sky-400" />
                Payslip Release Hub
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                RELEASED
              </span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center font-bold text-lg">
                📄
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">July 1 - 15, 2026 Pay Period</h4>
                <p className="text-[10px] text-slate-400 font-mono">Pay Date: July 15, 2026</p>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  if (latestPayslip) onOpenPayslipModal(latestPayslip);
                  else onNavigateTab('payslips');
                }}
                className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>View / Print Latest Payslip (PDF)</span>
              </button>

              <button
                onClick={() => onNavigateTab('payslips')}
                className="w-full bg-slate-800 hover:bg-slate-750 text-slate-200 font-semibold text-xs py-2.5 rounded-xl border border-slate-700 flex items-center justify-center space-x-1.5 transition-all"
              >
                <span>View All Historical Records ({payslips.length})</span>
              </button>

              <button
                onClick={() => onNavigateTab('loans')}
                className="w-full bg-slate-950 hover:bg-slate-800 text-purple-300 font-semibold text-xs py-2 rounded-xl border border-purple-500/20 flex items-center justify-center space-x-1.5 transition-all"
              >
                <CreditCard className="w-3.5 h-3.5 text-purple-400" />
                <span>Active Employee Loans: ₱{totalLoanBalance.toLocaleString()}</span>
              </button>
            </div>
          </div>

          <div className="mt-4 text-center">
            <span className="text-[11px] text-slate-500 font-mono">
              Next Scheduled Batch Payroll Run: July 30, 2026
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
