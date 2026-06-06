import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Shared Gemini Server Client is lazily initialized
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== 'MY_GEMINI_API_KEY') {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Analyze Scores using Gemini AI or Local Fallback
  app.post('/api/analyze', async (req, res) => {
    try {
      const { name, className, testType, scores, recommendedMajor, affinities } = req.body;

      if (!name || !scores) {
        return res.status(400).json({ error: 'Missing required student or score data.' });
      }

      const client = getAiClient();
      if (!client) {
        // Return a flag indicating fallback offline AI description is used
        return res.json({
          status: 'success',
          aiGenerated: false,
          analysis: `Analisis psikologis cerdas dari AI saat ini berjalan dalam mode Standar mandiri dikarenakan kunci API (GEMINI_API_KEY) tidak aktif. \n\nBerdasarkan profil Anda, Anda memiliki padanan skor tertinggi pada dimensi yang relevan dengan tipe kepribadian ${recommendedMajor}. Keunggulan Anda mengindikasikan potensi cemerlang dalam memecahkan skenario kompleks yang sesuai dengan minat Anda. Tingkatkan terus belajarmu di SMA Takhassus Al-Qur'an Kalibeber Wonosobo!`
        });
      }

      // We have a live Gemini client! Call Gemini API
      let prompt = '';
      if (testType === 'bakat') {
        prompt = `Anda adalah AI psikolog pendidikan profesional yang menganalisis hasil kuesioner bakat Multiple Intelligences siswa di SMA TAKHASSUS AL QUR'AN KALIBEBER WONOSOBO. 
Nama siswa: ${name}
Kelas: ${className || 'Umum'}

Skor kecerdasan Multiple Intelligences mereka (poin mentah maksimal 60 per kategori, atau dalam persentase):
- Kecerdasan Spasial (Visual): ${scores.Spasial || 0} / 60 (${affinities?.Spasial || 0}%)
- Kecerdasan Linguistik (Verbal): ${scores.Linguistik || 0} / 60 (${affinities?.Linguistik || 0}%)
- Kecerdasan Logis (Matematika): ${scores.Logis || 0} / 60 (${affinities?.Logis || 0}%)
- Kecerdasan Kinestetik (Jasmani): ${scores.Kinestetik || 0} / 60 (${affinities?.Kinestetik || 0}%)
- Kecerdasan Musik: ${scores.Musik || 0} / 60 (${affinities?.Musik || 0}%)
- Kecerdasan Interpersonal: ${scores.Interpersonal || 0} / 60 (${affinities?.Interpersonal || 0}%)
- Kecerdasan Intrapersonal (Spiritualis/Mandiri): ${scores.Intrapersonal || 0} / 60 (${affinities?.Intrapersonal || 0}%)
- Kecerdasan Naturalistik (Pecinta Alam): ${scores.Naturalistik || 0} / 60 (${affinities?.Naturalistik || 0}%)

Hasil Kepribadian Dominan Utama: ${recommendedMajor}.

Buatlah laporan analisis psikologis kuesioner Multiple Intelligences ringkas, hangat, inspiratif, dan persuasif dalam bahasa Indonesia terstruktur yang:
1. Menjelaskan secara hangat kombinasi kecerdasan tertinggi mereka (terutama tipe dominan: ${recommendedMajor}) beserta ciri khas keunggulannya yang menonjol.
2. Memberikan motivasi tulus mengapa potensi kecerdasan majemuk ini merupakan karunia besar untuk masa depan mereka.
3. Memberikan contoh konkret jurusan kuliah di universitas serta proyeksi prospek karir masa depan yang paling kompatibel.
4. Hubungkan dengan nilai-nilai luhur kepemimpinan, akhlak mulia, serta harmonisasi ilmu agama/Al-Qur'an dan ilmu umum untuk lulusan penghafal Al-Qur'an di SMA Takhassus Al-Qur'an Wonosobo (termasuk mengaitkan jenis bakat ke tokoh teladan Islam cerdas).

Harap buat sepanjang 2-3 paragraf padat, bermakna mendalam, ramah, menginspirasi, dan kembalikan dalam paragraf bersih tanpa markdown aneh (hanya boleh cetak tebal).`;
      } else {
        prompt = `Anda adalah AI psikolog pendidikan profesional yang menganalisis hasil tes bakat minat kuesioner RIASEC siswa di SMA TAKHASSUS AL QUR'AN KALIBEBER WONOSOBO. 
Nama siswa: ${name}
Kelas: ${className || 'Umum'}

Skor bakat RIASEC mereka (poin mentah maksimal 60 per dimensi, atau dalam persentase):
- Realistic (R) - Si Praktis & Tangkas: ${scores.Realistic || 0} / 60 (${affinities?.Realistic || 0}%)
- Investigative (I) - Si Pemikir & Analitis: ${scores.Investigative || 0} / 60 (${affinities?.Investigative || 0}%)
- Artistic (A) - Si Seni & Kreatif: ${scores.Artistic || 0} / 60 (${affinities?.Artistic || 0}%)
- Social (S) - Si Penolong & Komunikatif: ${scores.Social || 0} / 60 (${affinities?.Social || 0}%)
- Enterprising (E) - Si Pemimpin & Persuasif: ${scores.Enterprising || 0} / 60 (${affinities?.Enterprising || 0}%)
- Conventional (C) - Si Teratur & Teliti: ${scores.Conventional || 0} / 60 (${affinities?.Conventional || 0}%)

Hasil Kepribadian Dominan Utama: ${recommendedMajor}.

Buatlah laporan analisis psikologis kuesioner RIASEC ringkas, hangat, inspiratif, dan persuasif dalam bahasa Indonesia terstruktur yang:
1. Menjelaskan kombinasi tipe kepribadian tertinggi mereka (terutama tipe dominan: ${recommendedMajor}) beserta ciri-ciri khas mereka.
2. Memberikan motivasi mengapa tipe kepribadian dan bakat ini sangat berharga untuk masa depan mereka.
3. Memberikan contoh konkret jurusan kuliah (studi perguruan tinggi) serta prospek karir/profesi masa depan yang paling sesuai.
4. Hubungkan dengan nilai-nilai mulia kepemimpinan, berakhlak terpuji, serta integrasi ilmu agama dan ilmu umum yang harmonis untuk lulusan penghafal/penjaga Al-Qur'an di SMA Takhassus Al Qur'an Wonosobo (misal: insinyur hafidz, dokter muslim, seniman religi kreatif, penasehat syariah, jurnalis muslim/mutakalim).

Harap buat sepanjang 2-3 paragraf padat, bermakna mendalam, ramah, menginspirasi, dan kembalikan dalam paragraf bersih tanpa markdown aneh (hanya boleh cetak tebal).`;
      }

      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
      });

      const analysisText = response.text || '';

      return res.json({
        status: 'success',
        aiGenerated: true,
        analysis: analysisText
      });
    } catch (err: any) {
      console.error('Error generating AI analysis:', err);
      // Fallback gracefully on exception
      return res.json({
        status: 'success',
        aiGenerated: false,
        error: err.message,
        analysis: 'Analisis cerdas lokal: Terjadi gangguan jaringan saat menghubungi layanan pendukung AI. Namun berdasarkan skor, potensi Anda sangat kuat di bidang penunjang karir masa depan Anda. Tetap semangat mengaji dan mengkaji!'
      });
    }
  });

  // Serve static assets or mount Vite dev middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // SPA routing
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
