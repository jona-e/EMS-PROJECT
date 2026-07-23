import React, { useState } from 'react';
import { UserSession, Employee, Role } from '../types';
import { 
  ShieldCheck, 
  UserCheck, 
  Lock, 
  X, 
  Building2, 
  KeyRound,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSession: UserSession;
  employees: Employee[];
  onSelectUserSession: (session: UserSession) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  currentSession,
  employees,
  onSelectUserSession
}) => {
  if (!isOpen) return null;

  const juan = employees.find(e => e.employeeCode === 'TJ-2026-101') || employees[0];
  const maria = employees.find(e => e.employeeCode === 'MD-2026-201') || employees[4];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 text-white space-y-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">System Role & User Access Switcher</h3>
              <p className="text-xs text-slate-400">Triple J & MD IT SOLUTIONS Access Portal</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Account Options */}
        <div className="space-y-3">
          
          {/* Admin Role */}
          <button
            onClick={() => {
              onSelectUserSession({
                role: 'ADMIN',
                isLoggedIn: true,
                name: 'HR & Payroll Director',
                email: 'hr.director@triplej-mdit.ph',
                companyId: 'ALL'
              });
              onClose();
            }}
            className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
              currentSession.role === 'ADMIN'
                ? 'bg-purple-600/20 border-purple-500 text-white shadow-lg shadow-purple-950/50'
                : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center font-bold text-white text-sm">
                HR
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-sm">HR & Payroll Administrator</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                    Full Admin View
                  </span>
                </div>
                <p className="text-xs text-slate-400">Manage all employees, run batch payroll, approve loans & timecards</p>
              </div>
            </div>
            {currentSession.role === 'ADMIN' && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
          </button>

          {/* Employee 1: Juan Dela Cruz (Triple J) */}
          {juan && (
            <button
              onClick={() => {
                onSelectUserSession({
                  role: 'EMPLOYEE',
                  employeeId: juan.id,
                  companyId: 'TRIPLE_J',
                  isLoggedIn: true,
                  name: `${juan.firstName} ${juan.lastName}`,
                  email: juan.email
                });
                onClose();
              }}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                currentSession.employeeId === juan.id
                  ? 'bg-sky-600/20 border-sky-500 text-white shadow-lg shadow-sky-950/50'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <img
                  src={juan.avatarUrl}
                  alt={juan.firstName}
                  className="w-10 h-10 rounded-lg object-cover border border-slate-700"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-bold text-sm">{juan.firstName} {juan.lastName}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
                      Triple J Staff
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{juan.position} • {juan.employeeCode}</p>
                </div>
              </div>
              {currentSession.employeeId === juan.id && <CheckCircle2 className="w-5 h-5 text-sky-400" />}
            </button>
          )}

          {/* Employee 2: Maria Santos (MD IT) */}
          {maria && (
            <button
              onClick={() => {
                onSelectUserSession({
                  role: 'EMPLOYEE',
                  employeeId: maria.id,
                  companyId: 'MD_IT_SOLUTIONS',
                  isLoggedIn: true,
                  name: `${maria.firstName} ${maria.lastName}`,
                  email: maria.email
                });
                onClose();
              }}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                currentSession.employeeId === maria.id
                  ? 'bg-purple-600/20 border-purple-500 text-white shadow-lg shadow-purple-950/50'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <img
                  src={maria.avatarUrl}
                  alt={maria.firstName}
                  className="w-10 h-10 rounded-lg object-cover border border-slate-700"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-bold text-sm">{maria.firstName} {maria.lastName}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                      MD IT Staff
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{maria.position} • {maria.employeeCode}</p>
                </div>
              </div>
              {currentSession.employeeId === maria.id && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
            </button>
          )}

        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400">
          💡 Switch roles freely to view personal payslips, clock-in logs, or administrative payroll controls.
        </div>

      </div>
    </div>
  );
};
