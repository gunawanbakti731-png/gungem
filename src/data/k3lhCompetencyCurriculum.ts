import { StageMeta } from '../types/game';

export const K3LH_COMP_HERO_IMAGE = '/src/assets/images/k3lh_competency_hero_1796989663827.jpg';
export const K3LH_COMP_MATERI_IMAGE =
  '/src/assets/images/materi_kompetensi_k3lh_bab2_1796989661163.jpg';

export interface K3lhReadinessMeters {
  safetyReadiness: number;
  emergencyReadiness: number;
}

export interface K3lhCompOption {
  label: string;
  isCorrect: boolean;
  delta: K3lhReadinessMeters;
  explanation: string;
}

export interface K3lhCompChallenge {
  id: string;
  topicTag: string;
  scenario: string;
  question: string;
  options: K3lhCompOption[];
}

export interface K3lhCompBossChallenge {
  id: string;
  examNumber: number;
  topicTag: string;
  scenario: string;
  question: string;
  options: K3lhCompOption[];
}

export const K3LH_COMP_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Sasaran K3 & Sanitasi',
    location: 'Zona Sasaran K3, Hidup Bersih Sanitasi & Prinsip Dasar Darurat',
    summary:
      'Uji sasaran penerapan K3 di laboratorium/industri, bedakan perilaku Sanitasi dari istilah keselamatan lain, serta kuasai 4 prinsip dasar menangani keadaan darurat.',
    xpReward: 160,
    badgeTitle: 'Penjaga Sasaran K3 & Sanitasi',
    badgeSubtitle: 'Tepat memetakan sasaran K3, budaya hidup bersih sanitasi, & prinsip darurat',
    studyVisual: {
      imageUrl: K3LH_COMP_MATERI_IMAGE,
      alt: 'Diagram zona keselamatan K3LH mencakup sanitasi, 5R, ergonomi, dan tanggap darurat',
      caption:
        'K3 menjamin keselamatan operator, alat aman dipakai, dan produksi lancar; sanitasi mencegah kontak kotoran/limbah; keadaan darurat mengutamakan penolong selamat.',
    },
    diagramKey: 'K3COMP_SASARAN_SANITASI',
    studyNotes: [
      {
        heading: 'Sasaran Penerapan K3 di Usaha / Industri / Lab',
        points: [
          'Sasaran utama K3 meliputi: (1) menjamin keselamatan operator dan orang lain di tempat kerja, (2) menjamin penggunaan peralatan aman dioperasikan, serta (3) menjamin proses produksi berjalan aman dan lancar.',
          'Penting: Tujuan K3 bukan sekadar formalitas memenuhi perintah peraturan/undang-undang semata, melainkan perlindungan nyata manusia, peralatan, dan kelancaran proses.',
        ],
      },
      {
        heading: 'Sanitasi & Prinsip Dasar Menangani Keadaan Darurat',
        points: [
          'Sanitasi adalah perilaku disengaja dalam pembudayaan hidup bersih dengan maksud mencegah manusia bersentuhan langsung dengan kotoran dan bahan buangan berbahaya untuk menjaga dan meningkatkan kesehatan.',
          'Prinsip dasar keadaan darurat: (1) pastikan penolong tidak menjadi korban berikutnya, (2) gunakan metode pertolongan yang cepat, mudah, dan efisien, (3) periksa pernapasan serta denyut jantung korban, dan (4) catat usaha pertolongan yang telah dilakukan.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Pos Prosedur SOP & Gudang 5R',
    location: 'Zona APD, Disiplin SOP, Ringkas, Rapi, Resik, Rawat & Rajin',
    summary:
      'Pilah praktik kerja aman berpenampilan baik vs pelanggaran SOP, terapkan Ringkas dan Rapi pada peralatan praktik, dan biasakan 5R setelah bekerja.',
    xpReward: 180,
    badgeTitle: 'Komandan SOP & Budaya 5R',
    badgeSubtitle: 'Konsisten memakai APD, mematuhi SOP, dan menata gudang dengan Ringkas & Rapi',
    studyVisual: {
      imageUrl: K3LH_COMP_MATERI_IMAGE,
      alt: 'Ilustrasi penerapan prosedur SOP, APD, dan penataan barang 5R',
      caption:
        'Bekerja aman menuntut pemakaian APD, posisi tubuh ergonomis, disiplin SOP tanpa kompromi, serta penerapan 5R terutama setelah pekerjaan selesai.',
    },
    diagramKey: 'K3COMP_SOP_5R',
    studyNotes: [
      {
        heading: 'Cara Bekerja Aman & Penampilan Kerja yang Baik',
        points: [
          'Pekerja wajib menggunakan Alat Pelindung Diri (APD) sesuai risiko kerja, memosisikan badan secara ergonomis, disiplin mematuhi Standar Operasional Prosedur (SOP), dan menerapkan budaya 5R terutama setelah selesai bekerja.',
          'Mengabaikan SOP demi alasan fleksibilitas atau kecepatan sesaat merupakan pelanggaran prosedur kerja aman.',
        ],
      },
      {
        heading: 'Membedakan Ringkas, Rapi, Resik, Rawat, & Rajin (5R)',
        points: [
          'Ringkas: memeriksa dan mengetahui jumlah barang fisik agar tidak terdapat barang berlebih atau tidak diperlukan di area kerja.',
          'Rapi: menata cara meletakkan barang beserta labelnya agar mudah ditemukan kembali kapan pun diperlukan.',
          'Resik (menjaga kebersihan), Rawat (mempertahankan standar kondisi baik), dan Rajin (membiasakan disiplin setiap hari).',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Laboratorium Bahaya Fisik vs Ergonomis',
    location: 'Zona Klasifikasi Risiko Fisik, Ergonomis, Kimiawi & Biologi',
    summary:
      'Klasifikasikan kebisingan, vibrasi, suhu ekstrem, dan radiasi sebagai bahaya fisik serta gerakan berulang atau posisi menetap pemicu nyeri sendi sebagai bahaya ergonomis.',
    xpReward: 180,
    badgeTitle: 'Analis Bahaya Fisik & Ergonomis',
    badgeSubtitle: 'Akurat membedakan bahaya fisik lingkungan dan bahaya ergonomis postur kerja',
    studyVisual: {
      imageUrl: K3LH_COMP_MATERI_IMAGE,
      alt: 'Perbandingan bahaya fisik dan bahaya ergonomis di ruang kerja komputer',
      caption:
        'Bising, getaran/vibrasi, suhu ekstrem, dan radiasi adalah bahaya fisik; posisi menetap atau gerakan berulang pemicu nyeri sendi dan pinggang adalah bahaya ergonomis.',
    },
    diagramKey: 'K3COMP_FISIK_ERGO',
    studyNotes: [
      {
        heading: 'Bahaya Fisik di Tempat Kerja',
        points: [
          'Bahaya fisik timbul dari kondisi energi dan lingkungan fisik kerja, antara lain kebisingan (bising), getaran/vibrasi, suhu lingkungan terlalu panas atau terlalu dingin (ekstrem), serta radiasi.',
        ],
      },
      {
        heading: 'Bahaya Ergonomis vs Kimiawi/Biologi/Lab',
        points: [
          'Bahaya ergonomis diakibatkan gerakan berulang secara terus-menerus atau posisi tubuh menetap (statis) yang salah sehingga memicu pegal linu, nyeri sendi, hingga sakit pinggang.',
          'Di samping itu terdapat bahaya kimiawi (uap/bahan kimia), biologi (bakteri/jamur/virus), dan bahaya laboratorium spesifik.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Ruang Analisis Kerugian Heinrich & Darurat Kategori I',
    location: 'Balai Audit Kerugian Tersembunyi ILO & Klasifikasi Darurat',
    summary:
      'Identifikasi butir yang bukan bagian kerugian tersembunyi menurut Heinrich (1959) dalam ILO (1989:11) dan kenali ciri keadaan darurat Kategori I.',
    xpReward: 190,
    badgeTitle: 'Auditor Kerugian & Darurat Kategori I',
    badgeSubtitle: 'Cermat membedah kerugian tersembunyi Heinrich/ILO dan darurat Kategori I',
    studyVisual: {
      imageUrl: K3LH_COMP_MATERI_IMAGE,
      alt: 'Diagram analisis kerugian tersembunyi Heinrich dan ciri darurat Kategori I',
      caption:
        'Heinrich/ILO menyoroti hilangnya waktu kerja, kerusakan alat, bahan tercemar, & kerugian produksi; Darurat Kategori I berskala kecil, satu sumber, kerusakan terbatas.',
    },
    diagramKey: 'K3COMP_HEINRICH_CAT1',
    studyNotes: [
      {
        heading: 'Kerugian Tersembunyi Kecelakaan Kerja (Heinrich 1959 / ILO 1989:11)',
        points: [
          'Meliputi: (1) hilangnya waktu karyawan yang luka, penolong, dan pimpinan; (2) rusaknya mesin, perkakas, dan peralatan; (3) kerusakan akibat tercemarnya bahan baku; (4) kerugian insidental karena terganggunya produksi, gagal memenuhi pesanan tepat waktu, kehilangan bonus, atau denda.',
          'Sedangkan keluhan, rasa sedih, dan kecacatan fisik merupakan dampak manusiawi langsung pada korban, bukan kategori kerugian tersembunyi operasional dalam daftar tersebut.',
        ],
      },
      {
        heading: 'Ciri Keadaan Darurat Kategori I',
        points: [
          'Kategori I adalah keadaan darurat yang berpotensi mengancam nyawa manusia dan hilangnya aset akibat kecelakaan kerja, namun berskala kecil, ditimbulkan oleh satu sumber saja, serta menimbulkan kerusakan korban dan benda yang terbatas.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Akhir Inspektur K3LH',
    location: 'Evaluasi Uji Kompetensi Bab 2 (10 Soal Komprehensif K3LH)',
    summary:
      'Tuntaskan 10 soal Uji Kompetensi Bab 2 mencakup Sasaran K3, Sanitasi, Prinsip Darurat, SOP & APD, 5R Ringkas/Rapi, Bahaya Fisik vs Ergonomis, Kerugian Heinrich, & Darurat Kategori I.',
    xpReward: 290,
    badgeTitle: 'Inspektur Utama K3LH Bab 2',
    badgeSubtitle: 'Lulus paripurna 10 tantangan Uji Kompetensi Keselamatan Kerja Bab 2',
    studyVisual: {
      imageUrl: K3LH_COMP_MATERI_IMAGE,
      alt: 'Peta ringkasan 10 butir Uji Kompetensi Bab 2 K3LH',
      caption:
        'Sepuluh tantangan akhir menguji penguasaan utuh atas standar keselamatan kerja, sanitasi, budaya 5R, ergonomi, kerugian kecelakaan, dan prosedur tanggap darurat.',
    },
    diagramKey: 'K3COMP_BOSS_EXAM',
    studyNotes: [
      {
        heading: 'Ringkasan 10 Pilar Uji Kompetensi Bab 2 (K3LH)',
        points: [
          '1. Sasaran K3 (operator selamat, alat aman, produksi lancar — bukan sekadar syarat UU) · 2. Sanitasi (budaya hidup bersih cegah kontak kotoran/limbah) · 3. Prinsip Darurat (penolong jangan jadi korban, cepat-mudah-efisien, cek napas & nadi, catat tindakan).',
          '4. Kerja Aman (APD, 5R usai kerja, ergonomis, patuh SOP) · 5. 5R Ringkas (jumlah barang fisik) & Rapi (letak mudah ditemukan) · 6. Bahaya Fisik (bising, vibrasi, suhu ekstrem, radiasi) vs Ergonomis (gerakan berulang/statis nyeri sendi-pinggang).',
          '7. Kerugian Tersembunyi Heinrich/ILO (hilang waktu, alat rusak, bahan tercemar, gangguan produksi/denda; bukan kesedihan/cacat) · 8. Darurat Kategori I (ancam nyawa & aset, skala kecil, satu sumber, kerusakan terbatas).',
        ],
      },
    ],
  },
];

export const K3LH_COMP_STAGE1_CHALLENGES: K3lhCompChallenge[] = [
  {
    id: 'k3c-s1-1',
    topicTag: 'Sasaran K3',
    scenario:
      'Seorang manajer bengkel PLG menjelaskan alasan perusahaan menerapkan standar K3 secara ketat di seluruh ruang komputer dan perakitan perangkat keras.',
    question:
      'Manakah yang BUKAN merupakan sasaran utama penerapan K3 menurut konsep keselamatan kerja (karena sasaran K3 berfokus pada perlindungan nyata)?',
    options: [
      {
        label: 'Menjadikan K3 sekadar formalitas memenuhi perintah peraturan/UU semata tanpa peduli kondisi lapangan',
        isCorrect: true,
        delta: { safetyReadiness: 8, emergencyReadiness: 5 },
        explanation:
          'Tepat! Sasaran K3 adalah menjamin keselamatan operator dan orang lain, menjamin peralatan aman dioperasikan, serta menjamin proses produksi aman dan lancar—bukan sekadar formalitas pemenuhan perintah UU semata.',
      },
      {
        label: 'Menjamin keselamatan operator maupun orang lain di sekitar tempat kerja',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -10 },
        explanation:
          'Kurang tepat. Menjamin keselamatan operator dan orang lain justru merupakan sasaran utama K3.',
      },
      {
        label: 'Menjamin peralatan aman dioperasikan dan proses produksi berjalan aman serta lancar',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -10 },
        explanation:
          'Salah. Keamanan penggunaan peralatan dan kelancaran proses produksi adalah sasaran inti K3.',
      },
    ],
  },
  {
    id: 'k3c-s1-2',
    topicTag: 'Konsep Sanitasi',
    scenario:
      'Petugas laboratorium mewajibkan budaya cuci tangan, pembuangan limbah baterai/tinta secara tertutup, dan pembersihan berkala agar siswa tidak bersentuhan dengan kotoran berbahaya.',
    question:
      'Perilaku disengaja dalam pembudayaan hidup bersih guna mencegah kontak langsung manusia dengan kotoran dan bahan buangan berbahaya demi menjaga kesehatan disebut...',
    options: [
      {
        label: 'Sanitasi',
        isCorrect: true,
        delta: { safetyReadiness: 8, emergencyReadiness: 5 },
        explanation:
          'Benar! Sanitasi adalah perilaku disengaja untuk membudayakan hidup bersih demi mencegah kontak langsung dengan kotoran dan bahan buangan berbahaya.',
      },
      {
        label: 'Vibrasi Ergonomis',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -10 },
        explanation:
          'Keliru. Vibrasi termasuk bahaya fisik, bukan perilaku pembudayaan hidup bersih.',
      },
      {
        label: 'Kerugian Tersembunyi',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -10 },
        explanation:
          'Salah. Kerugian tersembunyi merujuk pada dampak operasional akibat kecelakaan kerja.',
      },
    ],
  },
  {
    id: 'k3c-s1-3',
    topicTag: 'Prinsip Dasar Keadaan Darurat',
    scenario:
      'Di ruang server terjadi percikan listrik dan seorang teknisi pingsan di dekat kabel terkelupas. Tim penolong segera tiba di lokasi.',
    question:
      'Berdasarkan 4 prinsip dasar menangani keadaan darurat, langkah pertama dan sikap paling tepat yang harus dipastikan tim penolong adalah...',
    options: [
      {
        label: 'Memastikan penolong tidak menjadi korban berikutnya, menolong dengan cepat-mudah-efisien, cek napas/denyut jantung, dan mencatat pertolongan',
        isCorrect: true,
        delta: { safetyReadiness: 9, emergencyReadiness: 6 },
        explanation:
          'Sempurna! Keempat prinsip dasar darurat menuntut keselamatan penolong terlebih dahulu, metode cepat/mudah/efisien, pemeriksaan pernapasan & denyut jantung korban, serta pencatatan tindakan pertolongan.',
      },
      {
        label: 'Langsung menyentuh kabel beraliran listrik tanpa memutus sumber daya agar terlihat berani',
        isCorrect: false,
        delta: { safetyReadiness: -7, emergencyReadiness: -12 },
        explanation:
          'Berbahaya! Tindakan itu melanggar prinsip pertama: penolong dilarang menjadi korban berikutnya.',
      },
      {
        label: 'Menunggu berjam-jam tanpa mengecek pernapasan maupun mencatat tindakan apa pun',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -12 },
        explanation:
          'Salah. Penanganan darurat harus cepat, memeriksa napas/nadi korban, dan mencatat usaha pertolongan.',
      },
    ],
  },
];

export const K3LH_COMP_STAGE2_CHALLENGES: K3lhCompChallenge[] = [
  {
    id: 'k3c-s2-1',
    topicTag: 'Cara Bekerja Aman & SOP',
    scenario:
      'Siswa kelas X PPLG bersiap melakukan perakitan jaringan dan pemeliharaan unit komputer di bengkel praktik.',
    question:
      'Manakah kombinasi yang mencerminkan cara bekerja aman dan penampilan kerja yang baik?',
    options: [
      {
        label: 'Memakai APD sesuai risiko, posisi badan ergonomis, disiplin mematuhi SOP, dan menerapkan 5R setelah selesai bekerja',
        isCorrect: true,
        delta: { safetyReadiness: 8, emergencyReadiness: 5 },
        explanation:
          'Tepat! Bekerja aman mensyaratkan penggunaan APD, ergonomi tubuh, kepatuhan penuh pada SOP, serta penerapan 5R terutama setelah pekerjaan selesai.',
      },
      {
        label: 'Melepas APD agar lebih leluasa dan melewati langkah SOP demi menghemat 2 menit',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -12 },
        explanation:
          'Keliru! Mengabaikan APD dan SOP memicu risiko kecelakaan kerja tinggi.',
      },
      {
        label: 'Membiarkan kabel dan obeng berserakan di meja setelah praktik selesai karena besok dipakai lagi',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -10 },
        explanation:
          'Salah. Budaya 5R justru harus diterapkan terutama setelah selesai bekerja.',
      },
    ],
  },
  {
    id: 'k3c-s2-2',
    topicTag: 'Budaya 5R: Ringkas',
    scenario:
      'Di rak gudang lab terdapat 25 kabel lama rusak, dus kosong menumpuk, dan hanya 10 unit keyboard yang benar-benar terpakai.',
    question:
      'Aktivitas memeriksa dan mengetahui jumlah barang fisik agar tidak terdapat barang berlebih atau tidak diperlukan di area kerja merupakan makna prinsip 5R yaitu...',
    options: [
      {
        label: 'Ringkas',
        isCorrect: true,
        delta: { safetyReadiness: 8, emergencyReadiness: 5 },
        explanation:
          'Benar! Ringkas berarti memastikan jumlah barang fisik sesuai kebutuhan sehingga tidak ada barang berlebih atau tak terpakai menumpuk.',
      },
      {
        label: 'Rapi',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -8 },
        explanation:
          'Belum tepat. Rapi berfokus pada cara meletakkan barang agar mudah ditemukan kembali saat diperlukan.',
      },
      {
        label: 'Resik',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -8 },
        explanation:
          'Salah. Resik berfokus pada kebersihan tempat dan peralatan kerja dari debu atau kotoran.',
      },
    ],
  },
  {
    id: 'k3c-s2-3',
    topicTag: 'Budaya 5R: Rapi',
    scenario:
      'Setelah memilah barang tak terpakai, teknisi memberi label kategori pada setiap laci perkakas (obeng, tang crimping, tester LAN) sehingga siapa pun dapat menemukannya dalam hitungan detik.',
    question:
      'Cara meletakkan barang secara teratur agar mudah ditemukan kembali saat diperlukan adalah penerapan prinsip 5R yaitu...',
    options: [
      {
        label: 'Rapi',
        isCorrect: true,
        delta: { safetyReadiness: 9, emergencyReadiness: 5 },
        explanation:
          'Akurat! Rapi menekankan penataan letak dan pelabelan barang supaya mudah dicari dan dikembalikan saat dibutuhkan.',
      },
      {
        label: 'Ringkas',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -8 },
        explanation:
          'Kurang tepat. Ringkas adalah menyortir/memastikan tidak ada barang berlebih, sedangkan cara meletakkan agar mudah ditemukan adalah Rapi.',
      },
      {
        label: 'Sanitasi',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -10 },
        explanation:
          'Salah. Sanitasi berkaitan dengan hidup bersih mencegah kontak kotoran berbahaya.',
      },
    ],
  },
];

