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

export const SIMULATION_QUESTIONS: Question[] = [
  // ==================== REALISTIC (1 - 15) ====================
  {
    id: 1,
    dimension: 'Realistic',
    text: "Memperbaiki barang yang rusak di rumah (misal: kuas angin/kipas angin, sepeda, atau engsel pintu).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 2,
    dimension: 'Realistic',
    text: "Merakit Komputer (PC) sendiri dari komponen-komponen terpisah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 3,
    dimension: 'Realistic',
    text: "Mengikuti kegiatan pecinta alam, mendaki gunung, atau berkemah di hutan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 4,
    dimension: 'Realistic',
    text: "Membuat kerajinan tangan dari kayu, logam, atau bahan keras lainnya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 5,
    dimension: 'Realistic',
    text: "Menanam dan merawat tanaman hias atau hidroponik di sekolah/rumah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 6,
    dimension: 'Realistic',
    text: "Membongkar pasang mesin motor atau komponen elektronik karena penasaran.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 7,
    dimension: 'Realistic',
    text: "Lebih suka pelajaran praktek di laboratorium/bengkel daripada teori di kelas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 8,
    dimension: 'Realistic',
    text: "Mengoperasikan peralatan dokumentasi seperti kamera DSLR, drone, atau sound system.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 9,
    dimension: 'Realistic',
    text: "Melakukan olahraga fisik yang menantang (panjat tebing, bela diri, atau futsal).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 10,
    dimension: 'Realistic',
    text: "Membantu mendekorasi panggung pensi yang membutuhkan kerja fisik (paku-memaku, pasang baliho).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 11,
    dimension: 'Realistic',
    text: "Menggambar teknis, cetak biru (blueprint), atau menggunakan aplikasi desain 3D (AutoCAD/Blender).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 12,
    dimension: 'Realistic',
    text: "Bekerja di luar ruangan (outdoor) daripada seharian duduk di dalam ruangan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 13,
    dimension: 'Realistic',
    text: "Mempelajari cara kerja mesin-mesin besar atau alat transportasi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 14,
    dimension: 'Realistic',
    text: "Membersihkan dan merawat hewan peliharaan atau hewan ternak.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 15,
    dimension: 'Realistic',
    text: "Mengikuti ekskul yang mengandalkan ketangkasan fisik seperti Paskibra atau Pramuka.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== INVESTIGATIVE (16 - 30) ====================
  {
    id: 16,
    dimension: 'Investigative',
    text: "Senang membaca artikel ilmiah, ensiklopedia, atau teori-teori konspirasi sains.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 17,
    dimension: 'Investigative',
    text: "Suka memecahkan teka-teki silang, sudoku, atau game strategi yang rumit.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 18,
    dimension: 'Investigative',
    text: "Tertarik mencari tahu penyebab terjadinya fenomena alam (misal: gerhana, gempa bumi, perubahan iklim).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 19,
    dimension: 'Investigative',
    text: "Menikmati pelajaran Matematika, Fisika, atau Kimia yang membutuhkan hitungan logis.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 20,
    dimension: 'Investigative',
    text: "Suka melakukan eksperimen di laboratorium sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 21,
    dimension: 'Investigative',
    text: "Senang mencari tahu cara kerja suatu algoritma internet atau sistem pemrograman (coding).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 22,
    dimension: 'Investigative',
    text: "Suka mengamati perilaku serangga, tanaman, atau siklus makhluk hidup secara detail.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 23,
    dimension: 'Investigative',
    text: "Senang mengumpulkan data statistik, grafik, atau hasil survei untuk ditarik kesimpulan logis.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 24,
    dimension: 'Investigative',
    text: "Tertarik membaca tentang perkembangan medis, obat-obatan, atau sejarah sains dunia.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 25,
    dimension: 'Investigative',
    text: "Suka memeriksa kebenaran suatu informasi (fakta/hoaks) dengan mencari sumber data terpercaya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 26,
    dimension: 'Investigative',
    text: "Menikmati diskusi ilmiah mengenai kemajuan teknologi kecerdasan buatan (AI) atau robotika.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 27,
    dimension: 'Investigative',
    text: "Suka membongkar teori sejarah kuno, penemuan arkeologi, atau evolusi alam semesta.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 28,
    dimension: 'Investigative',
    text: "Tertarik mengkaji masalah ekonomi makro, inflasi, atau statistik pasar keuangan global.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 29,
    dimension: 'Investigative',
    text: "Lebih memilih game bergenre pemecahan sandi, detektif, atau simulasi fisika presisi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 30,
    dimension: 'Investigative',
    text: "Tertarik mempelajari cara kerja otak manusia, kejiwaan (psikologi), atau studi sel biologis.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== ARTISTIC (31 - 45) ====================
  {
    id: 31,
    dimension: 'Artistic',
    text: "Suka menggambar, melukis, mencoret-coret (doodling), atau mendesain poster kreatif.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 32,
    dimension: 'Artistic',
    text: "Senang menulis karangan cerita fiksi, puisi, cerpen, atau naskah drama di sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 33,
    dimension: 'Artistic',
    text: "Menikmati latihan memainkan alat musik, bernyanyi, atau menggubah lagu karangan sendiri.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 34,
    dimension: 'Artistic',
    text: "Suka mendesain tata letak visual untuk feed media sosial, majalah dinding (mading), atau website.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 35,
    dimension: 'Artistic',
    text: "Senang mengekspresikan diri melalui padu padan busana (fashion style) yang mencolok dan berseni.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 36,
    dimension: 'Artistic',
    text: "Tertarik mengunjungi galeri seni, museum sejarah budaya, atau menonton pameran instalasi visual.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 37,
    dimension: 'Artistic',
    text: "Suka mengedit file audio/video, membuat animasi pendek, atau membuat filter visual kreatif.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 38,
    dimension: 'Artistic',
    text: "Menikmati kegiatan sandiwara peran (acting), bergabung dalam ekstrakurikuler teater atau tari.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 39,
    dimension: 'Artistic',
    text: "Senang mendekorasi ruang kamar dengan pemilihan barang estetis, lampu hias, dan pajangan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 40,
    dimension: 'Artistic',
    text: "Lebih suka memecahkan tugas sekolah dengan cara kreatif, presentasi menarik, atau model beragam.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 41,
    dimension: 'Artistic',
    text: "Tertarik berdiskusi atau menulis review mengenai film, novel sastra populer, atau estetika fotografi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 42,
    dimension: 'Artistic',
    text: "Suka mengambil foto lanskap, human interest, atau detail alam dengan sudut pandang unik (aesthetic).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 43,
    dimension: 'Artistic',
    text: "Bermimpi membuat karya seni murni atau tulisan kreatif yang bisa dipamerkan ke masyarakat luas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 44,
    dimension: 'Artistic',
    text: "Senang membuat kerajinan aksesori tangan, rajutan benang, atau gerabah tanah liat estetis.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 45,
    dimension: 'Artistic',
    text: "Membutuhkan kebebasan berkreasi tanpa batasan aturan kerja yang kaku dan terikat prosedur klerikal.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== SOCIAL (46 - 60) ====================
  {
    id: 46,
    dimension: 'Social',
    text: "Senang mengajari atau membimbing teman sekelas yang belum paham mengenai materi pelajaran tertentu.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 47,
    dimension: 'Social',
    text: "Suka mendaftar sebagai sukarelawan (volunteer) dalam kegiatan sosial, penggalangan dana, atau bakti sosial.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 48,
    dimension: 'Social',
    text: "Menjadi tempat bersandar atau pendengar setia ketika teman sekelas sedang curhat masalah pribadi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 49,
    dimension: 'Social',
    text: "Lebih suka berdiskusi kelompok yang hangat dalam menyelesaikan tugas daripada menyelesaikannya sendiri di kamar.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 50,
    dimension: 'Social',
    text: "Tertarik dengan isu kepedulian sosial, hak asasi manusia, atau cara membina kerukunan masyarakat.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 51,
    dimension: 'Social',
    text: "Suka menyapa dan mengajak berbicara murid baru di sekolah agar mereka merasa cepat beradaptasi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 52,
    dimension: 'Social',
    text: "Memilih bergabung dalam ekstrakurikuler Palang Merah Remaja (PMR), Pramuka, atau tim konselor sebaya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 53,
    dimension: 'Social',
    text: "Senang merencanakan kejutan ulang tahun, acara piknik kelas, atau buka puasa bersama teman-teman sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 54,
    dimension: 'Social',
    text: "Merasa senang ketika berhasil menengahi atau menyelesaikan pertengkaran antarteman secara rukun.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 55,
    dimension: 'Social',
    text: "Suka memotivasi, memberi semangat, atau menghibur teman yang sedang tertimpa musibah atau sedih.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 56,
    dimension: 'Social',
    text: "Tertarik mempelajari ilmu konseling psikologi anak, pengajaran anak usia dini, atau ilmu hubungan masyarakat.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 57,
    dimension: 'Social',
    text: "Senang mengunjungi panti asuhan, panti jompo, atau lembaga pengabdian masyarakat untuk membantu sesama.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 58,
    dimension: 'Social',
    text: "Mengutamakan kenyamanan bersama, keharmonisan tim, dan kebermanfaatan sosial dibandingkan prestasi ego sendiri.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 59,
    dimension: 'Social',
    text: "Suka merawat orang sakit, membawakan obat, atau menjaga kenyamanan anggota keluarga yang kurang fit.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 60,
    dimension: 'Social',
    text: "Menikmati pekerjaan koordinasi acara kekeluargaan yang melibatkan komunikasi aktif personal langsung.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== ENTERPRISING (61 - 75) ====================
  {
    id: 61,
    dimension: 'Enterprising',
    text: "Senang memimpin divisi kerja kepanitiaan kesiswaan, ketua kelas, atau tim organisasi OSIS di sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 62,
    dimension: 'Enterprising',
    text: "Tertarik menjajakan produk dagang kecil-kecilan (seperti camilan, pulsa, merch) ke teman-teman kelas/sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 63,
    dimension: 'Enterprising',
    text: "Suka berdebat secara persuasif untuk meyakinkan pihak sekolah atau teman agar setuju dengan saran Anda.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 64,
    dimension: 'Enterprising',
    text: "Tertarik mengasah kemampuan pidato, presentasi publik (public speaking), atau berlatih menjadi pembawa acara (MC).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 65,
    dimension: 'Enterprising',
    text: "Berani mengambil keputusan cepat yang berisiko tinggi demi tercapainya target kompetisi atau tugas bersama.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 66,
    dimension: 'Enterprising',
    text: "Senang merencanakan strategi promosi, membuat tagline menarik, atau merancang strategi branding suatu acara.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 67,
    dimension: 'Enterprising',
    text: "Suka mengarahkan (mengoordinir) teman-teman dalam mewujudkan pertunjukan pensi, reuni akbar, dan sejenisnya.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 68,
    dimension: 'Enterprising',
    text: "Menikmati proses tawar-menawar harga dengan pedagang grosir untuk mendapatkan harga terbaik.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 69,
    dimension: 'Enterprising',
    text: "Memiliki ambisi kuat untuk memiliki bisnis startup sendiri atau memegang jabatan tertinggi manajemen kelak.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 70,
    dimension: 'Enterprising',
    text: "Suka bersaing dan ikut serta dalam lomba pidato kesiswaan, debat bahasa, atau lomba esai bisnis remaja.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 71,
    dimension: 'Enterprising',
    text: "Tertarik mempelajari trik penjualan, riset kepuasan pelanggan, atau psikologi pengaruh perilaku konsumen.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 72,
    dimension: 'Enterprising',
    text: "Senang merekrut dan menyeleksi tim kerja terbaik agar performa kepanitiaan sekolah maksimal.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 73,
    dimension: 'Enterprising',
    text: "Lebih termotivasi oleh bonus hasil pencapaian, piala kepemimpinan, dan apresiasi komisi finansial/jabatan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 74,
    dimension: 'Enterprising',
    text: "Suka melakukan lobi-lobi sponsor ke pihak luar / perusahaan demi mendanai acara besar sekolah.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 75,
    dimension: 'Enterprising',
    text: "Memiliki kepercayaan diri tinggi saat mengemukakan ide baru di hadapan banyak guru atau penguji eksternal.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },

  // ==================== CONVENTIONAL (76 - 90) ====================
  {
    id: 76,
    dimension: 'Conventional',
    text: "Senang mengarsipkan catatan pelajaran, merapikan dokumen sekolah, atau menyusun jadwal mingguan secara terstruktur.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 77,
    dimension: 'Conventional',
    text: "Sangat teliti dalam memeriksa ulang tugas matematika atau laporan sebelum dikirimkan ke guru agar bebas saltik/typo.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 78,
    dimension: 'Conventional',
    text: "Suka mengelola pembukuan uang kas kelas atau anggaran belanja osis secara rinci dengan hitungan pas (presisi).",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 79,
    dimension: 'Conventional',
    text: "Merasa nyaman bekerja dengan mengikuti instruksi operasional baku (SOP) yang sangat terperinci dan jelas.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 80,
    dimension: 'Conventional',
    text: "Suka menata file, mengatur penamaan folder di HP/laptop, atau menyusun rak buku berdasarkan kategori abjad/warna.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 81,
    dimension: 'Conventional',
    text: "Senang membuat laporan dalam bentuk tabel, memasukkan angka statistik berkala di Microsoft Excel / Spreadsheet.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 82,
    dimension: 'Conventional',
    text: "Lebih memilih bekerja di dalam ruangan yang bersih, sejuk, tenang dengan pola aktivitas harian yang terjadwal teratur.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 83,
    dimension: 'Conventional',
    text: "Sangat menjunjung tinggi kedisiplinan aturan sekolah, menolak melanggar tata tertib, dan menyukai keteraturan sosial.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 84,
    dimension: 'Conventional',
    text: "Tertarik mengelola sistem pendaftaran, administrasi berkas perlombaan kesiswaan, atau rekapitulasi nilai ujian.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 85,
    dimension: 'Conventional',
    text: "Senang mencocokkan nota belanja/kuitansi kegiatan sekolah dengan jumlah dana riil untuk meminimalkan deviasi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 86,
    dimension: 'Conventional',
    text: "Suka mempelajari formula matematika terapan, tata buku akuntansi dasar, atau sistem inventarisasi barang.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 87,
    dimension: 'Conventional',
    text: "Merasa terganggu jika melihat barang tidak simetris, catatan berantakan, atau data administrasi yang tercecer asal-asalan.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 88,
    dimension: 'Conventional',
    text: "Suka menjaga rahasia arsip nilai, catatan prestasi kesiswaan, dan dokumen sekolah lainnya secara aman terproteksi.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 89,
    dimension: 'Conventional',
    text: "Berfokus pada keakuratan fakta data tekstual murni daripada asumsi opini atau perkiraan yang subjektif.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  },
  {
    id: 90,
    dimension: 'Conventional',
    text: "Memilih aktivitas berulang yang aman terprediksi daripada situasi yang mendadak berubah-ubah tanpa rencana.",
    options: COMMON_OPTIONS,
    points: COMMON_POINTS
  }
];
