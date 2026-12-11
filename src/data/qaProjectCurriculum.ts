import { StageMeta } from '../types/game';

export const QA_PM_HERO_IMAGE = '/src/assets/images/qa_pm_hero_1796924410248.jpg';
export const QA_PM_MATERI_IMAGE = '/src/assets/images/materi_mutu_proyek_1796924409334.jpg';

export interface QualityConceptQuestion {
  id: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface StrategyScenario {
  id: string;
  focusArea: string;
  scenario: string;
  correctChoice: string;
  options: string[];
  explanation: string;
}

export interface WhiteboxCodeCase {
  id: string;
  aspect: string;
  codeSnippet: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface BlackboxTestCase {
  id: string;
  categoryTarget: string;
  endpointFeature: string;
  sampleInput: string;
  observedOutput: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface QaPmBossCase {
  id: string;
  scenario: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const QA_PM_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Mutu & Cacat Tersembunyi',
    location: 'Laboratorium Inspeksi Kualitas Produk PLG',
    summary:
      'Pahami sifat perangkat lunak & gim yang tidak berwujud (intangible), definisi kualitas IEEE serta Presman & Maxim, dan susun urutan pengujian berjenjang (Unit -> Integrasi -> Validasi -> Sistem).',
    xpReward: 140,
    badgeTitle: 'QA Detective',
    badgeSubtitle: 'Menguasai Konsep Mutu PLG (IEEE & Presman/Maxim) serta Pengujian Berjenjang',
    studyVisual: {
      imageUrl: QA_PM_MATERI_IMAGE,
      alt: 'Diagram produk perangkat lunak tidak berwujud, pengujian berjenjang, Whitebox vs Blackbox, dan segitiga Manajemen Proyek',
      caption: 'Karena PLG bersifat tidak kasat mata (intangible), cacat baru tampak saat dijalankan sehingga penjaminan mutu wajib dilakukan pada tiap tahap.',
    },
    diagramKey: 'QAPM_INTANGIBLE_QUALITY',
    studyNotes: [
      {
        heading: 'Sifat Produk PLG & Kualitas Perangkat Lunak',
        points: [
          'Perangkat lunak dan gim bersifat tidak kasat mata/tidak berwujud (intangible); cacat baru terlihat saat dijalankan sehingga deteksi dini selama proses pengembangan sangat krusial.',
          'Definisi kualitas menurut IEEE: tingkat ketercapaian pemenuhan kebutuhan yang ditentukan dan pemenuhan kebutuhan/harapan pengguna atau pelanggan.',
          'Definisi kualitas menurut Presman & Maxim: proses efektif yang menciptakan produk berguna dengan nilai terukur bagi produsen sekaligus pengguna.',
          'Penjaminan kualitas dilakukan pada setiap proses (bukan sekadar cek akhir) lewat pengujian berjenjang: Unit -> Integrasi -> Validasi -> Sistem.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Laboratorium Strategi & Tim Independen',
    location: 'Ruang Perencanaan Pengujian Formal Studio',
    summary:
      'Atur pengujian formal yang terjadwal dan disepakati pengembang-pelanggan, jaga independensi tim penguji bebas konflik kepentingan, serta pilih strategi menyeluruh atau bertahap (top-down / bottom-up).',
    xpReward: 150,
    badgeTitle: 'Test Strategist',
    badgeSubtitle: 'Menguasai Pengujian Formal, Tim Independen, serta Strategi Top-Down & Bottom-Up',
    studyVisual: {
      imageUrl: QA_PM_HERO_IMAGE,
      alt: 'Studio penjaminan mutu dengan tim penguji independen dan papan strategi pengujian',
      caption: 'Pengujian formal terjadwal yang disepakati pengembang dan pelanggan dijalankan oleh tim independen dengan strategi top-down atau bottom-up.',
    },
    diagramKey: 'QAPM_STRATEGY_TOP_BOTTOM',
    studyNotes: [
      {
        heading: 'Strategi Pengujian & Tim Independen',
        points: [
          'Pengujian harus formal, terencana, terjadwal, dan disepakati antara pihak pengembang serta pelanggan.',
          'Dilakukan oleh tim penguji independen agar objektif dan bebas dari konflik kepentingan.',
          'Strategi dapat menguji keseluruhan setelah selesai atau bertahap (unit -> modul -> sistem) dengan pendekatan Top-Down (atas ke bawah) maupun Bottom-Up (bawah ke atas).',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Ruang Bedah Kode (Whitebox Testing)',
    location: 'Stasiun Audit Logika & Struktur Internal Kode',
    summary:
      'Uji struktur logika internal kode program: jalur independen minimal sekali jalan, percabangan kondisional true/false, batas perulangan (boundary), dan validitas struktur data internal.',
    xpReward: 160,
    badgeTitle: 'Whitebox Analyst',
    badgeSubtitle: 'Menguasai Audit Jalur Independen, Percabangan True/False, Boundary Loop, & Struktur Data',
    studyVisual: {
      imageUrl: QA_PM_MATERI_IMAGE,
      alt: 'Skema Whitebox Testing menguji jalur logika internal, percabangan, dan perulangan kode',
      caption: 'Whitebox Testing memeriksa isi logika program: jalur independen, cabang true & false, boundary loop, serta struktur data internal.',
    },
    diagramKey: 'QAPM_WHITEBOX',
    studyNotes: [
      {
        heading: 'Teknik Pengujian Whitebox Testing',
        points: [
          'Jalur Independen: menjamin seluruh jalur bebas pada modul dieksekusi minimal satu kali.',
          'Keputusan Logika/Kondisional: menguji seluruh cabang logika untuk kondisi true dan false.',
          'Perulangan (Loop) & Batas (Boundary): menguji iterasi pada batas minimum, normal, dan batas maksimum.',
          'Struktur Data Internal: memastikan struktur data internal (array, variabel, record) valid selama eksekusi.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Kotak Hitam Fungsional (Blackbox Testing)',
    location: 'Terminal Uji Fungsional & Domain Masukan',
    summary:
      'Jalankan Blackbox Testing setelah Whitebox dengan input benar dan salah untuk mendeteksi fungsi hilang/salah, cacat antarmuka, akses basis data eksternal, kinerja, serta inisialisasi/terminasi.',
    xpReward: 160,
    badgeTitle: 'Blackbox Tester',
    badgeSubtitle: 'Menguasai Pengujian Fungsional & 5 Kategori Kesalahan Blackbox Testing',
    studyVisual: {
      imageUrl: QA_PM_HERO_IMAGE,
      alt: 'Terminal Blackbox Testing menguji input valid dan tidak valid terhadap output fungsional',
      caption: 'Blackbox Testing melengkapi Whitebox dengan menguji perilaku fungsional dari sisi masukan benar maupun salah.',
    },
    diagramKey: 'QAPM_BLACKBOX',
    studyNotes: [
      {
        heading: 'Teknik Pengujian Blackbox Testing',
        points: [
          'Merupakan komplemen setelah Whitebox Testing yang berfokus pada kebutuhan fungsional & domain informasi menggunakan masukan benar dan salah.',
          'Menemukan 5 kelompok kesalahan: (1) fungsi tidak benar atau hilang, (2) kesalahan antarmuka (interface), (3) kesalahan struktur data/akses basis data eksternal, (4) kesalahan perilaku atau kinerja, serta (5) kesalahan inisialisasi dan terminasi.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Ruang Kendali Proyek PLG (Boss Stage)',
    location: 'Pusat Komando Manajer Proyek & Rilis Sempurna',
    summary:
      'Kuasai konsep Proyek & Manajemen Proyek (PMI/PMBOK): sifat sementara & unik, faktor pembeda antarproyek, pengelolaan sumber daya/pemangku kepentingan/risiko, serta evaluasi terpadu mutu rilis PLG.',
    xpReward: 200,
    badgeTitle: 'Project Commander',
    badgeSubtitle: 'Menuntaskan Seluruh Misi Budaya Mutu & Manajemen Proyek PLG',
    studyVisual: {
      imageUrl: QA_PM_MATERI_IMAGE,
      alt: 'Diagram segitiga Manajemen Proyek PMI: sumber daya, pemangku kepentingan, dan risiko',
      caption: 'Proyek bersifat sementara dengan hasil unik; Manajemen Proyek menerapkan pengetahuan, keterampilan, alat, dan teknik untuk memenuhi persyaratan.',
    },
    diagramKey: 'QAPM_PMI_PROJECT',
    studyNotes: [
      {
        heading: 'Pengantar Manajemen Proyek PLG (PMI / PMBOK)',
        points: [
          'Proyek (PMI): usaha sementara (memiliki awal dan akhir yang pasti; berakhir saat tujuan tercapai atau dihentikan klien) untuk menciptakan produk, layanan, atau hasil unik (berwujud maupun tidak berwujud).',
          'Setiap proyek unik karena perbedaan permasalahan, lokasi, suasana, kebutuhan, desain, pemangku kepentingan, dan tim pelaksana.',
          'Manajemen Proyek: aplikasi pengetahuan, keterampilan, alat, dan teknik pada aktivitas proyek untuk memenuhi persyaratan proyek serta mengelola sumber daya, pemangku kepentingan, dan risiko kegagalan.',
        ],
      },
    ],
  },
];

export const LAYERED_TESTING_ORDER = ['Unit', 'Integrasi', 'Validasi', 'Sistem'];

export const QUALITY_CONCEPT_QUESTIONS: QualityConceptQuestion[] = [
  {
    id: 'qc1',
    prompt:
      'Mengapa cacat atau bug pada perangkat lunak dan gim sering baru terlihat saat aplikasi dijalankan, sehingga deteksi dini di setiap proses menjadi sangat penting?',
    options: [
      {
        label:
          'Karena produk perangkat lunak & gim bersifat tidak kasat mata / tidak berwujud (intangible), sehingga cacat tidak tampak secara fisik sebelum dieksekusi',
        isCorrect: true,
        explanation:
          'Benar! Sifat intangible membuat kesalahan kode atau logika baru terlihat saat program dijalankan, sehingga penjaminan mutu harus dilakukan sejak awal di setiap tahap.',
      },
      {
        label:
          'Karena perangkat lunak adalah barang fisik keras yang bisa langsung dilihat retaknya hanya dari kemasan luar',
        isCorrect: false,
        explanation:
          'Keliru. Perangkat lunak dan gim tidak berwujud fisik (intangible), berbeda dari produk manufaktur fisik.',
      },
    ],
  },
  {
    id: 'qc2',
    prompt:
      'Bagaimana perbedaan penekanan definisi kualitas perangkat lunak menurut IEEE dengan definisi Presman & Maxim?',
    options: [
      {
        label:
          'IEEE menekankan ketercapaian pemenuhan kebutuhan yang ditentukan dan kebutuhan pengguna/pelanggan; Presman & Maxim menekankan proses efektif yang menciptakan produk berguna bernilai terukur bagi produsen dan pengguna',
        isCorrect: true,
        explanation:
          'Tepat! Keduanya saling melengkapi: pemenuhan spesifikasi & kebutuhan pengguna (IEEE) serta proses efektif yang menghasilkan nilai terukur bagi produsen dan pengguna (Presman & Maxim).',
      },
      {
        label:
          'IEEE menyatakan kualitas cukup dicek di hari rilis tanpa spesifikasi, sedangkan Presman & Maxim melarang pengujian sebelum produk dijual',
        isCorrect: false,
        explanation:
          'Salah. Penjaminan kualitas justru dilakukan pada setiap proses pengembangan, bukan sekadar cek hasil akhir.',
      },
    ],
  },
];

export const STRATEGY_SCENARIOS: StrategyScenario[] = [
  {
    id: 'ss1',
    focusArea: 'Perencanaan & Jadwal Pengujian Formal',
    scenario:
      'Klien meminta aplikasi inventaris dirilis minggu depan, padahal jadwal pengujian belum disetujui klien maupun pengembang dan tim ingin menguji seadanya saja.',
    correctChoice:
      'Susun pengujian formal yang terencana, terjadwal jelas, dan disepakati oleh pengembang maupun pelanggan',
    options: [
      'Susun pengujian formal yang terencana, terjadwal jelas, dan disepakati oleh pengembang maupun pelanggan',
      'Lakukan pengujian mendadak tanpa jadwal dan tanpa persetujuan pelanggan agar lebih cepat',
      'Lewati seluruh pengujian karena aplikasi sudah berhasil dikompilasi tanpa error sintaks',
    ],
    explanation:
      'Benar! Pengujian perangkat lunak harus berjalan formal, terencana, terjadwal, dan disepakati oleh pengembang maupun pelanggan.',
  },
  {
    id: 'ss2',
    focusArea: 'Independensi Tim Penguji',
    scenario:
      'Manajer menyuruh programmer utama menguji dan meloloskan sendiri seluruh modul buatannya agar laporan bug terlihat nol sebelum demo.',
    correctChoice:
      'Tugaskan tim penguji independen agar proses audit objektif dan bebas dari konflik kepentingan',
    options: [
      'Tugaskan tim penguji independen agar proses audit objektif dan bebas dari konflik kepentingan',
      'Biarkan pembuat kode menilai sendiri modulnya agar tidak ada bug yang tercatat di laporan',
      'Serahkan pengujian kode internal kepada bagian kebersihan kantor',
    ],
    explanation:
      'Tepat! Tim penguji independen menjaga objektivitas karena terbebas dari konflik kepentingan pembuat kode.',
  },
  {
    id: 'ss3',
    focusArea: 'Strategi Top-Down vs Bottom-Up',
    scenario:
      'Tim ingin menguji sistem secara bertahap dari unit dan modul terendah lalu naik menggabungkannya hingga menjadi sistem utuh, alih-alih mengetes dari modul antarmuka puncak terlebih dahulu.',
    correctChoice:
      'Gunakan strategi pengujian bertahap dengan pendekatan Bottom-Up (bawah ke atas)',
    options: [
      'Gunakan strategi pengujian bertahap dengan pendekatan Bottom-Up (bawah ke atas)',
      'Gunakan pendekatan Top-Down karena selalu dimulai dari tombol keluar terlebih dahulu',
      'Tunggu seluruh proyek selesai 100% tanpa menguji unit maupun modul apa pun',
    ],
    explanation:
      'Sempurna! Pengujian bertahap dari unit/modul dasar ke sistem adalah pendekatan Bottom-Up, sedangkan dari modul induk ke sub-modul adalah Top-Down.',
  },
];

export const WHITEBOX_CASES: WhiteboxCodeCase[] = [
  {
    id: 'wb1',
    aspect: 'Keputusan Logika / Kondisional (True & False)',
    codeSnippet: `if (skor >= 75 && nyawa > 0) {\n  status = "LULUS_POS";\n} else {\n  status = "ULANG_POS";\n}`,
    question:
      'Agar cakupan Whitebox Testing pada keputusan kondisional terpenuhi, kombinasi uji manakah yang wajib dijalankan?',
    options: [
      {
        label:
          'Uji kondisi true (misal skor=80, nyawa=2 -> LULUS_POS) dan kondisi false (misal skor=60, nyawa=2 atau skor=80, nyawa=0 -> ULANG_POS)',
        isCorrect: true,
        explanation:
          'Benar! Whitebox Testing menguji keputusan logika/kondisional pada cabang true maupun false serta jalur independennya minimal satu kali jalan.',
      },
      {
        label:
          'Cukup uji satu kali saat skor=90 dan nyawa=3 saja karena cabang else pasti ikut benar',
        isCorrect: false,
        explanation:
          'Keliru. Jika cabang false tidak pernah diuji, kesalahan pada blok else atau operator logika tidak akan terdeteksi.',
      },
    ],
  },
  {
    id: 'wb2',
    aspect: 'Perulangan (Loop Boundary) & Struktur Data Internal',
    codeSnippet: `int[] slot = new int[5]; // indeks 0..4\nfor (int i = 0; i <= 5; i++) {\n  slot[i] = i * 10;\n}`,
    question:
      'Saat menguji batas perulangan (boundary) dan validitas struktur data internal pada kode di atas, cacat apa yang ditemukan Whitebox Testing?',
    options: [
      {
        label:
          'Kondisi i <= 5 melewati batas indeks array slot[0..4] (off-by-one pada boundary loop), menyebabkan akses indeks ke-5 tidak valid pada struktur data internal',
        isCorrect: true,
        explanation:
          'Sempurna! Pengujian batas perulangan (boundary) dan struktur data internal langsung menangkap i <= 5 yang seharusnya i < 5.',
      },
      {
        label:
          'Warna tombol pada halaman login kurang cerah dan ikon menu berada di sebelah kiri',
        isCorrect: false,
        explanation:
          'Salah. Tampilan antarmuka diuji pada level fungsional/Blackbox, bukan kesalahan boundary loop & struktur data internal kode di atas.',
      },
    ],
  },
];

export const BLACKBOX_CASES: BlackboxTestCase[] = [
  {
    id: 'bb1',
    categoryTarget: 'Deteksi Fungsi Salah / Hilang & Akses Basis Data Eksternal',
    endpointFeature: 'Form Simpan Data Anggota Perpustakaan',
    sampleInput: 'Input benar: Nama="Raka", ID="ANG-09" -> Klik Simpan',
    observedOutput: 'Pesan muncul "Tersimpan", namun saat tabel database eksternal dibuka data tidak masuk.',
    options: [
      {
        label:
          'Kesalahan struktur data atau akses basis data eksternal (dan fungsi simpan tidak berjalan benar); perlu dicek dengan Blackbox Testing',
        isCorrect: true,
        explanation:
          'Benar! Blackbox Testing menguji input benar/salah terhadap fungsi dan menemukan kesalahan akses basis data eksternal maupun fungsi yang hilang/salah.',
      },
      {
        label:
          'Pengujian Whitebox saja sudah cukup sehingga kegagalan penyimpanan ke database eksternal bisa diabaikan',
        isCorrect: false,
        explanation:
          'Keliru. Blackbox Testing adalah komplemen wajib setelah Whitebox untuk menangkap kesalahan fungsi dan akses basis data eksternal.',
      },
    ],
  },
  {
    id: 'bb2',
    categoryTarget: 'Kesalahan Antarmuka, Kinerja, serta Inisialisasi & Terminasi',
    endpointFeature: 'Modul Mulai Gim & Keluar Sesi (Start / Exit)',
    sampleInput: 'Input salah: tekan Mulai sebelum nama diisi, lalu klik Keluar saat audio masih berjalan',
    observedOutput: 'Tombol Mulai terpotong di layar (interface), frame rate anjlok (kinerja), dan skor awal tidak di-reset saat mulai ulang (inisialisasi/terminasi).',
    options: [
      {
        label:
          'Ketiga temuan mencakup kesalahan antarmuka, kesalahan perilaku/kinerja, serta kesalahan inisialisasi dan terminasi dalam cakupan Blackbox Testing',
        isCorrect: true,
        explanation:
          'Tepat! Kelima kategori bug Blackbox (fungsi hilang/salah, antarmuka, basis data eksternal, perilaku/kinerja, dan inisialisasi/terminasi) berhasil teridentifikasi.',
      },
      {
        label:
          'Masukan salah tidak perlu diuji karena pengguna dianggap selalu mengetik data yang valid',
        isCorrect: false,
        explanation:
          'Salah. Blackbox Testing secara khusus menguji domain informasi dengan masukan benar DAN masukan salah.',
      },
    ],
  },
];

export const QA_PM_BOSS_CASES: QaPmBossCase[] = [
  {
    id: 'qpb1',
    scenario:
      'Studio PLG menerima kontrak pembuatan gim edukasi sejarah dengan tenggat waktu 4 bulan dari dinas pendidikan. Setelah tujuan tercapai atau jika klien memutuskan menghentikan kontrak lebih awal, kontrak berakhir.',
    question: 'Menurut PMI (PMBOK), mengapa aktivitas studio tersebut dikategorikan sebagai sebuah Proyek?',
    options: [
      {
        label:
          'Karena merupakan usaha sementara (punya awal dan akhir pasti; berakhir saat tujuan tercapai atau dihentikan klien) untuk menciptakan produk/hasil unik (tangible maupun intangible)',
        isCorrect: true,
        explanation:
          'Benar! Sesuai definisi PMI, proyek bersifat sementara dan menghasilkan produk, layanan, atau hasil yang unik (berwujud maupun tidak berwujud).',
      },
      {
        label:
          'Karena merupakan rutinitas operasional harian yang berjalan selamanya tanpa awal maupun akhir dan menghasilkan produk identik terus-menerus',
        isCorrect: false,
        explanation:
          'Keliru. Pekerjaan berulang tanpa batas akhir dan tanpa keunikan adalah operasi rutin, bukan proyek.',
      },
    ],
  },
  {
    id: 'qpb2',
    scenario:
      'Dua studio sama-sama membuat aplikasi kasir, namun proyek kedua memiliki lokasi cabang berbeda, suasana kerja baru, kebutuhan fitur pajak lokal, desain UI baru, tim baru, dan pemangku kepentingan berbeda.',
    question: 'Kesimpulan manajemen proyek yang tepat mengenai kedua proyek tersebut adalah...',
    options: [
      {
        label:
          'Setiap proyek bersifat unik karena perbedaan permasalahan, lokasi, suasana, kebutuhan, desain, pemangku kepentingan, dan tim pelaksana',
        isCorrect: true,
        explanation:
          'Tepat! Meskipun temanya mirip, perbedaan permasalahan, lokasi, suasana, kebutuhan, desain, stakeholder, dan tim membuat setiap proyek unik.',
      },
      {
        label:
          'Kedua proyek identik 100% sehingga kebutuhan stakeholder dan risiko proyek kedua tidak perlu dianalisis ulang',
        isCorrect: false,
        explanation:
          'Salah. Mengabaikan keunikan kebutuhan, stakeholder, dan lokasi berisiko besar menyebabkan kegagalan proyek.',
      },
    ],
  },
  {
    id: 'qpb3',
    scenario:
      'Manajer Proyek PLG harus menyelaraskan jadwal tim pengembang, ekspektasi klien, anggaran perangkat keras, serta risiko cacat perangkat lunak menjelang rilis.',
    question: 'Bagaimana peran Manajemen Proyek dan Budaya Mutu agar rilis berjalan sempurna?',
    options: [
      {
        label:
          'Mengaplikasikan pengetahuan, keterampilan, alat, & teknik untuk mengelola sumber daya, pemangku kepentingan, dan risiko kegagalan sambil menjalankan penjaminan mutu berjenjang (Whitebox + Blackbox)',
        isCorrect: true,
        explanation:
          'Sempurna! Manajemen proyek yang terampil memadukan pengelolaan sumber daya, stakeholder, dan risiko dengan budaya mutu berkelanjutan.',
      },
      {
        label:
          'Menghapus pengujian Unit/Integrasi/Whitebox/Blackbox agar anggaran hanya dipakai untuk promosi',
        isCorrect: false,
        explanation:
          'Keliru. Tanpa penjaminan mutu sejak awal dan pengelolaan risiko, rilis PLG berpotensi gagal memenuhi kebutuhan pengguna.',
      },
    ],
  },
];