export const K3LH_COMP_STAGE3_CHALLENGES: K3lhCompChallenge[] = [
  {
    id: 'k3c-s3-1',
    topicTag: 'Bahaya Fisik',
    scenario:
      'Ruang server produksi mengalami suara kipas pendingin sangat bising, getaran rak mesin (vibrasi), suhu ruangan terlalu dingin ekstrem, serta paparan radiasi layar tinggi.',
    question:
      'Keempat faktor risiko tersebut (bising, vibrasi, suhu ekstrem, dan radiasi) termasuk dalam jenis bahaya kerja...',
    options: [
      {
        label: 'Bahaya Fisik',
        isCorrect: true,
        delta: { safetyReadiness: 8, emergencyReadiness: 5 },
        explanation:
          'Tepat sekali! Bising, vibrasi/getaran, suhu lingkungan ekstrem, dan radiasi merupakan contoh utama bahaya fisik.',
      },
      {
        label: 'Bahaya Biologi',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -10 },
        explanation:
          'Salah. Bahaya biologi berasal dari organisme hidup seperti bakteri, virus, atau jamur.',
      },
      {
        label: 'Bahaya Kimiawi',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -10 },
        explanation:
          'Keliru. Bahaya kimiawi berasal dari zat kimia beracun, gas berbahaya, atau cairan korosif.',
      },
    ],
  },
  {
    id: 'k3c-s3-2',
    topicTag: 'Bahaya Ergonomis',
    scenario:
      'Seorang programmer bekerja mengetik dengan posisi duduk membungkuk menetap selama 5 jam tanpa peregangan dan melakukan gerakan pergelangan tangan berulang sehingga muncul pegal linu, nyeri sendi, serta sakit pinggang.',
    question:
      'Gangguan akibat gerakan berulang atau posisi kerja menetap yang salah tersebut termasuk kategori...',
    options: [
      {
        label: 'Bahaya Ergonomis',
        isCorrect: true,
        delta: { safetyReadiness: 9, emergencyReadiness: 5 },
        explanation:
          'Benar! Bahaya ergonomis dipicu postur kerja menetap tidak alami atau gerakan berulang yang mengakibatkan pegal linu, nyeri sendi, hingga sakit pinggang.',
      },
      {
        label: 'Bahaya Radiasi Fisik',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -10 },
        explanation:
          'Kurang tepat. Keluhan sendi dan pinggang akibat posisi menetap dan gerakan berulang adalah ciri bahaya ergonomis.',
      },
      {
        label: 'Bahaya Sanitasi Limbah',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -10 },
        explanation:
          'Salah. Sanitasi menyangkut kebersihan dari kotoran dan bahan buangan berbahaya.',
      },
    ],
  },
  {
    id: 'k3c-s3-3',
    topicTag: 'Pencegahan Fisik & Ergonomis',
    scenario:
      'Kepala lab ingin mengendalikan risiko bahaya fisik sekaligus bahaya ergonomis di ruang praktik siswa.',
    question:
      'Langkah pengendalian manakah yang paling tepat untuk kedua jenis bahaya tersebut?',
    options: [
      {
        label: 'Mengatur suhu & pencahayaan nyaman bebas silau/bising (fisik) serta menyesuaikan tinggi kursi/monitor & jeda peregangan (ergonomis)',
        isCorrect: true,
        delta: { safetyReadiness: 8, emergencyReadiness: 6 },
        explanation:
          'Akurat! Mengendalikan lingkungan fisik (suhu, kebisingan, radiasi) dikombinasikan dengan penyesuaian postur kursi-meja mengatasi bahaya fisik dan ergonomis sekaligus.',
      },
      {
        label: 'Menaikkan volume bising mesin dan memaksa duduk statis 6 jam tanpa jeda',
        isCorrect: false,
        delta: { safetyReadiness: -7, emergencyReadiness: -12 },
        explanation:
          'Keliru! Tindakan tersebut justru memperparah bahaya fisik dan bahaya ergonomis.',
      },
      {
        label: 'Hanya membersihkan meja tanpa memperhatikan kursi maupun suhu ruangan',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -8 },
        explanation:
          'Belum lengkap. Kebersihan meja tidak menyelesaikan persoalan postur ergonomis atau suhu/bising ruang.',
      },
    ],
  },
];

