import React, { useState } from 'react';
import { AttendanceRecord, Employee, CompanyId, AttendanceStatus } from '../types';
import { INITIAL_COMPANIES } from '../data/mockData';
import { 
  Clock, 
  Calendar, 
  Search, 
  Download, 
  PlusCircle, 
  AlertTriangle, 
  CheckCircle2, 
  X, 
  Fingerprint, 
  Camera, 
  FileSpreadsheet,
  Edit2
} from 'lucide-react';

interface AttendanceTrackerProps {
  attendanceRecords: AttendanceRecord[];
  employees: Employee[];
  selectedCompany: CompanyId | 'ALL';
  onAddManualRecord: (record: AttendanceRecord) => void;
  onOpenBiometrics: () => void;
}

export const AttendanceTracker: React.FC<AttendanceTrackerProps> = ({
  attendanceRecords,
  employees,
  selectedCompany,
  onAddManualRecord,
  onOpenBiometrics
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);

  // Manual Log Form state
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id || '');
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeIn, setTimeIn] = useState('08:00 AM');
  const [timeOut, setTimeOut] = useState('05:00 PM');
  const [status, setStatus] = useState<AttendanceStatus>('ON_TIME');
  const [lateMins, setLateMins] = useState(0);
  const [otHours, setOtHours] = useState(0);
  const [notes, setNotes] = useState('Official Business / Site Visit');

  // Filter attendance records
  const filteredRecords = attendanceRecords.filter((rec) => {
    const matchesCompany = selectedCompany === 'ALL' || rec.companyId === selectedCompany;
    const matchesStatus = statusFilter === 'ALL' || rec.status === statusFilter;
    
    const emp = employees.find(e => e.id === rec.employeeId);
    const empName = emp ? `${emp.firstName} ${emp.lastName}` : '';
    const empCode = emp ? emp.employeeCode : '';

    const matchesQuery = 
      empName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      empCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.date.includes(searchQuery);

    return matchesCompany && matchesStatus && matchesQuery;
  });

  // Calculate Metrics
  const totalLogs = filteredRecords.length;
  const onTimeCount = filteredRecords.filter(r => r.status === 'ON_TIME').length;
  const lateCount = filteredRecords.filter(r => r.status === 'LATE').length;
  const otCount = filteredRecords.filter(r => r.status === 'OVERTIME').length;
  const onTimePercentage = totalLogs > 0 ? Math.round((onTimeCount / totalLogs) * 100) : 100;
  const totalLateMins = filteredRecords.reduce((acc, curr) => acc + (curr.lateMinutes || 0), 0);
  const totalOTHours = filteredRecords.reduce((acc, curr) => acc + (curr.overtimeHours || 0), 0);

  // CSV Export handler
  const handleExportCSV = () => {
    const headers = ['Record ID', 'Employee Code', 'Employee Name', 'Company', 'Date', 'Time In', 'Time Out', 'Status', 'Late (Mins)', 'OT (Hours)', 'Verification'];
    const rows = filteredRecords.map(r => {
      const emp = employees.find(e => e.id === r.employeeId);
      return [
        r.id,
        emp?.employeeCode || '',
        `"${emp?.firstName || ''} ${emp?.lastName || ''}"`,
        r.companyId,
        r.date,
        r.timeIn,
        r.timeOut || 'N/A',
        r.status,
        r.lateMinutes,
        r.overtimeHours,
        r.verificationMethod
      ].join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `TripleJ_MDIT_Attendance_Logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveManualRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find(e => e.id === selectedEmpId);
    if (!emp) return;

    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId: emp.id,
      companyId: emp.companyId,
      date: logDate,
      timeIn,
      timeOut,
      status,
      lateMinutes: Number(lateMins) || 0,
      overtimeHours: Number(otHours) || 0,
      workHours: 8,
      verificationMethod: 'MANUAL_HR',
      notes
    };

    onAddManualRecord(newRecord);
    setIsManualModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Biometric Attendance Logs & Timecards
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold">
              Live Terminal Logs
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time biometric attendance records, clock-in/out timestamps, late minutes, and overtime tracking.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenBiometrics}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-2 transition-all shadow-lg shadow-emerald-950/50 hover:shadow-emerald-900/30 active:scale-95"
          >
            <Fingerprint className="w-4 h-4" />
            <span>Launch Biometric Kiosk</span>
          </button>

          <button
            onClick={() => setIsManualModalOpen(true)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>HR Manual Adjustment</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-all"
            title="Export CSV"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <span className="text-xs text-slate-400 font-medium block">On-Time Rate</span>
          <p className="text-xl font-bold text-emerald-400 mt-1">{onTimePercentage}%</p>
          <span className="text-[10px] text-slate-500">{onTimeCount} of {totalLogs} logs on time</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <span className="text-xs text-slate-400 font-medium block">Late Incidents</span>
          <p className="text-xl font-bold text-amber-400 mt-1">{lateCount} Logs</p>
          <span className="text-[10px] text-slate-500">{totalLateMins} total late minutes</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <span className="text-xs text-slate-400 font-medium block">Approved Overtime</span>
          <p className="text-xl font-bold text-sky-400 mt-1">{totalOTHours} Hours</p>
          <span className="text-[10px] text-slate-500">{otCount} OT shifts logged</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
          <span className="text-xs text-slate-400 font-medium block">Verification Rate</span>
          <p className="text-xl font-bold text-purple-400 mt-1">100%</p>
          <span className="text-[10px] text-slate-500">Encrypted Biometrics Hash</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative md:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by Employee Name, Code or Date (YYYY-MM-DD)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="ON_TIME">On Time</option>
            <option value="LATE">Late</option>
            <option value="OVERTIME">Overtime</option>
            <option value="ABSENT">Absent</option>
          </select>
        </div>
      </div>

      {/* Attendance Logs Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Time In</th>
                <th className="py-3 px-4">Time Out</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Late / OT</th>
                <th className="py-3 px-4">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500 text-xs">
                    No attendance logs found matching filters.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => {
                  const emp = employees.find(e => e.id === rec.employeeId);
                  const company = INITIAL_COMPANIES.find(c => c.id === rec.companyId);

                  return (
                    <tr key={rec.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-4 font-mono font-medium text-slate-200">
                        {rec.date}
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <img
                            src={emp?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                            alt={emp?.firstName}
                            className="w-7 h-7 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-bold text-slate-100">{emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown'}</p>
                            <p className="text-[10px] font-mono text-slate-400">{emp?.employeeCode}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          rec.companyId === 'TRIPLE_J'
                            ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                            : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                        }`}>
                          {company?.code}
                        </span>
                      </td>

                      <td className="py-3 px-4 font-mono text-emerald-400 font-semibold">
                        {rec.timeIn}
                      </td>

                      <td className="py-3 px-4 font-mono text-slate-300">
                        {rec.timeOut || '—'}
                      </td>

                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                          rec.status === 'ON_TIME'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : rec.status === 'LATE'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                            : rec.status === 'OVERTIME'
                            ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}>
                          {rec.status}
                        </span>
                      </td>

                      <td className="py-3 px-4 font-mono text-[11px]">
                        {rec.lateMinutes > 0 && (
                          <span className="text-amber-400 block">Late: {rec.lateMinutes}m</span>
                        )}
                        {rec.overtimeHours > 0 && (
                          <span className="text-sky-400 block">OT: +{rec.overtimeHours}h</span>
                        )}
                        {rec.lateMinutes === 0 && rec.overtimeHours === 0 && (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>

                      <td className="py-3 px-4">
                        <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                          {rec.verificationMethod === 'FINGERPRINT' && <Fingerprint className="w-3.5 h-3.5 text-emerald-400" />}
                          {rec.verificationMethod === 'FACE_ID' && <Camera className="w-3.5 h-3.5 text-purple-400" />}
                          {rec.verificationMethod}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Timecard Adjustment Modal */}
      {isManualModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Edit2 className="w-4 h-4 text-sky-400" /> HR Timecard Manual Adjustment
              </h3>
              <button onClick={() => setIsManualModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveManualRecord} className="space-y-4 text-xs">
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

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Date</label>
                  <input
                    type="date"
                    value={logDate}
                    onChange={(e) => setLogDate(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Time In</label>
                  <input
                    type="text"
                    value={timeIn}
                    onChange={(e) => setTimeIn(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-emerald-400 font-mono"
                    placeholder="08:00 AM"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Time Out</label>
                  <input
                    type="text"
                    value={timeOut}
                    onChange={(e) => setTimeOut(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 font-mono"
                    placeholder="05:00 PM"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as AttendanceStatus)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="ON_TIME">ON_TIME</option>
                    <option value="LATE">LATE</option>
                    <option value="OVERTIME">OVERTIME</option>
                    <option value="ABSENT">ABSENT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Late (Mins)</label>
                  <input
                    type="number"
                    value={lateMins}
                    onChange={(e) => setLateMins(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-amber-400 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">OT (Hours)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={otHours}
                    onChange={(e) => setOtHours(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sky-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">HR Notes / Purpose</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  placeholder="Official Business trip / Site Inspection"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsManualModalOpen(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-4 py-2 rounded-xl"
                >
                  Save Timecard
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
