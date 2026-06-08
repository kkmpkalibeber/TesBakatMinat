import React, { useState } from 'react';
import { User, BookOpen, School, AlertCircle, Lock, Eye, EyeOff } from 'lucide-react';
import { Student } from '../types';

interface IdentitySetupProps {
  onStart: (student: Student) => void;
  onEnterAdmin: () => void;
}

const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
const smataqClasses = [
  ...letters.map(l => `10. ${l}`),
  ...letters.map(l => `11. ${l}`),
  ...letters.map(l => `12. ${l}`)
];

export default function IdentitySetup({ onStart, onEnterAdmin }: IdentitySetupProps) {
  const [name, setName] = useState('');
  const [schoolOption, setSchoolOption] = useState<'smataq' | 'other'>('smataq');
  const [className, setClassName] = useState('10. A');
  const [customSchool, setCustomSchool] = useState('');
  const [testType, setTestType] = useState<'minat' | 'bakat'>('minat');
  const [error, setError] = useState('');

  // Password administration security state
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Nama Lengkap harus diisi.');
      return;
    }

    let finalSchool = '';
    let finalClass = '';

    if (schoolOption === 'smataq') {
      finalSchool = "SMA TAKHASUS AL QUR'AN";
      finalClass = className;
    } else {
      if (!customSchool.trim()) {
        setError('Nama Asal Sekolah harus diisi.');
        return;
      }
      finalSchool = customSchool.trim();

      if (!className.trim()) {
        setError('Kelas / Kelompok Belajar harus diisi.');
        return;
      }
      finalClass = className.trim();
    }

    onStart({
      name: name.trim(),
      className: finalClass,
      schoolName: finalSchool,
      testType: testType
    });
  };

  const handleAdminVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'smataqjaya') {
      setShowAdminModal(false);
      setAdminPassword('');
      setPasswordError('');
      onEnterAdmin();
    } else {
      setPasswordError('Sandi BK salah! Silakan coba lagi.');
    }
  };

  return (
    <div id="identity-setup-container" className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans relative">
      {/* Menu Rekap & Admin safe trigger button */}
      <div className="absolute top-4 right-4 z-10">
        <button
          id="btn-switch-to-admin"
          onClick={() => {
            setShowAdminModal(true);
            setPasswordError('');
            setAdminPassword('');
          }}
          className="text-xs text-[#2C3E50] hover:text-[#34495E] bg-white hover:bg-slate-50 px-4 py-2 rounded-lg border border-slate-300 shadow-sm transition-all font-mono font-bold flex items-center gap-1.5 cursor-pointer"
        >
          ⚙️ Menu Rekap & Admin
        </button>
      </div>

      <div className="w-full max-w-lg mt-8 mb-8">
        {/* Branding Container matching Geometric Balance look */}
        <div id="app-landing-branding" className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-[#2C3E50] rounded-full flex items-center justify-center text-white font-bold italic border-2 border-yellow-400 shadow-sm mb-3">
            <span className="text-xl font-display font-black tracking-tight">TQ</span>
          </div>
          <h1 className="text-2xl font-black text-[#2C3E50] tracking-tight font-display text-center uppercase leading-tight">
            SISTEM CBT MINAT & BAKAT
          </h1>
          <p className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest text-center mt-1">
            SMA TAKHASSUS AL QUR'AN KALIBEBER WONOSOBO
          </p>
        </div>

        {/* Identity Form Card */}
        <div id="identity-setup-card" className="bg-white border border-slate-300 rounded-xl shadow-md p-6 sm:p-8 space-y-6">
          
          {/* Info Banner themed under Geometric Balance */}
          <div id="info-banner" className="bg-slate-50 border-l-4 border-yellow-500 rounded p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#2C3E50] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-[#2C3E50] uppercase tracking-wide">
                  INFORMASI PELAKSANAAN TES
                </h4>
                <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">
                  {testType === 'minat' 
                    ? "Tes Minat: Durasi fleksibel • 90 Soal Akumulasi • 6 Dimensi RIASEC" 
                    : "Tes Bakat: Durasi fleksibel • 120 Soal Akumulasi • 8 Kecerdasan Majemuk"}
                </p>
                <div className="mt-3 text-xs bg-slate-100 text-slate-600 p-3 rounded border border-slate-200 leading-relaxed font-mono">
                  Isilah identitas Anda di bawah ini secara benar. Pilih jenis tes yang ingin diikuti, lalu jawablah kuesioner secara jujur dan konsisten sesuai kepribadian sehari-hari.
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div id="setup-error-alert" className="bg-rose-50 border-l-4 border-rose-500 text-rose-700 px-4 py-2.5 rounded text-xs flex gap-2 items-center font-semibold">
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="student-name-input" className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#2C3E50]" /> Nama Lengkap Siswa
              </label>
              <input
                id="student-name-input"
                type="text"
                placeholder="Contoh: MOHAMMAD ZIDANE KHAFID"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] focus:ring-1 focus:ring-[#2C3E50] rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-450 outline-none transition-all uppercase font-medium"
                autoComplete="off"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
                <School className="w-3.5 h-3.5 text-[#2C3E50]" /> Pilihan Nama Sekolah Asal
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <button
                  type="button"
                  id="btn-school-smataq"
                  onClick={() => {
                    setSchoolOption('smataq');
                    setClassName('10. A');
                    setError('');
                  }}
                  className={`py-3 px-4 rounded-xl border text-xs font-bold uppercase tracking-wide cursor-pointer transition-all flex items-center justify-center gap-2 ${
                    schoolOption === 'smataq'
                      ? 'border-[#2C3E50] bg-slate-50 text-[#2C3E50] font-black ring-1 ring-[#2C3E50]/20'
                      : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  🏫 SMA TAKHASUS AL QUR'AN
                </button>
                <button
                  type="button"
                  id="btn-school-other"
                  onClick={() => {
                    setSchoolOption('other');
                    setClassName('');
                    setError('');
                    setCustomSchool('');
                  }}
                  className={`py-3 px-4 rounded-xl border text-xs font-bold uppercase tracking-wide cursor-pointer transition-all flex items-center justify-center gap-2 ${
                    schoolOption === 'other'
                      ? 'border-[#2C3E50] bg-slate-50 text-[#2C3E50] font-black ring-1 ring-[#2C3E50]/20'
                      : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  🌐 Sekolah lain
                </button>
              </div>
            </div>

            {schoolOption === 'other' && (
              <div className="animate-fade-in space-y-1.5">
                <label htmlFor="student-school-input" className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
                  <School className="w-3.5 h-3.5 text-[#2C3E50]" /> Masukkan Nama Sekolah Asal Anda
                </label>
                <input
                  id="student-school-input"
                  type="text"
                  placeholder="Contoh: SMA Negeri 1 Wonosobo"
                  value={customSchool}
                  onChange={(e) => {
                    setCustomSchool(e.target.value);
                    setError('');
                  }}
                  className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] focus:ring-1 focus:ring-[#2C3E50] rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all uppercase font-medium"
                  autoComplete="off"
                />
              </div>
            )}

            <div>
              {schoolOption === 'smataq' ? (
                <div>
                  <label htmlFor="student-class-select" className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#2C3E50]" /> Pilih Kelas / Rombel Anda
                  </label>
                  <select
                    id="student-class-select"
                    value={className}
                    onChange={(e) => {
                      setClassName(e.target.value);
                      setError('');
                    }}
                    className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] focus:ring-1 focus:ring-[#2C3E50] rounded-lg px-4 py-3 text-sm text-slate-900 outline-none transition-all uppercase font-medium cursor-pointer"
                  >
                    {smataqClasses.map((item) => (
                      <option key={item} value={item}>
                        Kelas {item}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="animate-fade-in">
                  <label htmlFor="student-class-input" className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#2C3E50]" /> Kelas / Kelompok Belajar
                  </label>
                  <input
                    id="student-class-input"
                    type="text"
                    placeholder="Contoh: X.1 / XI IPA 2"
                    value={className}
                    onChange={(e) => {
                      setClassName(e.target.value);
                      setError('');
                    }}
                    className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] focus:ring-1 focus:ring-[#2C3E50] rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all uppercase font-medium"
                    autoComplete="off"
                  />
                </div>
              )}
            </div>

            {/* Menu Selection Cards for Tes Minat vs Tes Bakat */}
            <div className="pt-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
                PILIH MENU INSTRUMEN CBT
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-35">
                <button
                  type="button"
                  onClick={() => setTestType('minat')}
                  className={`flex flex-col p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    testType === 'minat'
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 ring-1 ring-blue-500/25'
                      : 'border-slate-300 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-wide">Menu 1: Tes Minat</span>
                  <span className="text-[10px] text-slate-550 mt-1 font-mono font-bold block">90 Soal • Model RIASEC</span>
                  <p className="text-[10px] text-slate-500 mt-1 leading-normal font-medium">
                    Mengukur kecenderungan tipe minat karir (Realistic, Investigative, Artistic, dll).
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setTestType('bakat')}
                  className={`flex flex-col p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    testType === 'bakat'
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 ring-1 ring-blue-500/25'
                      : 'border-slate-300 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-wide">Menu 2: Tes Bakat</span>
                  <span className="text-[10px] text-slate-550 mt-1 font-mono font-bold block">120 Soal • Kecerdasan Majemuk</span>
                  <p className="text-[10px] text-slate-500 mt-1 leading-normal font-medium">
                    Mengukur 8 dimensi bakat kognitif (Spasial, Linguistik, Logika, Musik, dll).
                  </p>
                </button>
              </div>
            </div>

            <button
              id="btn-start-test"
              type="submit"
              className="w-full py-4 bg-[#2C3E50] hover:bg-[#34495E] text-white font-bold rounded-lg text-xs uppercase tracking-widest transition-all duration-200 mt-4 hover:shadow-md cursor-pointer flex items-center justify-center gap-2 border-b-2 border-[#1a252f]"
            >
              Mulai Ujian CBT Sekarang 
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      {/* Admin Password Gate Dialog Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl border border-slate-300 max-w-sm w-full p-6 shadow-2xl relative space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#2C3E50] text-[#fff] flex items-center justify-center mx-auto border-2 border-yellow-400">
              <Lock className="w-5 h-5 text-yellow-400" />
            </div>
            
            <div className="text-center space-y-1">
              <h3 className="text-md font-bold text-slate-900 uppercase tracking-wide">Autentikasi Keamanan BK</h3>
              <p className="text-xs text-slate-500">
                Laman rekapitulasi data siswa dilindungi sandi BK Takhassus.
              </p>
            </div>

            <form onSubmit={handleAdminVerify} className="space-y-4 pt-1">
              {passwordError && (
                <div className="bg-rose-50 border-l-3 border-rose-550 text-rose-700 p-2.5 rounded text-[11px] font-semibold text-center leading-tight">
                  ⚠️ {passwordError}
                </div>
              )}

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan password admin..."
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    setPasswordError('');
                  }}
                  className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] rounded-lg py-2.5 pl-3.5 pr-10 text-sm outline-none text-slate-900 font-mono tracking-tight"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex gap-2 pt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowAdminModal(false);
                    setPasswordError('');
                    setAdminPassword('');
                  }}
                  className="flex-1 py-2 text-xs font-bold border border-slate-300 rounded uppercase tracking-wider text-slate-600 hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-xs font-bold bg-[#2C3E50] hover:bg-[#34495E] text-white rounded uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Masuk Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
