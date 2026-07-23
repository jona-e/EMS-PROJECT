import React, { useState, useEffect, useRef } from 'react';
import { Employee, AttendanceRecord, CompanyId } from '../types';
import { 
  Fingerprint, 
  Camera, 
  KeyRound, 
  X, 
  CheckCircle2, 
  Clock, 
  Shield, 
  AlertCircle,
  User,
  Building,
  Volume2,
  Sparkles,
  Zap,
  LogOut
} from 'lucide-react';
import { INITIAL_COMPANIES } from '../data/mockData';

interface BiometricsScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: Employee[];
  onAttendanceLogged: (record: AttendanceRecord) => void;
}

export const BiometricsScannerModal: React.FC<BiometricsScannerModalProps> = ({
  isOpen,
  onClose,
  employees,
  onAttendanceLogged
}) => {
  const [scanMode, setScanMode] = useState<'FINGERPRINT' | 'FACE_ID' | 'PIN'>('FINGERPRINT');
  const [selectedEmpId, setSelectedEmpId] = useState<string>(employees[0]?.id || '');
  const [pinInput, setPinInput] = useState<string>('');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [scanResult, setScanResult] = useState<{
    success: boolean;
    employee?: Employee;
    time: string;
    action: 'IN' | 'OUT';
    status: 'ON_TIME' | 'LATE' | 'OVERTIME';
    lateMins: number;
  } | null>(null);

  // Camera video stream ref for Face ID simulation
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen && employees.length > 0 && !selectedEmpId) {
      setSelectedEmpId(employees[0].id);
    }
  }, [isOpen, employees]);

  // Handle webcam initialization for Face ID mode
  useEffect(() => {
    let stream: MediaStream | null = null;

    if (isOpen && scanMode === 'FACE_ID') {
      navigator.mediaDevices?.getUserMedia({ video: true })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            setCameraActive(true);
          }
        })
        .catch((err) => {
          console.log('Camera access not granted or unavailable, using fallback face simulator', err);
          setCameraActive(false);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isOpen, scanMode]);

  if (!isOpen) return null;

  const currentEmployee = employees.find(e => e.id === selectedEmpId) || employees[0];
  const company = INITIAL_COMPANIES.find(c => c.id === currentEmployee?.companyId);

  const handleStartScan = (actionType: 'IN' | 'OUT') => {
    if (!currentEmployee) return;

    // Check PIN if PIN mode
    if (scanMode === 'PIN' && pinInput !== currentEmployee.pinCode) {
      alert(`Invalid Biometric PIN. Preset PIN for ${currentEmployee.firstName} is ${currentEmployee.pinCode}`);
      return;
    }

    setIsScanning(true);
    setScanProgress(0);
    setScanResult(null);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setScanProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);
        setIsScanning(false);

        // Determine attendance time & late status
        const now = new Date();
        const timeFormatted = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
        const currentHour = now.getHours();
        const currentMins = now.getMinutes();

        // Standard shift start: 08:00 AM
        let status: 'ON_TIME' | 'LATE' | 'OVERTIME' = 'ON_TIME';
        let lateMins = 0;

        if (actionType === 'IN') {
          if (currentHour > 8 || (currentHour === 8 && currentMins > 15)) {
            status = 'LATE';
            lateMins = (currentHour - 8) * 60 + currentMins;
          }
        } else {
          if (currentHour >= 17) {
            status = 'OVERTIME';
          }
        }

        const newRecord: AttendanceRecord = {
          id: `att-${Date.now()}`,
          employeeId: currentEmployee.id,
          companyId: currentEmployee.companyId,
          date: now.toISOString().split('T')[0],
          timeIn: actionType === 'IN' ? timeFormatted : '08:00 AM',
          timeOut: actionType === 'OUT' ? timeFormatted : undefined,
          status,
          lateMinutes: lateMins,
          overtimeHours: status === 'OVERTIME' ? 2 : 0,
          workHours: 8,
          verificationMethod: scanMode === 'FINGERPRINT' ? 'FINGERPRINT' : scanMode === 'FACE_ID' ? 'FACE_ID' : 'PIN_CODE',
          notes: `Biometrics verified via ${company?.name} Terminal`
        };

        onAttendanceLogged(newRecord);

        setScanResult({
          success: true,
          employee: currentEmployee,
          time: timeFormatted,
          action: actionType,
          status,
          lateMins
        });

        // Speech synthesis audio chime
        if ('speechSynthesis' in window) {
          const message = `Attendance ${actionType === 'IN' ? 'Clock In' : 'Clock Out'} verified for ${currentEmployee.firstName} ${currentEmployee.lastName}`;
          const utterance = new SpeechSynthesisUtterance(message);
          utterance.rate = 1.0;
          window.speechSynthesis.speak(utterance);
        }
      }
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl text-white">
        
        {/* Terminal Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Fingerprint className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Biometric Attendance Kiosk
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Live Terminal
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Triple J & MD IT SOLUTIONS Employee Access
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Employee Selector Bar */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Select Employee Profile to Scan:
            </label>
            <select
              value={selectedEmpId}
              onChange={(e) => {
                setSelectedEmpId(e.target.value);
                setScanResult(null);
                setPinInput('');
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 font-medium focus:ring-2 focus:ring-sky-500 focus:outline-none"
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  [{emp.employeeCode}] {emp.firstName} {emp.lastName} — ({emp.companyId === 'TRIPLE_J' ? 'Triple J' : 'MD IT'}) {emp.position}
                </option>
              ))}
            </select>
          </div>

          {/* Employee Badge Preview */}
          {currentEmployee && (
            <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-800 flex items-center space-x-4">
              <div className="relative">
                <img
                  src={currentEmployee.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                  alt={currentEmployee.firstName}
                  className="w-14 h-14 rounded-xl object-cover border-2 border-slate-700"
                />
                <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-900 ${
                  currentEmployee.companyId === 'TRIPLE_J' ? 'bg-sky-500' : 'bg-purple-500'
                }`} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h3 className="font-bold text-slate-100 text-sm truncate">
                    {currentEmployee.firstName} {currentEmployee.lastName}
                  </h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                    currentEmployee.companyId === 'TRIPLE_J'
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                      : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                  }`}>
                    {company?.name}
                  </span>
                </div>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  {currentEmployee.department} • {currentEmployee.position}
                </p>
                <p className="text-[11px] font-mono text-slate-500 mt-1">
                  Biometric PIN: <span className="text-slate-300 font-bold">{currentEmployee.pinCode}</span>
                </p>
              </div>
            </div>
          )}

          {/* Scan Mode Toggle Buttons */}
          <div className="grid grid-cols-3 gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              onClick={() => { setScanMode('FINGERPRINT'); setScanResult(null); }}
              className={`flex items-center justify-center space-x-2 py-2 text-xs font-semibold rounded-lg transition-all ${
                scanMode === 'FINGERPRINT'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Fingerprint className="w-4 h-4" />
              <span>Fingerprint</span>
            </button>

            <button
              onClick={() => { setScanMode('FACE_ID'); setScanResult(null); }}
              className={`flex items-center justify-center space-x-2 py-2 text-xs font-semibold rounded-lg transition-all ${
                scanMode === 'FACE_ID'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Face ID Scan</span>
            </button>

            <button
              onClick={() => { setScanMode('PIN'); setScanResult(null); }}
              className={`flex items-center justify-center space-x-2 py-2 text-xs font-semibold rounded-lg transition-all ${
                scanMode === 'PIN'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <KeyRound className="w-4 h-4" />
              <span>PIN Keypad</span>
            </button>
          </div>

          {/* Scanner Stage Visualizer */}
          <div className="bg-slate-950 rounded-xl border border-slate-800 p-6 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
            
            {/* Mode 1: Fingerprint Sensor Visualizer */}
            {scanMode === 'FINGERPRINT' && (
              <div className="flex flex-col items-center">
                <div className={`relative w-28 h-28 rounded-2xl flex items-center justify-center transition-all ${
                  isScanning 
                    ? 'bg-emerald-500/20 border-2 border-emerald-400 shadow-lg shadow-emerald-500/30' 
                    : 'bg-slate-900 border border-slate-800 hover:border-emerald-500/50'
                }`}>
                  <Fingerprint className={`w-16 h-16 ${
                    isScanning ? 'text-emerald-400 animate-pulse' : 'text-slate-500'
                  }`} />
                  
                  {/* Laser Scan line effect */}
                  {isScanning && (
                    <div 
                      className="absolute left-0 right-0 h-1 bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,1)] transition-all"
                      style={{ top: `${scanProgress}%` }}
                    />
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-3 font-medium">
                  {isScanning ? `Scanning Fingerprint Minutiae (${scanProgress}%)...` : 'Touch sensor or click buttons below to Clock In/Out'}
                </p>
              </div>
            )}

            {/* Mode 2: Face ID Scanner Visualizer */}
            {scanMode === 'FACE_ID' && (
              <div className="flex flex-col items-center w-full">
                <div className="relative w-48 h-36 rounded-xl overflow-hidden border-2 border-emerald-500/40 bg-slate-900 flex items-center justify-center">
                  {cameraActive ? (
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center text-slate-500">
                      <Camera className="w-10 h-10 mb-1" />
                      <span className="text-[10px]">Camera Simulator Active</span>
                    </div>
                  )}

                  {/* Face recognition bounding box HUD */}
                  <div className="absolute inset-4 border-2 border-dashed border-emerald-400/80 rounded-lg pointer-events-none flex items-center justify-center">
                    <span className="text-[9px] font-mono bg-emerald-950/80 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
                      {isScanning ? `FACIAL VECTOR MATCH ${scanProgress}%` : 'FACE RECOGNITION LOCK'}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-3 font-medium">
                  Align face within green frame
                </p>
              </div>
            )}

            {/* Mode 3: PIN Keypad */}
            {scanMode === 'PIN' && (
              <div className="flex flex-col items-center space-y-3 w-full max-w-xs">
                <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 w-full text-center">
                  <span className="text-xs text-slate-400 block">Enter 4-Digit Biometric PIN</span>
                  <input
                    type="password"
                    maxLength={4}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="****"
                    className="bg-transparent text-center text-xl font-mono tracking-[0.5em] text-emerald-400 focus:outline-none w-full"
                  />
                </div>
                <p className="text-[11px] text-slate-400 text-center">
                  Default PIN for {currentEmployee?.firstName} is <span className="text-slate-200 font-bold">{currentEmployee?.pinCode}</span>
                </p>
              </div>
            )}

            {/* Scan Progress Bar */}
            {isScanning && (
              <div className="w-full bg-slate-800 rounded-full h-1.5 mt-4 overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full transition-all duration-200"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
            )}

            {/* Scan Verification Result Banner */}
            {scanResult && scanResult.success && (
              <div className="mt-4 w-full bg-emerald-500/20 border border-emerald-500/40 rounded-xl p-3 flex items-center space-x-3 text-emerald-300 text-xs animate-fadeIn">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-bold text-white text-sm">
                    Biometric Verification Successful!
                  </p>
                  <p className="text-slate-300 mt-0.5">
                    {scanResult.action === 'IN' ? 'Clock In' : 'Clock Out'} registered at{' '}
                    <span className="font-mono font-bold text-emerald-300">{scanResult.time}</span>
                  </p>
                  {scanResult.status === 'LATE' && (
                    <p className="text-amber-400 font-medium text-[11px] mt-0.5">
                      ⚠️ Logged Late by {scanResult.lateMins} minutes.
                    </p>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Action Buttons: CLOCK IN / CLOCK OUT */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleStartScan('IN')}
              disabled={isScanning}
              className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-emerald-950/50 hover:shadow-emerald-900/40 active:scale-95"
            >
              <Clock className="w-5 h-5" />
              <span>CLOCK IN (TIME IN)</span>
            </button>

            <button
              onClick={() => handleStartScan('OUT')}
              disabled={isScanning}
              className="bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-rose-950/50 hover:shadow-rose-900/40 active:scale-95"
            >
              <LogOut className="w-5 h-5" />
              <span>CLOCK OUT (TIME OUT)</span>
            </button>
          </div>

        </div>

        {/* Footer info */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-emerald-400" /> Secure Encryption • Triple J & MD IT Kiosk
          </span>
          <span>Terminal ID: TJMD-BGC-01</span>
        </div>

      </div>
    </div>
  );
};
