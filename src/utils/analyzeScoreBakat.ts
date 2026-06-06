import { DimensionType } from '../types';

export interface BakatResult {
  major: string; // dominant dimension name with its Indonesian title (e.g. "Kecerdasan Spasial (Visual)")
  scores: Record<string, number>; // Scores for each Bakat dimension in % format
  explanation: string;
  sortedDimensions: Array<{
    dim: string;
    val: number;
    pct: number;
    title: string;
    description: string;
    majors: string;
    careers: string;
  }>;
}

const BAKAT_METADATA: Record<string, { title: string; desc: string; majors: string; careers: string }> = {
  Spasial: {
    title: "Kecerdasan Spasial (Visual)",
    desc: "Anda unggul dalam berpikir menggunakan gambar, bentuk 3D, memvisualisasikan objek, serta memahami peta ruang dan komposisi warna secara kreatif.",
    majors: "Desain Komunikasi Visual (DKV), Arsitektur, Perencanaan Wilayah Kota, Desain Interior, Seni Rupa, Fotografi, Geodesi.",
    careers: "Arsitek, Desainer Grafis, Videografer/Editor, Fotografer, Perencana Tata Kota, Pilot, Ahli Kartografi, Navigator."
  },
  Linguistik: {
    title: "Kecerdasan Linguistik (Verbal)",
    desc: "Anda sangat cakap dalam mengolah kata-kata, berbicara meyakinkan di depan umum, menulis secara ekspresif, dan menguasai berbagai bahasa dengan cepat.",
    majors: "Jurnalistik / Ilmu Komunikasi, Hukum, Hubungan Internasional, Sastra Indonesia / Sastra Inggris, Keguruan Bahasa.",
    careers: "Penulis/Sastrawan, Jurnalis/Editor, Pengacara/Advokat, Public Relations, MC/Penyiar, Diplomat, Penerjemah Resmi."
  },
  Logis: {
    title: "Kecerdasan Logis (Matematika)",
    desc: "Anda memiliki kekuatan luar biasa dalam berpikir logis, memecahkan pola angka/sains, analisis data kuantitatif, dan algoritma pemrograman (coding).",
    majors: "Matematika, Informatika, Ilmu Komputer, Data Science, Aktuaria, Fisika, Akuntansi, Statistika terapan.",
    careers: "Software Engineer / Programmer, Data Scientist, Analis Keamanan Siber, Kurator Riset, Akuntan, Aktuaris, Peneliti."
  },
  Kinestetik: {
    title: "Kecerdasan Kinestetik (Jasmani)",
    desc: "Anda unggul dalam melatih koordinasi fisik motorik, ketangkasan manual dengan tangan, olah raga ketangkasan, dan aksi panggung drama atau tarian.",
    majors: "Pendidikan Jasmani (PJOK), Ilmu Keolahragaan, Fisioterapi, Seni Tari / Koreografi, Kriya Seni, Seni Peran.",
    careers: "Atlet, Fisioterapis, Koreografer, Instruktur Fitness, Aktor/Aktris Teater, Pengrajin Seni, Anggota Militer/Tim SAR."
  },
  Musik: {
    title: "Kecerdasan Musik",
    desc: "Anda memiliki kepekaan tajam terhadap melodi, tempo, ritme, harmoni suara instrumental, serta penyeleksian pitch nada vokal secara akurat.",
    majors: "Seni Musik, Aransemen Musik, Pendidikan Seni Musik, Sound Engineering / Desain Suara, Terapi Musik.",
    careers: "Komposer Lagu, Sound Engineer, Musisi/Penyanyi, Terapi Musik, Pengajar Vokal/Alat Musik, Produser Audio."
  },
  Interpersonal: {
    title: "Kecerdasan Interpersonal",
    desc: "Anda sangat dinamis dalam membina hubungan sosial, berorganisasi, memahami motif emosional orang lain, memimpin kelompok, dan berempati aktif.",
    majors: "Hubungan Masyarakat, Manajemen SDM, Psikologi Sosial, Ilmu Komunikasi, Bimbingan Konseling, Pendidikan Kepemimpinan.",
    careers: "Wirausahawan (Owner), HRD Manager, Konselor/Psikolog, Guru, Humas / Public Relations, Project Manager, Mediator Konflik."
  },
  Intrapersonal: {
    title: "Kecerdasan Intrapersonal",
    desc: "Anda memiliki kesadaran spiritual diri mendalam, mandiri dalam memecahkan rintangan, tangguh menghadapi tekanan, dan mahir mengevaluasi kelemahan diri secara jujur.",
    majors: "Psikologi Klinis, Teologi Islam / Tafsir Hadits, Ilmu Filsafat, Sastra / Tasawuf, Konseling BK.",
    careers: "Konselor Psikologis, Motivator Karakter, Pembimbing Spiritual / Pendakwah, Penulis Self-Help, Konsultan Pengembangan Diri."
  },
  Naturalistik: {
    title: "Kecerdasan Naturalistik",
    desc: "Anda sangat menyukai kehidupan alam bebas, budidaya alam semesta, pelestarian ekologi lingkungan hidup, dan peka terhadap satwa serta botani flora.",
    majors: "Biologi, Kehutanan, Pertanian / Agronomi, Kedokteran Hewan, Ilmu Kelautan, Meteorologi Geofisika, Perkebunan.",
    careers: "Dokter Hewan, Peneliti Botani/Zoologi, Pengusaha Agribisnis, Konservator Taman Nasional, Analis Cuaca BMKG, Aktivis Lingkungan."
  }
};

