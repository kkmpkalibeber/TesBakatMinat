import React, { useState } from 'react';
import { User, BookOpen, School, AlertCircle } from 'lucide-react';
import { Student } from '../types';

interface IdentitySetupProps {
  onStart: (student: Student) => void;
  onEnterAdmin: () => void;
}

export default function IdentitySetup({ onStart, onEnterAdmin }: IdentitySetupProps) {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [schoolName, setSchoolName] = useState('SMA TAKHASSUS AL QUR\'AN KALIBEBER WONOSOBO');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Nama Lengkap harus diisi.');
      return;
    }
    if (!className.trim()) {
      setError('Kelas harus diisi.');
      return;
    }
    onStart({
      name: name.trim(),
      className: className.trim(),
      schoolName: schoolName.trim() || 'SMA TAKHASSUS AL QUR\'AN KALIBEBER WONOSOBO'
    });
  };

  return (
    <div id="identity-setup-container" className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans">
      {/* Menu Rekap & Admin safe trigger button */}
      <div className="absolute top-4 right-4 z-10">
        <button
          id="btn-switch-to-admin"
          onClick={onEnterAdmin}
          className="text-xs text-[#2C3E50] hover:text-[#34495E] bg-white hover:bg-slate-50 px-4 py-2 rounded-lg border border-slate-300 shadow-sm transition-all font-mono font-bold"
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
          <h1 className="text-2xl font-black text-[#2C3E50] tracking-tight font-display text-center uppercase">
            TES BAKAT MINAT COGNITIVE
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
                  Durasi fleksibel • 90 Soal Akumulasi • 6 Dimensi Pengukuran
                </p>
                <div className="mt-3 text-xs bg-slate-100 text-slate-600 p-3 rounded border border-slate-200 leading-relaxed font-mono">
                  Isilah identitas Anda di bawah ini secara benar. Pilih jawaban yang paling mewakili preferensi dan kecenderungan Anda secara konsisten.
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
                className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] focus:ring-1 focus:ring-[#2C3E50] rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-450 outline-none transition-all uppercase"
                autoComplete="off"
              />
            </div>

            <div>
              <label htmlFor="student-class-input" className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#2C3E50]" /> Kelas / Kelompok Belajar
              </label>
              <input
                id="student-class-input"
                type="text"
                placeholder="Contoh: XII MIPA 1 / XII IPS 2"
                value={className}
                onChange={(e) => {
                  setClassName(e.target.value);
                  setError('');
                }}
                className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] focus:ring-1 focus:ring-[#2C3E50] rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-450 outline-none transition-all uppercase"
                autoComplete="off"
              />
            </div>

            <div>
              <label htmlFor="student-school-input" className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
                <School className="w-3.5 h-3.5 text-[#2C3E50]" /> Nama Sekolah Asal
              </label>
              <input
                id="student-school-input"
                type="text"
                placeholder="Nama sekolah"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                className="w-full bg-slate-100 border border-slate-200 text-slate-500 rounded-lg px-4 py-3 text-sm outline-none cursor-default font-medium"
                disabled
              />
            </div>

            <button
              id="btn-start-test"
              type="submit"
              className="w-full py-3.5 bg-[#2C3E50] hover:bg-[#34495E] text-white font-bold rounded-lg text-xs uppercase tracking-widest transition-all duration-200 mt-2 hover:shadow-md cursor-pointer flex items-center justify-center gap-2 border-b-2 border-[#1a252f]"
            >
              Mulai Ujian CBT Sekarang
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
