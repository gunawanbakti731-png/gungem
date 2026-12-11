import { StageMeta } from '../types/game';

export const PROJECT_CMD_HERO_IMAGE = '/src/assets/images/komandan_proyek_hero_1796925728997.jpg';
export const PROJECT_CMD_MATERI_IMAGE = '/src/assets/images/materi_manajemen_proyek_1796925730882.jpg';

export interface TripleBalance {
  scope: number;
  time: number;
  cost: number;
}

export interface ProjectCharacteristicCard {
  id: string;
  statement: string;
  category: 'PROYEK_PMI' | 'OPERASI_RUTIN';
  explanation: string;
}

export interface TripleConstraintScenario {
  id: string;
  clientRequest: string;
  context: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: TripleBalance;
    explanation: string;
  }[];
}

export interface InitiationPlanningMatch {
  id: string;
  activity: string;
  phase: 'INISIASI' | 'PERENCANAAN';
  explanation: string;
}

export interface PlanningArtifactCase {
  id: string;
  focusElement: string;
  scenario: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: TripleBalance;
    explanation: string;
  }[];
}

export interface ExecutionCommandCase {
  id: string;
  pillar: 'Arah & Kelola Pekerjaan' | 'Penjaminan Mutu' | 'Kelola & Kembangkan Tim' | 'Pelaksanaan Pengadaan';
  situation: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: TripleBalance;
    explanation: string;
  }[];
}

export interface MonitoringDeviationCase {
  id: string;
  alertTitle: string;
  domain: 'Jadwal & Kemajuan' | 'Perubahan Ruang Lingkup' | 'Kualitas & Risiko' | 'Pengendalian Pengadaan';
  symptom: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: TripleBalance;
    explanation: string;
  }[];
}

export interface ClosureActionItem {
  id: string;
  action: string;
  isRequiredInClosure: boolean;
  explanation: string;
}

export interface ProjectBossCase {
  id: string;
  topicTag: string;
  scenario: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: TripleBalance;
    explanation: string;
  }[];
}