export function calculateBakatAffinity(scores: Record<string, number>): BakatResult {
  const raws: Record<string, number> = {
    Spasial: scores.Spasial || 0,
    Linguistik: scores.Linguistik || 0,
    Logis: scores.Logis || 0,
    Kinestetik: scores.Kinestetik || 0,
    Musik: scores.Musik || 0,
    Interpersonal: scores.Interpersonal || 0,
    Intrapersonal: scores.Intrapersonal || 0,
    Naturalistik: scores.Naturalistik || 0
  };

  const percentages: Record<string, number> = {};
  const listKeys = ['Spasial', 'Linguistik', 'Logis', 'Kinestetik', 'Musik', 'Interpersonal', 'Intrapersonal', 'Naturalistik'];

  listKeys.forEach(k => {
    // Each has 15 questions, max points per question is 4, max score = 60.
    percentages[k] = Math.round((raws[k] / 60) * 100);
  });

  const sortedDimensions = listKeys.map(k => {
    const meta = BAKAT_METADATA[k];
    return {
      dim: k,
      val: raws[k],
      pct: percentages[k],
      title: meta ? meta.title : k,
      description: meta ? meta.desc : '',
      majors: meta ? meta.majors : '',
      careers: meta ? meta.careers : ''
    };
  }).sort((a, b) => b.val - a.val);

  const strongest = sortedDimensions[0];
  const secondStrongest = sortedDimensions[1];

  const dominantMajorText = strongest.title;

  const explanation = `Hasil asesmen Multiple Intelligences menunjukkan bahwa tipe kecerdasan paling menonjol Anda adalah **${strongest.title}** dengan skor perolehan **${strongest.val} Poin (${strongest.pct}%)**, diikuti oleh tipe kecerdasan **${secondStrongest.title} (${secondStrongest.pct}%)** sebagai penyeimbang potensi unggul Anda.

Karakteristik kepribadian Anda: ${strongest.description} Keterpaduan dua kecerdasan kognitif di posisi puncak ini memudahkan Anda dalam menguasai keterampilan operasional taktis, baik di jenjang pendidikan karir selanjutnya maupun pengabdian sosial kemasyarakatan.

Studi Akademis & Bidang Karir yang direkomendasikan BK:
• Rekomendasi Program Studi / Jurusan Kuliah: ${strongest.majors}
• Alternatif Profesi / Karir Masa Depan: ${strongest.careers}`;

  return {
    major: dominantMajorText,
    scores: percentages,
    explanation,
    sortedDimensions
  };
}
