import React, { useState, useEffect } from 'react';
import { Award, Printer, RotateCcw, Sparkles, Brain, CheckSquare } from 'lucide-react';
import { Student, TestCompletion } from '../types';
import { calculateMajorAffinity } from '../utils/analyzeScore';
import { calculateBakatAffinity } from '../utils/analyzeScoreBakat';

interface ResultScreenProps {
  student: Student;
  answers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  questions: any[];
  onRestart: () => void;
  onSavedCompletion?: (completion: TestCompletion) => void;
}

export default function ResultScreen({
  student,
  answers,
  questions,
  onRestart,
  onSavedCompletion
}: ResultScreenProps) {
  const [loadingAI, setLoadingAI] = useState(true);
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [calculatedScores, setCalculatedScores] = useState<Record<string, number>>({});
  const [affinity, setAffinity] = useState<any>(null);

  useEffect(() => {
    // 1. Calculate dimension scores and recommendation depending on testType
    const isBakat = student.testType === 'bakat';
    
    const tempScores: Record<string, number> = isBakat ? {
      Spasial: 0,
      Linguistik: 0,
      Logis: 0,
      Kinestetik: 0,
      Musik: 0,
      Interpersonal: 0,
      Intrapersonal: 0,
      Naturalistik: 0,
    } : {
      Realistic: 0,
      Investigative: 0,
      Artistic: 0,
      Social: 0,
      Enterprising: 0,
      Conventional: 0,
    };

    questions.forEach((q) => {
      const selected = answers[q.id];
      if (selected) {
        const p = q.points[selected] || 1;
        tempScores[q.dimension] = (tempScores[q.dimension] || 0) + p;
      }
    });

    setCalculatedScores(tempScores);
    
    const aff = isBakat ? calculateBakatAffinity(tempScores) : calculateMajorAffinity(tempScores);
    setAffinity(aff);

    // 2. Query server for Gemini AI analysis
    const fetchAIResponse = async () => {
      try {
        setLoadingAI(true);
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: student.name,
            className: student.className,
            testType: student.testType,
            scores: tempScores,
            recommendedMajor: aff.major,
            affinities: aff.scores,
          }),
        });

        const data = await response.json();
        if (data.status === 'success') {
          setAiAnalysis(data.analysis);
          
          // Save completion record locally
          const completion: TestCompletion = {
            id: 'T-' + Date.now(),
            name: student.name,
            className: student.className,
            schoolName: student.schoolName,
            testType: student.testType,
            answers: answers,
            scores: tempScores,
            recommendedMajor: {
              major: aff.major,
              scores: aff.scores,
              explanation: aff.explanation,
            },
            aiAnalysis: data.analysis,
            timestamp: new Date().toLocaleString('id-ID'),
          };

          if (onSavedCompletion) {
            onSavedCompletion(completion);
          }
        }
      } catch (err) {
        console.error('Failed to fetching Gemini AI analysis:', err);
        // Fallback to local
        setAiAnalysis(aff.explanation);

        const completion: TestCompletion = {
          id: 'T-' + Date.now(),
          name: student.name,
          className: student.className,
          schoolName: student.schoolName,
          testType: student.testType,
          answers: answers,
          scores: tempScores,
          recommendedMajor: {
            major: aff.major,
            scores: aff.scores,
            explanation: aff.explanation,
          },
          aiAnalysis: aff.explanation,
          timestamp: new Date().toLocaleString('id-ID'),
        };

        if (onSavedCompletion) {
          onSavedCompletion(completion);
        }
      } finally {
        setLoadingAI(false);
      }
    };

    fetchAIResponse();
  }, [answers, questions, student]);

  const handlePrint = () => {
    window.print();
  };

  if (!affinity) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center animate-pulse">
        <div className="space-y-4">
          <div className="animate-spin w-12 h-12 border-4 border-slate-700 border-t-transparent rounded-full mx-auto" />
          <p className="text-slate-600 font-medium">Mengkalkulasi hasil tes {student.testType === 'bakat' ? 'Bakat' : 'Minat'} Anda...</p>
        </div>
      </div>
    );
  }

  // Pick display color depending on dominant dimension dim key
  const dominantDimKey = affinity.sortedDimensions[0]?.dim || '';
  const resultColor = {
    // Minat (RIASEC)
    Realistic: 'bg-rose-50 border-rose-300 text-[rgba(30,20,30,0.95)] border-l-4 border-l-rose-600',
    Investigative: 'bg-cyan-50 border-cyan-300 text-cyan-950 border-l-4 border-l-cyan-600',
    Artistic: 'bg-amber-50 border-amber-300 text-amber-950 border-l-4 border-l-amber-600',
    Social: 'bg-emerald-50 border-emerald-300 text-emerald-950 border-l-4 border-l-emerald-600',
    Enterprising: 'bg-indigo-50 border-indigo-300 text-indigo-950 border-l-4 border-l-indigo-600',
    Conventional: 'bg-violet-50 border-violet-300 text-violet-950 border-l-4 border-l-violet-600',
    // Bakat (Multiple Intelligences)
    Spasial: 'bg-rose-50 border-rose-300 text-rose-955 border-l-4 border-l-rose-600',
    Linguistik: 'bg-blue-50 border-blue-300 text-blue-955 border-l-4 border-l-blue-600',
    Logis: 'bg-cyan-50 border-cyan-300 text-cyan-955 border-l-4 border-l-cyan-600',
    Kinestetik: 'bg-amber-50 border-amber-300 text-amber-955 border-l-4 border-l-amber-600',
    Musik: 'bg-violet-50 border-violet-300 text-violet-955 border-l-4 border-l-violet-600',
    Interpersonal: 'bg-emerald-50 border-emerald-300 text-emerald-955 border-l-4 border-l-emerald-600',
    Intrapersonal: 'bg-slate-50 border-slate-300 text-slate-955 border-l-4 border-l-slate-600',
    Naturalistik: 'bg-lime-50 border-lime-300 text-lime-955 border-l-4 border-l-lime-600',
  }[dominantDimKey] || 'bg-slate-50 border-slate-350 text-slate-900 border-l-4 border-l-slate-600';

  return (
    <div id="result-screen-root" className="min-h-screen bg-slate-100 py-6 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-4">
        
        {/* Buttons to control / print */}
        <div className="flex justify-between items-center bg-white border border-slate-300 p-4 rounded-xl shadow-xs print:hidden">
          <button
            id="btn-restart-test"
            onClick={onRestart}
            className="px-4 py-2 bg-white hover:bg-slate-50 text-[#2C3E50] font-bold rounded border border-slate-300 hover:border-slate-400 text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-xs font-mono"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Ulangi Ujian
          </button>
          
          <button
            id="btn-print-f4"
            onClick={handlePrint}
            className="px-5 py-2.5 bg-[#2C3E50] hover:bg-[#34495E] text-white font-bold rounded text-xs uppercase tracking-widest transition-all flex items-center gap-2 shadow-xs cursor-pointer border-b-2 border-[#1a252f]"
          >
            <Printer className="w-4 h-4 text-yellow-400" /> Cetak Hasil (Kertas F4)
          </button>
        </div>

        {/* =========================================================================
            PRINTABLE CERTIFICATE/REPORT FORM (Optimised for F4 215x330mm)
            ========================================================================= */}
        <div
          id="f4-printable-report"
          className="bg-white border border-slate-300 rounded-xl p-6 sm:p-10 shadow-md relative overflow-hidden print:border-0 print:shadow-none print:p-0"
        >
          {/* F4 Page Border decorative inside web UI */}
          <div className="absolute top-0 left-0 w-full h-2 bg-[#2C3E50] print:hidden" />

          {/* Letterhead (KOP SURAT) */}
          <div className="text-center border-b-2 border-double border-slate-800 pb-4 mb-6 space-y-1">
            <h2 className="text-[10px] uppercase tracking-widest font-bold text-slate-500 font-mono">
              LAPORAN ASESMEN PSIKOLOGI ({student.testType === 'bakat' ? 'MULTIPLE INTELLIGENCES MODEL' : 'RIASEC MODEL'})
            </h2>
            <h1 className="text-xl sm:text-2xl font-black text-[#2C3E50] tracking-tight font-sans">
              HASIL TES {student.testType === 'bakat' ? 'BAKAT' : 'MINAT'} SISWA
            </h1>
            <p className="text-xs font-black text-blue-600 uppercase tracking-widest">
              SMA TAKHASSUS AL QUR'AN KALIBEBER
            </p>
            <p className="text-[10px] text-slate-400 font-medium font-mono">
              Alamat: Jl. KH. Asy'ari No.1 Kalibeber, Mojotengah, Wonosobo, Jawa Tengah 56351
            </p>
          </div>

          {/* Student details info table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 p-4 rounded mb-6 text-xs font-mono">
            <div className="space-y-1.5">
              <div className="flex"><span className="w-32 text-slate-500 uppercase tracking-widest">Nama Peserta</span><span className="font-bold text-[#2C3E50] uppercase">: {student.name}</span></div>
              <div className="flex"><span className="w-32 text-slate-500 uppercase tracking-widest">Kelas / Rombel</span><span className="font-bold text-[#2C3E50] uppercase">: {student.className}</span></div>
            </div>
            <div className="space-y-1.5">
              <div className="flex"><span className="w-32 text-slate-500 uppercase tracking-widest">Nama Sekolah</span><span className="font-bold text-slate-800 uppercase">: SMA Takhassus Al Qur'an</span></div>
              <div className="flex"><span className="w-32 text-slate-500 uppercase tracking-widest">Tanggal Tes</span><span className="font-bold text-slate-800">: {new Date().toLocaleDateString('id-ID')}</span></div>
            </div>
          </div>

          {/* Primary Recommendation Banner */}
          <div className={`border p-5 rounded-lg mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 ${resultColor}`}>
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 opacity-80 block">Kecenderungan Bakat Dominan</span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight uppercase">{affinity.major}</h2>
              <p className="text-xs opacity-95 leading-relaxed font-semibold">
                Berdasarkan rekapitulasi poin akumulatif kuesioner {student.testType === 'bakat' ? 'Multiple Intelligences 120' : 'RIASEC 90'} Butir Soal.
              </p>
            </div>
            <div className="shrink-0 bg-white/90 px-4 py-2.5 rounded border border-slate-350 shadow-xs text-center min-w-[130px] print:hidden">
              <Award className="w-6 h-6 text-[#2C3E50] mx-auto mb-1" />
              <span className="text-[9px] font-mono font-bold block text-slate-800 uppercase tracking-tight">
                {student.testType === 'bakat' ? 'INTELLIGENCES' : 'RIASEC PROFILES'}
              </span>
            </div>
          </div>

          {/* Two Columns: Jurusan Affinities & Dimension Scores */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            
            {/* Left Col: Major Affinities percentage progress bars */}
            <div className="space-y-4 border border-slate-200 rounded p-4 bg-slate-50/50">
              <h3 className="font-bold text-slate-800 border-b border-slate-200 pb-2 text-xs uppercase tracking-wider flex items-center gap-1.5 font-sans">
                <Brain className="w-4 h-4 text-[#2C3E50]" /> Profil Poin {student.testType === 'bakat' ? 'Kecerdasan' : 'RIASEC'} (%)
              </h3>
              
              <div className="space-y-3 pt-1 font-sans">
                {affinity.sortedDimensions.map((d: any) => {
                  let barColor = 'bg-rose-500';
                  // Unified color mapper
                  if (d.dim === 'Investigative' || d.dim === 'Logis') barColor = 'bg-cyan-500';
                  else if (d.dim === 'Artistic' || d.dim === 'Kinestetik') barColor = 'bg-amber-500';
                  else if (d.dim === 'Social' || d.dim === 'Interpersonal') barColor = 'bg-emerald-500';
                  else if (d.dim === 'Enterprising') barColor = 'bg-indigo-500';
                  else if (d.dim === 'Conventional' || d.dim === 'Musik') barColor = 'bg-violet-500';
                  else if (d.dim === 'Linguistik') barColor = 'bg-blue-500';
                  else if (d.dim === 'Naturalistik') barColor = 'bg-lime-600';
                  else if (d.dim === 'Intrapersonal') barColor = 'bg-slate-500';

                  return (
                    <div key={d.dim} className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold text-slate-700">
                        <span>{d.title.split(' - ')[0]}</span>
                        <span className="font-mono">{d.pct}%</span>
                      </div>
                      <div className="h-3.5 bg-slate-100 rounded overflow-hidden border border-slate-300">
                        <div
                          className={`h-full ${barColor} transition-all duration-300`}
                          style={{ width: `${d.pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Col: Raw score table / ranking */}
            <div className="space-y-4 border border-slate-200 rounded p-4 bg-slate-50/50">
              <h3 className="font-bold text-slate-800 border-b border-slate-200 pb-2 text-xs uppercase tracking-wider flex items-center gap-1.5 font-sans">
                <CheckSquare className="w-4 h-4 text-[#2C3E50]" /> Struktur Ranking Karakter
              </h3>
              
              <div className="divide-y divide-slate-150 font-mono">
                {affinity.sortedDimensions.map((d: any, index: number) => (
                  <div key={d.dim} className="py-2 flex flex-col justify-center text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 text-white bg-[#2C3E50] flex items-center justify-center rounded text-[8px] font-bold">
                          {index + 1}
                        </span>
                        <span className="font-bold text-slate-700 font-sans">{d.title.split(' - ')[1] || d.title}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-500 text-[10px]">{d.val} Poin</span>
                        <span className="font-bold text-[#2C3E50] bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded text-[9px]">
                          {d.pct}%
                        </span>
                      </div>
                    </div>
                    <p className="text-[9px] text-slate-400 font-medium italic pl-6 leading-tight">
                      {d.description.slice(0, 95)}...
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* AI Intelligence Deep Analysis Essay Box */}
          <div className="border border-slate-300 bg-slate-50 rounded p-5 space-y-4">
            <div className="flex items-center gap-2 text-[#2C3E50] font-bold border-b border-slate-200 pb-2.5">
              <Sparkles className="w-4.5 h-4.5 text-yellow-500 shrink-0 fill-yellow-500/20" />
              <h4 className="text-xs tracking-wider uppercase flex items-center gap-1 font-sans">
                Rekomendasi BK & Analisis Karakter AI ({student.testType === 'bakat' ? 'Multiple Intelligences' : 'RIASEC'})
              </h4>
              {loadingAI && (
                <span className="ml-auto text-[10px] font-mono font-normal text-slate-500 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-ping" />
                  Mengkoneksi AI...
                </span>
              )}
            </div>

            {loadingAI ? (
              <div className="space-y-2.5 py-3">
                <div className="h-4 bg-slate-200 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-slate-200 rounded w-full animate-pulse" />
                <div className="h-4 bg-slate-200 rounded w-5/6 animate-pulse" />
              </div>
            ) : (
              <div className="text-slate-700 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans text-justify p-1">
                {aiAnalysis}
              </div>
            )}
          </div>

          {/* Letter Footnote (VALIDATION SIGNATURES) */}
          <div className="mt-10 pt-8 border-t border-slate-300 grid grid-cols-2 gap-4 text-center text-xs font-mono">
            <div>
              <p className="text-slate-500 font-semibold">Mengetahui,</p>
              <p className="font-bold text-slate-800 mt-1 uppercase">Kepala Sekolah</p>
              <div className="h-14" />
              <p className="font-bold text-slate-900 border-b border-slate-400 w-52 mx-auto pb-0.5">
                FATMA AINIE,S.IP.,M.M.
              </p>
            </div>
            <div>
              <p className="text-slate-500 font-semibold">Wonosobo, {new Date().toLocaleDateString('id-ID')}</p>
              <p className="font-bold text-slate-800 mt-1 uppercase">KONSELOR BK</p>
              <div className="h-14" />
              <p className="font-bold text-slate-900 border-b border-slate-400 w-52 mx-auto pb-0.5">
                TIM BK SMATAQ
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