export const PROJECT_CMD_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Kendali Batasan Rangkap Tiga',
    location: 'Pusat Kalibrasi Ruang Lingkup, Waktu & Biaya',
    summary:
      'Bedakan karakteristik proyek PMI (sementara & unik) dari operasi rutin, lalu kendalikan permintaan perubahan klien sambil menyeimbangkan Ruang Lingkup (Scope), Waktu (Time), dan Biaya (Cost).',
    xpReward: 150,
    badgeTitle: 'Penyeimbang Segitiga',
    badgeSubtitle: 'Menguasai Konsep Proyek PMI & Keseimbangan Triple Constraint (Scope, Time, Cost)',
    studyVisual: {
      imageUrl: PROJECT_CMD_MATERI_IMAGE,
      alt: 'Diagram Batasan Rangkap Tiga dan Siklus Hidup Manajemen Proyek PLG',
      caption:
        'Manajemen proyek menyeimbangkan tiga sasaran utama (Triple Constraint): Ruang Lingkup, Waktu, dan Biaya untuk mewujudkan produk unik tepat sasaran.',
    },
    diagramKey: 'PM_TRIPLE_CONSTRAINT',
    studyNotes: [
      {
        heading: 'Konsep Proyek & Manajemen Proyek (PMI / PMBOK)',
        points: [
          'Proyek menurut Project Management Institute (PMI) adalah usaha sementara untuk menciptakan produk, layanan, atau hasil yang unik (berwujud/tangible maupun tidak berwujud/intangible).',
          'Bersifat sementara berarti memiliki awal dan akhir yang pasti; proyek berakhir saat tujuannya tercapai atau ketika dihentikan oleh klien.',
          'Setiap proyek bersifat unik karena adanya perbedaan permasalahan, lokasi, suasana, kebutuhan, desain, pemangku kepentingan, serta tim pelaksana.',
          'Manajemen Proyek adalah aplikasi pengetahuan, keterampilan, alat, dan teknik pada aktivitas proyek untuk memenuhi persyaratan proyek. Pada perangkat lunak, ini merupakan seni mendefinisikan, merencanakan, melaksanakan, dan memantau aktivitas agar produk terwujud.',
        ],
      },
      {
        heading: 'Batasan Rangkap Tiga (Triple Constraint)',
        points: [
          'Manajer proyek harus menjaga keseimbangan antara Ruang Lingkup (Scope), Waktu (Time), dan Biaya (Cost).',
          'Menambah fitur (Scope) tanpa menyesuaikan jadwal (Time) atau anggaran/SDM (Cost) berisiko membuat proyek molor atau biaya jebol.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Meja Inisiasi & Perencanaan',
    location: 'Ruang Pemetaan Pemangku Kepentingan & Rekayasa Kebutuhan',
    summary:
      'Kelompokkan aktivitas Inisiasi dan Perencanaan, lengkapi 8 komponen rencana proyek, serta gali kebutuhan pelanggan (Rekayasa Kebutuhan) sejak awal agar produk diterima pasar.',
    xpReward: 160,
    badgeTitle: 'Arsitek Rencana',
    badgeSubtitle: 'Menguasai Fase Inisiasi, 8 Komponen Perencanaan, & Pengantar Rekayasa Kebutuhan',
    studyVisual: {
      imageUrl: PROJECT_CMD_HERO_IMAGE,
      alt: 'Ruang Komando Perencanaan Proyek PLG dan Rekayasa Kebutuhan',
      caption:
        'Fase Inisiasi menetapkan lingkup & pemangku kepentingan, lalu Fase Perencanaan merinci 8 rencana kerja serta menggali kebutuhan pelanggan sejak awal.',
    },
    diagramKey: 'PM_INITIATION_PLANNING',
    studyNotes: [
      {
        heading: 'Fase 1: Inisiasi & Fase 2: Perencanaan',
        points: [
          'Inisiasi: menentukan lingkup proyek, menyewa/memulai proyek secara resmi, dan mengidentifikasi seluruh pemangku kepentingan (stakeholder).',
          'Perencanaan: mengembangkan rencana proyek secara menyeluruh mencakup 8 unsur—mengumpulkan kebutuhan, menyusun jadwal, menetapkan ruang lingkup, estimasi biaya, standar kualitas, SDM, manajemen risiko, dan rencana manajemen pengadaan.',
        ],
      },
      {
        heading: 'Pengantar Rekayasa Kebutuhan',
        points: [
          'Rekayasa kebutuhan bertujuan memahami kebutuhan pelanggan dan pengguna sejak awal pengembangan.',
          'Dengan kebutuhan yang digali akurat sebelum pengodean penuh, perangkat lunak atau gim yang dihasilkan sesuai harapan pengguna serta dapat diterima dan laku di pasar.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Lapangan Eksekusi & Penjaminan Mutu',
    location: 'Studio Produksi & Pusat Pengadaan Tim PLG',
    summary:
      'Jalankan rencana proyek di fase Pelaksanaan dengan mengarahkan & mengelola pekerjaan, menjalankan penjaminan mutu, mengembangkan tim, dan menyelesaikan pengadaan.',
    xpReward: 160,
    badgeTitle: 'Komandan Eksekusi',
    badgeSubtitle: 'Menguasai 4 Aktivitas Inti Fase Pelaksanaan Proyek Perangkat Lunak & Gim',
    studyVisual: {
      imageUrl: PROJECT_CMD_MATERI_IMAGE,
      alt: 'Skema Fase Pelaksanaan Proyek meliputi Pengarahan Kerja, Penjaminan Mutu, Tim, dan Pengadaan',
      caption:
        'Pada fase Pelaksanaan, rencana proyek diwujudkan melalui pengarahan kerja, penjaminan mutu aktif, pengembangan tim, dan eksekusi pengadaan.',
    },
    diagramKey: 'PM_EXECUTION_QUALITY',
    studyNotes: [
      {
        heading: 'Fase 3: Pelaksanaan (Executing)',
        points: [
          'Mengarahkan & mengelola pekerjaan proyek agar setiap tugas berjalan selaras dengan rencana yang telah disetujui.',
          'Melakukan penjaminan mutu (Quality Assurance) secara berkala selama pengerjaan agar standar kualitas terpenuhi.',
          'Mengelola dan mengembangkan tim proyek (pembagian peran, kolaborasi, serta peningkatan kapasitas anggota tim).',
          'Melakukan pengadaan (procurement) perangkat keras, lisensi perangkat lunak, aset, atau vendor eksternal sesuai rencana.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Menara Pemantauan, Pengendalian & Penutupan',
    location: 'Pos Radar Penyimpangan & Gerbang Serah Terima Akhir',
    summary:
      'Deteksi penyimpangan kemajuan, perubahan ruang lingkup, jadwal, kualitas, risiko, dan pengadaan di fase Pemantauan & Pengendalian, lalu tuntaskan Penutupan proyek dan pengadaan.',
    xpReward: 170,
    badgeTitle: 'Pengawas & Penutup Andal',
    badgeSubtitle: 'Menguasai Pengendalian Penyimpangan Proyek & Prosedur Fase Penutupan',
    studyVisual: {
      imageUrl: PROJECT_CMD_HERO_IMAGE,
      alt: 'Menara Pemantauan Kemajuan Proyek dan Gerbang Penutupan Resmi',
      caption:
        'Pemantauan & Pengendalian menjaga proyek tetap di jalur Triple Constraint, sebelum ditutup resmi lewat tutup proyek dan tutup pengadaan.',
    },
    diagramKey: 'PM_MONITOR_CLOSE',
    studyNotes: [
      {
        heading: 'Fase 4: Pemantauan dan Pengendalian (Monitoring & Controlling)',
        points: [
          'Memantau kemajuan proyek dibandingkan garis dasar (baseline) rencana.',
          'Mengelola perubahan ruang lingkup agar terhindar dari penambahan fitur tak terkendali (scope creep).',
          'Memastikan jadwal tetap terjaga, mengendalikan kualitas hasil kerja, mengendalikan risiko yang muncul, serta mengendalikan kontrak pengadaan.',
        ],
      },
      {
        heading: 'Fase 5: Penutupan (Closing)',
        points: [
          'Menutup proyek secara resmi (serah terima hasil, dokumentasi akhir, dan pengakhiran tim).',
          'Menutup pengadaan (penyelesaian kontrak vendor, pembayaran akhir, dan arsip administrasi pengadaan).',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Evaluasi Manajer Proyek (Boss Stage)',
    location: 'Dewan Komando Proyek Studio PLG',
    summary:
      'Uji ketangguhan sebagai Komandan Proyek PLG menghadapi studi kasus terpadu 5 fase siklus hidup proyek, keseimbangan Triple Constraint, dan rekayasa kebutuhan pelanggan.',
    xpReward: 220,
    badgeTitle: 'Komandan Proyek PLG Agung',
    badgeSubtitle: 'Menuntaskan Seluruh Misi Manajemen Proyek PLG & Rekayasa Kebutuhan',
    studyVisual: {
      imageUrl: PROJECT_CMD_MATERI_IMAGE,
      alt: 'Ikhtisar 5 Fase Siklus Hidup Proyek PMI dan Batasan Rangkap Tiga',
      caption:
        'Komandan Proyek PLG menyatukan pemahaman kebutuhan pelanggan, keseimbangan Scope-Time-Cost, serta 5 fase siklus hidup proyek dari Inisiasi hingga Penutupan.',
    },
    diagramKey: 'PM_FIVE_PHASES',
    studyNotes: [
      {
        heading: 'Ringkasan 5 Fase Siklus Hidup Proyek & Kunci Sukses',
        points: [
          '1. Inisiasi -> menentukan lingkup, memulai proyek, identifikasi pemangku kepentingan.',
          '2. Perencanaan -> rencana kebutuhan, jadwal, ruang lingkup, biaya, kualitas, SDM, risiko, pengadaan + Rekayasa Kebutuhan.',
          '3. Pelaksanaan -> arahkan pekerjaan, penjaminan mutu, kelola/kembangkan tim, lakukan pengadaan.',
          '4. Pemantauan & Pengendalian -> pantau kemajuan, kelola perubahan lingkup, jaga jadwal, kendalikan kualitas, risiko, & pengadaan.',
          '5. Penutupan -> tutup proyek dan tutup pengadaan secara tuntas.',
        ],
      },
    ],
  },
];

export const PROJECT_CHARACTERISTICS_CARDS: ProjectCharacteristicCard[] = [
  {
    id: 'pc1',
    statement:
      'Membangun gim edukasi sejarah selama 4 bulan untuk Dinas Pendidikan dengan tanggal mulai dan tanggal serah terima yang pasti.',
    category: 'PROYEK_PMI',
    explanation:
      'Benar! Sesuai definisi PMI, ini adalah usaha sementara (ada awal & akhir pasti) untuk menghasilkan produk unik (gim edukasi).',
  },
  {
    id: 'pc2',
    statement:
      'Tugas piket harian operator server mencetak rekap absensi yang sama persis setiap pagi sepanjang tahun tanpa tanggal berakhir.',
    category: 'OPERASI_RUTIN',
    explanation:
      'Tepat! Pekerjaan rutin berulang tanpa akhir yang pasti dan menghasilkan output identik merupakan operasi rutin, bukan proyek.',
  },
  {
    id: 'pc3',
    statement:
      'Dua studio membuat aplikasi kasir, namun proyek kedua memiliki lokasi cabang baru, kebutuhan pajak daerah berbeda, desain UI baru, dan tim baru.',
    category: 'PROYEK_PMI',
    explanation:
      'Benar! Setiap proyek unik karena perbedaan permasalahan, lokasi, suasana, kebutuhan, desain, pemangku kepentingan, dan tim.',
  },
  {
    id: 'pc4',
    statement:
      'Kontrak pembuatan portal layanan publik yang dihentikan lebih awal oleh klien setelah fase desain awal disepakati berakhir.',
    category: 'PROYEK_PMI',
    explanation:
      'Tepat! Menurut PMI, sifat sementara proyek berarti proyek berakhir saat tujuannya tercapai ATAU ketika dihentikan oleh klien.',
  },
];

export const TRIPLE_CONSTRAINT_SCENARIOS: TripleConstraintScenario[] = [
  {
    id: 'tc1',
    clientRequest:
      'Klien tiba-tiba meminta tambahan 4 fitur mode multiplayer real-time saat pengerjaan sudah berjalan 60%, tetapi tidak mau menambah waktu maupun anggaran.',
    context: 'Bagaimana langkah Komandan Proyek menjaga keseimbangan Triple Constraint?',
    options: [
      {
        label:
          'Negosiasikan penyesuaian ruang lingkup/waktu/biaya: ajukan perpanjangan jadwal & tambahan biaya, atau pindahkan fitur baru ke fase rilis berikutnya agar Scope-Time-Cost tetap seimbang',
        isCorrect: true,
        delta: { scope: 8, time: 6, cost: 6 },
        explanation:
          'Tepat! Dalam batasan rangkap tiga (triple constraint), perubahan Ruang Lingkup harus diimbangi penyesuaian Waktu atau Biaya agar kualitas proyek tidak hancur.',
      },
      {
        label:
          'Setujui semua fitur tambahan secara diam-diam dengan tenggat dan anggaran yang sama tanpa diskusi dampak',
        isCorrect: false,
        delta: { scope: -15, time: -18, cost: -15 },
        explanation:
          'Keliru! Menambah scope secara sepihak tanpa menyesuaikan waktu dan biaya membuat jadwal molor, biaya membengkak, dan tim kelelahan.',
      },
      {
        label:
          'Hapus seluruh pengujian kualitas agar waktu pengerjaan fitur tambahan muat di sisa hari',
        isCorrect: false,
        delta: { scope: -10, time: -12, cost: -10 },
        explanation:
          'Salah! Mengorbankan mutu produk demi mengejar scope baru melanggar tujuan manajemen proyek untuk memenuhi persyaratan proyek.',
      },
    ],
  },
  {
    id: 'tc2',
    clientRequest:
      'Tanggal peluncuran gim dimajukan 2 minggu lebih cepat oleh sponsor karena bertepatan dengan pameran teknologi nasional.',
    context: 'Keputusan strategis manakah yang menyeimbangkan batasan rangkap tiga (Scope, Time, Cost)?',
    options: [
      {
        label:
          'Kurangi fitur sekunder dari ruang lingkup rilis awal (prioritaskan fitur inti) atau tambah sumber daya/anggaran terukur agar target waktu baru tercapai',
        isCorrect: true,
        delta: { scope: 6, time: 8, cost: 6 },
        explanation:
          'Benar! Ketika batas Waktu diperketat, keseimbangan dicapai dengan memangkas Ruang Lingkup non-prioritas atau menambah sumber daya (Biaya) secara terukur.',
      },
      {
        label:
          'Biarkan semua fitur tetap dikerjakan tanpa menambah tim dan berharap selesai sendiri',
        isCorrect: false,
        delta: { scope: -12, time: -16, cost: -12 },
        explanation:
          'Keliru! Mengubah waktu tanpa menyesuaikan ruang lingkup atau biaya akan mengganggu keseimbangan Triple Constraint.',
      },
    ],
  },
  {
    id: 'tc3',
    clientRequest:
      'Anggaran proyek dipangkas 20% oleh klien karena efisiensi dana operasional sebelum fase pembangunan modul dimulai.',
    context: 'Tindakan paling tepat untuk merespons pengurangan Biaya adalah...',
    options: [
      {
        label:
          'Lakukan penyesuaian ulang ruang lingkup (Scope) bersama klien untuk memangkas modul berbiaya tinggi dan menyelaraskan ulang jadwal (Time)',
        isCorrect: true,
        delta: { scope: 6, time: 6, cost: 8 },
        explanation:
          'Sempurna! Seni manajemen proyek menyelaraskan ulang Scope, Time, dan Cost secara transparan ketika salah satu batasan berubah.',
      },
      {
        label:
          'Tetap menjanjikan seluruh fitur lengkap tanpa mengurangi ruang lingkup, lalu memotong gaji tim secara sepihak',
        isCorrect: false,
        delta: { scope: -12, time: -10, cost: -18 },
        explanation:
          'Salah! Mengabaikan dampak pemangkasan biaya terhadap scope dan tim akan memicu kegagalan proyek.',
      },
    ],
  },
];

export const INITIATION_PLANNING_ITEMS: InitiationPlanningMatch[] = [
  {
    id: 'ip1',
    activity: 'Menentukan lingkup awal proyek, menyewa/memulai proyek secara resmi, dan mengidentifikasi pemangku kepentingan.',
    phase: 'INISIASI',
    explanation:
      'Benar! Tiga aktivitas utama fase Inisiasi adalah menentukan lingkup proyek, menyewa/memulai proyek, serta mengidentifikasi pemangku kepentingan.',
  },
  {
    id: 'ip2',
    activity: 'Mengembangkan rencana proyek mencakup jadwal, estimasi biaya, standar kualitas, SDM, risiko, dan rencana pengadaan.',
    phase: 'PERENCANAAN',
    explanation:
      'Tepat! Fase Perencanaan merumuskan 8 komponen rencana proyek sebagai pedoman pelaksanaan.',
  },
  {
    id: 'ip3',
    activity: 'Memetakan siapa saja klien, sponsor, pengguna akhir, dan pihak terdampak agar seluruh kepentingan terdata sejak awal.',
    phase: 'INISIASI',
    explanation:
      'Benar! Mengidentifikasi pemangku kepentingan (stakeholder) adalah langkah krusial pada fase Inisiasi.',
  },
  {
    id: 'ip4',
    activity: 'Mengumpulkan kebutuhan pelanggan secara terstruktur agar rincian ruang lingkup dan estimasi biaya akurat sebelum produksi.',
    phase: 'PERENCANAAN',
    explanation:
      'Tepat! Pengumpulan kebutuhan (Rekayasa Kebutuhan) dan perincian ruang lingkup masuk dalam pengembangan rencana di fase Perencanaan.',
  },
];

export const PLANNING_REQUIREMENTS_CASES: PlanningArtifactCase[] = [
  {
    id: 'pr1',
    focusElement: 'Pengantar Rekayasa Kebutuhan',
    scenario:
      'Tim developer ingin langsung menulis kode gim selama 3 bulan berdasarkan asumsi pribadi tanpa mewawancarai calon pengguna maupun pelanggan terlebih dahulu.',
    options: [
      {
        label:
          'Tolak cara tersebut—terapkan Rekayasa Kebutuhan sejak awal untuk menggali kebutuhan pelanggan/pengguna agar produk sesuai harapan dan diterima/laku di pasar',
        isCorrect: true,
        delta: { scope: 8, time: 4, cost: 4 },
        explanation:
          'Benar! Memahami kebutuhan pelanggan sejak awal melalui Rekayasa Kebutuhan memastikan produk tepat guna dan dapat diterima oleh pasar.',
      },
      {
        label:
          'Setujui saja langsung ngoding karena kebutuhan pengguna bisa ditebak setelah aplikasi selesai dijual',
        isCorrect: false,
        delta: { scope: -15, time: -10, cost: -12 },
        explanation:
          'Keliru! Melewatkan rekayasa kebutuhan di awal berisiko besar menghasilkan produk yang tidak dibutuhkan atau ditolak pasar.',
      },
    ],
  },
  {
    id: 'pr2',
    focusElement: 'Rencana Proyek 8 Komponen',
    scenario:
      'Dalam dokumen Perencanaan proyek aplikasi sekolah, tim sudah menulis jadwal dan estimasi biaya, namun belum mencantumkan daftar bahaya teknis, standar mutu, tim SDM, maupun kebutuhan beli lisensi/aset.',
    options: [
      {
        label:
          'Lengkapi rencana proyek dengan standar kualitas, kebutuhan SDM, manajemen risiko, dan rencana manajemen pengadaan bersama ruang lingkup & kebutuhan',
        isCorrect: true,
        delta: { scope: 6, time: 6, cost: 6 },
        explanation:
          'Tepat! Rencana proyek yang utuh mencakup kebutuhan, jadwal, ruang lingkup, estimasi biaya, standar kualitas, SDM, risiko, dan manajemen pengadaan.',
      },
      {
        label:
          'Cukup simpan jadwal dan biaya saja karena risiko, kualitas, SDM, dan pengadaan tidak perlu direncanakan',
        isCorrect: false,
        delta: { scope: -10, time: -12, cost: -12 },
        explanation:
          'Salah! Tanpa rencana kualitas, SDM, risiko, dan pengadaan, fase pelaksanaan akan kacau dan rentan membengkak biayanya.',
      },
    ],
  },
];

export const EXECUTION_COMMAND_CASES: ExecutionCommandCase[] = [
  {
    id: 'ex1',
    pillar: 'Arah & Kelola Pekerjaan',
    situation:
      'Memasuki minggu pertama fase Pelaksanaan, programmer, desainer UI, dan game artist bingung menentukan prioritas tugas harian sehingga pekerjaan saling bertabrakan.',
    options: [
      {
        label:
          'Arahkan dan kelola pekerjaan proyek sesuai rencana kerja, alokasi tugas jelas, dan sinkronisasi progres lintas divisi',
        isCorrect: true,
        delta: { scope: 6, time: 8, cost: 4 },
        explanation:
          'Benar! Mengarahkan dan mengelola pekerjaan proyek memastikan setiap anggota tim mengeksekusi rencana sesuai target.',
      },
      {
        label:
          'Biarkan setiap anggota mengerjakan fitur kesukaannya masing-masing tanpa koordinasi rencana proyek',
        isCorrect: false,
        delta: { scope: -10, time: -14, cost: -10 },
        explanation:
          'Keliru! Tanpa pengarahan pekerjaan sesuai rencana proyek, jadwal terancam molor dan integrasi fitur gagal.',
      },
    ],
  },
  {
    id: 'ex2',
    pillar: 'Penjaminan Mutu',
    situation:
      'Modul transaksi selesai dikodekan di tengah fase Pelaksanaan. Ketua tim menyarankan agar penjaminan mutu ditunda hingga hari terakhir sebelum penutupan saja.',
    options: [
      {
        label:
          'Laksanakan penjaminan mutu (QA) secara aktif selama fase Pelaksanaan agar standar kualitas terpenuhi sejak dini sebelum cacat menumpuk',
        isCorrect: true,
        delta: { scope: 6, time: 4, cost: 6 },
        explanation:
          'Tepat! Penjaminan mutu merupakan aktivitas inti fase Pelaksanaan untuk memastikan hasil kerja mematuhi standar kualitas.',
      },
      {
        label:
          'Tunda seluruh pengujian kualitas sampai proyek ditutup agar grafik penyelesaian tugas terlihat cepat',
        isCorrect: false,
        delta: { scope: -14, time: -12, cost: -12 },
        explanation:
          'Salah! Menunda penjaminan mutu membuat biaya perbaikan cacat melonjak di akhir proyek.',
      },
    ],
  },
  {
    id: 'ex3',
    pillar: 'Kelola & Kembangkan Tim',
    situation:
      'Dua anggota tim mengalami kesulitan memakai framework baru dan mulai terjadi miskomunikasi pembagian tanggung jawab di sprint berjalan.',
    options: [
      {
        label:
          'Kelola dan kembangkan tim proyek lewat pendampingan teknis singkat, penyelarasan peran, dan komunikasi tim yang sehat',
        isCorrect: true,
        delta: { scope: 4, time: 6, cost: 6 },
        explanation:
          'Benar! Mengelola dan mengembangkan tim meningkatkan kapasitas serta kekompakan SDM selama fase Pelaksanaan.',
      },
      {
        label:
          'Abaikan kendala kompetensi tim dan biarkan konflik berlarut-larut hingga tenggat waktu habis',
        isCorrect: false,
        delta: { scope: -8, time: -14, cost: -10 },
        explanation:
          'Keliru! Mengabaikan pengelolaan dan pengembangan tim akan menurunkan produktivitas serta kualitas proyek.',
      },
    ],
  },
  {
    id: 'ex4',
    pillar: 'Pelaksanaan Pengadaan',
    situation:
      'Studio membutuhkan lisensi software audio dan server uji eksternal yang sudah tercantum dalam rencana manajemen pengadaan.',
    options: [
      {
        label:
          'Lakukan proses pengadaan resmi sesuai rencana manajemen pengadaan (seleksi vendor sah, kontrak jelas, dan serah terima lisensi legal)',
        isCorrect: true,
        delta: { scope: 4, time: 4, cost: 8 },
        explanation:
          'Sempurna! Melakukan pengadaan secara sah dan terencana menjaga kepatuhan anggaran serta legalitas aset proyek.',
      },
      {
        label:
          'Gunakan perangkat lunak bajakan tanpa kontrak pengadaan untuk menghemat anggaran sementara',
        isCorrect: false,
        delta: { scope: -10, time: -8, cost: -18 },
        explanation:
          'Salah! Penggunaan aset ilegal melanggar etika & HAKI serta berisiko denda hukum yang menjebol biaya proyek.',
      },
    ],
  },
];

export const MONITORING_DEVIATION_CASES: MonitoringDeviationCase[] = [
  {
    id: 'md1',
    alertTitle: 'Peringatan Radar 01 · Lonjakan Fitur Tak Terjadwal',
    domain: 'Perubahan Ruang Lingkup',
    symptom:
      'Pelacakan progres menunjukkan programmer menambahkan 3 mini-game baru atas permintaan lisan staf klien tanpa persetujuan kontrol perubahan, membuat beban kerja naik 30%.',
    options: [
      {
        label:
          'Jalankan pengendalian perubahan ruang lingkup: evaluasi dampak ke Triple Constraint, bekukan fitur liar, dan proses lewat persetujuan perubahan resmi',
        isCorrect: true,
        delta: { scope: 8, time: 6, cost: 4 },
        explanation:
          'Benar! Dalam fase Pemantauan & Pengendalian, manajer proyek wajib mengelola perubahan ruang lingkup agar terhindar dari scope creep.',
      },
      {
        label:
          'Biarkan semua permintaan lisan masuk ke kode produksi tanpa evaluasi dampak waktu dan biaya',
        isCorrect: false,
        delta: { scope: -16, time: -14, cost: -12 },
        explanation:
          'Keliru! Scope creep yang dibiarkan akan menghancurkan jadwal dan anggaran proyek.',
      },
    ],
  },
  {
    id: 'md2',
    alertTitle: 'Peringatan Radar 02 · Keterlambatan Modul & Risiko Server',
    domain: 'Jadwal & Kemajuan',
    symptom:
      'Laporan pemantauan kemajuan menunjukkan modul login tertinggal 5 hari dari baseline jadwal akibat gangguan API pihak ketiga yang sebelumnya sudah masuk daftar risiko.',
    options: [
      {
        label:
          'Pantau kemajuan secara ketat, aktifkan rencana mitigasi risiko untuk API cadangan, dan atur ulang alokasi tugas untuk memastikan jadwal tetap terkejar',
        isCorrect: true,
        delta: { scope: 4, time: 8, cost: 4 },
        explanation:
          'Tepat! Memantau kemajuan, memastikan jadwal, dan mengendalikan risiko adalah inti fase Pemantauan & Pengendalian.',
      },
      {
        label:
          'Sembunyikan laporan keterlambatan dari jadwal utama hingga hari peluncuran tiba',
        isCorrect: false,
        delta: { scope: -8, time: -18, cost: -10 },
        explanation:
          'Salah! Menutupi deviasi jadwal menghalangi tindakan korektif dini.',
      },
    ],
  },
  {
    id: 'md3',
    alertTitle: 'Peringatan Radar 03 · Mutu Pengiriman & Pengendalian Pengadaan',
    domain: 'Pengendalian Pengadaan',
    symptom:
      'Vendor eksternal mengirimkan aset grafis 3D yang resolusinya di bawah standar kualitas kontrak dan melewati batas waktu pengiriman.',
    options: [
      {
        label:
          'Lakukan pengendalian kualitas dan pengendalian pengadaan: tahan penerimaan hasil di bawah standar dan wajibkan vendor memperbaiki sesuai klausul kontrak',
        isCorrect: true,
        delta: { scope: 4, time: 4, cost: 8 },
        explanation:
          'Sempurna! Mengendalikan kualitas dan mengendalikan pengadaan melindungi produk akhir sekaligus menjaga nilai anggaran proyek.',
      },
      {
        label:
          'Terima saja aset cacat tersebut dan bayar lunas vendor tanpa catatan evaluasi kontrak',
        isCorrect: false,
        delta: { scope: -12, time: -8, cost: -16 },
        explanation:
          'Keliru! Meloloskan vendor bermasalah menurunkan mutu produk dan memboroskan biaya pengadaan.',
      },
    ],
  },
];

export const CLOSURE_CHECKLIST_ITEMS: ClosureActionItem[] = [
  {
    id: 'cl1',
    action: 'Menutup proyek secara resmi: serah terima produk akhir ke klien, dokumentasi arsip, & pembubaran tim proyek.',
    isRequiredInClosure: true,
    explanation: 'Benar! Menutup proyek adalah aktivitas wajib di fase Penutupan.',
  },
  {
    id: 'cl2',
    action: 'Menutup pengadaan: verifikasi akhir kontrak vendor, pelunasan sah, & pengarsipan berkas pengadaan.',
    isRequiredInClosure: true,
    explanation: 'Tepat! Menutup pengadaan termasuk aktivitas inti fase Penutupan.',
  },
  {
    id: 'cl3',
    action: 'Memulai pengembangan modul fitur baru secara diam-diam tanpa kontrak baru setelah serah terima.',
    isRequiredInClosure: false,
    explanation: 'Tepat ditolak! Penambahan pekerjaan baru tanpa kesepakatan bukan bagian dari fase Penutupan.',
  },
  {
    id: 'cl4',
    action: 'Menyimpan kode sumber di laptop pribadi pengembang tanpa berita acara serah terima maupun penutupan kontrak vendor.',
    isRequiredInClosure: false,
    explanation: 'Benar ditolak! Proyek belum sah ditutup apabila serah terima proyek dan penutupan pengadaan belum tuntas.',
  },
];

export const PROJECT_BOSS_CASES: ProjectBossCase[] = [
  {
    id: 'pb1',
    topicTag: 'Konsep Proyek PMI & Keunikan',
    scenario:
      'Kepala studio berkata: "Karena tahun lalu kita pernah membuat aplikasi perpustakaan sekolah A, maka proyek aplikasi perpustakaan kota B pasti 100% sama sehingga tidak perlu analisis pemangku kepentingan, lokasi, maupun rencana baru."',
    question: 'Evaluasi manakah yang paling tepat menurut prinsip Manajemen Proyek PMI?',
    options: [
      {
        label:
          'Pernyataan itu keliru: setiap proyek bersifat sementara dan unik karena perbedaan permasalahan, lokasi, suasana, kebutuhan, desain, pemangku kepentingan, serta tim pelaksana',
        isCorrect: true,
        delta: { scope: 6, time: 4, cost: 4 },
        explanation:
          'Benar! Meski bidangnya serupa, perbedaan permasalahan, lokasi, suasana, kebutuhan, desain, pemangku kepentingan, dan tim menjadikan setiap proyek unik.',
      },
      {
        label:
          'Pernyataan itu tepat: semua proyek perangkat lunak identik dan berjalan terus-menerus tanpa awal maupun akhir',
        isCorrect: false,
        delta: { scope: -12, time: -10, cost: -10 },
        explanation:
          'Keliru! Proyek bersifat sementara (awal–akhir pasti) dan unik, berbeda dari operasi rutin.',
      },
    ],
  },
  {
    id: 'pb2',
    topicTag: 'Rekayasa Kebutuhan & Perencanaan',
    scenario:
      'Sebuah startup gim membuat gim simulasi pertanian dengan grafis mahal, namun setelah rilis sepi peminat karena fitur tidak sesuai kebiasaan pemain dan kontrolnya membingungkan.',
    question: 'Tahap manakah yang diabaikan sejak awal sehingga produk gagal diterima pasar?',
    options: [
      {
        label:
          'Pengantar Rekayasa Kebutuhan & Fase Perencanaan: tim gagal menggali serta memahami kebutuhan pelanggan/pengguna sejak awal sebelum membangun produk',
        isCorrect: true,
        delta: { scope: 8, time: 4, cost: 6 },
        explanation:
          'Tepat! Rekayasa kebutuhan di awal memastikan produk sesuai kebutuhan pengguna sehingga dapat diterima dan laku di pasar.',
      },
      {
        label:
          'Fase Penutupan karena tim lupa mematikan komputer server setelah peluncuran',
        isCorrect: false,
        delta: { scope: -10, time: -8, cost: -10 },
        explanation:
          'Salah! Akar masalah produk tidak sesuai kebutuhan pasar adalah kurangnya Rekayasa Kebutuhan sejak awal.',
      },
    ],
  },
  {
    id: 'pb3',
    topicTag: '5 Fase Siklus Hidup Proyek',
    scenario:
      'Susun strategi menyeluruh: tim baru saja menyewa/memulai proyek serta mendata pemangku kepentingan, lalu akan menyusun 8 komponen rencana, mengeksekusi dengan QA & pengadaan, mengendalikan perubahan lingkup/risiko, hingga serah terima.',
    question: 'Urutan lengkap 5 fase siklus hidup proyek yang dijalankan Komandan Proyek adalah...',
    options: [
      {
        label:
          '1. Inisiasi → 2. Perencanaan → 3. Pelaksanaan → 4. Pemantauan dan Pengendalian → 5. Penutupan',
        isCorrect: true,
        delta: { scope: 6, time: 6, cost: 6 },
        explanation:
          'Sempurna! Kelima fase siklus hidup proyek berjalan berurutan: Inisiasi, Perencanaan, Pelaksanaan, Pemantauan dan Pengendalian, serta Penutupan.',
      },
      {
        label:
          '1. Pelaksanaan → 2. Penutupan → 3. Inisiasi → 4. Perencanaan → 5. Pemantauan',
        isCorrect: false,
        delta: { scope: -12, time: -12, cost: -10 },
        explanation:
          'Keliru! Proyek tidak bisa langsung dieksekusi dan ditutup sebelum diinisiasi dan direncanakan.',
      },
    ],
  },
  {
    id: 'pb4',
    topicTag: 'Keseimbangan Triple Constraint',
    scenario:
      'Menjelang peluncuran aplikasi kasir UMKM, klien meminta integrasi pembayaran QRIS instan (penambahan Ruang Lingkup) dan tetap menuntut jadwal rilis tidak mundur sedikit pun.',
    question: 'Bagaimana solusi Komandan Proyek agar proyek tidak gagal dan Triple Constraint tetap seimbang?',
    options: [
      {
        label:
          'Evaluasi dampak bersama klien: pertahankan jadwal dengan menambah biaya/sumber daya khusus integrasi QRIS, atau tukar dengan menunda fitur minor ke versi berikutnya',
        isCorrect: true,
        delta: { scope: 8, time: 8, cost: 8 },
        explanation:
          'Brilian! Keseimbangan Ruang Lingkup, Waktu, dan Biaya terjaga karena penambahan ruang lingkup diimbangi oleh penyesuaian biaya/SDM atau pertukaran prioritas lingkup.',
      },
      {
        label:
          'Tambahkan integrasi QRIS tanpa menambah biaya, tanpa mengurangi fitur lain, dan hapus pengujian keamanan transaksi',
        isCorrect: false,
        delta: { scope: -14, time: -14, cost: -14 },
        explanation:
          'Berbahaya! Menghapus pengujian transaksi dan memaksakan penambahan scope tanpa penyesuaian waktu/biaya menghancurkan kualitas produk.',
      },
    ],
  },
];
