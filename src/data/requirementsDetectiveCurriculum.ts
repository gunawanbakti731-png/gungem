import { StageMeta } from '../types/game';

export const REQ_DET_HERO_IMAGE = '/src/assets/images/detektif_kebutuhan_hero_1796926095202.jpg';
export const REQ_DET_MATERI_IMAGE = '/src/assets/images/materi_rekayasa_kebutuhan_1796926094513.jpg';

export interface ReqClarityMeters {
  clarity: number;
  alignment: number;
}

export interface FoundationScenario {
  id: string;
  title: string;
  situation: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: ReqClarityMeters;
    explanation: string;
  }[];
}

export interface OutputDiscoveryCard {
  id: string;
  stakeholder: string;
  neededOutput: string;
  derivedRequirement: string;
  isValidOutputStart: boolean;
  explanation: string;
}

export interface AudienceRequirementItem {
  id: string;
  statement: string;
  type: 'USER' | 'SYSTEM';
  explanation: string;
}

export interface ShapeRequirementItem {
  id: string;
  statement: string;
  type: 'FUNCTIONAL' | 'NON_FUNCTIONAL';
  constraintTag?: string;
  explanation: string;
}

export interface EarlyStageCase {
  id: string;
  stageTag: 'Permulaan (Inception)' | 'Elisitasi (Elicitation)' | 'Elaborasi (Elaboration)';
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: ReqClarityMeters;
    explanation: string;
  }[];
}

export interface NegotiationConflictCase {
  id: string;
  conflictTitle: string;
  stakeholderA: string;
  stakeholderB: string;
  constraintNote: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: ReqClarityMeters;
    explanation: string;
  }[];
}

export interface SpecFormatOption {
  id: string;
  label: string;
  isValidSpecArtifact: boolean;
  explanation: string;
}

export interface ValidationBossCase {
  id: string;
  focusLabel: string;
  scenario: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: ReqClarityMeters;
    explanation: string;
  }[];
}

