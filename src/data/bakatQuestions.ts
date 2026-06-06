import { Question } from '../types';

const COMMON_OPTIONS = {
  A: "Sangat Tidak Cocok (Gue bukan tipe yang kayak gini sama sekali)",
  B: "Tidak Cocok (Jarang banget gue ngelakuin atau suka hal ini)",
  C: "Cocok (Sering gue lakuin atau emang suka hal ini)",
  D: "Sangat Cocok (Gue banget! Ini menggambarkan diri gue sehari-hari)"
};

const COMMON_POINTS = {
  A: 1,
  B: 2,
  C: 3,
  D: 4
};

export const BAKAT_QUESTIONS: Question[] = [
  // ==================== SPASIAL (VISUAL) (1 - 15) ====================
  {
    id: 1,
    dimension: 'Spasial',
    text: "Saya sangat suka pelajaran Geometri, menggambar peta rute, atau mengamati diagram/grafik visual.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 2,
    dimension: 'Spasial',
    text: "Saya mudah membayangkan bentuk objek tiga dimensi (3D) hanya dari deskripsi singkat.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 3,
    dimension: 'Spasial',
    text: "Lebih mudah bagi saya memahami info lewat infografik atau video daripada penjelasan lisan/text panjang.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 4,
    dimension: 'Spasial',
    text: "Saya senang mencoret-coret kertas (menggambar/doodling) saat sedang berpikir atau mendengarkan penjelasan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 5,
    dimension: 'Spasial',
    text: "Saya suka bermain puzzle gambar, menyusun balok lego, atau mendesain model 3D di komputer.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 6,
    dimension: 'Spasial',
    text: "Saya pandai membaca peta, arah mata angin, atau mengingat rute jalan baru yang pernah saya lewati sekali.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 7,
    dimension: 'Spasial',
    text: "Di waktu senggang, saya lebih senang menggambar, mengedit foto/video, daripada menulis teks panjang.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 8,
    dimension: 'Spasial',
    text: "Saya peka terhadap paduan warna, tata ruang beralas estetika, atau komposisi visual yang rapi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 9,
    dimension: 'Spasial',
    text: "Saya bisa menyusun barang-barang di tempat sempit dengan memanfaatkan ruang secara efisien.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 10,
    dimension: 'Spasial',
    text: "Saya senang berkreasi membuat prakarya berbentuk maket, merakit kerajinan tangan, atau melukis di kanvas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 11,
    dimension: 'Spasial',
    text: "Saya bisa menggambar sesuatu secara detail yang menyerupai bentuk aslinya tanpa kesusahan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 12,
    dimension: 'Spasial',
    text: "Saya sering membayangkan gambar-gambar atau adegan film di pikiran saya saat membaca buku novel.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 13,
    dimension: 'Spasial',
    text: "Saya tertarik dengan hobi fotografi, melukis, seni pahat, arsitektur, atau desain grafis media sosial.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 14,
    dimension: 'Spasial',
    text: "Saya mudah mengenali perubahan letak dekorasi perabot di suatu ruangan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 15,
    dimension: 'Spasial',
    text: "Saya senang menganalisis sketsa rancangan bangunan atau sketsa pakaian yang estetis.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== LINGUISTIK (VERBAL) (16 - 30) ====================
  {
    id: 16,
    dimension: 'Linguistik',
    text: "Saya senang membaca buku, novel, artikel di internet, atau mading sekolah di waktu istirahat.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 17,
    dimension: 'Linguistik',
    text: "Saya pandai mengekspresikan pikiran saya lewat tulisan (seperti cerpen, puisi, buku harian, atau esai).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 18,
    dimension: 'Linguistik',
    text: "Saya menyukai pelajaran bahasa (Bahasa Indonesia, Inggris, Arab) karena merasa mudah menguasai tata bahasa baru.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 19,
    dimension: 'Linguistik',
    text: "Teman-teman sering memuji saya karena gaya bicara saya yang lancar, jelas, dan komunikatif.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 20,
    dimension: 'Linguistik',
    text: "Saya suka bermain teka-teki silang, permainan kata, atau kuis kosakata bahasa asing.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 21,
    dimension: 'Linguistik',
    text: "Saya mudah mengingat kata-kata puitis, ungkapan bijak, kutipan tokoh, atau lirik lagu favorit.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 22,
    dimension: 'Linguistik',
    text: "Saya senang berdebat secara sehat, bercerita, atau berpidato di depan banyak orang.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 23,
    dimension: 'Linguistik',
    text: "Saya bisa membedakan arti kata-kata yang hampir mirip dan menggunakannya dengan tepat saat menulis/berbicara.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 24,
    dimension: 'Linguistik',
    text: "Saya suka menulis pesan teks atau email secara rapi dengan memperhatikan kaidah bahasa yang benar.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 25,
    dimension: 'Linguistik',
    text: "Saya pandai meyakinkan orang lain dengan argumen lisan atau tulisan yang mengalir baik.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 26,
    dimension: 'Linguistik',
    text: "Saya merasa asyik mendengarkan diskusi sastra, pembacaan berita, atau kajian filsafat bahasa.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 27,
    dimension: 'Linguistik',
    text: "Saya suka mempelajari asal-usul kosa kata tertentu atau sejarah makna bahasa di dunia.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 28,
    dimension: 'Linguistik',
    text: "Saya senang menjadi MC (Pembawa Acara), moderator debat, atau moderator presentasi di dalam kelas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 29,
    dimension: 'Linguistik',
    text: "Saya sering menulis catatan harian atau membuat coretan rangkuman materi sekolah dalam bentuk narasi cerita.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 30,
    dimension: 'Linguistik',
    text: "Saya merasa mudah mempelajari bahasa asing baru dibanding mayoritas teman-teman sekelas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== LOGIS (MATEMATIKA) (31 - 45) ====================
  {
    id: 31,
    dimension: 'Logis',
    text: "Saya sangat menyukai pelajaran Matematika, Fisika, atau materi hitungan di kelas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 32,
    dimension: 'Logis',
    text: "Saya terbiasa mencari pola sebab-akibat (kausalitas) di setiap kejadian di sekeliling saya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 33,
    dimension: 'Logis',
    text: "Saya menikmati game yang mengandalkan strategi, memecahkan teka-teki logika, catur, atau coding komputer.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 34,
    dimension: 'Logis',
    text: "Lebih mudah bagi saya memahami materi pelajaran jika dijelaskan lewat angka statistik, rumus, atau bagan logis.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 35,
    dimension: 'Logis',
    text: "Saya senang bereksperimen, membuktikan hipotesis, atau menganalisis data empiris di laboratorium sains.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 36,
    dimension: 'Logis',
    text: "Saya suka mengatur uang jajan harian/bulanan dengan perhitungan matematis yang cermat dan berhemat.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 37,
    dimension: 'Logis',
    text: "Pikiran saya bekerja secara runtut dan sistematis saat menghadapi suatu masalah yang rumit.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 38,
    dimension: 'Logis',
    text: "Saya penasaran tentang cara kerja teknologi kecerdasan buatan, algoritma program, atau komputer modern.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 39,
    dimension: 'Logis',
    text: "Saya suka mengurutkan/mengklasifikasikan benda berdasarkan karakteristik fungsional atau kategori tertentu.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 40,
    dimension: 'Logis',
    text: "Saya lebih percaya pada data kuantitatif yang riil dibanding opini atau perasaan subjektif semata.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 41,
    dimension: 'Logis',
    text: "Saya senang memecahkan soal matematika yang menantang atau kuis aritmatika cepat.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 42,
    dimension: 'Logis',
    text: "Saya merasa senang bisa menarik kesimpulan yang logis dan objektif setelah mengamati rangkaian fakta.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 43,
    dimension: 'Logis',
    text: "Saya senang mempelajari sistem koordinat, matriks matematika, atau data keuangan/pasar modal.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 44,
    dimension: 'Logis',
    text: "Saya suka membaca buku atau menonton video mengenai penemuan teori sains dan matematika kuno.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 45,
    dimension: 'Logis',
    text: "Saya terbiasa membuat jadwal atau rencana kegiatan harian dengan urutan waktu yang presisi dan efisien.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== KINESTETIK (JASMANI) (46 - 60) ====================
  {
    id: 46,
    dimension: 'Kinestetik',
    text: "Saya sangat menyukai kegiatan olahraga fisik, menari (dance), atau beladiri di sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 47,
    dimension: 'Kinestetik',
    text: "Saya merasa sulit untuk duduk tenang dalam waktu yang sangat lama di kelas; saya butuh sesekali bergerak.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 48,
    dimension: 'Kinestetik',
    text: "Saya pandai meniru gerakan fisik baru secara cepat, misalnya teknik lari, renang, atau gaya menari/pencak silat.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 49,
    dimension: 'Kinestetik',
    text: "Saya lebih mudah memahami materi pelajaran jika dipraktekkan langsung dengan gerakan atau simulasi daripada membaca teori.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 50,
    dimension: 'Kinestetik',
    text: "Saya terampil menggunakan tangan saya untuk merakit barang kecil, membongkar perangkat, atau memotong kerajinan tangan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 51,
    dimension: 'Kinestetik',
    text: "Saya sering mengekspresikan bahasa tubuh (gestur tangan) yang aktif saat sedang berbicara dengan orang lain.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 52,
    dimension: 'Kinestetik',
    text: "Saya senang dengan aktivitas fisik di luar ruangan seperti mendaki gunung, berkemah, outbond, atau bersepeda.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 53,
    dimension: 'Kinestetik',
    text: "Saya menggemari kegiatan bermain peran (akting), drama teater, atau memainkan games yang membutuhkan kecepatan refleks fisik.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 54,
    dimension: 'Kinestetik',
    text: "Saya menyukai pekerjaan yang dinamis dan aktif bergerak daripada hanya duduk diam di balik meja komputer seharian.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 55,
    dimension: 'Kinestetik',
    text: "Saya memiliki keseimbangan tubuh yang baik, misalnya saat berjalan di titian sempit atau menjaga fokus motorik.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 56,
    dimension: 'Kinestetik',
    text: "Saya senang membuat karya dari tanah liat, menganyam, memahat kayu, atau menjahit prakarya sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 57,
    dimension: 'Kinestetik',
    text: "Saya peka terhadap kenyamanan fisik di sekitar saya, seperti tekstur pakaian, suhu udara, atau kenyamanan kursi duduk.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 58,
    dimension: 'Kinestetik',
    text: "Saya sering memanfaatkan waktu luang untuk melakukan peregangan, berolahraga rindang, atau jalan kaki santai.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 59,
    dimension: 'Kinestetik',
    text: "Saya bangga dengan ketahanan stamina fisik saya saat melaksanakan tugas kerja yang berat di sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 60,
    dimension: 'Kinestetik',
    text: "Saya suka memperbaiki alat rumah tangga yang rusak secara mandiri dengan kekuatan otot dan koordinasi motorik saya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== MUSIK (61 - 75) ====================
  {
    id: 61,
    dimension: 'Musik',
    text: "Saya mudah mengenali dan mengingat melodi atau nada lagu baru meskipun baru mendengarnya sekali saja.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 62,
    dimension: 'Musik',
    text: "Saya senang memainkan alat musik (piano, gitar, biola, seruling, perkusi) atau bernyanyi di waktu luang.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 63,
    dimension: 'Musik',
    text: "Saya sering mengetuk-ngetukkan jari atau kaki mengikuti irama (ritme) musik saat sedang belajar atau fokus.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 64,
    dimension: 'Musik',
    text: "Saya peka terhadap variasi suara di sekeliling saya, seperti suara burung berkicau, tetesan air, atau gemerisik angin.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 65,
    dimension: 'Musik',
    text: "Saya bisa membedakan suara penyanyi asli dengan peniru dengan mudah berdasarkan timbre vokal mereka.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 66,
    dimension: 'Musik',
    text: "Belajar atau bekerja terasa jauh lebih menyenangkan dan bersemangat jika diiringi alunan musik di latar belakang.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 67,
    dimension: 'Musik',
    text: "Saya tertantang untuk membuat lagu, menggubah musik, merancang aransemen nada, atau menulis lirik lagu tersendiri.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 68,
    dimension: 'Musik',
    text: "Saya mudah menangkap adanya nada yang fals atau ketukan/ritme yang meleset dari sebuah performa musik langsung.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 69,
    dimension: 'Musik',
    text: "Saya menguasai konsep-konsep musik seperti tempo, ketukan birama, kunci nada, atau harmoni suara secara alami.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 70,
    dimension: 'Musik',
    text: "Saya senang menghadiri konser musik, pertunjukan vokal, acapella, paduan suara, atau marawis sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 71,
    dimension: 'Musik',
    text: "Saya mengoleksi playlist musik favorit dari berbagai genre di gawai saya dan sering memutarnya setiap hari.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 72,
    dimension: 'Musik',
    text: "Saya suka membayangkan suasana hati tertentu diekspresikan lewat susunan melodi instrumen bersuara merdu.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 73,
    dimension: 'Musik',
    text: "Bagi saya, musik adalah cara terbaik untuk mengekspresikan rasa senang, sedih, atau ketenangan jiwa.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 74,
    dimension: 'Musik',
    text: "Saya senang mengikuti lomba vokal, ekskul musik/band sekolah, atau lomba hadroh di lingkungan sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 75,
    dimension: 'Musik',
    text: "Saya cepat menghafal pelafalan dan ritme lagu berbahasa asing yang melodinya rumit dan dinamis.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== INTERPERSONAL (76 - 90) ====================
  {
    id: 76,
    dimension: 'Interpersonal',
    text: "Teman-teman sering datang ke saya untuk menceritakan masalah mereka karena saya adalah pendengar yang baik dan empati.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 77,
    dimension: 'Interpersonal',
    text: "Saya mudah memulai obrolan akrab dengan orang baru yang baru saja saya temui di mana pun berada.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 78,
    dimension: 'Interpersonal',
    text: "Saya senang bekerja sama dalam tim kelompok belajar kesiswaan untuk merampungkan target tugas sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 79,
    dimension: 'Interpersonal',
    text: "Saya peka terhadap perasaan, suasana hati (mood), atau motif tersembunyi orang lain lewat ekspresi wajah mereka.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 80,
    dimension: 'Interpersonal',
    text: "Saya sering diminta menjadi pemimpin kelompok, pengurus ekskul, atau penengah konflik pendapat antarteman sekelas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 81,
    dimension: 'Interpersonal',
    text: "Saya menikmati kegiatan bersosialisasi, kumpul-kumpul bersama teman, reuni kelas, atau acara kemasyarakatan yang ramai.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 82,
    dimension: 'Interpersonal',
    text: "Saya pandai memotivasi semangat teman yang sedang sedih atau meyakinkan tim untuk mencapai gol bersama.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 83,
    dimension: 'Interpersonal',
    text: "Saya memiliki jaringan pertemanan yang luas di sekolah, media sosial, maupun di lingkungan rumah hunian saya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 84,
    dimension: 'Interpersonal',
    text: "Saya senang mengamati cara orang lain berinteraksi sosial dan mempelajari psikologi komunikasi antarpribadi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 85,
    dimension: 'Interpersonal',
    text: "Saya lebih menyukai olahraga beregu (futsal, basket, voli) karena melibatkan interaksi dan kerja sama kelompok yang solid.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 86,
    dimension: 'Interpersonal',
    text: "Saya senang mengajari teman sekelas materi ujian yang belum mereka kuasai dengan sabar dan penyampaian ramah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 87,
    dimension: 'Interpersonal',
    text: "Saya peduli dengan kesejahteraan orang-orang di sekeliling saya dan suka menjadi sukarelawan bakti sosial.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 88,
    dimension: 'Interpersonal',
    text: "Saya mengerti etika pergaulan universal dan selalu menjaga perasaan lawan bicara saya saat berpendapat lisan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 89,
    dimension: 'Interpersonal',
    text: "Saya hebat dalam membangun kesepakatan mufakat (negosiasi) yang adil di saat ada perbedaan pendapat di komite kelas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 90,
    dimension: 'Interpersonal',
    text: "Saya merasa kesepian dan kurang bersemangat jika terisolasi sendirian atau bekerja mengemban tugas individu terlalu lama.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== INTRAPERSONAL (91 - 105) ====================
  {
    id: 91,
    dimension: 'Intrapersonal',
    text: "Saya memiliki pemahaman yang sangat jelas mengenai kelebihan, kelemahan, minat, dan impian masa depan diri sendiri.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 92,
    dimension: 'Intrapersonal',
    text: "Saya terbiasa melakukan evaluasi diri (refleksi/merenung) di malam hari tentang tindakan yang telah saya lakukan seharian.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 93,
    dimension: 'Intrapersonal',
    text: "Saya lebih suka belajar atau bekerja secara mandiri (ekspresi individu) daripada berkelompok dalam suasana bising.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 94,
    dimension: 'Intrapersonal',
    text: "Saya memiliki motivasi internal yang kuat (self-motivated) untuk meraih cita-cita tanpa perlu disuruh-suruh orang tua/guru.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 95,
    dimension: 'Intrapersonal',
    text: "Saya terbiasa menulis jurnal harian, buku refleksi, atau catatan spiritual pribadi untuk menuangkan isi jiwa saya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 96,
    dimension: 'Intrapersonal',
    text: "Saya tidak mudah ikut-ikutan tren media sosial atau tekanan kelompok teman jika hal itu tidak sesuai prinsip hidup saya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 97,
    dimension: 'Intrapersonal',
    text: "Saya pandai mengontrol emosi kemarahan atau kecemasan saya saat sedang berada di bawah tekanan situasi berat.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 98,
    dimension: 'Intrapersonal',
    text: "Saya suka membaca buku-buku bergenre psikologi pengembangan diri, filosofi hidup, hikmah agama, atau spiritualitas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 99,
    dimension: 'Intrapersonal',
    text: "Saya tahu persis apa yang membuat saya bahagia, sedih, bersemangat, atau kehilangan fokus dalam beraktivitas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 100,
    dimension: 'Intrapersonal',
    text: "Saya sering meluangkan waktu khusus untuk menyendiri (me-time) guna memulihkan ketenangan energi mental saya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 101,
    dimension: 'Intrapersonal',
    text: "Saya merumuskan target pencapaian hidup jangka panjang secara realistis beserta langkah-langkah pencapaiannya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 102,
    dimension: 'Intrapersonal',
    text: "Saya memiliki kepercayaan diri yang kokoh karena dasar pemikiran mandiri yang kuat, bukan hanya karena validasi sosial.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 103,
    dimension: 'Intrapersonal',
    text: "Saya bisa menganalisis mengapa suatu kegagalan terjadi pada saya dan segera berbenah diri tanpa menyalahkan keadaan sekitar.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 104,
    dimension: 'Intrapersonal',
    text: "Saya merasa nyaman dengan kesunyian dan menggunakannya untuk menenangkan pikiran atau mencetuskan gagasan visioner.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 105,
    dimension: 'Intrapersonal',
    text: "Nilai-nilai spiritualis, kejujuran nurani, dan komitmen moral pribadi adalah kompas terpenting dalam hidup saya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== NATURALISTIK (106 - 120) ====================
  {
    id: 106,
    dimension: 'Naturalistik',
    text: "Saya sangat menyukai alam bebas, pemandangan pegunungan, pantai, air terjun, atau berwisata alam terbuka.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 107,
    dimension: 'Naturalistik',
    text: "Saya senang merawat tanaman hias, menyiram bunga, menanam hidroponik, atau berkebun di area pekarangan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 108,
    dimension: 'Naturalistik',
    text: "Saya menyukai hewan peliharaan (seperti kucing, ikan, burung, kelinci) dan memperlakukan mereka dengan kasih sayang penuh.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 109,
    dimension: 'Naturalistik',
    text: "Saya peka terhadap perubahan cuaca, arah awan, angin, atau siklus musim di lingkungan sekitar.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 110,
    dimension: 'Naturalistik',
    text: "Saya senang mengoleksi benda-benda alam yang unik seperti batuan estetis, fosil, dedaunan kering pres, atau kerang laut.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 111,
    dimension: 'Naturalistik',
    text: "Saya sangat peduli terhadap pelestarian lingkungan hidup, gerakan daur ulang sampah, atau menolak penggunaan plastik sekali pakai.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 112,
    dimension: 'Naturalistik',
    text: "Saya mudah membedakan spesies tanaman, jenis sayuran, buah-buahan, atau famili hewan berdasarkan morfologi fisiknya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 113,
    dimension: 'Naturalistik',
    text: "Saya menggemari pelajaran Biologi, ekologi, geografi, atau dokumenter sains bertemakan kehidupan rimba liar.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 114,
    dimension: 'Naturalistik',
    text: "Menghabiskan waktu senggang di taman terbuka hijau membuat pikiran saya langsung kembali segar, jernih, dan tenang.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 115,
    dimension: 'Naturalistik',
    text: "Saya tertarik dengan isu-isu global seperti pemanasan global, penanaman pohon mangrove, atau konservasi satwa langka terancam punah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 116,
    dimension: 'Naturalistik',
    text: "Saya senang mengikuti ekskul pecinta alam (SISPALA), Pramuka kesiswaan, atau trekking menjelajah jalur perbukitan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 117,
    dimension: 'Naturalistik',
    text: "Saya berminat mempelajari ilmu pertanian modern, kedokteran hewan, peternakan unggul, sains kelautan, atau kehutanan lestari.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 118,
    dimension: 'Naturalistik',
    text: "Saya senang memperhatikan detail perilaku hewan, struktur jaring laba-laba, atau proses tumbuhnya tunas tumbuhan secara saksama.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 119,
    dimension: 'Naturalistik',
    text: "Saya merasa prihatin dan terdorong melakukan aksi nyata ketika melihat sungai tercemar sampah atau hutan yang gundul ditebang liar.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 120,
    dimension: 'Naturalistik',
    text: "Menanam tumbuhan sendiri dari biji hingga tumbuh berbuah memberikan kepuasan ketekunan tersendiri bagi sanubari saya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  }
];
