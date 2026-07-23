import React from 'react';
import { CompanyId, Role, UserSession } from '../types';
import { INITIAL_COMPANIES } from '../data/mockData';
import { 
  Building2, 
  Fingerprint, 
  Users, 
  Clock, 
  Calculator, 
  FileText, 
  CreditCard, 
  ShieldCheck, 
  LogOut, 
  RefreshCw,
  Sparkles,
  ChevronDown,
  UserCheck,
  LayoutGrid
} from 'lucide-react';
import { resetDemoData } from '../utils/storage';

interface NavbarProps {
  activeTab: 'overview' | 'employees' | 'attendance' | 'payroll' | 'loans' | 'payslips';
  setActiveTab: (tab: 'overview' | 'employees' | 'attendance' | 'payroll' | 'loans' | 'payslips') => void;
  selectedCompany: CompanyId | 'ALL';
  setSelectedCompany: (company: CompanyId | 'ALL') => void;
  userSession: UserSession;
  setUserSession: (session: UserSession) => void;
  onOpenBiometrics: () => void;
  onOpenLoginModal: () => void;
  onRunAISummary?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedCompany,
  setSelectedCompany,
  userSession,
  onOpenBiometrics,
  onOpenLoginModal,
  onRunAISummary
}) => {
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit', 
    hour12: true 
  });
  const currentDate = new Date().toLocaleDateString('en-PH', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 shadow-lg">
      {/* Top Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Company Selector */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="flex -space-x-1" style={{ width: '49px' }}>
                <div className="w-9 h-9 rounded-lg bg-sky-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-slate-900 shadow-sm">
                  TJ
                </div>
                <div className="w-9 h-9 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-slate-900 shadow-sm">
                  MD
                </div>
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-1.5" style={{ marginLeft: '-9px' }}>
                  Triple J & MD IT
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-normal border border-slate-700 hidden sm:inline-block">
                    HRIS & Payroll
                  </span>
                </h1>
                <p className="text-xs text-slate-400 hidden sm:block" style={{ fontSize: '11px', marginLeft: '-8px', width: '296.859px' }}>
                  Biometric Attendance & Govt Deduction System
                </p>
              </div>
            </div>

            {/* Company Filter Dropdown */}
            <div className="relative pl-2 border-l border-slate-800">
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value as CompanyId | 'ALL')}
                className="bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-medium rounded-lg px-3 py-1.5 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all cursor-pointer"
              >
                <option value="ALL">🏢 All Companies (Triple J + MD IT)</option>
                <option value="TRIPLE_J">🏗️ Triple J Enterprises</option>
                <option value="MD_IT_SOLUTIONS">💻 MD IT SOLUTIONS Inc.</option>
              </select>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-3">
            
            {/* Real-time Clock */}
            <div className="hidden lg:flex flex-col items-end text-xs text-slate-400 pr-2">
              <span className="font-mono text-slate-200 font-semibold" style={{ fontSize: '13px' }}>{currentTime}</span>
              <span>{currentDate} (PHT)</span>
            </div>

            {/* Biometrics Terminal Launcher */}
            <button
              onClick={onOpenBiometrics}
              className="relative group bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-2 rounded-lg flex items-center space-x-2 transition-all shadow-md hover:shadow-emerald-900/30 active:scale-95"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <Fingerprint className="w-4 h-4" />
              <span className="hidden sm:inline">Biometric Kiosk</span>
            </button>

            {/* User Profile / Login Selector */}
            <button
              onClick={onOpenLoginModal}
              className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition-all text-xs"
            >
              <div className="w-6 h-6 rounded-full bg-slate-600 flex items-center justify-center text-white text-xs font-semibold">
                {userSession.role === 'ADMIN' ? 'A' : 'E'}
              </div>
              <div className="text-left hidden sm:block">
                <p className="font-medium text-slate-100 leading-none">{userSession.name}</p>
                <p className="text-[10px] text-slate-400 leading-none mt-1">
                  {userSession.role === 'ADMIN' ? 'HR / Payroll Admin' : 'Employee Access'}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Reset Data button */}
            <button
              onClick={resetDemoData}
              title="Reset Demo Data"
              className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-slate-950/80 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto py-1 scrollbar-none">
          <nav className="flex space-x-1 sm:space-x-2">
            
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-all ${
                activeTab === 'overview'
                  ? 'bg-sky-600/20 text-sky-400 border border-sky-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <LayoutGrid className="w-4 h-4 text-sky-400" />
              <span>Bento Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('employees')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-medium rounded-md transition-all ${
                activeTab === 'employees'
                  ? 'bg-sky-600/20 text-sky-400 border border-sky-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Employees</span>
            </button>

            <button
              onClick={() => setActiveTab('attendance')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-medium rounded-md transition-all ${
                activeTab === 'attendance'
                  ? 'bg-sky-600/20 text-sky-400 border border-sky-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Attendance Logs</span>
            </button>

            <button
              onClick={() => setActiveTab('payroll')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-medium rounded-md transition-all ${
                activeTab === 'payroll'
                  ? 'bg-sky-600/20 text-sky-400 border border-sky-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Payroll System (Govt Deductions)</span>
            </button>

            <button
              onClick={() => setActiveTab('loans')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-medium rounded-md transition-all ${
                activeTab === 'loans'
                  ? 'bg-sky-600/20 text-sky-400 border border-sky-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Loans & Advances</span>
            </button>

            <button
              onClick={() => setActiveTab('payslips')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-medium rounded-md transition-all ${
                activeTab === 'payslips'
                  ? 'bg-sky-600/20 text-sky-400 border border-sky-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Payslip Generator</span>
            </button>

          </nav>

          {/* AI HR Auditor button */}
          {onRunAISummary && (
            <button
              onClick={onRunAISummary}
              className="text-xs bg-gradient-to-r from-purple-600/20 to-sky-600/20 hover:from-purple-600/30 hover:to-sky-600/30 text-purple-300 border border-purple-500/30 px-3 py-1.5 rounded-md flex items-center space-x-1.5 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>AI HR Auditor</span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
};
