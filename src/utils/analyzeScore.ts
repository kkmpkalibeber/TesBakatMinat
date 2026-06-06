import { DimensionType } from '../types';

export interface RIASECResult {
  major: string; // Will store the dominant RIASEC dimension name with its Indonesian title (e.g. "Artistic (Seni & Kreatif)")
  scores: Record<string, number>; // Scores for each RIASEC dimension in % format
  explanation: string;
  sortedDimensions: Array<{
    dim: DimensionType;
    val: number;
    pct: number;
    title: string;
    description: string;
    majors: string;
    careers: string;
  }>;
}

const DIMENSION_METADATA: Record<DimensionType, { title: string; desc: string; majors: string; careers: string }> = {
  Realistic: {
    title: "Realistic (R) - Si Praktis & Tangkas",
    desc: "Anda memiliki kepribadian praktis, tangkas, dan menyukai pengerjaan fisik secara langsung. Anda cenderung menyukai kegiatan yang menggunakan alat, merakit mesin, pengerjaan di bengkel/laboratorium, atau aktivitas di luar ruangan.",
    majors: "Teknik Mesin, Teknik Elektro, Teknik Sipil, Pertanian, Kehutanan, Arsitektur, Logistik, Ilmu Keolahragaan, Fotografi/Sinematografi.",
    careers: "Insinyur Teknik, Arsitek Konstruksi, Teknisi Komputer/Mesin, Pilot/Masinis, Pengelola Hidroponik, Desainer Grafis 3D/CAD, Ahli Dokumentasi."
  },
  Investigative: {
    title: "Investigative (I) - Si Pemikir & Analitis",
    desc: "Anda adalah tipe analis, cermat, dan pemecah teka-teki yang andal. Anda sangat menikmati mempelajari sains, matematika, mencari alasan logis terjadinya fenomena alam, mengkaji data analitik, serta pemrograman komputer (coding).",
    majors: "Informatika, Fisika, Matematika, Kimia, Kedokteran/Farmasi, Biologi, Astronomi, Psikologi, Kriminologi, Data Science.",
    careers: "Software Engineer / Programmer, Ilmuwan/Peneliti Sains, Dokter/Apoteker, Data Analyst, Analis Sistem Keamanan Siber, Kurator Riset."
  },
  Artistic: {
    title: "Artistic (A) - Si Seni & Kreatif",
    desc: "Anda memiliki jiwa seni, ekspresif, dan kreativitas yang tinggi. Anda sangat menghargai kebebasan mengekspresikan gagasan baru Anda sendiri melalui media visual, penulisan sastra, aransemen musik, akting teater, atau desain komunikasi estetis.",
    majors: "Desain Komunikasi Visual (DKV), Seni Rupa & Desain, Sastra Indonesia/Inggris, Seni Musik, Perfilman, Jurnalistik Kraetif, Seni Drama.",
    careers: "Desainer Grafis, Penulis Skenario / Novelis, Sutradara / Editor Video, Musisi, Ilustrator, Content Creator, Fashion Designer."
  },
  Social: {
    title: "Social (S) - Si Penolong & Komunikatif",
    desc: "Anda adalah pribadi yang hangat, empatik, penolong, dan piawai dalam membina hubungan interpersonal. Anda merasa sangat puas dan berenergi ketika mengajari teman, melakukan kegiatan amal/sukarela, serta menjadi mediator perdamaian.",
    majors: "Keguruan & Pendidikan, Bimbingan Konseling (BK), Psikologi, Ilmu Keperawatan, Hubungan Internasional, Administrasi Publik, Sosial Kemasyarakatan.",
    careers: "Guru/Dosen, Psikolog Konselor, Dokter/Perawat Kesehatan, Kepala Manajemen SDM (HRD), Humas / Hubungan Internasional, Konselor BK."
  },
  Enterprising: {
    title: "Enterprising (E) - Si Pemimpin & Persuasif",
    desc: "Anda adalah pemimpin alami, ambisius, penuh percaya diri, dan persuasif. Anda menyukai tantangan mengambil keputusan, mempengaruhi orang lain, tampil di muka publik, serta merintis ide bisnis/wirausaha yang menguntungkan.",
    majors: "Manajemen & Bisnis, Perdagangan, Hukum, Ilmu Pemasaran (Marketing), Pariwisata & Perhotelan, Administrasi Bisnis, Hubungan Masyarakat.",
    careers: "Wirausahawan (Owner), Project Manager, Public Relations (Humas), Legal Advisor / Pengacara, Manajer Pemasaran, Pembawa Acara (MC)."
  },
  Conventional: {
    title: "Conventional (C) - Si Teratur & Teliti",
    desc: "Anda adalah orang yang teratur, teliti, disiplin, dan menyukai kejelasan data prosedural. Anda merasa nyaman bergelut dengan rekap keuangan yang presisi, menata administrasi berkas/catatan secara rapi, serta mengelola komputer dan database database kearsipan.",
    majors: "Akuntansi, Keuangan & Perbankan, Administrasi Perkantoran, Sistem Informasi, Perpustakaan & Kearsipan, Statistika terapan.",
    careers: "Akuntan Publik, Auditor Keuangan, Database Administrator, Sekretaris Eksekutif, Analis Data Pengarsip, Staf Pengadan / Administrasi."
  }
};

export function calculateMajorAffinity(scores: Record<DimensionType, number>): RIASECResult {
  // Each dimension has 15 questions, max score per question is 4 points, total max = 60 points.
  const raws: Record<DimensionType, number> = {
    Realistic: scores.Realistic || 0,
    Investigative: scores.Investigative || 0,
    Artistic: scores.Artistic || 0,
    Social: scores.Social || 0,
    Enterprising: scores.Enterprising || 0,
    Conventional: scores.Conventional || 0
  };

  const percentages: Record<string, number> = {};
  const listKeys: DimensionType[] = ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'];
  
  listKeys.forEach(k => {
    // Math.round((points / 60) * 100) -> Minimum raw is 15, maximum is 60, but let's just do standard raw percentage
    percentages[k] = Math.round((raws[k] / 60) * 100);
  });

  // Sort dimensions by score from highest to lowest
  const sortedDimensions = listKeys.map(k => {
    const meta = DIMENSION_METADATA[k];
    return {
      dim: k,
      val: raws[k],
      pct: percentages[k],
      title: meta.title,
      description: meta.desc,
      majors: meta.majors,
      careers: meta.careers
    };
  }).sort((a, b) => b.val - a.val);

  // Highest group dimension
  const strongest = sortedDimensions[0];
  const secondStrongest = sortedDimensions[1];
  
  const dominantMajorText = strongest.title;

  const explanation = `Hasil asesmen menunjukkan bahwa potensi minat bakat paling dominan Anda berada pada kelompok dimensi **${strongest.title}** dengan poin capaian sebesar **${strongest.val} Poin (${strongest.pct}%)**, diikuti dimensi **${secondStrongest.title} (${secondStrongest.pct}%)** sebagai bidang sayap pendukung Anda.

Karakteristik Anda secara menyeluruh: ${strongest.description} Penggabungan dua dimensi tertinggi Anda mengindikasikan bahwa Anda siap bersaing di masa depan kesiswaan maupun jenjang pendidikan lanjutan dengan mendasarkan pada bakat praktis ini.

Pilihan Studi & Jalur Karir yang Sangat Kompatibel:
• Rekomendasi Program Studi / Jurusan Kuliah: ${strongest.majors}
• Alternatif Profesi / Karir Masa Depan: ${strongest.careers}`;

  return {
    major: dominantMajorText,
    scores: percentages,
    explanation,
    sortedDimensions
  };
}