export const REQ_DET_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Toko Komputer & Ruang Fondasi Kebutuhan',
    location: 'Kantor Investigasi Kebutuhan Awal & Output Pengguna',
    summary:
      'Pahami definisi kebutuhan (Young, 2004), hindari jebakan terburu-buru coding sebelum analisis kebutuhan, dan mulai rekayasa kebutuhan dari output informasi yang dibutuhkan pemangku kepentingan.',
    xpReward: 150,
    badgeTitle: 'Detektif Fondasi',
    badgeSubtitle: 'Menguasai Makna Kebutuhan (Young, 2004) & Prioritas Analisis Sebelum Coding',
    studyVisual: {
      imageUrl: REQ_DET_MATERI_IMAGE,
      alt: 'Diagram alur kebutuhan pengguna menuju spesifikasi sistem dan 6 tahap rekayasa kebutuhan',
      caption:
        'Seperti memilih spesifikasi komputer sesuai kebutuhan pembeli di toko, perangkat lunak wajib dimulai dari menggali kebutuhan sebelum merancang atau menulis kode.',
    },
    diagramKey: 'REQ_FOUNDATION',
    studyNotes: [
      {
        heading: 'Makna Kebutuhan (Young, 2004) & Bahaya Buru-Buru Coding',
        points: [
          'Kebutuhan menurut Young (2004): atribut yang diperlukan dalam suatu sistem, atau pernyataan yang mengidentifikasi kemampuan, karakteristik, maupun faktor kualitas suatu sistem agar bernilai dan berguna bagi pelanggan atau pengguna.',
          'Kebutuhan menjadi fondasi utama sebelum memasuki rancangan sistem, implementasi (coding), pengujian, dan operasional.',
          'Kesalahan umum pengembang adalah terlalu terburu-buru menulis kode tanpa mendalami kebutuhan, analisis masalah, dan manajemen. Kebutuhan yang jelas justru mempercepat dan mempermudah seluruh tahap berikutnya.',
        ],
      },
      {
        heading: 'Titik Awal Rekayasa Kebutuhan',
        points: [
          'Proses Rekayasa Kebutuhan dimulai dari keluaran (output informasi) apa yang dibutuhkan pengguna/pemangku kepentingan, lalu diturunkan untuk menemukan kebutuhan fungsional dan non-fungsional.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Pemilahan Kebutuhan',
    location: 'Lab Klasifikasi User vs System & Fungsional vs Non-Fungsional',
    summary:
      'Pisahkan Kebutuhan Pengguna (User Requirements / user story) vs Kebutuhan Sistem (System Requirements / acuan kontrak), serta bedakan Kebutuhan Fungsional vs Non-Fungsional.',
    xpReward: 160,
    badgeTitle: 'Kurator Kebutuhan',
    badgeSubtitle: 'Menguasai Jenis Kebutuhan Berdasarkan Peruntukan & Bentuknya',
    studyVisual: {
      imageUrl: REQ_DET_HERO_IMAGE,
      alt: 'Detektif kebutuhan memetakan User Story dan cetak biru System Requirements',
      caption:
        'User Requirements memakai bahasa sehari-hari untuk komunikasi pelanggan, sedangkan System Requirements terstruktur rinci hingga bisa menjadi acuan kontrak.',
    },
    diagramKey: 'REQ_TYPES',
    studyNotes: [
      {
        heading: 'Jenis Kebutuhan Berdasarkan Peruntukan',
        points: [
          'Kebutuhan Pengguna (User Requirements): pernyataan dalam bahasa sehari-hari yang mudah dipahami pengguna/pelanggan (dapat disertai diagram layanan & cara menjalankan). Sering dikenal sebagai user story dan menjadi sarana komunikasi dengan pelanggan.',
          'Kebutuhan Sistem (System Requirements): dokumen terstruktur yang merinci layanan, fungsi, dan pengoperasian sistem yang harus dilaksanakan secara spesifik serta dapat dijadikan acuan kontrak.',
        ],
      },
      {
        heading: 'Jenis Kebutuhan Berdasarkan Bentuk',
        points: [
          'Kebutuhan Fungsional (Functional Requirements): layanan atau fitur apa saja yang harus disediakan sistem, bagaimana sistem bereaksi terhadap masukan tertentu, dan perilaku sistem pada situasi tertentu.',
          'Kebutuhan Non-Fungsional (Non-Functional Requirements): batasan (constraints) terhadap layanan fungsional, meliputi kecepatan, waktu, keselamatan, keamanan, dan performa.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Ekspedisi Permulaan, Elisitasi & Elaborasi',
    location: 'Zona Wawancara Klien & Pemodelan Kebutuhan',
    summary:
      'Jalankan tahap 1–3 Rekayasa Kebutuhan: memahami masalah & tujuan awal (Permulaan/Inception), menggali ide & tujuan bisnis (Elisitasi), serta mengembangkan model dan berhenti tepat waktu (Elaborasi).',
    xpReward: 170,
    badgeTitle: 'Arsitek Elisitasi',
    badgeSubtitle: 'Menguasai Tahap Permulaan (Inception), Elisitasi (Elicitation), & Elaborasi (Elaboration)',
    studyVisual: {
      imageUrl: REQ_DET_MATERI_IMAGE,
      alt: 'Tahapan Permulaan, Elisitasi, dan Elaborasi dalam Rekayasa Kebutuhan',
      caption:
        'Dari Permulaan dan Elisitasi ide bisnis hingga pemodelan fungsi, perilaku, dan interaksi pada Elaborasi tanpa terjebak detail berlebihan.',
    },
    diagramKey: 'REQ_INCEPTION_ELAB',
    studyNotes: [
      {
        heading: 'Tahap 1–3 Rekayasa Kebutuhan',
        points: [
          '1. Permulaan (Inception): memahami masalah awal, alasan perangkat lunak dibuat, pemangku kepentingan yang terlibat, tenggat waktu, cara kerja, dan membangun komunikasi awal.',
          '2. Elisitasi (Elicitation): menggali dan mentransfer ide dari pemangku kepentingan ke tim perangkat lunak secara lancar serta memahami tujuan bisnis (persyaratan baru dapat terus bermunculan).',
          '3. Elaborasi (Elaboration): menyempurnakan dan mengembangkan model kebutuhan (fungsi, perilaku, informasi, dan interaksi pengguna) secara berulang—serta tahu kapan harus berhenti agar tidak terjebak detail yang tidak perlu.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Meja Perundingan & Dokumen Spesifikasi',
    location: 'Ruang Negosiasi Win-Win & Penyusunan Template Spesifikasi',
    summary:
      'Selesaikan konflik permintaan fitur berlebih lewat Negosiasi (prioritas, risiko, biaya, sumber daya tanpa ada pihak kalah), lalu dokumentasikan ke dalam Spesifikasi (grafis, matematis, skenario).',
    xpReward: 170,
    badgeTitle: 'Mediator Spesifikasi',
    badgeSubtitle: 'Menguasai Tahap Negosiasi (Negotiation) & Spesifikasi (Specification)',
    studyVisual: {
      imageUrl: REQ_DET_HERO_IMAGE,
      alt: 'Meja negosiasi pemangku kepentingan menuju dokumen spesifikasi terstruktur',
      caption:
        'Negosiasi menyeimbangkan prioritas, biaya, risiko, dan sumber daya secara win-win sebelum dikunci dalam dokumen Spesifikasi ber-template.',
    },
    diagramKey: 'REQ_NEGOTIATION_SPEC',
    studyNotes: [
      {
        heading: 'Tahap 4: Negosiasi & Tahap 5: Spesifikasi',
        points: [
          '4. Negosiasi (Negotiation): menyelaraskan permintaan berlebih atau bertentangan antar pemangku kepentingan tanpa ada yang merasa menang/kalah—mengurutkan prioritas, meninjau risiko, biaya, serta sumber daya (dapat menggabungkan, memodifikasi, atau menghapus kebutuhan).',
          '5. Spesifikasi (Specification): merumuskan dan mendokumentasikan kesepakatan kebutuhan ke dalam dokumen terstruktur berupa model grafis, model matematis, dan kumpulan skenario memakai template yang disepakati sebagai dasar tahap berikutnya.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Ruang Validasi & Sidang Akhir (Boss Stage)',
    location: 'Dewan Verifikasi Kualitas Spesifikasi Kebutuhan PLG',
    summary:
      'Periksa konsistensi, kejelasan, kelengkapan, standar, dan realisme dokumen pada tahap Validasi, lalu taklukkan sidang evaluasi akhir Detektif Kebutuhan PLG.',
    xpReward: 220,
    badgeTitle: 'Detektif Kebutuhan Agung',
    badgeSubtitle: 'Menguasai Validasi Spesifikasi & Seluruh 6 Tahap Rekayasa Kebutuhan',
    studyVisual: {
      imageUrl: REQ_DET_MATERI_IMAGE,
      alt: 'Skema Validasi akhir seluruh 6 tahap proses Rekayasa Kebutuhan',
      caption:
        'Validasi memastikan spesifikasi kebutuhan jelas, lengkap tanpa kelalaian, konsisten dengan model analisis, sesuai standar, dan realistis untuk dibangun.',
    },
    diagramKey: 'REQ_VALIDATION_FLOW',
    studyNotes: [
      {
        heading: 'Tahap 6: Validasi (Validation) & Ikhtisar 6 Tahap',
        points: [
          '6. Validasi (Validation): memeriksa kualitas dan konsistensi dokumen spesifikasi menggunakan model analisis, menguji kejelasan, kelengkapan tanpa kelalaian, kesesuaian standar, serta realisme kebutuhan—lalu memperbaiki kesalahan/ketidaksesuaian yang ditemukan.',
          'Urutan utuh 6 Tahap Rekayasa Kebutuhan: (1) Permulaan (Inception) → (2) Elisitasi (Elicitation) → (3) Elaborasi (Elaboration) → (4) Negosiasi (Negotiation) → (5) Spesifikasi (Specification) → (6) Validasi (Validation).',
        ],
      },
    ],
  },
];

export const FOUNDATION_SCENARIOS: FoundationScenario[] = [
  {
    id: 'fs1',
    title: 'Kasus Toko Komputer & Proyek Aplikasi Sekolah',
    situation:
      'Seorang penjual komputer langsung merakit laptop gaming paling mahal sebelum bertanya apakah pembeli hanya butuh mengetik dokumen kantor. Di studio PLG, programmer juga ingin langsung coding aplikasi sekolah hari ini tanpa analisis kebutuhan.',
    options: [
      {
        label:
          'Hentikan coding terburu-buru: gali dulu kebutuhan pelanggan/pengguna sebagai fondasi (kemampuan, karakteristik, kualitas bernilai bagi pengguna sesuai Young, 2004)',
        isCorrect: true,
        delta: { clarity: 10, alignment: 10 },
        explanation:
          'Benar! Menurut Young (2004), kebutuhan mengidentifikasi kemampuan, karakteristik, dan kualitas agar sistem bernilai bagi pengguna. Menggali kebutuhan sebelum coding mempercepat dan mempermudah tahap berikutnya.',
      },
      {
        label:
          'Langsung coding fitur acak dulu karena analisis kebutuhan hanya membuang waktu sebelum merancang',
        isCorrect: false,
        delta: { clarity: -15, alignment: -15 },
        explanation:
          'Keliru! Terlalu terburu-buru coding tanpa mendalami kebutuhan dan analisis masalah adalah kesalahan umum yang sering membuat sistem tidak berguna bagi pengguna.',
      },
    ],
  },
  {
    id: 'fs2',
    title: 'Mengapa Fondasi Kebutuhan Mempercepat Tahap Berikutnya?',
    situation:
      'Ketua tim bertanya mengapa fase rancangan sistem, implementasi, dan pengujian sangat bergantung pada kejelasan dokumen kebutuhan awal.',
    options: [
      {
        label:
          'Karena kebutuhan yang jelas memandu rancangan arsitektur, implementasi kode, pengujian, hingga operasional agar tepat sasaran dan minim bongkar ulang',
        isCorrect: true,
        delta: { clarity: 8, alignment: 8 },
        explanation:
          'Tepat! Kebutuhan adalah fondasi sebelum rancangan sistem, implementasi, pengujian, dan operasional sehingga seluruh tahap berikutnya berjalan lebih cepat dan mudah.',
      },
      {
        label:
          'Karena jika kebutuhan sudah ditulis, tahap pengujian dan rancangan sistem tidak perlu dikerjakan sama sekali',
        isCorrect: false,
        delta: { clarity: -12, alignment: -12 },
        explanation:
          'Salah! Rancangan, implementasi, dan pengujian tetap dikerjakan, tetapi menjadi jauh lebih cepat dan terarah karena fondasi kebutuhannya jelas.',
      },
    ],
  },
];

export const OUTPUT_DISCOVERY_CARDS: OutputDiscoveryCard[] = [
  {
    id: 'od1',
    stakeholder: 'Kepala Perpustakaan',
    neededOutput: 'Laporan daftar buku terlambat kembali per hari dalam format PDF yang bisa dicetak.',
    derivedRequirement: 'Memunculkan kebutuhan fungsional ekspor laporan harian & non-fungsional waktu generate < 3 detik.',
    isValidOutputStart: true,
    explanation:
      'Benar! Rekayasa kebutuhan dimulai dari keluaran (output informasi) yang dibutuhkan pemangku kepentingan untuk menemukan kebutuhan fungsional & non-fungsional.',
  },
  {
    id: 'od2',
    stakeholder: 'Programmer Junior',
    neededOutput: 'Memilih warna tema gelap editor kode pribadi tanpa menanyakan laporan atau hasil apa yang dibutuhkan pengguna.',
    derivedRequirement: 'Tidak berangkat dari kebutuhan informasi pengguna/pemangku kepentingan.',
    isValidOutputStart: false,
    explanation:
      'Tepat ditolak! Titik awal rekayasa kebutuhan adalah output informasi yang dibutuhkan pengguna/pemangku kepentingan, bukan selera pribadi programmer.',
  },
  {
    id: 'od3',
    stakeholder: 'Pemilik Toko Gim Edukasi',
    neededOutput: 'Ringkasan nilai kuis siswa dan grafik progres tiap kelas yang akurat serta aman diakses guru.',
    derivedRequirement: 'Menghasilkan kebutuhan fungsional grafik progres kelas & non-fungsional keamanan hak akses guru.',
    isValidOutputStart: true,
    explanation:
      'Tepat! Mengetahui output informasi yang diinginkan pemangku kepentingan langsung mengungkap fitur fungsional sekaligus batasan keamanannya.',
  },
];

export const AUDIENCE_REQUIREMENTS: AudienceRequirementItem[] = [
  {
    id: 'ar1',
    statement:
      '"Sebagai siswa, saya ingin bisa mencari judul buku lewat kotak pencarian sederhana dan melihat alur peminjaman lewat diagram yang mudah dipahami." (User Story / bahasa sehari-hari)',
    type: 'USER',
    explanation:
      'Benar! Kebutuhan Pengguna (User Requirements) ditulis dalam bahasa sehari-hari yang mudah dipahami pelanggan (sering disebut user story dan bisa disertai diagram layanan).',
  },
  {
    id: 'ar2',
    statement:
      '"Sistem harus memvalidasi NIM mahasiswa melalui endpoint /api/auth/verify menggunakan skema JSON terstruktur, menyimpan log transaksi ke tabel TPeminjaman, dan menjadi lampiran kontrak kerja."',
    type: 'SYSTEM',
    explanation:
      'Tepat! Kebutuhan Sistem (System Requirements) berupa dokumen terstruktur yang merinci layanan, fungsi, pengoperasian sistem, serta dapat menjadi acuan kontrak.',
  },
  {
    id: 'ar3',
    statement:
      '"Sebagai kasir, saya ingin menekan satu tombol untuk mencetak struk agar pelanggan tidak menunggu lama." (Sarana komunikasi awal dengan pelanggan)',
    type: 'USER',
    explanation:
      'Benar! Pernyataan berbahasa sehari-hari untuk komunikasi dengan pelanggan termasuk Kebutuhan Pengguna (User Requirements).',
  },
  {
    id: 'ar4',
    statement:
      '"Modul sinkronisasi inventaris wajib mengeksekusi transaksi database ACID dengan format pesan ISO-8583 sesuai klausul teknis kontrak pengadaan versi 2.1."',
    type: 'SYSTEM',
    explanation:
      'Tepat! Spesifikasi teknis terstruktur yang merinci cara pengoperasian sistem dan berfungsi sebagai acuan kontrak adalah Kebutuhan Sistem (System Requirements).',
  },
];

export const SHAPE_REQUIREMENTS: ShapeRequirementItem[] = [
  {
    id: 'sr1',
    statement:
      'Sistem menyediakan fitur login akun, keranjang belanja, dan tombol checkout pesanan serta menampilkan pesan galat jika stok kosong.',
    type: 'FUNCTIONAL',
    explanation:
      'Benar! Ini adalah Kebutuhan Fungsional karena menjelaskan layanan/fitur yang disediakan sistem serta reaksinya terhadap masukan dan situasi tertentu.',
  },
  {
    id: 'sr2',
    statement:
      'Halaman katalog produk wajib termuat dalam waktu maksimal 1,5 detik dan seluruh data kata sandi terenkripsi demi keamanan serta keandalan performa.',
    type: 'NON_FUNCTIONAL',
    constraintTag: 'Kecepatan · Waktu · Keamanan · Performa',
    explanation:
      'Tepat! Kecepatan, waktu respons, keamanan, keselamatan, dan performa merupakan batasan (constraints) pada Kebutuhan Non-Fungsional.',
  },
  {
    id: 'sr3',
    statement:
      'Saat pemain menyentuh rintangan api dalam gim, sistem mengurangi nyawa sebesar 1 poin dan memutar efek suara peringatan.',
    type: 'FUNCTIONAL',
    explanation:
      'Benar! Perilaku sistem terhadap kejadian/masukan tertentu merupakan Kebutuhan Fungsional.',
  },
  {
    id: 'sr4',
    statement:
      'Perangkat lunak simulasi mesin lab wajib memiliki penghentian darurat otomatis (keselamatan) dan sanggup melayani 500 pengguna bersamaan tanpa penurunan performa.',
    type: 'NON_FUNCTIONAL',
    constraintTag: 'Keselamatan · Performa',
    explanation:
      'Tepat! Batasan keselamatan dan kapasitas performa adalah ciri khas Kebutuhan Non-Fungsional.',
  },
];

export const EARLY_STAGE_CASES: EarlyStageCase[] = [
  {
    id: 'es1',
    stageTag: 'Permulaan (Inception)',
    prompt:
      'Di pertemuan perdana proyek aplikasi absensi QR sekolah, Detektif Kebutuhan perlu menggali dasar paling awal sebelum wawancara mendalam.',
    options: [
      {
        label:
          'Pahami masalah awal, alasan aplikasi dibuat, siapa saja pemangku kepentingan yang terlibat, tenggat waktu, cara kerja, dan bangun komunikasi awal',
        isCorrect: true,
        delta: { clarity: 8, alignment: 6 },
        explanation:
          'Benar! Pada tahap Permulaan (Inception), tim memahami masalah awal, alasan pembuatan PL, pemangku kepentingan, tenggat waktu, cara kerja, dan komunikasi awal.',
      },
      {
        label:
          'Langsung menggambar skema database final tanpa menanyakan alasan aplikasi dibuat maupun tenggat waktunya',
        isCorrect: false,
        delta: { clarity: -12, alignment: -10 },
        explanation:
          'Keliru! Permulaan (Inception) harus memastikan masalah awal, tujuan, pemangku kepentingan, dan tenggat waktu dipahami lebih dulu.',
      },
    ],
  },
  {
    id: 'es2',
    stageTag: 'Elisitasi (Elicitation)',
    prompt:
      'Saat sesi penggalian ide bersama guru, kepala sekolah, dan bendahara, muncul permintaan fitur baru di tengah diskusi tentang tujuan bisnis.',
    options: [
      {
        label:
          'Fasilitasi transfer ide pemangku kepentingan secara lancar, pahami tujuan bisnisnya, dan catat persyaratan baru yang muncul untuk dikaji',
        isCorrect: true,
        delta: { clarity: 8, alignment: 8 },
        explanation:
          'Tepat! Elisitasi (Elicitation) berfokus mentransfer ide dari pemangku kepentingan ke tim PL dengan lancar serta memahami tujuan bisnis—wajar jika persyaratan baru terus muncul.',
      },
      {
        label:
          'Tutup mulut pemangku kepentingan dan larang mereka menyebut ide baru apa pun karena tim malas mencatat tujuan bisnis',
        isCorrect: false,
        delta: { clarity: -10, alignment: -14 },
        explanation:
          'Salah! Dalam Elisitasi, komunikasi lancar dan penggalian ide/tujuan bisnis justru sangat penting.',
      },
    ],
  },
  {
    id: 'es3',
    stageTag: 'Elaborasi (Elaboration)',
    prompt:
      'Tim sudah membuat model fungsi, perilaku, informasi, dan interaksi pengguna secara berulang, namun beberapa anggota ingin terus membahas detail kecil warna piksel tombol di 100 layar.',
    options: [
      {
        label:
          'Sempurnakan model fungsi, perilaku, informasi, & interaksi pengguna secukupnya lalu berhenti tepat waktu agar tidak terjebak detail yang tidak perlu',
        isCorrect: true,
        delta: { clarity: 8, alignment: 6 },
        explanation:
          'Sempurna! Pada Elaborasi (Elaboration), model kebutuhan dikembangkan secara berulang, tetapi tim harus tahu kapan berhenti agar tidak terjebak detail yang tidak perlu.',
      },
      {
        label:
          'Teruskan membahas detail kosmetik yang tidak relevan selama 2 bulan penuh sampai tenggat waktu proyek habis',
        isCorrect: false,
        delta: { clarity: -12, alignment: -12 },
        explanation:
          'Keliru! Elaborasi yang tidak tahu kapan harus berhenti akan menghabiskan waktu pada detail yang tidak perlu.',
      },
    ],
  },
];

export const NEGOTIATION_CONFLICTS: NegotiationConflictCase[] = [
  {
    id: 'nc1',
    conflictTitle: 'Konflik Fitur vs Tenggat & Anggaran (Negosiasi Win-Win)',
    stakeholderA: 'Bagian Pemasaran meminta 10 modul analitik AI canggih selesai dalam 3 minggu.',
    stakeholderB: 'Bagian Keuangan & Tim Teknis menegaskan anggaran dan 3 programmer tidak sanggup menyelesaikan 10 modul sekaligus dalam 3 minggu.',
    constraintNote: 'Tujuan Negosiasi: tidak ada pihak merasa menang atau kalah.',
    options: [
      {
        label:
          'Urutkan prioritas bersama, tinjau risiko, biaya, dan sumber daya: gabungkan modul serupa dan jadwalkan 3 fitur inti di rilis pertama serta sisanya di rilis berikut (win-win)',
        isCorrect: true,
        delta: { clarity: 8, alignment: 10 },
        explanation:
          'Benar! Negosiasi menyelaraskan konflik kepentingan tanpa pihak menang/kalah dengan mengurutkan prioritas, meninjau risiko, biaya, & sumber daya (menggabungkan, memodifikasi, atau menghapus kebutuhan).',
      },
      {
        label:
          'Menangkan permintaan Pemasaran 100% dan abaikan keberatan biaya maupun kapasitas tim teknis',
        isCorrect: false,
        delta: { clarity: -10, alignment: -16 },
        explanation:
          'Keliru! Memenangkan satu pihak secara sepihak melanggar prinsip win-win Negosiasi dan berisiko menggagalkan proyek.',
      },
    ],
  },
  {
    id: 'nc2',
    conflictTitle: 'Kebutuhan Saling Bertentangan Antar Divisi',
    stakeholderA: 'Divisi Keamanan mewajibkan verifikasi 4 lapis sebelum siswa membuka kuis.',
    stakeholderB: 'Guru Kelas menginginkan siswa SD bisa langsung masuk kuis kurang dari 10 detik tanpa prosedur rumit.',
    constraintNote: 'Selaraskan tanpa ada pihak merasa dikalahkan.',
    options: [
      {
        label:
          'Modifikasi kebutuhan menjadi kompromi terukur: gunakan login tunggal sekolah + kode sesi singkat aman sehingga keamanan terjaga dan akses tetap cepat',
        isCorrect: true,
        delta: { clarity: 8, alignment: 10 },
        explanation:
          'Tepat! Negosiasi dapat memodifikasi atau menggabungkan kebutuhan yang bertentangan setelah meninjau risiko dan prioritas pengguna.',
      },
      {
        label:
          'Hapus sistem keamanan login sama sekali agar siapapun dari luar sekolah bisa mengubah nilai kuis',
        isCorrect: false,
        delta: { clarity: -12, alignment: -14 },
        explanation:
          'Salah! Menghapus keamanan total mengabaikan risiko dan membuat Divisi Keamanan dirugikan.',
      },
    ],
  },
];

export const SPEC_FORMAT_OPTIONS: SpecFormatOption[] = [
  {
    id: 'sf1',
    label: 'Model grafis (diagram alur, use case, antarmuka)',
    isValidSpecArtifact: true,
    explanation: 'Benar! Model grafis merupakan bagian sah dari dokumen Spesifikasi.',
  },
  {
    id: 'sf2',
    label: 'Model matematis / aturan logika perhitungan sistem',
    isValidSpecArtifact: true,
    explanation: 'Tepat! Model matematis dipakai untuk merinci ketepatan aturan sistem di dokumen Spesifikasi.',
  },
  {
    id: 'sf3',
    label: 'Kumpulan skenario penggunaan disusun dengan template yang disepakati',
    isValidSpecArtifact: true,
    explanation: 'Benar! Kumpulan skenario dalam template baku yang disepakati menjadi dasar tahap perancangan.',
  },
  {
    id: 'sf4',
    label: 'Obrolan lisan di kantin tanpa dokumentasi tertulis maupun template',
    isValidSpecArtifact: false,
    explanation: 'Tepat ditolak! Spesifikasi wajib terdokumentasi terstruktur dengan template yang disepakati.',
  },
];

export const VALIDATION_BOSS_CASES: ValidationBossCase[] = [
  {
    id: 'vb1',
    focusLabel: 'Audit Validasi: Kelengkapan & Konsistensi',
    scenario:
      'Saat meninjau dokumen Spesifikasi sebelum diserahkan ke tim perancang, Detektif menemukan alur "Reset Kata Sandi" tidak memiliki skenario apabila email pengguna tidak terdaftar, serta format penulisan antar bab berbeda-beda.',
    question: 'Tindakan Validasi manakah yang tepat sesuai tahap ke-6 Rekayasa Kebutuhan?',
    options: [
      {
        label:
          'Periksa dokumen terhadap model analisis: tandai kelalaian skenario & ketidaksesuaian standar format, lalu perbaiki hingga jelas, lengkap, konsisten, dan realistis',
        isCorrect: true,
        delta: { clarity: 8, alignment: 8 },
        explanation:
          'Benar! Validasi memeriksa kualitas & konsistensi dokumen spesifikasi (kejelasan, kelengkapan tanpa kelalaian, kesesuaian standar, dan realisme) lalu memperbaiki ketidaksesuaian.',
      },
      {
        label:
          'Loloskan saja dokumen cacat tersebut agar tim programmer menebak sendiri perilaku sistem saat email tidak ditemukan',
        isCorrect: false,
        delta: { clarity: -14, alignment: -12 },
        explanation:
          'Keliru! Membiarkan kelalaian dan inkonsistensi di tahap Validasi akan memicu bug mahal saat coding.',
      },
    ],
  },
  {
    id: 'vb2',
    focusLabel: 'Urutan 6 Tahap Rekayasa Kebutuhan',
    scenario:
      'Tim pengembang baru menyusun urutan kerja Rekayasa Kebutuhan untuk proyek gim edukasi Nusantara.',
    question: 'Urutan lengkap 6 tahap proses Rekayasa Kebutuhan yang benar adalah...',
    options: [
      {
        label:
          '1. Permulaan (Inception) → 2. Elisitasi (Elicitation) → 3. Elaborasi (Elaboration) → 4. Negosiasi (Negotiation) → 5. Spesifikasi (Specification) → 6. Validasi (Validation)',
        isCorrect: true,
        delta: { clarity: 8, alignment: 8 },
        explanation:
          'Sempurna! Keenam tahap berjalan sistematis dari Permulaan, Elisitasi, Elaborasi, Negosiasi, Spesifikasi, hingga Validasi.',
      },
      {
        label:
          '1. Validasi → 2. Spesifikasi → 3. Coding → 4. Negosiasi → 5. Elisitasi → 6. Permulaan',
        isCorrect: false,
        delta: { clarity: -14, alignment: -12 },
        explanation:
          'Salah! Validasi dan Spesifikasi tidak mungkin mendahului Permulaan dan Elisitasi.',
      },
    ],
  },
  {
    id: 'vb3',
    focusLabel: 'Integrasi User, System, Functional & Non-Functional',
    scenario:
      'Klien menyampaikan keinginan: "Saya ingin siswa bisa mengunduh sertifikat kelulusan kapan saja, dan file sertifikat harus terbuka dalam 2 detik serta hanya bisa diakses pemilik akun."',
    question: 'Bagaimana Detektif Kebutuhan memetakan pernyataan tersebut sebelum Spesifikasi?',
    options: [
      {
        label:
          'Pernyataan awal klien adalah User Requirement; fitur unduh sertifikat = Kebutuhan Fungsional; batas waktu 2 detik & hak akses akun = Kebutuhan Non-Fungsional; lalu dirinci ke System Requirement',
        isCorrect: true,
        delta: { clarity: 8, alignment: 10 },
        explanation:
          'Brilian! Anda membedakan dengan tepat User vs System Requirements serta Fungsional (fitur unduh) vs Non-Fungsional (waktu 2 detik & keamanan akses).',
      },
      {
        label:
          'Kecepatan 2 detik dan keamanan akun adalah User Story biasa sehingga tidak perlu dicatat sebagai batasan Non-Fungsional di dokumen sistem',
        isCorrect: false,
        delta: { clarity: -12, alignment: -12 },
        explanation:
          'Keliru! Kecepatan dan keamanan adalah batasan (constraints) penting dalam Kebutuhan Non-Fungsional yang wajib dirinci di System Requirements.',
      },
    ],
  },
];
