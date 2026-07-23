import React, { useState } from 'react';
import { Employee, CompanyId, EmploymentType } from '../types';
import { INITIAL_COMPANIES } from '../data/mockData';
import { 
  UserPlus, 
  Search, 
  Filter, 
  Building2, 
  CreditCard, 
  ShieldCheck, 
  Edit3, 
  Trash2, 
  Fingerprint, 
  X, 
  CheckCircle2, 
  Eye,
  Building,
  DollarSign,
  Phone,
  Mail,
  Calendar
} from 'lucide-react';

interface EmployeeManagementProps {
  employees: Employee[];
  selectedCompany: CompanyId | 'ALL';
  onSaveEmployee: (employee: Employee) => void;
  onDeleteEmployee: (id: string) => void;
}

export const EmployeeManagement: React.FC<EmployeeManagementProps> = ({
  employees,
  selectedCompany,
  onSaveEmployee,
  onDeleteEmployee
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingEmployee, setViewingEmployee] = useState<Employee | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Employee>>({
    companyId: 'TRIPLE_J',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: 'Engineering & Ops',
    position: '',
    employmentType: 'FULL_TIME',
    dateHired: new Date().toISOString().split('T')[0],
    monthlyBasicSalary: 30000,
    allowances: {
      transportation: 2000,
      rice: 2000,
      communication: 1000
    },
    bankName: 'BDO Unibank',
    bankAccountNo: '',
    govNumbers: {
      sss: '',
      philHealth: '',
      pagIbig: '',
      tin: ''
    },
    biometricRegistered: true,
    biometricType: 'BOTH',
    pinCode: Math.floor(1000 + Math.random() * 9000).toString()
  });

  // Filter Employees
  const filteredEmployees = employees.filter((emp) => {
    const matchesCompany = selectedCompany === 'ALL' || emp.companyId === selectedCompany;
    const matchesDept = departmentFilter === 'ALL' || emp.department === departmentFilter;
    const matchesQuery = 
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.employeeCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCompany && matchesDept && matchesQuery;
  });

  const uniqueDepartments = Array.from(new Set(employees.map(e => e.department)));

  const handleOpenAddModal = () => {
    setEditingEmployee(null);
    setFormData({
      companyId: selectedCompany === 'ALL' ? 'TRIPLE_J' : selectedCompany,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      department: 'Engineering & Ops',
      position: '',
      employmentType: 'FULL_TIME',
      dateHired: new Date().toISOString().split('T')[0],
      monthlyBasicSalary: 35000,
      allowances: { transportation: 2000, rice: 2000, communication: 1000 },
      bankName: 'BDO Unibank',
      bankAccountNo: '',
      govNumbers: { sss: '', philHealth: '', pagIbig: '', tin: '' },
      biometricRegistered: true,
      biometricType: 'BOTH',
      pinCode: Math.floor(1000 + Math.random() * 9000).toString()
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (emp: Employee) => {
    setEditingEmployee(emp);
    setFormData({ ...emp });
    setIsModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.position) {
      alert('Please fill out Employee Name and Position');
      return;
    }

    const companyCode = formData.companyId === 'TRIPLE_J' ? 'TJ' : 'MD';
    const randomCode = Math.floor(100 + Math.random() * 900);

    const newEmp: Employee = {
      id: editingEmployee ? editingEmployee.id : `emp-${Date.now()}`,
      employeeCode: editingEmployee ? editingEmployee.employeeCode : `${companyCode}-2026-${randomCode}`,
      companyId: formData.companyId as CompanyId,
      firstName: formData.firstName || '',
      lastName: formData.lastName || '',
      email: formData.email || '',
      phone: formData.phone || '',
      department: formData.department || 'Operations',
      position: formData.position || '',
      employmentType: (formData.employmentType as EmploymentType) || 'FULL_TIME',
      dateHired: formData.dateHired || new Date().toISOString().split('T')[0],
      monthlyBasicSalary: Number(formData.monthlyBasicSalary) || 25000,
      allowances: {
        transportation: Number(formData.allowances?.transportation) || 0,
        rice: Number(formData.allowances?.rice) || 0,
        communication: Number(formData.allowances?.communication) || 0
      },
      bankName: formData.bankName || 'BDO',
      bankAccountNo: formData.bankAccountNo || '0000-0000-00',
      govNumbers: {
        sss: formData.govNumbers?.sss || '34-0000000-0',
        philHealth: formData.govNumbers?.philHealth || '12-00000000-0',
        pagIbig: formData.govNumbers?.pagIbig || '1210-0000-0000',
        tin: formData.govNumbers?.tin || '000-000-000-000'
      },
      biometricRegistered: formData.biometricRegistered ?? true,
      biometricType: formData.biometricType || 'BOTH',
      pinCode: formData.pinCode || '1234',
      avatarUrl: formData.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
    };

    onSaveEmployee(newEmp);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Control Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Employee Directory & Profiles
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/30 font-semibold">
              {filteredEmployees.length} Active Staff
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Manage Triple J and MD IT SOLUTIONS personnel, salary configurations, statutory IDs, and biometrics.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-2 transition-all shadow-lg shadow-sky-950/50 hover:shadow-sky-900/30 active:scale-95"
        >
          <UserPlus className="w-4 h-4" />
          <span>Register New Employee</span>
        </button>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative md:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by Employee Name, Code (e.g. TJ-2026-101), Position, or Email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {/* Department Filter */}
        <div>
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
          >
            <option value="ALL">All Departments</option>
            {uniqueDepartments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Employee Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((emp) => {
          const company = INITIAL_COMPANIES.find(c => c.id === emp.companyId);

          return (
            <div
              key={emp.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 transition-all shadow-md flex flex-col justify-between group"
            >
              <div>
                {/* Company Tag & Code */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border ${
                    emp.companyId === 'TRIPLE_J'
                      ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                      : 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                  }`}>
                    {company?.name || emp.companyId}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {emp.employeeCode}
                  </span>
                </div>

                {/* Profile Header */}
                <div className="flex items-start space-x-3.5">
                  <img
                    src={emp.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                    alt={emp.firstName}
                    className="w-14 h-14 rounded-xl object-cover border border-slate-700 shadow-sm"
                  />
                  <div>
                    <h3 className="font-bold text-slate-100 text-sm group-hover:text-sky-400 transition-colors">
                      {emp.firstName} {emp.lastName}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {emp.position}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {emp.department}
                    </p>
                  </div>
                </div>

                {/* Details Breakdown */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2 text-xs">
                  
                  {/* Basic Salary */}
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400 flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Basic Salary:
                    </span>
                    <span className="font-mono font-bold text-emerald-400">
                      ₱{emp.monthlyBasicSalary.toLocaleString()}/mo
                    </span>
                  </div>

                  {/* Gov Numbers Badge */}
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-[10px] space-y-1 font-mono text-slate-400">
                    <div className="flex justify-between">
                      <span>SSS: {emp.govNumbers.sss}</span>
                      <span>PHIC: {emp.govNumbers.philHealth}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>HDMF: {emp.govNumbers.pagIbig}</span>
                      <span>TIN: {emp.govNumbers.tin}</span>
                    </div>
                  </div>

                  {/* Biometric Status */}
                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Fingerprint className="w-3.5 h-3.5 text-emerald-400" /> Biometrics:
                    </span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Enrolled (PIN: {emp.pinCode})
                    </span>
                  </div>

                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setViewingEmployee(emp)}
                  className="text-xs text-slate-300 hover:text-white flex items-center space-x-1 font-medium hover:underline"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Full Profile</span>
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleOpenEditModal(emp)}
                    className="p-1.5 text-slate-400 hover:text-sky-400 hover:bg-slate-800 rounded-lg transition-colors"
                    title="Edit Employee"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete ${emp.firstName} ${emp.lastName}?`)) {
                        onDeleteEmployee(emp.id);
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
                    title="Delete Employee"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Add / Edit Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl my-8 overflow-hidden shadow-2xl text-white">
            
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-base text-white">
                {editingEmployee ? `Edit Employee: ${editingEmployee.employeeCode}` : 'Register New Personnel'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              
              {/* Company & Code */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Organization / Company *
                  </label>
                  <select
                    value={formData.companyId}
                    onChange={(e) => setFormData({ ...formData, companyId: e.target.value as CompanyId })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="TRIPLE_J">Triple J Enterprises</option>
                    <option value="MD_IT_SOLUTIONS">MD IT SOLUTIONS Inc.</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Employment Type
                  </label>
                  <select
                    value={formData.employmentType}
                    onChange={(e) => setFormData({ ...formData, employmentType: e.target.value as EmploymentType })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                  >
                    <option value="FULL_TIME">Full-Time Regular</option>
                    <option value="PROBATIONARY">Probationary</option>
                    <option value="CONTRACTUAL">Contractual</option>
                  </select>
                </div>
              </div>

              {/* Name fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName || ''}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                    placeholder="e.g. Juan"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName || ''}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                    placeholder="e.g. Dela Cruz"
                  />
                </div>
              </div>

              {/* Department & Position */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Department</label>
                  <input
                    type="text"
                    value={formData.department || ''}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                    placeholder="e.g. Software Engineering / Operations"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Position / Job Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.position || ''}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                    placeholder="e.g. Senior Civil Engineer"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Work Email</label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                    placeholder="juan@triplej.ph"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Mobile Phone</label>
                  <input
                    type="text"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                    placeholder="0917-000-0000"
                  />
                </div>
              </div>

              {/* Compensation */}
              <div className="pt-2 border-t border-slate-800">
                <h4 className="text-xs font-bold text-emerald-400 mb-2">Compensation & Bank Details</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">Monthly Basic Salary (PHP ₱) *</label>
                    <input
                      type="number"
                      required
                      value={formData.monthlyBasicSalary || ''}
                      onChange={(e) => setFormData({ ...formData, monthlyBasicSalary: Number(e.target.value) })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-emerald-300 font-mono focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">Bank Name</label>
                    <input
                      type="text"
                      value={formData.bankName || ''}
                      onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                      placeholder="e.g. BDO / BPI / UnionBank"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">Bank Account No.</label>
                    <input
                      type="text"
                      value={formData.bankAccountNo || ''}
                      onChange={(e) => setFormData({ ...formData, bankAccountNo: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-sky-500"
                      placeholder="1092-8821-00"
                    />
                  </div>
                </div>
              </div>

              {/* Philippine Statutory Numbers */}
              <div className="pt-2 border-t border-slate-800">
                <h4 className="text-xs font-bold text-sky-400 mb-2">Philippine Statutory Government IDs</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-300 mb-1">SSS No.</label>
                    <input
                      type="text"
                      value={formData.govNumbers?.sss || ''}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        govNumbers: { ...formData.govNumbers!, sss: e.target.value } 
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                      placeholder="34-0000000-0"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-300 mb-1">PhilHealth CRN</label>
                    <input
                      type="text"
                      value={formData.govNumbers?.philHealth || ''}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        govNumbers: { ...formData.govNumbers!, philHealth: e.target.value } 
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                      placeholder="12-00000000-0"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-300 mb-1">Pag-IBIG MID</label>
                    <input
                      type="text"
                      value={formData.govNumbers?.pagIbig || ''}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        govNumbers: { ...formData.govNumbers!, pagIbig: e.target.value } 
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                      placeholder="1210-0000-0000"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-300 mb-1">BIR TIN</label>
                    <input
                      type="text"
                      value={formData.govNumbers?.tin || ''}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        govNumbers: { ...formData.govNumbers!, tin: e.target.value } 
                      })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                      placeholder="000-000-000-000"
                    />
                  </div>
                </div>
              </div>

              {/* Biometrics PIN */}
              <div className="pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">Biometric Access PIN</h4>
                    <p className="text-[11px] text-slate-400">4-digit PIN used for biometric kiosk check-in</p>
                  </div>
                  <input
                    type="text"
                    maxLength={4}
                    value={formData.pinCode || ''}
                    onChange={(e) => setFormData({ ...formData, pinCode: e.target.value })}
                    className="w-24 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-center text-sm font-mono text-emerald-400 font-bold focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-lg transition-all"
                >
                  {editingEmployee ? 'Update Profile' : 'Save New Employee'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* View Full Employee Profile Drawer/Modal */}
      {viewingEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-6 text-white space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <img
                  src={viewingEmployee.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                  alt={viewingEmployee.firstName}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <h3 className="font-bold text-base text-white">
                    {viewingEmployee.firstName} {viewingEmployee.lastName}
                  </h3>
                  <p className="text-xs text-sky-400 font-mono font-bold">
                    {viewingEmployee.employeeCode} • {viewingEmployee.companyId === 'TRIPLE_J' ? 'Triple J Enterprises' : 'MD IT SOLUTIONS'}
                  </p>
                </div>
              </div>
              <button onClick={() => setViewingEmployee(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-400 block text-[10px]">Position</span>
                  <span className="font-semibold text-slate-100">{viewingEmployee.position}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Department</span>
                  <span className="font-semibold text-slate-100">{viewingEmployee.department}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Date Hired</span>
                  <span className="font-semibold text-slate-100">{viewingEmployee.dateHired}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Employment Type</span>
                  <span className="font-semibold text-emerald-400">{viewingEmployee.employmentType}</span>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-emerald-400 text-xs">Monthly Basic Pay & Bank Account</h4>
                <div className="flex justify-between font-mono text-sm">
                  <span className="text-slate-300">Basic Monthly Rate:</span>
                  <span className="font-bold text-emerald-400">₱{viewingEmployee.monthlyBasicSalary.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400 text-[11px] pt-1">
                  <span>Bank: {viewingEmployee.bankName}</span>
                  <span>Acct: {viewingEmployee.bankAccountNo}</span>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5 font-mono text-[11px]">
                <h4 className="font-bold text-sky-400 text-xs font-sans mb-1">Philippine Statutory Numbers</h4>
                <div className="flex justify-between text-slate-300">
                  <span>SSS Number:</span> <span>{viewingEmployee.govNumbers.sss}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>PhilHealth CRN:</span> <span>{viewingEmployee.govNumbers.philHealth}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Pag-IBIG MID:</span> <span>{viewingEmployee.govNumbers.pagIbig}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>BIR TIN:</span> <span>{viewingEmployee.govNumbers.tin}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setViewingEmployee(null)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2 rounded-xl"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
