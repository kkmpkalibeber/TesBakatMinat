import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Users,
  Search,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Trash2,
  FileDown,
  ChevronRight,
  ArrowLeft,
  Briefcase,
  Printer,
  Sparkles
} from 'lucide-react';
import { Question, DimensionType, TestCompletion } from '../types';
import { calculateMajorAffinity } from '../utils/analyzeScore';

interface AdminPanelProps {
  completions: TestCompletion[];
  currentQuestions: Question[];
  onApplyQuestions: (newQuestions: Question[]) => void;
  onClearCompletions: () => void;
  onBackToMain: () => void;
}

export default function AdminPanel({
  completions,
  currentQuestions,
  onApplyQuestions,
  onClearCompletions,
  onBackToMain
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'laporan' | 'import'>('laporan');
  
  // Laporan Filters
  const [searchText, setSearchText] = useState('');
  const [classFilter, setClassFilter] = useState('Semua');
  const [majorFilter, setMajorFilter] = useState('Semua');

  // Selected student for detailed report printout preview
  const [selectedCompletion, setSelectedCompletion] = useState<TestCompletion | null>(null);

  // Import states
  const [excelPaste, setExcelPaste] = useState('');
  const [parsedQuestions, setParsedQuestions] = useState<any[]>([]);
  const [importStatus, setImportStatus] = useState<{ success?: boolean; msg?: string }>({});

  // Unique classes list helper
  const availableClasses = ['Semua', ...Array.from(new Set(completions.map(c => c.className)))];

  // Filtering completions
  const filteredCompletions = completions.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchText.toLowerCase()) || c.className.toLowerCase().includes(searchText.toLowerCase());
    const matchesClass = classFilter === 'Semua' || c.className === classFilter;
    const matchesMajor = majorFilter === 'Semua' || c.recommendedMajor.major.toLowerCase().includes(majorFilter.toLowerCase());
    return matchesSearch && matchesClass && matchesMajor;
  });

  // Export to CSV helper
  const handleExportCSV = () => {
    if (completions.length === 0) return;
    
    // Headers with 1 to 90 consecutive original quesions
    const questionHeaders = Array.from({ length: 90 }, (_, index) => `Soal_${index + 1}`);
    const headers = [
      'Nama', 
      'Kelas', 
      'Sekolah', 
      'Dominan RIASEC', 
      'Realistic (%)', 
      'Investigative (%)', 
      'Artistic (%)', 
      'Social (%)', 
      'Enterprising (%)', 
      'Conventional (%)', 
      ...questionHeaders, 
      'Timestamp'
    ];

    const rows = completions.map(c => {
      const answerCells = Array.from({ length: 90 }, (_, index) => {
        const questionId = index + 1;
        const ans = c.answers[questionId];
        if (!ans) return '-';
        // Map option 'A' | 'B' | 'C' | 'D' to numbers 1 | 2 | 3 | 4
        return { A: 1, B: 2, C: 3, D: 4 }[ans] || '-';
      });

      return [
        c.name,
        c.className,
        c.schoolName,
        c.recommendedMajor.major,
        c.recommendedMajor.scores.Realistic || 0,
        c.recommendedMajor.scores.Investigative || 0,
        c.recommendedMajor.scores.Artistic || 0,
        c.recommendedMajor.scores.Social || 0,
        c.recommendedMajor.scores.Enterprising || 0,
        c.recommendedMajor.scores.Conventional || 0,
        ...answerCells,
        c.timestamp
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Rekap_Hasil_Tes_RIASEC_SMA_Takhassus_${new Date().toISOString().slice(0,10)}.csv`);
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

        // Columns mapped: 
        // 0: Soal, 1: Pilihan A, 2: Pilihan B, 3: Pilihan C, 4: Pilihan D, 
        // 5: Bobot A, 6: Bobot B, 7: Bobot C, 8: Bobot D, 9: Dimensi (optional)
        const currentCols = cols.length >= 5 ? cols : rows[i].split(/[;,]/);
        
        const questionText = currentCols[0]?.trim();
        const optA = currentCols[1]?.trim() || '';
        const optB = currentCols[2]?.trim() || '';
        const optC = currentCols[3]?.trim() || '';
        const optD = currentCols[4]?.trim() || '';

        // Safely parse point weights (1 to 3)
        const ptA = Math.max(1, Math.min(3, parseInt(currentCols[5]) || 3));
        const ptB = Math.max(1, Math.min(3, parseInt(currentCols[6]) || 1));
        const ptC = Math.max(1, Math.min(3, parseInt(currentCols[7]) || 1));
        const ptD = Math.max(1, Math.min(3, parseInt(currentCols[8]) || 1));

        // Determine Dimension recursively or sequence-based
        let dim: DimensionType = 'Realistic';
        const customDim = currentCols[9]?.trim();
        
        if (customDim) {
          const trimLower = customDim.toLowerCase();
          if (trimLower.startsWith('real') || trimLower === 'r' || trimLower === 'verbal') dim = 'Realistic';
          else if (trimLower.startsWith('inv') || trimLower === 'i' || trimLower === 'numerik') dim = 'Investigative';
          else if (trimLower.startsWith('art') || trimLower === 'a' || trimLower === 'penalaran') dim = 'Artistic';
          else if (trimLower.startsWith('soc') || trimLower === 's' || trimLower === 'spasial') dim = 'Social';
          else if (trimLower.startsWith('ent') || trimLower === 'e' || trimLower === 'mekanikal') dim = 'Enterprising';
          else if (trimLower.startsWith('con') || trimLower === 'c' || trimLower === 'klerikal') dim = 'Conventional';
        } else {
          // Automatic 15-question segmentation if pasting full 90 questions
          const questionIndexId = output.length + 1;
          if (questionIndexId <= 15) dim = 'Realistic';
          else if (questionIndexId <= 30) dim = 'Investigative';
          else if (questionIndexId <= 45) dim = 'Artistic';
          else if (questionIndexId <= 60) dim = 'Social';
          else if (questionIndexId <= 75) dim = 'Enterprising';
          else dim = 'Conventional';
        }

        output.push({
          id: output.length + 1,
          dimension: dim,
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
          msg: `Berhasil mendata ${output.length} soal dari Excel! SIlakan periksa pratinjau di bawah, lalu klik 'Simpan & Terapkan Soal Baru' di bawah.` 
        });
      }
    } catch (err: any) {
      setImportStatus({ success: false, msg: `Terjadi error saat parsing: ${err.message}` });
    }
  };

  const handleApplyQuestions = () => {
    if (parsedQuestions.length === 0) return;
    onApplyQuestions(parsedQuestions);
    setImportStatus({ success: true, msg: 'Soal baru berhasil disimpan dan diterapkan pada CBT!' });
    setParsedQuestions([]);
    setExcelPaste('');
  };

  const loadExampleExcelTemplate = () => {
    const template = `Sebutkan sinonim dari kata 'KOLABORASI'	Bekerja sama menyatukan keahlian	Bekerja sendiri tanpa diganggu	Menentang gagasan kelompok	Berpindah pindah tempat tinggal	3	1	1	1	Verbal
Berapakah hasil dari 14 ditambah 22 dikali 3?	80	108	96	120	1	3	1	1	Numerik
Jika semua burung bisa terbang dan Elang adalah burung, maka Elang bisa terbang	Benar secara logika induksi	Benar secara silogisme penalaran	Salah karena Elang bertelur	Salah menurut biologi	1	3	1	1	Penalaran
Bagaimana bentuk potongan membujur dari tabung silinder vertikal?	Persegi Panjang	Lingkaran sempurna	Segitiga siku	Trapesium sama kaki	3	1	1	1	Spasial
Jika dua gerigi bersentuhan, arah putarannya akan saling...	Berlawanan	Menjauhi poros	Searah terus menerus	Macet total	3	1	1	1	Mekanikal
Periksa kecocokan data berkas: J8890 VS J8890	Persis cocok tanpa beda	Kurang angka 8	Format berbeda di belakang	Pemisah huruf besar	3	1	1	1	Klerikal`;
    setExcelPaste(template);
    setImportStatus({ success: true, msg: 'Template Excel dimuat ke kolom input di bawah. Silakan klik "Proses Parsing"!' });
  };

  // Render dynamic statistics for current completions
  const riasecStats = completions.reduce((acc, curr) => {
    const m = curr.recommendedMajor.major;
    const simpleKey = m.includes(' - ') ? m.split(' - ')[1] : m;
    acc[simpleKey] = (acc[simpleKey] || 0) + 1;
    return acc;
  }, { Realistic: 0, Investigative: 0, Artistic: 0, Social: 0, Enterprising: 0, Conventional: 0 } as Record<string, number>);

  return (
    <div id="admin-panel-root" className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
      
      {/* Top Banner & Header - Geometric Balance Style */}
      <header className="bg-[#2C3E50] text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToMain}
            className="p-2 bg-[#34495E] hover:bg-slate-700 hover:text-white text-yellow-400 rounded-lg transition-all cursor-pointer border border-[#1a252f]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-black tracking-wider uppercase font-display flex items-center gap-1">
              ⚙️ PUSAT ADMINISTRASI & MONITORING
            </h1>
            <p className="text-[10px] opacity-85 uppercase font-mono tracking-widest font-bold">
              SMA Takhassus Al-Qur'an Kalibeber • Total Soal CBT: <span className="text-yellow-400 font-black">{currentQuestions.length} SOAL</span>
            </p>
          </div>
        </div>

        {/* Tab Selection buttons */}
        <div className="flex bg-[#34495E] p-1 rounded-lg">
          <button
            onClick={() => { setActiveTab('laporan'); setSelectedCompletion(null); }}
            className={`px-4 py-2 rounded text-xs font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'laporan' ? 'bg-[#2C3E50] text-yellow-400 shadow-sm' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> REKAP HASIL
          </button>
          <button
            onClick={() => { setActiveTab('import'); setSelectedCompletion(null); }}
            className={`px-4 py-2 rounded text-xs font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5 ${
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
          <div className="space-y-6">
                    {/* Simple stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-300 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                <span className="text-[10px] font-bold text-slate-550 uppercase tracking-widest">Total Peserta Tes</span>
                <span className="text-2xl font-black text-[#2C3E50] mt-1 font-mono">{completions.length} SISWA</span>
              </div>
              <div className="bg-white border border-slate-300 border-l-4 border-l-rose-500 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                <span className="text-[10px] font-bold text-slate-550 uppercase tracking-widest font-sans">Tipe R / I</span>
                <span className="text-lg font-black text-slate-800 mt-1 font-mono">
                  R: {riasecStats.Realistic || 0} • I: {riasecStats.Investigative || 0}
                </span>
              </div>
              <div className="bg-white border border-slate-300 border-l-4 border-l-amber-500 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                <span className="text-[10px] font-bold text-slate-550 uppercase tracking-widest font-sans">Tipe A / S</span>
                <span className="text-lg font-black text-slate-800 mt-1 font-mono">
                  A: {riasecStats.Artistic || 0} • S: {riasecStats.Social || 0}
                </span>
              </div>
              <div className="bg-white border border-slate-300 border-l-4 border-l-indigo-500 rounded-xl p-4 flex flex-col justify-center shadow-sm">
                <span className="text-[10px] font-bold text-slate-555 uppercase tracking-widest font-sans">Tipe E / C</span>
                <span className="text-lg font-black text-slate-800 mt-1 font-mono">
                  E: {riasecStats.Enterprising || 0} • C: {riasecStats.Conventional || 0}
                </span>
              </div>
            </div>

            {/* Filter toolbelt */}
            <div className="bg-white border border-slate-300 p-4 rounded-xl flex flex-col md:flex-row items-center gap-4 justify-between shadow-sm">
              
              {/* Search bar */}
              <div className="w-full md:w-72 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="CARI NAMA ATAU KELAS..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#2C3E50] rounded-lg py-2 pl-9 pr-4 text-xs text-slate-900 uppercase font-mono outline-none"
                />
              </div>

              {/* Advanced select menus */}
              <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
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

                {/* Major */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-550 uppercase tracking-wider">Tipe Dominan:</span>
                  <select
                    value={majorFilter}
                    onChange={(e) => setMajorFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-300 hover:border-slate-400 rounded px-2.5 py-1.5 text-xs text-slate-900 outline-none font-bold uppercase cursor-pointer"
                  >
                    <option value="Semua">Semua</option>
                    <option value="Realistic">Realistic (R)</option>
                    <option value="Investigative">Investigative (I)</option>
                    <option value="Artistic">Artistic (A)</option>
                    <option value="Social">Social (S)</option>
                    <option value="Enterprising">Enterprising (E)</option>
                    <option value="Conventional">Conventional (C)</option>
                  </select>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    onClick={handleExportCSV}
                    disabled={completions.length === 0}
                    className="px-4 py-2 bg-[#2C3E50] hover:bg-[#34495E] disabled:opacity-40 rounded text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                    title="Export Rekap laporan ke format CSV"
                  >
                    <FileDown className="w-3.5 h-3.5 text-yellow-400" /> Export CSV
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('PERINGATAN: Apakah Anda yakin ingin MENGHAPUS SEMUA rekap laporan siswa yang tersimpan? Tindakan ini tidak dapat dibatalkan.')) {
                        onClearCompletions();
                      }
                    }}
                    disabled={completions.length === 0}
                    className="px-4 py-2 bg-rose-50 hover:bg-rose-100 disabled:opacity-45 border border-rose-200 text-rose-700 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Bersihkan Semua Data Riwayat Siswa"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Kosongkan database
                  </button>
                </div>
              </div>

            </div>

            {/* List Table of completions */}
            <div className="bg-white border border-slate-300 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs divide-y divide-slate-200">
                  <thead className="bg-[#2C3E50] text-white font-bold uppercase tracking-widest text-[9px] font-mono">
                    <tr>
                      <th className="px-6 py-4 font-sans text-[10px]">Nama Lengkap Siswa</th>
                      <th className="px-6 py-4 font-sans text-[10px]">Kelas</th>
                      <th className="px-5 py-4 font-sans text-[10px]">Dominan RIASEC</th>
                      <th className="px-3 py-4">R (%)</th>
                      <th className="px-3 py-4">I (%)</th>
                      <th className="px-3 py-4">A (%)</th>
                      <th className="px-3 py-4">S (%)</th>
                      <th className="px-3 py-4">E (%)</th>
                      <th className="px-3 py-4">C (%)</th>
                      <th className="px-6 py-4 text-center font-sans text-[10px]">Tindakan Laporan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                    {filteredCompletions.length === 0 ? (
                      <tr>
                        <td colSpan={10} className="text-center py-10 font-bold text-slate-400 font-mono">
                          Belum ada rekap dokumen kelulusan atau data pencarian tidak cocok.
                        </td>
                      </tr>
                    ) : (
                      filteredCompletions.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/75 transition-all font-mono">
                          <td className="px-6 py-4 font-bold text-slate-900 font-sans uppercase text-xs">{c.name}</td>
                          <td className="px-6 py-4 text-slate-650 font-bold uppercase">{c.className}</td>
                          <td className="px-5 py-4 font-sans">
                            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-slate-100 text-slate-850 border border-slate-300">
                              {c.recommendedMajor.major.split(' - ')[0]}
                            </span>
                          </td>
                          <td className="px-3 py-4 font-mono font-semibold text-rose-600">{c.recommendedMajor.scores.Realistic || 0}%</td>
                          <td className="px-3 py-4 font-mono font-semibold text-cyan-600">{c.recommendedMajor.scores.Investigative || 0}%</td>
                          <td className="px-3 py-4 font-mono font-semibold text-amber-600">{c.recommendedMajor.scores.Artistic || 0}%</td>
                          <td className="px-3 py-4 font-mono font-semibold text-emerald-600">{c.recommendedMajor.scores.Social || 0}%</td>
                          <td className="px-3 py-4 font-mono font-semibold text-indigo-600">{c.recommendedMajor.scores.Enterprising || 0}%</td>
                          <td className="px-3 py-4 font-mono font-semibold text-violet-600">{c.recommendedMajor.scores.Conventional || 0}%</td>
                          <td className="px-6 py-4 text-center">
                            <button
                              id={`btn-open-certificate-${c.id}`}
                              onClick={() => setSelectedCompletion(c)}
                              className="px-3 py-1 bg-white hover:bg-[#2C3E50] text-[#2C3E50] hover:text-white border border-slate-300 hover:border-[#2C3E50] rounded font-bold transition-all cursor-pointer text-[9px] uppercase tracking-wider"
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
              <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in print:p-0 print:bg-white">
                <div className="bg-slate-950 border border-slate-700/60 rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative space-y-4 print:border-0 print:p-0 print:bg-white print:shadow-none">
                  <div className="flex justify-between items-center bg-slate-900 p-3 rounded-xl border border-slate-800 print:hidden">
                    <span className="text-xs font-semibold text-indigo-300">Pratinjau Hasil Laporan</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => window.print()}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow"
                      >
                        <Printer className="w-3.5 h-3.5" /> Cetak F4
                      </button>
                      <button
                        onClick={() => setSelectedCompletion(null)}
                        className="bg-slate-800 hover:bg-slate-700 text-slate-350 text-xs px-3 py-2 rounded-lg"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>

                  {/* Complete Printable Layout embedded */}
                  <div className="bg-white text-slate-900 rounded-xl p-8 shadow-inner overflow-hidden max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible print:p-0 print:shadow-none">
                    <div className="text-center border-b-2 border-double border-slate-800 pb-5 mb-6 space-y-1">
                      <h2 className="text-xs uppercase tracking-widest font-bold text-slate-500 font-mono">Laporan Analisis Resmi</h2>
                      <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-sans">TES BAKAT MINAT KOGNITIF SISWA</h1>
                      <p className="text-xs font-bold text-indigo-700 uppercase tracking-wide">SMA TAKHASSUS AL QUR'AN KALIBEBER WONOSOBO</p>
                      <p className="text-[10px] text-slate-500 font-medium">Alamat: Jl. KH. Asy'ari No.1 Kalibeber, Kec. Mojotengah, Kab. Wonosobo, Jawa Tengah 56351</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-200/60 p-4 rounded-xl mb-6 text-sm">
                      <div className="space-y-1"><div className="flex"><span className="w-28 text-slate-500">Nama Siswa</span><span className="font-semibold text-slate-800">: {selectedCompletion.name}</span></div><div className="flex"><span className="w-28 text-slate-500">Kelas</span><span className="font-semibold text-slate-800">: {selectedCompletion.className}</span></div></div>
                      <div className="space-y-1"><div className="flex"><span className="w-28 text-slate-500">Sekolah</span><span className="font-semibold text-slate-800">: {selectedCompletion.schoolName}</span></div><div className="flex"><span className="w-28 text-slate-500">Tanggal</span><span className="font-semibold text-slate-800">: {selectedCompletion.timestamp}</span></div></div>
                    </div>

                    <div className="border border-slate-300 bg-slate-55 rounded-xl p-4 mb-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-3">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Tipe Kepribadian Dominal</span>
                        <h2 className="text-xl font-extrabold text-slate-900">{selectedCompletion.recommendedMajor.major}</h2>
                      </div>
                      <div className="text-xs font-mono font-bold text-slate-600 bg-slate-100 p-2 rounded border border-slate-300">CBT TEST COMPLETED</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-3">
                        <h4 className="font-bold text-slate-800 pb-1.5 border-b text-xs uppercase text-slate-700 tracking-wide flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> Profil Poin RIASEC (%)</h4>
                        <div className="space-y-2 text-xs">
                          {Object.entries(selectedCompletion.recommendedMajor.scores).map(([k, v]) => {
                            let barColor = 'bg-rose-500';
                            if (k === 'Investigative') barColor = 'bg-cyan-500';
                            else if (k === 'Artistic') barColor = 'bg-amber-500';
                            else if (k === 'Social') barColor = 'bg-emerald-500';
                            else if (k === 'Enterprising') barColor = 'bg-indigo-500';
                            else if (k === 'Conventional') barColor = 'bg-violet-500';

                            return (
                              <div key={k}>
                                <div className="flex justify-between font-semibold"><span>{k}</span><span>{v}%</span></div>
                                <div className="h-2 bg-slate-100 rounded border border-slate-150 overflow-hidden mt-1">
                                  <div className={`h-full ${barColor} rounded`} style={{width: `${v}%`}} />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-3 font-sans">
                        <h4 className="font-bold text-slate-800 pb-1.5 border-b text-xs uppercase text-slate-700 tracking-wide">6 Dimensi Bakat kognitif (Poin)</h4>
                        <div className="divide-y divide-slate-100 text-xs">
                          {Object.entries(selectedCompletion.scores).map(([k, v]) => (
                            <div key={k} className="py-2.5 flex items-center justify-between">
                              <span className="font-semibold text-slate-700">{k}</span>
                              <span className="font-bold font-mono text-[#2C3E50]">{v} / 60 Poin</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs sm:text-sm text-justify leading-relaxed whitespace-pre-wrap font-serif">
                      <div className="font-bold border-b pb-1 mb-2 text-slate-805 flex items-center gap-1 text-[11px] uppercase tracking-wide font-sans text-indigo-850"><Sparkles className="w-4 h-4 text-indigo-600" /> Analisis Psikologis AI</div>
                      {selectedCompletion.aiAnalysis}
                    </div>

                    <div className="mt-8 pt-6 border-t font-sans grid grid-cols-2 gap-4 text-center text-xs text-slate-500">
                      <div>
                        <p>Mengetahui,</p>
                        <p className="font-semibold text-slate-800 mt-1 uppercase">Kepala Sekolah</p>
                        <div className="h-12" />
                        <p className="font-bold border-b inline-block w-48 pb-0.5 text-slate-900">FATMA AINIE,S.IP.,M.M.</p>
                      </div>
                      <div>
                        <p>Wonosobo, {selectedCompletion.timestamp.split(' ')[0]}</p>
                        <p className="font-semibold text-slate-800 mt-1 uppercase">KONSELOR BK</p>
                        <div className="h-12" />
                        <p className="font-bold border-b inline-block w-48 pb-0.5 text-slate-900">TIM BK SMATAQ</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ==================== SCREEN 2: EXCEL IMPORT ==================== */}
        {activeTab === 'import' && (
          <div className="space-y-6">
            
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 md:p-6 space-y-4">
              <h2 className="text-md font-bold tracking-tight text-white flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-indigo-400" /> Import Soal Baru via Copy-Paste Excel / Spreadsheet
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Anda dapat mengganti 90 soal simulasi default dengan bank soal Anda sendiri. Cukup copy kolom di Excel dan paste di bawah.
                Format kolom yang didukung (pisahkan dengan tombol Tab / copy langsung dari baris Excel):
              </p>

              {/* Template instructions columns indicator */}
              <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-9 gap-2 text-[10px] bg-slate-900 p-3 rounded-lg border border-slate-850 font-semibold text-indigo-200 text-center">
                <div className="bg-slate-950 p-1.5 rounded">Kolom 1: Soal</div>
                <div className="bg-slate-950 p-1.5 rounded">Kolom 2: Opsi A</div>
                <div className="bg-slate-950 p-1.5 rounded">Kolom 3: Opsi B</div>
                <div className="bg-slate-950 p-1.5 rounded">Kolom 4: Opsi C</div>
                <div className="bg-slate-950 p-1.5 rounded">Kolom 5: Opsi D</div>
                <div className="bg-slate-950 p-1.5 rounded" title="Bobot nilai memilih A (interval 1-3)">Kolom 6: Bobot A</div>
                <div className="bg-slate-950 p-1.5 rounded" title="Bobot nilai memilih B (interval 1-3)">Kolom 7: Bobot B</div>
                <div className="bg-slate-950 p-1.5 rounded" title="Bobot nilai memilih C (interval 1-3)">Kolom 8: Bobot C</div>
                <div className="bg-slate-950 p-1.5 rounded" title="Bobot nilai memilih D (interval 1-3)">Kolom 9: Bobot D</div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={loadExampleExcelTemplate}
                  className="text-[11px] text-indigo-400 hover:text-indigo-300 font-semibold underline cursor-pointer"
                >
                  📝 Muat Contoh Template Paste Excel
                </button>
                <span className="text-[10px] text-slate-500 font-mono">1 Kolom Dimensi tambahan opsional diperbolehkan di kolom ke-10 (Verbal, dll)</span>
              </div>

              {/* Textarea fields for copy paste spreadsheet */}
              <div className="space-y-3">
                <textarea
                  id="excel-data-paste-textarea"
                  value={excelPaste}
                  onChange={(e) => setExcelPaste(e.target.value)}
                  placeholder="Klik di sini, lalu tekan CTRL+V untuk mempaste baris data dari Excel/Spreadsheet hasil copy Anda..."
                  className="w-full h-44 bg-slate-900 border border-slate-705 hover:border-slate-650 focus:border-indigo-500 rounded-xl p-4 text-xs font-mono text-white placeholder-slate-500 outline-none transition-all resize-y"
                />

                {importStatus.msg && (
                  <div className={`p-3 rounded-lg text-xs flex gap-2 items-center ${
                    importStatus.success ? 'bg-emerald-950/40 border border-emerald-900 text-emerald-300' : 'bg-rose-950/40 border border-rose-900 text-rose-350'
                  }`}>
                    {importStatus.success ? <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" /> : <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />}
                    <span>{importStatus.msg}</span>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    id="btn-parse-excel-paste"
                    onClick={handleParseExcel}
                    className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1.5 shadow"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Proses Parsing Data
                  </button>

                  {parsedQuestions.length > 0 && (
                    <button
                      id="btn-apply-parsed-questions"
                      onClick={handleApplyQuestions}
                      className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1.5 shadow ml-auto"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Simpan & Terapkan Soal Baru ({parsedQuestions.length} Soal)
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Questions preview grid if loaded */}
            {parsedQuestions.length > 0 && (
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 md:p-6 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
                  Pratinjau Hasil Parsing ({parsedQuestions.length} Soal terdeteksi)
                </h3>
                <div className="overflow-x-auto max-h-[35vh]">
                  <table className="w-full text-left text-[11px] divide-y divide-slate-800/80">
                    <thead>
                      <tr className="text-slate-400 uppercase tracking-wider font-semibold">
                        <th className="py-2.5">No</th>
                        <th className="py-2.5">Dimensi</th>
                        <th className="py-2.5">Pertanyaan Soal</th>
                        <th className="py-2.5">Opsi (A / B / C / D)</th>
                        <th className="py-2.5 text-center">Bobot (A/B/C/D)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      {parsedQuestions.slice(0, 10).map((q, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/40">
                          <td className="py-2 font-bold text-indigo-400 font-mono">{q.id}</td>
                          <td className="py-2"><span className="bg-indigo-950 text-indigo-400 px-1.5 py-0.5 rounded text-[9px] font-bold">{q.dimension}</span></td>
                          <td className="py-2 text-slate-300 max-w-xs truncate" title={q.text}>{q.text}</td>
                          <td className="py-2 text-slate-450 truncate">
                            A: {q.options.A} | B: {q.options.B}
                          </td>
                          <td className="py-2 text-center font-mono font-bold text-indigo-300">
                            {q.points.A}/{q.points.B}/{q.points.C}/{q.points.D}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {parsedQuestions.length > 10 && (
                    <div className="text-center text-xs text-slate-500 py-2.5 font-medium border-t border-slate-800">
                      ... Dan {parsedQuestions.length - 10} soal lainnya terdeteksi ...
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
