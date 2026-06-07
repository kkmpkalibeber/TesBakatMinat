import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, HelpCircle, CheckSquare, Sparkles, AlertCircle } from 'lucide-react';
import { Question, Student } from '../types';
import { calculateMajorAffinity } from '../utils/analyzeScore';
import { calculateBakatAffinity } from '../utils/analyzeScoreBakat';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface CBTLayoutProps {
  student: Student;
  questions: Question[];
  onFinish: (answers: Record<number, 'A' | 'B' | 'C' | 'D'>) => void;
  onExit: () => void;
}

export default function CBTLayout({ student, questions, onFinish, onExit }: CBTLayoutProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('tbt_active_session');
      if (stored) {
        const session = JSON.parse(stored);
        if (session && session.student && session.student.name === student.name && session.student.testType === student.testType) {
          return typeof session.currentIdx === 'number' ? session.currentIdx : 0;
        }
      }
    } catch (e) {
      console.error('Error parsing stored session index:', e);
    }
    return 0;
  });

  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>(() => {
    try {
      const stored = localStorage.getItem('tbt_active_session');
      if (stored) {
        const session = JSON.parse(stored);
        if (session && session.student && session.student.name === student.name && session.student.testType === student.testType) {
          return session.answers || {};
        }
      }
    } catch (e) {
      console.error('Error parsing stored session answers:', e);
    }
    return {};
  });

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [raguRagu, setRaguRagu] = useState<Record<number, boolean>>(() => {
    try {
      const stored = localStorage.getItem('tbt_active_session');
      if (stored) {
        const session = JSON.parse(stored);
        if (session && session.student && session.student.name === student.name && session.student.testType === student.testType) {
          return session.raguRagu || {};
        }
      }
    } catch (e) {
      console.error('Error parsing stored session ragu-ragu:', e);
    }
    return {};
  });

  const currentQuestion = questions[currentIdx] || questions[0];
  const questionNumber = currentIdx + 1;
  const totalQuestions = questions.length;

  // Automatically sync test progress state changes to localStorage
  useEffect(() => {
    try {
      const activeSession = {
        student,
        currentIdx,
        answers,
        raguRagu
      };
      localStorage.setItem('tbt_active_session', JSON.stringify(activeSession));
    } catch (e) {
      console.error('Failed to save active session state to localStorage:', e);
    }
  }, [student, currentIdx, answers, raguRagu]);

  // Synchronize student session to Firestore in real-time
  useEffect(() => {
    let active = true;
    const syncSession = async () => {
      try {
        const sessionId = `${student.name}_${student.className}_${student.testType}`
          .replace(/[^a-zA-Z0-9_\-]/g, '_')
          .slice(0, 120);

        const docRef = doc(db, 'active_sessions', sessionId);
        await setDoc(docRef, {
          id: sessionId,
          name: student.name,
          className: student.className,
          schoolName: student.schoolName,
          testType: student.testType,
          answersCount: Object.keys(answers).length,
          totalQuestions: totalQuestions,
          timestamp: new Date().toISOString()
        });
      } catch (err) {
        console.error('Error updating active session in Firestore:', err);
      }
    };

    const timeout = setTimeout(() => {
      if (active) {
        syncSession();
      }
    }, 500);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [student, answers, totalQuestions]);
  
  const isBakat = student.testType === 'bakat';

  const handleSelectOption = (option: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option,
    }));
  };

  const handleToggleRagu = () => {
    if (!currentQuestion) return;
    setRaguRagu((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id]
    }));
  };

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowConfirmModal(true);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  const jumpToQuestion = (id: number) => {
    const idx = questions.findIndex((q) => q.id === id);
    if (idx !== -1) {
      setCurrentIdx(idx);
    }
  };

  const answeredCount = Object.keys(answers).length;

  // Calculate live affinities based on currently answered questions for the mini prediction display
  const getLiveAffinities = () => {
    if (isBakat) {
      const tempScores: Record<string, number> = {
        Spasial: 0,
        Linguistik: 0,
        Logis: 0,
        Kinestetik: 0,
        Musik: 0,
        Interpersonal: 0,
        Intrapersonal: 0,
        Naturalistik: 0,
      };

      questions.forEach((q) => {
        const selected = answers[q.id];
        if (selected) {
          const p = q.points[selected] || 1;
          tempScores[q.dimension] = (tempScores[q.dimension] || 0) + p;
        }
      });

      return calculateBakatAffinity(tempScores);
    } else {
      const tempScores: Record<string, number> = {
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

      return calculateMajorAffinity(tempScores as any);
    }
  };

  const liveAffinity = getLiveAffinities();

  // Helper to color dimensions
  const getDimensionColor = (dim: string) => {
    switch (dim) {
      case 'Realistic': case 'Spasial': return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'Investigative': case 'Logis': return 'bg-cyan-50 text-cyan-850 border-cyan-200';
      case 'Artistic': case 'Kinestetik': return 'bg-amber-50 text-amber-805 border-amber-200';
      case 'Social': case 'Interpersonal': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Enterprising': return 'bg-indigo-50 text-indigo-800 border-indigo-200';
      case 'Conventional': case 'Musik': return 'bg-violet-50 text-violet-800 border-violet-200';
      case 'Linguistik': return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'Naturalistik': return 'bg-lime-50 text-lime-800 border-lime-200';
      case 'Intrapersonal': return 'bg-slate-50 text-slate-800 border-slate-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  // List of dimensions
  const dimensionList = isBakat
    ? ['Spasial', 'Linguistik', 'Logis', 'Kinestetik', 'Musik', 'Interpersonal', 'Intrapersonal', 'Naturalistik']
    : ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'];

  // Group questions by dimension for the sidebar grid
  const dimensionsMap: Record<string, Question[]> = {};
  dimensionList.forEach(dim => {
    dimensionsMap[dim] = questions.filter(q => q.dimension === dim);
  });

  return (
    <div id="cbt-layout-container" className="min-h-screen bg-slate-100 flex flex-col font-sans">
      
      {/* Top Navigation Bar (ANBK Style) - Geometric Balance Theme */}
      <header id="cbt-header" className="bg-[#2C3E50] text-white px-6 py-3.5 flex flex-col md:flex-row justify-between items-center shadow-md gap-4 shrink-0 transition-all">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#2C3E50] font-black italic border-2 border-yellow-400 shrink-0 font-display">
            TQ
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight leading-tight uppercase font-display">
              TES {isBakat ? 'BAKAT (MULTIPLE INTELLIGENCES)' : 'MINAT (RIASEC)'} COGNITIVE
            </h1>
            <p className="text-[10px] opacity-80 uppercase tracking-widest font-mono font-bold">
              SMA TAKHASSUS AL QUR'AN KALIBEBER
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="bg-[#34495E] px-4 py-1.5 rounded border-l-4 border-yellow-500 min-w-[150px]">
            <p className="text-[9px] opacity-70 tracking-wider">NAMA PESERTA</p>
            <p className="font-bold uppercase tracking-tight text-white">{student.name}</p>
          </div>
          <div className="bg-[#34495E] px-4 py-1.5 rounded border-l-4 border-blue-400 min-w-[120px]">
            <p className="text-[9px] opacity-70 tracking-wider">KELAS / KLP</p>
            <p className="font-bold uppercase tracking-tight text-white">{student.className}</p>
          </div>
          <div className="bg-yellow-500 text-black px-4 py-1.5 rounded flex flex-col items-center justify-center min-w-[110px]">
            <p className="text-[8px] font-bold uppercase tracking-wider opacity-90">Progress Ujian</p>
            <p className="text-sm font-mono font-black">{answeredCount} / {totalQuestions} SOAL</p>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <main id="cbt-main" className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col lg:flex-row gap-4 overflow-hidden">
        
        {/* Left Side: Question area & choices */}
        <section id="question-area" className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-slate-300 overflow-hidden">
          
          {/* Breadcrumb / Dimension Info */}
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-3.5 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="bg-blue-600 text-white px-3 py-1 text-xs font-black rounded font-display tracking-tight uppercase">
                SOAL NO. {questionNumber}
              </span>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-tight hidden sm:inline">
                Dimensi / Kecerdasan: <strong className="text-slate-800">{currentQuestion ? currentQuestion.dimension : ''}</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status: Terkoneksi</span>
            </div>
          </div>

          {/* Question Description and choices area scrollable */}
          <div className="p-6 md:p-8 flex-1 overflow-y-auto space-y-6">
            <div className="prose prose-slate max-w-none">
              <p className="text-base sm:text-lg leading-relaxed text-slate-800 font-medium">
                {currentQuestion ? currentQuestion.text : 'Kuesioner Selesai.'}
              </p>
            </div>

            {/* Answer style list labels */}
            {currentQuestion && (
              <div className="space-y-3.5 mt-8 animate-fade-in">
                {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                  const isSelected = answers[currentQuestion.id] === opt;
                  return (
                    <label
                      key={opt}
                      onClick={() => handleSelectOption(opt)}
                      className={`group flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-150 ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-xs'
                          : 'border-slate-200 hover:bg-blue-50/25 hover:border-blue-300'
                      }`}
                    >
                      <span
                        className={`w-9 h-9 shrink-0 rounded-full border-2 flex items-center justify-center font-bold text-sm mr-4 transition-all ${
                          isSelected
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'border-slate-300 text-slate-500 group-hover:border-blue-500 group-hover:text-blue-600 bg-slate-50'
                        }`}
                      >
                        {opt}
                      </span>
                      <span className={`text-sm md:text-md ${isSelected ? 'font-bold text-blue-950' : 'text-slate-700 font-medium'}`}>
                        {currentQuestion.options[opt]}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Footer Navigation Buttons */}
          <div className="bg-slate-50 border-t border-slate-200 p-4 flex flex-wrap gap-2 justify-between items-center shrink-0">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className={`px-6 py-2.5 text-xs font-bold rounded flex items-center gap-1.5 transition-all uppercase tracking-wider ${
                currentIdx === 0
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300/40'
                  : 'bg-[#34495E] hover:bg-[#2C3E50] text-white cursor-pointer shadow-xs'
              }`}
            >
              <span>←</span> SOAL SEBELUMNYA
            </button>

            {currentQuestion && (
              <button
                onClick={handleToggleRagu}
                className={`px-6 py-2.5 text-xs font-bold rounded transition-all uppercase tracking-wider cursor-pointer ${
                  raguRagu[currentQuestion.id]
                    ? 'bg-yellow-550 text-black border-2 border-yellow-600'
                    : 'bg-yellow-400 hover:bg-yellow-500 text-black'
                }`}
              >
                🚀 PENANDA RAGU-RAGU
              </button>
            )}

            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded flex items-center gap-1.5 transition-all uppercase tracking-wider cursor-pointer"
            >
              {currentIdx === totalQuestions - 1 ? 'SELESAI & SIMPAN' : 'SOAL BERIKUTNYA'} <span>→</span>
            </button>
          </div>

        </section>

        {/* Right Side: Dashboard / Progress Grid */}
        <section id="sidebar-grid" className="w-full lg:w-[310px] flex flex-col gap-4 shrink-0 overflow-y-auto">
          
          {/* Grid of Numbers */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-300 p-4 flex flex-col">
            <h3 className="text-[10px] font-black text-slate-500 mb-3 text-center border-b border-slate-150 pb-2 uppercase tracking-widest font-mono">
              Lembar Navigasi Soal ({totalQuestions})
            </h3>
            
            {/* Legend Indicators */}
            <div className="grid grid-cols-3 gap-1.5 text-[9px] text-slate-500 font-bold uppercase tracking-wider mb-3 pb-2 border-b border-slate-150">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-600 rounded"></div>
                <span>Dijawab</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-yellow-400 rounded"></div>
                <span>Ragu</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-slate-100 border border-slate-300 rounded"></div>
                <span>Belum</span>
              </div>
            </div>

            {/* Categorized list items vertically */}
            <div className="space-y-4 max-h-[38vh] overflow-y-auto pr-1">
              {dimensionList.map((dim) => {
                const groupedQuestions = dimensionsMap[dim] || [];
                return (
                  <div key={dim} className="space-y-1.5">
                    <div className={`p-1.5 px-2.5 rounded font-bold text-[10px] uppercase border ${getDimensionColor(dim)} flex justify-between`}>
                      <span>{dim}</span>
                      <span className="font-mono text-[9px]">
                        {groupedQuestions.filter(q => !!answers[q.id]).length} / {groupedQuestions.length}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-5 gap-1.5">
                      {groupedQuestions.map((q) => {
                        const isAnswered = !!answers[q.id];
                        const isRagu = !!raguRagu[q.id];
                        const isActive = questions[currentIdx]?.id === q.id;

                        let blockClass = 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200/50';
                        if (isActive) {
                          blockClass = 'bg-white border-2 border-blue-600 text-blue-700 font-black ring-1 ring-blue-300';
                        } else if (isRagu) {
                          blockClass = 'bg-yellow-400 border-yellow-500 text-black';
                        } else if (isAnswered) {
                          blockClass = 'bg-blue-600 border-blue-700 text-white';
                        }

                        return (
                          <button
                            key={q.id}
                            onClick={() => jumpToQuestion(q.id)}
                            className={`aspect-square w-full rounded flex items-center justify-center text-[10px] font-bold border hover:scale-105 transition-all text-center cursor-pointer ${blockClass}`}
                          >
                            {q.id}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Recommendation Predictive Dashboard from HTML Theme */}
          <div className="bg-[#2C3E50] rounded-xl shadow-md border border-slate-800 p-4 text-white">
            <h3 className="text-[10px] font-bold text-yellow-400 mb-3 uppercase tracking-wider font-mono flex items-center gap-1.5 flex-wrap">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 shrink-0" /> ✨ Kecenderungan {isBakat ? 'Kecerdasan' : 'RIASEC'} (Live)
            </h3>
            
            <div className="space-y-2 pb-1 text-[11px]">
              {dimensionList.map((dim) => {
                const pct = liveAffinity.scores[dim] || 0;
                let colorClass = 'bg-rose-500';
                
                // Color mapping
                if (dim === 'Investigative' || dim === 'Logis') colorClass = 'bg-cyan-500';
                else if (dim === 'Artistic' || dim === 'Kinestetik') colorClass = 'bg-amber-500';
                else if (dim === 'Social' || dim === 'Interpersonal') colorClass = 'bg-emerald-500';
                else if (dim === 'Enterprising') colorClass = 'bg-indigo-500';
                else if (dim === 'Conventional' || dim === 'Musik') colorClass = 'bg-violet-500';
                else if (dim === 'Linguistik') colorClass = 'bg-blue-500';
                else if (dim === 'Naturalistik') colorClass = 'bg-lime-500';
                else if (dim === 'Intrapersonal') colorClass = 'bg-slate-500';

                let labelText = dim;
                if (!isBakat) {
                  labelText = dim === 'Realistic' ? 'R - Realistic' : 
                              dim === 'Investigative' ? 'I - Investigative' :
                              dim === 'Artistic' ? 'A - Artistic' :
                              dim === 'Social' ? 'S - Social' :
                              dim === 'Enterprising' ? 'E - Enterprising' :
                              'C - Conventional';
                }

                return (
                  <div key={dim} className="flex flex-col gap-1">
                    <div className="flex justify-between text-[10px] font-semibold text-slate-200">
                      <span>{labelText}</span>
                      <span className="font-mono">{pct}%</span>
                    </div>
                    <div className="w-full bg-slate-700/60 h-1.5 rounded overflow-hidden">
                      <div className={`h-full ${colorClass} transition-all duration-300 rounded`} style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-col gap-1 text-[10px] bg-white/10 p-2.5 border border-white/5 rounded-lg mt-3">
                <p className="font-black text-yellow-200 uppercase tracking-wide text-[9px]">Prediksi Sementara:</p>
                <p className="text-[11px] leading-tight opacity-90 italic mt-0.5">
                  {answeredCount < 10 
                    ? "Isi minimal 10 soal untuk membuka prediksi real-time."
                    : `Tipe dominan: ${liveAffinity.major.split(' - ')[0]}`
                  }
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                if (answeredCount < 30) {
                  alert('Sangat disarankan menyelesaikan soal lebih banyak sebelum menyelesaikan ujian!');
                }
                setShowConfirmModal(true);
              }}
              className="w-full mt-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-[#2C3E50] text-[10px] font-black rounded uppercase tracking-wider cursor-pointer"
            >
              Kirim Hasil Uji (Selesai)
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Keluar dari sistem CBT? Seluruh progres saat ini yang belum dikirim akan hilang.')) {
                onExit();
              }
            }}
            className="text-center font-mono font-bold uppercase text-[9px] text-slate-500 hover:text-rose-600 transition-colors py-1 hover:underline cursor-pointer"
          >
            ❌ Batalkan Ujian & Keluar
          </button>
        </section>

      </main>

      {/* Sub-Footer / Legend */}
      <footer className="bg-slate-200 border-t border-slate-300 px-6 py-2.5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-600 shrink-0 gap-2 font-mono">
        <p className="font-bold flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 text-slate-550" /> CBT Panel • Sistem Penilaian Minat & Bakat Takhassus
        </p>
        <p className="font-medium italic">Sistem Pendukung Keputusan BK © Wonosobo</p>
      </footer>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl border border-slate-300 space-y-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-[#2C3E50] flex items-center justify-center mx-auto">
              <HelpCircle className="w-6 h-6 animate-bounce" />
            </div>
            
            <div className="text-center space-y-2">
              <h3 className="text-lg font-bold text-slate-900 uppercase font-display">Kirim Hasil Ujian?</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Anda selesai menjawab <strong className="text-slate-800 font-bold">{answeredCount}</strong> dari <strong className="text-slate-800 font-bold">{totalQuestions}</strong> kuesioner kognitif.
                {answeredCount < totalQuestions && (
                  <span className="block text-amber-700 font-bold mt-2 bg-amber-50 border border-amber-200 rounded p-2 text-[11px]">
                    ⚠️ Peringatan: Ada {totalQuestions - answeredCount} soal belum terisi! Analisis AI akan memberikan hasil estimasi parsial jika Anda mengirimkan sekarang.
                  </span>
                )}
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-2.5 text-xs font-bold border border-slate-300 rounded uppercase tracking-wider text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
              >
                Kembali & Isilah
              </button>
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  onFinish(answers);
                }}
                className="flex-1 py-2.5 text-xs font-bold bg-[#2C3E50] hover:bg-[#34495E] text-white rounded uppercase tracking-wider transition-all cursor-pointer shadow-md"
              >
                Kirim Hasil Tes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