export const K3LH_COMP_STAGE4_CHALLENGES: K3lhCompChallenge[] = [
  {
    id: 'k3c-s4-1',
    topicTag: 'Kerugian Tersembunyi Heinrich / ILO',
    scenario:
      'Dalam audit dampak kecelakaan kerja merujuk Heinrich (1959) dalam ILO (1989:11), tim mencatat hilangnya waktu kerja korban/penolong/pimpinan, kerusakan perkakas, bahan baku tercemar, serta denda keterlambatan pesanan.',
    question:
      'Butir manakah yang TIDAK termasuk dalam daftar kerugian tersembunyi operasional menurut Heinrich (1959) dalam ILO (1989:11)?',
    options: [
      {
        label: 'Keluhan, rasa kesedihan, dan kecacatan (yang merupakan dampak manusiawi langsung korban)',
        isCorrect: true,
        delta: { safetyReadiness: 9, emergencyReadiness: 6 },
        explanation:
          'Tepat! Daftar kerugian tersembunyi Heinrich/ILO berfokus pada hilangnya waktu kerja, rusaknya mesin/perkakas, bahan baku tercemar, serta gangguan produksi/gagal pesanan/denda; sedangkan keluhan, kesedihan, dan cacat adalah dampak langsung manusiawi.',
      },
      {
        label: 'Hilangnya waktu karyawan yang luka, penolong, dan pimpinan serta rusaknya mesin/peralatan',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -10 },
        explanation:
          'Kurang tepat. Hilangnya waktu dan rusaknya peralatan justru termasuk kerugian tersembunyi versi Heinrich/ILO.',
      },
      {
        label: 'Kerusakan bahan baku tercemar dan kerugian insidental akibat gagal memenuhi pesanan tepat waktu',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -10 },
        explanation:
          'Salah. Bahan tercemar dan terganggunya pesanan termasuk kerugian tersembunyi operasional dalam daftar Heinrich/ILO.',
      },
    ],
  },
  {
    id: 'k3c-s4-2',
    topicTag: 'Keadaan Darurat Kategori I',
    scenario:
      'Sebuah adaptor proyektor di ruang lab mengalami korsleting lokal dari satu stopkontak. Api masih kecil dan kerusakan benda terbatas, namun tetap berpotensi mengancam keselamatan jika dibiarkan.',
    question:
      'Berdasarkan skala kecil, bersumber dari satu sumber, kerusakan terbatas, namun tetap berpotensi mengancam nyawa & aset, insiden ini tergolong...',
    options: [
      {
        label: 'Keadaan Darurat Kategori I',
        isCorrect: true,
        delta: { safetyReadiness: 8, emergencyReadiness: 6 },
        explanation:
          'Benar! Keadaan darurat Kategori I berciri berskala kecil, ditimbulkan satu sumber, kerusakan korban dan benda terbatas, namun tetap berpotensi mengancam nyawa manusia dan hilangnya aset.',
      },
      {
        label: 'Bencana Skala Nasional Kategori III',
        isCorrect: false,
        delta: { safetyReadiness: -5, emergencyReadiness: -10 },
        explanation:
          'Salah. Kategori III merupakan bencana besar yang melumpuhkan area luas dan memerlukan bantuan eksternal menyeluruh.',
      },
      {
        label: 'Aktivitas Sanitasi Rutin',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -12 },
        explanation:
          'Keliru. Korsleting listrik adalah insiden darurat, bukan kegiatan sanitasi.',
      },
    ],
  },
  {
    id: 'k3c-s4-3',
    topicTag: 'Respons Darurat Kategori I',
    scenario:
      'Saat insiden darurat Kategori I terjadi di area praktik komputer, petugas piket K3LH harus bertindak sigap sesuai prosedur.',
    question:
      'Tindakan manakah yang tepat dilakukan pada keadaan darurat Kategori I?',
    options: [
      {
        label: 'Tetap tenang, putus sumber gangguan (satu sumber), tangani cepat dengan alat tepat (mis. APAR/P3K), dan catat kejadian',
        isCorrect: true,
        delta: { safetyReadiness: 8, emergencyReadiness: 6 },
        explanation:
          'Tepat sekali! Penanganan Kategori I dapat dikendalikan cepat oleh tim internal yang terlatih dengan tetap menjaga keselamatan penolong.',
      },
      {
        label: 'Menyiram percikan listrik langsung dengan air keran dalam kondisi menyala',
        isCorrect: false,
        delta: { safetyReadiness: -7, emergencyReadiness: -12 },
        explanation:
          'Berbahaya! Air menghantarkan listrik dan dapat mencelakai penolong.',
      },
      {
        label: 'Panik berlarian sambil berteriak tanpa memutus aliran daya maupun melapor',
        isCorrect: false,
        delta: { safetyReadiness: -6, emergencyReadiness: -10 },
        explanation:
          'Salah. Kepanikan justru memperbesar risiko cedera beruntun.',
      },
    ],
  },
];

