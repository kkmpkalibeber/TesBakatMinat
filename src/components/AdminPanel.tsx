import React, { useState, useEffect } from 'react';
import {
  FileSpreadsheet,
  Users,
  Search,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Trash2,
  FileDown,
  ArrowLeft,
  Briefcase,
  Printer,
  Sparkles,
  Award,
  Activity,
  Laptop,
  Clock,
  Trash
} from 'lucide-react';
import { Question, TestCompletion } from '../types';
import { collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface ActiveSession {
  id: string;
  name: string;
  className: string;
  schoolName: string;
  testType: 'minat' | 'bakat';
  answersCount: number;
  totalQuestions: number;
  timestamp: string;
}

interface AdminPanelProps {
  completions: TestCompletion[];
  minatQuestions: Question[];
  bakatQuestions: Question[];
  onApplyMinatQuestions: (newQuestions: Question[]) => void;
  onApplyBakatQuestions: (newQuestions: Question[]) => void;
  onClearCompletions: () => void;
  onBackToMain: () => void;
}

export default function AdminPanel({
  completions,
  minatQuestions,
  bakatQuestions,
  onApplyMinatQuestions,
  onApplyBakatQuestions,
  onClearCompletions,
  onBackToMain
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'laporan' | 'monitoring' | 'import'>('laporan');
  const [activeSessions, setActiveSessions] = useState<ActiveSession[]>([]);

  // Subscribing to ongoing active sessions in Firestore for Live Monitoring
  useEffect(() => {
    const sessionsRef = collection(db, 'active_sessions');
    const unsubscribe = onSnapshot(sessionsRef, (snapshot) => {
      const list: ActiveSession[] = [];
      snapshot.forEach((d) => {
        list.push(d.data() as ActiveSession);
      });
      // Sort: active recently first
      list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setActiveSessions(list);
    }, (error) => {
      console.error("Error loading active sessions:", error);
    });

    return () => unsubscribe();
  }, []);

  const handleForceDisconnect = async (sessionId: string) => {
    if (window.confirm("Apakah Anda yakin ingin mematikan sesi aktif siswa ini? Sesi di peramban siswa akan terhapus dan mereka harus mengulang pendaftaran.")) {
      try {
        await deleteDoc(doc(db, 'active_sessions', sessionId));
      } catch (err) {
        console.error("Error disconnecting active session:", err);
      }
    }
  };
  
  // Laporan Filters
  const [searchText, setSearchText] = useState('');
  const [classFilter, setClassFilter] = useState('Semua');
  const [testFilter, setTestFilter] = useState<'Semua' | 'minat' | 'bakat'>('Semua');

  // Selected student for detailed report printout preview
  const [selectedCompletion, setSelectedCompletion] = useState<TestCompletion | null>(null);

  // Import states
  const [importTarget, setImportTarget] = useState<'minat' | 'bakat'>('minat');
  const [excelPaste, setExcelPaste] = useState('');
  const [parsedQuestions, setParsedQuestions] = useState<any[]>([]);
  const [importStatus, setImportStatus] = useState<{ success?: boolean; msg?: string }>({});

  // Unique classes list helper
  const availableClasses = ['Semua', ...Array.from(new Set(completions.map(c => c.className)))];

  // Filtering completions
  const filteredCompletions = completions.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchText.toLowerCase()) || c.className.toLowerCase().includes(searchText.toLowerCase());
    const matchesClass = classFilter === 'Semua' || c.className === classFilter;
    const matchesTestType = testFilter === 'Semua' || c.testType === testFilter;
    return matchesSearch && matchesClass && matchesTestType;
  });

  // Export to CSV helper
  const handleExportCSV = (type: 'minat' | 'bakat') => {
    const list = completions.filter(c => c.testType === type);
    if (list.length === 0) {
      alert(`Belum ada data rekap siswa untuk ${type === 'bakat' ? 'Tes Bakat (Multiple Intelligences)' : 'Tes Minat (RIASEC)'}.`);
      return;
    }
    
    // Headers with 1 to 90 consecutive original questions
    const qLength = type === 'bakat' ? 120 : 90;
    const questionHeaders = Array.from({ length: qLength }, (_, index) => `Soal_${index + 1}`);
    const dimensions = type === 'bakat'
      ? ['Spasial', 'Linguistik', 'Logis', 'Kinestetik', 'Musik', 'Interpersonal', 'Intrapersonal', 'Naturalistik']
      : ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'];

    const headers = [
      'Nama Siswa', 
      'Kelas', 
      'Sekolah', 
      'Jenis Tes',
      'Dominan Hasil', 
      ...dimensions.map(d => `${d} (%)`),
      ...questionHeaders, 
      'Timestamp Pelaksanaan'
    ];

    const rows = list.map(c => {
      const answerCells = Array.from({ length: qLength }, (_, index) => {
        const questionId = index + 1;
        const ans = c.answers[questionId];
        if (!ans) return '-';
        return { A: 1, B: 2, C: 3, D: 4 }[ans] || '-';
      });

      const dimensionScores = dimensions.map(d => c.recommendedMajor.scores[d] || 0);

      return [
        c.name,
        c.className,
        c.schoolName,
        c.testType === 'bakat' ? 'Tes Bakat' : 'Tes Minat',
        c.recommendedMajor.major,
        ...dimensionScores,
        ...answerCells,
        c.timestamp
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Rekap_Hasil_Tes_${type === 'bakat' ? 'Bakat' : 'Minat'}_SMA_Takhassus_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Excel paste parser
  const handleParseExcel = () => {
    if (!excelPaste.trim()) {
      setImportStatus({ success: false, msg: 'Kolom paste data Excel masih kosong.' });
      return;
    }

    try {
      const rows = excelPaste.split('\n').map(row => row.trim()).filter(row => row.length > 0);
      const output: any[] = [];

      for (let i = 0; i < rows.length; i++) {
        // Tab-separated values
        const cols = rows[i].split('\t');
        if (cols.length < 5) {
          // If tab split didn't yield columns, try comma split or semi-colon
          const alternativeCols = rows[i].split(/[;,]/);
          if (alternativeCols.length < 5) {
            continue; // Skip invalid row
          }
        }

        const currentCols = cols.length >= 5 ? cols : rows[i].split(/[;,]/);
        
        const questionText = currentCols[0]?.trim();
        const optA = currentCols[1]?.trim() || '';
        const optB = currentCols[2]?.trim() || '';
        const optC = currentCols[3]?.trim() || '';
        const optD = currentCols[4]?.trim() || '';

        // Safely parse point weights (1 to 4)
        const ptA = Math.max(1, Math.min(4, parseInt(currentCols[5]) || 4));
        const ptB = Math.max(1, Math.min(4, parseInt(currentCols[6]) || 2));
        const ptC = Math.max(1, Math.min(4, parseInt(currentCols[7]) || 1));
        const ptD = Math.max(1, Math.min(4, parseInt(currentCols[8]) || 1));

        // Determine Dimension recursively or sequence-based
        let dim = '';
        const customDim = currentCols[9]?.trim();
        
        if (customDim) {
          dim = customDim;
        } else {
          // Automatic 15-question segmentation if pasting full questions
          const questionIndexId = output.length + 1;
          if (importTarget === 'bakat') {
            const dims = ['Spasial', 'Linguistik', 'Logis', 'Kinestetik', 'Musik', 'Interpersonal', 'Intrapersonal', 'Naturalistik'];
            const idx = Math.floor((questionIndexId - 1) / 15);
            dim = dims[Math.min(idx, 7)];
          } else {
            const dims = ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'];
            const idx = Math.floor((questionIndexId - 1) / 15);
            dim = dims[Math.min(idx, 5)];
          }
        }

        output.push({
          id: output.length + 1,
          dimension: dim as any,
          text: questionText,
          options: { A: optA, B: optB, C: optC, D: optD },
          points: { A: ptA, B: ptB, C: ptC, D: ptD }
        });
      }

      if (output.length === 0) {
        setImportStatus({ success: false, msg: 'Gagal mendeteksi kolom soal. Pastikan baris data sesuai template.' });
      } else {
        setParsedQuestions(output);
        setImportStatus({ 
          success: true, 
          msg: `Berhasil mendata ${output.length} soal untuk Target ${importTarget === 'bakat' ? 'Tes Bakat (MI)' : 'Tes Minat (RIASEC)'}! Silakan klik 'Simpan & Terapkan Soal Baru' di bawah.` 
        });
      }
    } catch (err: any) {
      setImportStatus({ success: false, msg: `Terjadi error saat parsing: ${err.message}` });
    }
  };

  const handleApplyQuestions = () => {
    if (parsedQuestions.length === 0) return;
    if (importTarget === 'bakat') {
      onApplyBakatQuestions(parsedQuestions);
      setImportStatus({ success: true, msg: 'Soal baru berhasil disimpan dan diterapkan pada CBT Tes Bakat!' });
    } else {
      onApplyMinatQuestions(parsedQuestions);
      setImportStatus({ success: true, msg: 'Soal baru berhasil disimpan dan diterapkan pada CBT Tes Minat!' });
    }
    setParsedQuestions([]);
    setExcelPaste('');
  };

  const loadExampleExcelTemplate = () => {
    let template = '';
    if (importTarget === 'bakat') {
      template = `Menata ruang agar estetik dan menyusun perabot secara rapi	Sangat Sesuai	Sesuai	Tidak Sesuai	Sangat Tidak Sesuai	4	3	2	1	Spasial
Mudah mengolah argumen kata puitis dan menulis cerita sastra	Sangat Sesuai	Sesuai	Tidak Sesuai	Sangat Tidak Sesuai	4	3	2	1	Linguistik
Menikmati pelajaran matematika terapan dan pembuktian logika	Sangat Sesuai	Sesuai	Tidak Sesuai	Sangat Tidak Sesuai	4	3	2	1	Logis`;
    } else {
      template = `Merakit mesin komputer dan mementingkan praktek bengkel	Sangat Sesuai	Sesuai	Tidak Sesuai	Sangat Tidak Sesuai	4	3	2	1	Realistic
Bermain catur strategi serta meneliti fenomena sains di laboratorium	Sangat Sesuai	Sesuai	Tidak Sesuai	Sangat Tidak Sesuai	4	3	2	1	Investigative
Melukis di kanvas menggunakan paduan krayon visual kreatif	Sangat Sesuai	Sesuai	Tidak Sesuai	Sangat Tidak Sesuai	4	3	2	1	Artistic`;
    }
    setExcelPaste(template);
    setImportStatus({ success: true, msg: 'Template Excel dimuat ke kolom input di bawah. Silakan klik "Proses Parsing"!' });
  };

  // Render dynamic statistics for current completions
  const totalsCount = completions.length;
  const minatCount = completions.filter(c => c.testType === 'minat').length;
  const bakatCount = completions.filter(c => c.testType === 'bakat').length;

  return (
    <div id="admin-panel-root" className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
      
      {/* Top Banner & Header - Geometric Balance Style */}
      <header className="bg-[#2C3E50] text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0 shadow-md print:hidden">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToMain}
            className="p-2 bg-[#34495E] hover:bg-slate-700 hover:text-white text-yellow-400 rounded-lg transition-all cursor-pointer border border-[#1a252f]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-black tracking-wider uppercase font-display flex items-center gap-1">
              ⚙️ PORTAL ADMINISTRASI & MONITORING
            </h1>
            <p className="text-[10px] opacity-85 uppercase font-mono tracking-widest font-bold">
              SMA Takhassus Al-Qur'an Wonosobo • Total Soal: Minat (<span className="text-yellow-400">{minatQuestions.length}</span>) • Bakat (<span className="text-yellow-400">{bakatQuestions.length}</span>)
            </p>
          </div>
        </div>

        {/* Tab Selection buttons */}
        <div className="flex bg-[#34495E] p-1 rounded-lg gap-1">
          <button
            onClick={() => { setActiveTab('laporan'); setSelectedCompletion(null); }}
            className={`px-3.5 py-2 rounded text-xs font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'laporan' ? 'bg-[#2C3E50] text-yellow-400 shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> REKAP HASIL ({completions.length})
          </button>
          
          <button
            onClick={() => { setActiveTab('monitoring'); setSelectedCompletion(null); }}
            className={`px-3.5 py-2 rounded text-xs font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'monitoring' ? 'bg-[#2C3E50] text-yellow-400 shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Activity className={`w-3.5 h-3.5 ${activeSessions.length > 0 ? 'text-red-400 animate-pulse' : ''}`} />
            MONITORING AKTIF
            {activeSessions.length > 0 && (
              <span className="bg-red-500 text-white font-bold text-[9px] px-1.5 py-0.2 rounded-full font-mono">
                {activeSessions.length}
              </span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab('import'); setSelectedCompletion(null); }}
            className={`px-3.5 py-2 rounded text-xs font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'import' ? 'bg-[#2C3E50] text-yellow-400 shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" /> IMPORT SOAL
          </button>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6">
        
        {/* ==================== SCREEN 1: REPORT & MONITORING ==================== */}
        {activeTab === 'laporan' && (
          <div className="space-y-6 animate-fade-in">
            {/* Simple stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:hidden">
              <div className="bg-white border border-slate-300 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Total Pelaksanaan Ujian (Semua)</span>
                <span className="text-2xl font-black text-[#2C3E50] mt-1 font-mono">{totalsCount} SISWA</span>
              </div>
              <div className="bg-white border border-slate-300 border-l-4 border-l-blue-500 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-sans">Menu 1: Tes Minat (RIASEC)</span>
                <span className="text-2xl font-black text-slate-800 mt-1 font-mono">{minatCount} DATA</span>
              </div>
              <div className="bg-white border border-slate-300 border-l-4 border-l-emerald-500 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-sans">Menu 2: Tes Bakat (Multiple Intelligences)</span>
                <span className="text-2xl font-black text-slate-800 mt-1 font-mono">{bakatCount} DATA</span>
              </div>
            </div>

            {/* Filter toolbelt */}
            <div className="bg-white border border-slate-300 p-4 rounded-xl flex flex-col md:flex-row items-center gap-4 justify-between shadow-sm print:hidden">
              
              {/* Search bar */}
              <div className="w-full md:w-60 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="CARI NAMA SISWA..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] rounded-lg py-2 pl-9 pr-4 text-xs text-slate-900 uppercase font-mono outline-none"
                />
              </div>

              {/* Advanced select menus */}
              <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                {/* Test type selector Filter */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Jenis Tes:</span>
                  <select
                    value={testFilter}
                    onChange={(e) => setTestFilter(e.target.value as any)}
                    className="bg-slate-50 border border-slate-300 hover:border-slate-400 rounded px-2.5 py-1.5 text-xs text-slate-900 outline-none font-bold uppercase cursor-pointer"
                  >
                    <option value="Semua">Semua Tes</option>
                    <option value="minat">Menu 1: Tes Minat (RIASEC)</option>
                    <option value="bakat">Menu 2: Tes Bakat (M. Intelligences)</option>
                  </select>
                </div>

                {/* Class */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Kelas:</span>
                  <select
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-300 hover:border-slate-400 rounded px-2.5 py-1.5 text-xs text-slate-900 outline-none font-bold uppercase cursor-pointer"
                  >
                    {availableClasses.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Action buttons with CSV divide */}
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto md:ml-auto">
                <button
                  onClick={() => handleExportCSV('minat')}
                  className="px-3 py-2 bg-[#2C3E50] hover:bg-[#34495E] rounded text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-xs cursor-pointer text-center"
                  title="Export reports for RIASEC to CSV"
                >
                  <FileDown className="w-3.5 h-3.5 text-yellow-400" /> rekap Minat
                </button>
                <button
                  onClick={() => handleExportCSV('bakat')}
                  className="px-3 py-2 bg-[#2E7D32] hover:bg-[#388E3C] rounded text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-xs cursor-pointer text-center"
                  title="Export reports for Bakat to CSV"
                >
                  <FileDown className="w-3.5 h-3.5 text-yellow-300" /> rekap Bakat
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('PERINGATAN: Apakah Anda yakin ingin MENGHAPUS SEMUA rekap laporan siswa yang tersimpan? Tindakan ini tidak dapat dibatalkan.')) {
                      onClearCompletions();
                    }
                  }}
                  disabled={completions.length === 0}
                  className="px-3 py-2 bg-rose-50 hover:bg-rose-100 disabled:opacity-45 border border-rose-200 text-rose-700 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Kosongkan rekap
                </button>
              </div>

            </div>

            {/* List Table of completions */}
            <div className="bg-white border border-slate-300 rounded-xl overflow-hidden shadow-sm print:hidden">
              <div className="overflow-x-auto animate-fade-in">
                <table className="w-full text-left text-xs divide-y divide-slate-200">
                  <thead className="bg-[#2C3E50] text-white font-bold uppercase tracking-widest text-[9px] font-mono">
                    <tr>
                      <th className="px-6 py-4 font-sans text-[10px]">Nama Lengkap Siswa</th>
                      <th className="px-6 py-4 font-sans text-[10px]">Kelas</th>
                      <th className="px-5 py-4 font-sans text-[10px]">Jenis Tes</th>
                      <th className="px-6 py-4 font-sans text-[10px]">Potensi Dominan Utama</th>
                      <th className="px-6 py-4 font-sans text-[10px] text-center">Aksi Laporan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                    {filteredCompletions.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-12 font-bold text-slate-400 font-mono">
                          Belum ada rekap dokumen kelulusan atau data pencarian tidak cocok.
                        </td>
                      </tr>
                    ) : (
                      filteredCompletions.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/75 transition-all font-mono">
                          <td className="px-6 py-4 font-bold text-slate-900 font-sans uppercase text-xs">{c.name}</td>
                          <td className="px-6 py-4 text-slate-650 font-bold uppercase">{c.className}</td>
                          <td className="px-5 py-4 font-sans">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-semibold border ${
                              c.testType === 'bakat' ? 'bg-emerald-50 border-emerald-250 text-emerald-800' : 'bg-blue-50 border-blue-250 text-blue-800'
                            }`}>
                              {c.testType === 'bakat' ? '🧩 Tes Bakat' : '💡 Tes Minat'}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-sans font-bold text-slate-700">
                            {c.recommendedMajor.major}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button
                              id={`btn-open-certificate-${c.id}`}
                              onClick={() => setSelectedCompletion(c)}
                              className="px-4 py-1.5 bg-white hover:bg-[#2C3E50] text-[#2C3E50] hover:text-white border border-slate-300 hover:border-[#2C3E50] rounded font-bold transition-all cursor-pointer text-[9px] uppercase tracking-wider"
                            >
                              Detail & Cetak (F4)
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* If a completion is selected, show F4 printout view */}
            {selectedCompletion && (
              <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in print:p-0 print:bg-white print:static print:block print:w-full print:h-auto print:overflow-visible">
                <div className="bg-slate-950 border border-slate-700/60 rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative space-y-4 print:border-0 print:p-0 print:bg-white print:shadow-none print:static print:max-w-none print:w-full print:space-y-0">
                  <div className="flex justify-between items-center bg-slate-900 p-3 rounded-xl border border-slate-800 print:hidden">
                    <span className="text-xs font-semibold text-indigo-300">Pratinjau Hasil Laporan Resmi Siswa (ANBK)</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => window.print()}
                        className="bg-indigo-650 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow cursor-pointer transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5 text-yellow-300" /> Cetak Lembar F4
                      </button>
                      <button
                        onClick={() => setSelectedCompletion(null)}
                        className="bg-slate-800 hover:bg-slate-705 text-slate-300 text-xs px-3 py-2 rounded-lg cursor-pointer"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>

                  {/* Complete Printable Layout embedded */}
                  <div id="f4-printable-report" className="bg-white text-slate-900 rounded-xl p-8 shadow-inner overflow-hidden max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible print:p-0 print:shadow-none font-sans">
                    {/* Official Head */}
                    <div className="text-center border-b-2 border-double border-slate-800 pb-5 mb-6 space-y-1">
                      <h2 className="text-[10px] uppercase tracking-widest font-black text-slate-500 font-mono">
                        LAPORAN ASESMEN PSIKOLOGI ({selectedCompletion.testType === 'bakat' ? 'MULTIPLE INTELLIGENCES MODEL' : 'RIASEC MODEL'})
                      </h2>
                      <h1 className="text-xl sm:text-2xl font-black text-[#2C3E50] tracking-tight">
                        HASIL TES {selectedCompletion.testType === 'bakat' ? 'BAKAT' : 'MINAT'} SISWA
                      </h1>
                      <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">SMA TAKHASSUS AL QUR'AN KALIBEBER WONOSOBO</p>
                      <p className="text-[9px] text-slate-400 font-medium font-mono">Alamat: Jl. KH. Asy'ari No.1 Kalibeber, Kec. Mojotengah, Wonosobo, Jawa Tengah 56351</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-200 p-4 rounded mb-6 text-xs font-mono">
                      <div className="space-y-1.5">
                        <div className="flex"><span className="w-28 text-slate-500">Nama Lengkap</span><span className="font-bold text-[#2C3E50] uppercase">: {selectedCompletion.name}</span></div>
                        <div className="flex"><span className="w-28 text-slate-500">Kelas</span><span className="font-bold text-[#2C3E50] uppercase">: {selectedCompletion.className}</span></div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex"><span className="w-28 text-slate-500">Nama Sekolah</span><span className="font-bold text-slate-800 uppercase">: {selectedCompletion.schoolName}</span></div>
                        <div className="flex"><span className="w-28 text-slate-500">Tanggal Uji</span><span className="font-bold text-slate-800">: {selectedCompletion.timestamp}</span></div>
                      </div>
                    </div>

                    {/* Dominant Banner */}
                    <div className="border border-slate-300 bg-slate-50 p-4 rounded-lg mb-6 flex flex-col sm:flex-row justify-between items-center gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Tipe Dominan Terseleksi</span>
                        <h2 className="text-lg font-black text-slate-900 border-l-4 border-slate-800 pl-3 uppercase">{selectedCompletion.recommendedMajor.major}</h2>
                      </div>
                      <div className="text-[9px] font-mono font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded border border-slate-300">CBT TEST COMPLETED</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      {/* Left: Dimension progress % levels */}
                      <div className="space-y-3 p-4 border border-slate-200 rounded-lg bg-slate-50/30">
                        <h4 className="font-bold text-slate-800 pb-1.5 border-b text-xs uppercase tracking-wide flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-[#2C3E50]" /> Profil Skor {selectedCompletion.testType === 'bakat' ? 'Kecerdasan Kecil (%)' : 'RIASEC (%)'}
                        </h4>
                        <div className="space-y-2 text-xs">
                          {Object.entries(selectedCompletion.recommendedMajor.scores).map(([k, v]) => {
                            let barColor = 'bg-rose-500';
                            if (k === 'Investigative' || k === 'Logis') barColor = 'bg-cyan-500';
                            else if (k === 'Artistic' || k === 'Kinestetik') barColor = 'bg-amber-500';
                            else if (k === 'Social' || k === 'Interpersonal') barColor = 'bg-emerald-500';
                            else if (k === 'Enterprising') barColor = 'bg-indigo-500';
                            else if (k === 'Conventional' || k === 'Musik') barColor = 'bg-violet-500';
                            else if (k === 'Linguistik') barColor = 'bg-blue-500';
                            else if (k === 'Naturalistik') barColor = 'bg-lime-500';
                            else if (k === 'Intrapersonal') barColor = 'bg-slate-500';

                            return (
                              <div key={k} className="space-y-0.5">
                                <div className="flex justify-between font-bold text-slate-700">
                                  <span>{k}</span>
                                  <span className="font-mono">{v}%</span>
                                </div>
                                <div className="h-2.5 bg-slate-100 rounded border border-slate-200 overflow-hidden mt-0.5">
                                  <div className={`h-full ${barColor} rounded transition-all duration-300`} style={{width: `${v}%`}} />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Right: raw Scores details */}
                      <div className="space-y-3 p-4 border border-slate-200 rounded-lg bg-slate-50/30 font-mono">
                        <h4 className="font-bold text-slate-800 pb-1.5 border-b text-xs uppercase tracking-wide flex items-center gap-1 font-sans">
                          <Award className="w-3.5 h-3.5 text-[#2C3E50]" /> Struktur Perolehan Poin Mentah
                        </h4>
                        <div className="divide-y divide-slate-150 text-[11px] leading-tight">
                          {Object.entries(selectedCompletion.scores).map(([k, v]) => (
                            <div key={k} className="py-2.5 flex items-center justify-between">
                              <span className="font-bold text-slate-700">{k}</span>
                              <span className="font-bold text-indigo-900 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded text-[10px]">{v} / 60 Poin</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 text-xs text-justify leading-relaxed whitespace-pre-wrap">
                      <div className="font-bold border-b pb-1.5 mb-2 text-[#2C3E50] flex items-center gap-1.5 text-xs uppercase tracking-wide"><Sparkles className="w-4 h-4 text-indigo-600 shrink-0" /> Analisis Karakter & Rekomendasi Karir AI</div>
                      <div className="text-slate-700 leading-normal">{selectedCompletion.aiAnalysis}</div>
                    </div>

                    {/* Signatures */}
                    <div className="mt-10 pt-8 border-t border-slate-300 grid grid-cols-2 gap-4 text-center text-xs font-mono">
                      <div>
                        <p className="text-slate-550">Mengetahui,</p>
                        <p className="font-bold text-slate-800 mt-1 uppercase">Kepala Sekolah</p>
                        <div className="h-14" />
                        <p className="font-bold text-slate-900 border-b border-slate-400 w-52 mx-auto pb-0.5">
                          FATMA AINIE,S.IP.,M.M.
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-550">Wonosobo, {selectedCompletion.timestamp.split(' ')[0]}</p>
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
            )}

          </div>
        )}

        {/* ==================== SCREEN 1.5: REAL-TIME MONITORING ==================== */}
        {activeTab === 'monitoring' && (
          <div className="space-y-6 animate-fade-in">
            {/* Real-time stats card with animated pulsing signal */}
            <div className="bg-white border border-slate-300 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-550"></span>
                </span>
                <div>
                  <h3 className="text-sm font-black text-slate-950 uppercase tracking-widest flex items-center gap-1.5 leading-none">
                    PANEL MONITORING UJIAN AKTIF (REAL-TIME)
                  </h3>
                  <p className="text-[11px] text-slate-500 font-sans mt-1">
                    Memantau kemajuan pengerjaan kuesioner siswa secara langsung untuk setiap perangkat yang sedang aktif.
                  </p>
                </div>
              </div>
              
              <div className="bg-red-50 text-red-800 border border-red-200 px-4 py-2 rounded-lg text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-2 shrink-0">
                <Laptop className="w-4 h-4 text-red-500" />
                {activeSessions.length} Sesi Terdeteksi Aktif
              </div>
            </div>

            {/* Live session table */}
            <div className="bg-white border border-slate-300 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs divide-y divide-slate-200">
                  <thead className="bg-[#2C3E50] text-white font-bold uppercase tracking-widest text-[9px] font-mono">
                    <tr>
                      <th className="px-6 py-4 font-sans text-[10px]">Identitas Siswa Aktif</th>
                      <th className="px-6 py-4 font-sans text-[10px]">Kelas & Sekolah</th>
                      <th className="px-5 py-4 font-sans text-[10px]">Jenis Tes</th>
                      <th className="px-6 py-4 font-sans text-[10px]">Progress Kuesioner</th>
                      <th className="px-6 py-4 font-sans text-[10px] text-center">Status & Log</th>
                      <th className="px-6 py-4 font-sans text-[10px] text-center">Tindakan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                    {activeSessions.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-16 font-bold text-slate-400 font-mono">
                          <Laptop className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                          Saat ini belum ada siswa yang sedang login atau aktif mengerjakan uji CBT.
                          <div className="text-[10px] text-slate-400 mt-1 font-sans">Data otomatis diperbarui saat siswa memulai pengerjaan.</div>
                        </td>
                      </tr>
                    ) : (
                      activeSessions.map((session) => {
                        const pct = Math.round((session.answersCount / session.totalQuestions) * 100) || 0;
                        const isDone = session.answersCount === session.totalQuestions;
                        
                        return (
                          <tr key={session.id} className="hover:bg-slate-50/75 transition-all font-mono">
                            <td className="px-6 py-4">
                              <div className="font-bold text-slate-900 font-sans uppercase text-xs">
                                {session.name}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-bold uppercase text-slate-800">{session.className}</div>
                              <div className="text-[9px] text-slate-400 font-sans uppercase">{session.schoolName}</div>
                            </td>
                            <td className="px-5 py-4 font-sans">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-semibold border ${
                                session.testType === 'bakat' ? 'bg-emerald-50 border-emerald-250 text-emerald-800' : 'bg-blue-50 border-blue-250 text-blue-800'
                              }`}>
                                {session.testType === 'bakat' ? '🧩 Tes Bakat' : '💡 Tes Minat'}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-sans">
                              <div className="flex items-center justify-between font-bold text-[10px] text-slate-600 mb-1">
                                <span>{session.answersCount} / {session.totalQuestions} Soal Terjawab</span>
                                <span className={`${isDone ? 'text-emerald-600' : 'text-indigo-650'}`}>{pct}%</span>
                              </div>
                              <div className="w-full bg-slate-100 rounded-full h-2.5 border overflow-hidden">
                                <div 
                                  className={`h-full rounded-full transition-all duration-300 ${isDone ? 'bg-emerald-500' : pct > 75 ? 'bg-indigo-500' : pct > 35 ? 'bg-sky-500' : 'bg-amber-500'}`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center font-sans">
                              <div className="flex flex-col items-center gap-1">
                                <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-600">
                                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                                  {new Date(session.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })} WIB
                                </span>
                                <span className={`px-1.5 py-0.5 rounded text-[8px] font-black tracking-wider uppercase flex items-center gap-1 ${
                                  isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-105 text-amber-800 animate-pulse'
                                }`}>
                                  <span className={`h-1.5 w-1.5 rounded-full ${isDone ? 'bg-emerald-600' : 'bg-amber-600'}`}></span>
                                  {isDone ? 'Selesai (Siap Submit)' : 'Sedang Menjawab'}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <button
                                onClick={() => handleForceDisconnect(session.id)}
                                className="p-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 hover:border-rose-300 text-rose-700 rounded-lg font-bold transition-all cursor-pointer flex items-center justify-center mx-auto"
                                title="Putuskan Sesi & Reset Sesi Siswa"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== SCREEN 2: EXCEL IMPORT ==================== */}
        {activeTab === 'import' && (
          <div className="space-y-6 animate-fade-in">
            
            <div className="bg-white border border-slate-300 rounded-xl p-5 md:p-6 space-y-4 shadow-sm">
              <h2 className="text-md font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-indigo-650 shrink-0" /> Copy-Paste Soal Excel / Spreadsheet
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Anda dapat memperbarui, menyesuaikan, atau mengganti bank soal bawaan untuk masing-masing tes di bawah. 
                Cukup copy baris kuesioner Anda di Microsoft Excel atau Google Sheets, lalu paste pada textbox di bawah.
              </p>

              {/* Import Target select */}
              <div className="bg-slate-50 p-4 border border-slate-200 rounded-lg flex items-center gap-4 flex-wrap">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Pilih Target Menu Tes:</span>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => { setImportTarget('minat'); setParsedQuestions([]); setExcelPaste(''); }}
                    className={`px-4 py-2 rounded text-xs font-bold uppercase transition-all cursor-pointer ${
                      importTarget === 'minat' ? 'bg-[#2C3E50] text-yellow-400 font-black' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-300'
                    }`}
                  >
                    Menu 1: Tes Minat (RIASEC)
                  </button>
                  <button
                    type="button"
                    onClick={() => { setImportTarget('bakat'); setParsedQuestions([]); setExcelPaste(''); }}
                    className={`px-4 py-2 rounded text-xs font-bold uppercase transition-all cursor-pointer ${
                      importTarget === 'bakat' ? 'bg-[#2C3E50] text-yellow-400 font-black' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-300'
                    }`}
                  >
                    Menu 2: Tes Bakat (M. Intelligences)
                  </button>
                </div>
              </div>

              {/* Column mapping information representation */}
              <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-3.5 border border-slate-200 rounded-lg">
                <p className="font-bold text-[#2C3E50] uppercase tracking-wide text-[10px]">Alur Urutan kolom tabel (Sesuai salinan Baris Excel):</p>
                <div className="grid grid-cols-2 md:grid-cols-9 gap-2 text-[9px] font-bold text-center mt-2">
                  <div className="bg-slate-200 p-2 rounded">1: Pertanyaan</div>
                  <div className="bg-slate-200 p-2 rounded">2: Pilihan A</div>
                  <div className="bg-slate-200 p-2 rounded">3: Pilihan B</div>
                  <div className="bg-slate-200 p-2 rounded">4: Pilihan C</div>
                  <div className="bg-slate-200 p-2 rounded">5: Pilihan D</div>
                  <div className="bg-slate-200 p-2 rounded text-[#2C3E50]" title="Poin bobot memilih A (1 sampai 4)">6: Bobot A</div>
                  <div className="bg-slate-200 p-2 rounded text-[#2C3E50]" title="Poin bobot memilih B (1 sampai 4)">7: Bobot B</div>
                  <div className="bg-slate-200 p-2 rounded text-[#2C3E50]" title="Poin bobot memilih C (1 sampai 4)">8: Bobot C</div>
                  <div className="bg-slate-200 p-2 rounded text-[#2C3E50]" title="Poin bobot memilih D (1 sampai 4)">9: Bobot D</div>
                </div>
                <p className="text-[10px] text-slate-400 mt-2 font-medium italic">
                  * Catatan: Kolom 10 (Dimensi/Kategori) bersifat opsional. Jika dikosongkan, sistem otomatis menyekat setiap 15 soal secara seimbang ke dimensi berurutan.
                </p>
              </div>

              <div className="flex justify-between items-center pt-2.5">
                <button
                  onClick={loadExampleExcelTemplate}
                  className="text-[11px] text-blue-650 hover:text-blue-800 font-bold underline cursor-pointer"
                >
                  📝 Muat Contoh Format Soal ({importTarget === 'bakat' ? 'Bakat MI' : 'Minat RIASEC'})
                </button>
              </div>

              {/* Textarea fields for copy paste spreadsheet */}
              <div className="space-y-3 pt-1">
                <textarea
                  id="excel-data-paste-textarea"
                  value={excelPaste}
                  onChange={(e) => setExcelPaste(e.target.value)}
                  placeholder="Klik di sini, lalu tekan CTRL+V untuk menempelkan (paste) baris data kuesioner Anda dari Excel/Spreadsheet..."
                  className="w-full h-44 bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] rounded-xl p-4 text-xs font-mono text-slate-900 placeholder-slate-400 outline-none transition-all resize-y"
                />

                {importStatus.msg && (
                  <div className={`p-3 rounded-lg text-xs flex gap-2 items-center ${
                    importStatus.success ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' : 'bg-rose-50 border border-rose-200 text-rose-800'
                  }`}>
                    {importStatus.success ? <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" /> : <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />}
                    <span>{importStatus.msg}</span>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    id="btn-parse-excel-paste"
                    onClick={handleParseExcel}
                    className="px-5 py-3 bg-[#2C3E50] hover:bg-[#34495E] text-white text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1.5 shadow transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Proses Parsing Data
                  </button>

                  {parsedQuestions.length > 0 && (
                    <button
                      id="btn-apply-parsed-questions"
                      onClick={handleApplyQuestions}
                      className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1.5 shadow ml-auto transition-colors"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Simpan & Terapkan Soal Baru ({parsedQuestions.length} Soal)
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Questions preview grid if loaded */}
            {parsedQuestions.length > 0 && (
              <div className="bg-white border border-slate-300 rounded-xl p-5 md:p-6 space-y-4 shadow-sm animate-fade-in">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2">
                  Pratinjau Hasil Parsing ({parsedQuestions.length} Soal terdeteksi)
                </h3>
                <div className="overflow-x-auto max-h-[35vh]">
                  <table className="w-full text-left text-[11px] divide-y divide-slate-200">
                    <thead>
                      <tr className="text-slate-500 uppercase tracking-wider font-bold font-mono">
                        <th className="py-2.5">No</th>
                        <th className="py-2.5">Dimensi</th>
                        <th className="py-2.5 font-sans">Detail Deskripsi Soal</th>
                        <th className="py-2.5">Opsi (A / B / C / D)</th>
                        <th className="py-2.5 text-center">Bobot (A/B/C/D)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150 text-slate-700">
                      {parsedQuestions.slice(0, 10).map((q, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="py-2 font-bold text-indigo-700 font-mono">{q.id}</td>
                          <td className="py-2"><span className="bg-indigo-50 border border-indigo-200 text-indigo-800 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase">{q.dimension}</span></td>
                          <td className="py-2 text-slate-800 max-w-xs truncate font-sans" title={q.text}>{q.text}</td>
                          <td className="py-2 text-slate-500 truncate" title={`A: ${q.options.A} | B: ${q.options.B}`}>
                            A: {q.options.A} | B: {q.options.B}
                          </td>
                          <td className="py-2 text-center font-mono font-bold text-slate-600">
                            {q.points.A}/{q.points.B}/{q.points.C}/{q.points.D}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {parsedQuestions.length > 10 && (
                    <div className="text-center text-xs text-slate-500 py-2.5 font-semibold border-t border-slate-200 font-mono italic">
                      ... Dan {parsedQuestions.length - 10} baris soal lainnya terdeteksi berhasil ...
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        )}

      </main>
    </div>
  );
}