export const K3LH_COMP_BOSS_CHALLENGES: K3lhCompBossChallenge[] = [
  {
    id: 'k3c-boss-1',
    examNumber: 1,
    topicTag: 'Soal 1 · Sasaran K3',
    scenario:
      'Sebuah sekolah kejuruan merumuskan tujuan utama penerapan Kesehatan dan Keselamatan Kerja (K3) di laboratorium komputer dan bengkel PLG.',
    question:
      'Pernyataan manakah yang tepat mengenai sasaran penerapan K3 di usaha/industri/laboratorium?',
    options: [
      {
        label: 'Menjamin keselamatan operator & orang lain, menjamin peralatan aman dioperasikan, serta menjamin proses produksi aman dan lancar',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Tepat! Sasaran K3 mencakup keselamatan manusia, keamanan alat, dan kelancaran produksi yang aman—bukan sekadar formalitas memenuhi perintah UU.',
      },
      {
        label: 'Hanya memenuhi syarat administratif perintah peraturan UU tanpa menguji keamanan peralatan',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Pemenuhan peraturan bukan satu-satunya alasan formal; esensi K3 adalah melindungi operator, alat, dan proses kerja.',
      },
      {
        label: 'Mengganti seluruh kegiatan praktik siswa dengan teori agar alat tidak pernah menyala',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Keliru. K3 memastikan praktik dan produksi tetap berjalan lancar dan aman.',
      },
    ],
  },
  {
    id: 'k3c-boss-2',
    examNumber: 2,
    topicTag: 'Soal 2 · Sanitasi',
    scenario:
      'Siswa dilatih menjaga area kerja bebas dari kotoran, sisa makanan, serta bahan buangan berbahaya agar kesehatan tubuh terjaga.',
    question:
      'Perilaku disengaja membudayakan hidup bersih guna mencegah kontak langsung manusia dengan kotoran dan bahan buangan berbahaya disebut...',
    options: [
      {
        label: 'Sanitasi',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Benar! Sanitasi merupakan perilaku disengaja untuk membudayakan hidup bersih mencegah kontak langsung dengan kotoran/limbah berbahaya.',
      },
      {
        label: 'Ergonomi Statis',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Ergonomi berkaitan dengan kesesuaian postur tubuh dan alat kerja.',
      },
      {
        label: 'Vibrasi Fisik',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Vibrasi adalah getaran mekanis yang tergolong bahaya fisik.',
      },
    ],
  },
  {
    id: 'k3c-boss-3',
    examNumber: 3,
    topicTag: 'Soal 3 · Prinsip Keadaan Darurat',
    scenario:
      'Seorang rekan kerja terjatuh lemas saat terjadi kebocoran arus listrik di ruang perakitan perangkat keras.',
    question:
      'Manakah prinsip dasar menangani keadaan darurat yang wajib ditaati penolong?',
    options: [
      {
        label: 'Memastikan penolong tidak menjadi korban berikutnya, memakai metode cepat/mudah/efisien, memeriksa napas & denyut jantung, dan mencatat usaha pertolongan',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Sempurna! Keempat langkah tersebut adalah prinsip dasar penanganan keadaan darurat secara aman dan bertanggung jawab.',
      },
      {
        label: 'Langsung memeluk korban meski aliran listrik masih menempel pada tubuhnya',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Berbahaya! Itu melanggar prinsip utama: pastikan penolong tidak ikut menjadi korban.',
      },
      {
        label: 'Mengabaikan pengecekan napas dan denyut jantung korban',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Memeriksa pernapasan dan denyut jantung korban adalah bagian penting pertolongan pertama.',
      },
    ],
  },
  {
    id: 'k3c-boss-4',
    examNumber: 4,
    topicTag: 'Soal 4 · Cara Bekerja Aman & SOP',
    scenario:
      'Di bengkel teknologi, siswa diminta menunjukkan sikap dan penampilan kerja yang baik selama dan sesudah praktik.',
    question:
      'Sikap kerja manakah yang mencerminkan cara bekerja aman dan penampilan kerja baik?',
    options: [
      {
        label: 'Menggunakan APD, memosisikan badan secara ergonomis, disiplin mematuhi SOP, dan menerapkan 5R setelah selesai bekerja',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Tepat! APD, postur ergonomis, kepatuhan penuh SOP, dan 5R usai bekerja menjamin keselamatan kerja.',
      },
      {
        label: 'Mengabaikan SOP setiap kali merasa sudah terbiasa dengan tugas rutin',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah! Kecerobohan dan pelanggaran SOP adalah penyebab utama kecelakaan kerja.',
      },
      {
        label: 'Bekerja tanpa APD dengan posisi membungkuk terus-menerus',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Keliru. Hal tersebut membahayakan keselamatan fisik sekaligus ergonomi.',
      },
    ],
  },
  {
    id: 'k3c-boss-5',
    examNumber: 5,
    topicTag: 'Soal 5 · 5R (Ringkas)',
    scenario:
      'Tim piket lab mengaudit seluruh peralatan dan bahan praktik agar tidak ada komponen rusak atau barang tak terpakai yang memenuhi meja.',
    question:
      'Prinsip 5R yang berarti mengetahui jumlah barang fisik agar tidak ada barang berlebih atau tidak diperlukan disebut...',
    options: [
      {
        label: 'Ringkas',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Benar! Ringkas memastikan barang fisik yang ada di area kerja hanya yang diperlukan dan tidak berlebih.',
      },
      {
        label: 'Rapi',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Kurang tepat. Rapi berfokus pada tata letak penyimpanan agar barang mudah ditemukan.',
      },
      {
        label: 'Rawat',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Rawat berarti memelihara standar kondisi Ringkas, Rapi, dan Resik secara konsisten.',
      },
    ],
  },
  {
    id: 'k3c-boss-6',
    examNumber: 6,
    topicTag: 'Soal 6 · 5R (Rapi)',
    scenario:
      'Semua kabel LAN, obeng presisi, dan kartu memori disimpan dalam kotak berlabel sesuai jenisnya di rak laboratorium.',
    question:
      'Cara meletakkan barang agar mudah ditemukan kembali saat diperlukan merupakan penerapan prinsip...',
    options: [
      {
        label: 'Rapi',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Tepat! Rapi berarti menata barang dengan sistematis dan berlabel sehingga cepat ditemukan ketika dibutuhkan.',
      },
      {
        label: 'Ringkas',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Ringkas menyortir barang berlebih, sedangkan mengatur letak agar mudah ditemukan adalah Rapi.',
      },
      {
        label: 'Rajin',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Kurang tepat. Rajin adalah pembiasaan disiplin menjaga seluruh budaya 5R setiap hari.',
      },
    ],
  },
  {
    id: 'k3c-boss-7',
    examNumber: 7,
    topicTag: 'Soal 7 · Bahaya Fisik',
    scenario:
      'Inspektur K3LH mencatat tingkat kebisingan tinggi, getaran mesin (vibrasi), suhu ruangan ekstrem, dan radiasi gelombang pada suatu ruang kerja.',
    question:
      'Keempat faktor tersebut dikelompokkan sebagai...',
    options: [
      {
        label: 'Bahaya Fisik',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Benar! Bising, vibrasi, suhu ekstrem, dan radiasi termasuk dalam jenis bahaya fisik di tempat kerja.',
      },
      {
        label: 'Bahaya Ergonomis',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Bahaya ergonomis disebabkan postur menetap atau gerakan berulang.',
      },
      {
        label: 'Bahaya Biologi',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Bahaya biologi berasal dari mikroorganisme seperti bakteri, virus, atau jamur.',
      },
    ],
  },
  {
    id: 'k3c-boss-8',
    examNumber: 8,
    topicTag: 'Soal 8 · Bahaya Ergonomis',
    scenario:
      'Pekerja yang melakukan gerakan mengetik berulang atau duduk dengan posisi tubuh menetap berjam-jam mulai merasakan pegal linu, nyeri sendi, dan sakit pinggang.',
    question:
      'Jenis bahaya kerja yang memicu keluhan akibat gerakan berulang dan posisi menetap tersebut adalah...',
    options: [
      {
        label: 'Bahaya Ergonomis',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Tepat! Bahaya ergonomis muncul dari gerakan berulang maupun posisi kerja menetap yang kurang sesuai dengan anatomi tubuh.',
      },
      {
        label: 'Bahaya Kimiawi',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Bahaya kimiawi berasal dari paparan zat kimia berbahaya.',
      },
      {
        label: 'Bahaya Fisik Kebisingan',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Kebisingan mengganggu pendengaran, bukan keluhan postur sendi dan pinggang.',
      },
    ],
  },
  {
    id: 'k3c-boss-9',
    examNumber: 9,
    topicTag: 'Soal 9 · Kerugian Tersembunyi Heinrich / ILO',
    scenario:
      'Berdasarkan Heinrich (1959) dalam ILO (1989:11), kecelakaan kerja tidak hanya menimbulkan biaya medis langsung, tetapi juga berbagai kerugian tersembunyi operasional.',
    question:
      'Manakah butir berikut yang termasuk kerugian tersembunyi menurut Heinrich/ILO tersebut?',
    options: [
      {
        label: 'Hilangnya waktu korban/penolong/pimpinan, rusaknya mesin/peralatan, bahan baku tercemar, serta gangguan produksi & denda pesanan (bukan keluhan/kesedihan/cacat)',
        isCorrect: true,
        delta: { safetyReadiness: 3, emergencyReadiness: 2 },
        explanation:
          'Akurat! Heinrich/ILO mengklasifikasikan hilangnya waktu kerja, kerusakan perkakas, bahan baku tercemar, dan kerugian produksi/bonus/denda sebagai kerugian tersembunyi.',
      },
      {
        label: 'Keluhan, kesedihan emosional, dan kecacatan permanen saja',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Keluhan, kesedihan, dan cacat merupakan dampak manusiawi langsung, bukan daftar kerugian tersembunyi operasional Heinrich/ILO.',
      },
      {
        label: 'Hanya harga pembelian kotak P3K baru tanpa menghitung waktu kerja hilang',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Kurang tepat. Kerugian tersembunyi justru jauh lebih besar mencakup hilangnya waktu, mesin rusak, bahan tercemar, dan gangguan produksi.',
      },
    ],
  },
  {
    id: 'k3c-boss-10',
    examNumber: 10,
    topicTag: 'Soal 10 · Keadaan Darurat Kategori I',
    scenario:
      'Terjadi insiden darurat di ruang praktik yang berpotensi mengancam nyawa manusia dan hilangnya aset, namun berskala kecil, berasal dari satu sumber saja, dan kerusakannya terbatas.',
    question:
      'Insiden dengan ciri-ciri tersebut termasuk dalam klasifikasi...',
    options: [
      {
        label: 'Keadaan Darurat Kategori I',
        isCorrect: true,
        delta: { safetyReadiness: 4, emergencyReadiness: 3 },
        explanation:
          'Paripurna! Keadaan darurat Kategori I berskala kecil, ditimbulkan satu sumber, kerusakan korban & benda terbatas, namun tetap berpotensi mengancam nyawa dan aset.',
      },
      {
        label: 'Keadaan Darurat Kategori III (skala luas luar kendali internal)',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Kategori III adalah bencana berskala besar yang meluas dan melampaui kapasitas internal.',
      },
      {
        label: 'Kondisi kerja normal tanpa potensi ancaman',
        isCorrect: false,
        delta: { safetyReadiness: -4, emergencyReadiness: -7 },
        explanation:
          'Salah. Meskipun berskala kecil, Kategori I tetap berpotensi mengancam nyawa manusia dan hilangnya aset.',
      },
    ],
  },
];
