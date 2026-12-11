import { StageMeta } from '../types/game';

export const CASE_HERO_IMAGE = '/src/assets/images/bengkel_case_hero_1796926688218.jpg';
export const CASE_MATERI_IMAGE = '/src/assets/images/materi_case_os_1796926687228.jpg';

export interface CaseProductivityMeters {
  productivity: number;
  quality: number;
}

export interface CasePrepStepOption {
  id: string;
  orderNumber: number;
  title: string;
  detail: string;
}

export interface CaseTradeoffScenario {
  id: string;
  title: string;
  situation: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: CaseProductivityMeters;
    explanation: string;
  }[];
}

export type CaseTierGroup = 'UPPER' | 'LOWER' | 'INTEGRATED';

export interface CasePhaseMappingItem {
  id: string;
  taskLabel: string;
  tier: CaseTierGroup;
  explanation: string;
}

export interface CaseTierDecisionScenario {
  id: string;
  teamSituation: string;
  correctTier: CaseTierGroup;
  options: {
    tier: CaseTierGroup;
    label: string;
    explanation: string;
  }[];
}

export interface ToolRackChallenge {
  id: string;
  categoryName: string;
  missionTask: string;
  exampleTools: string;
  options: {
    toolLabel: string;
    isCorrect: boolean;
    delta: CaseProductivityMeters;
    explanation: string;
  }[];
}

export interface OsBridgeChallenge {
  id: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: CaseProductivityMeters;
    explanation: string;
  }[];
}

export interface CaseBossScenario {
  id: string;
  focusTag: string;
  caseBrief: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: CaseProductivityMeters;
    explanation: string;
  }[];
}

export const CASE_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Kesiapan & Strategi CASE',
    location: 'Ruang Strategi Kepala Bengkel PLG',
    summary:
      'Susun 4 langkah persiapan sebelum memakai CASE Tools dan kelola keuntungan vs potensi kerugian CASE sejak era 1980-an.',
    xpReward: 150,
    badgeTitle: 'Ahli Strategi CASE',
    badgeSubtitle: 'Menguasai konsep CASE, 4 langkah kesiapan, serta manajemen keuntungan & risiko',
    studyVisual: {
      imageUrl: CASE_MATERI_IMAGE,
      alt: 'Alur kesiapan CASE Tools, pengelompokan fase, serta jembatan Sistem Operasi',
      caption:
        'CASE menertibkan proyek perangkat lunak besar, namun harus didahului 4 langkah kesiapan sebelum dipilih dan diterapkan.',
    },
    diagramKey: 'CASE_CONCEPT_PREP',
    studyNotes: [
      {
        heading: 'Konsep CASE (Computer-Aided Software Engineering)',
        points: [
          'CASE adalah alat dan metode berbasis komputer sejak era 1980-an untuk menertibkan proyek perangkat lunak besar serta meningkatkan kualitas bebas cacat.',
          'Mendukung pemodelan diagram, pembuatan kode program otomatis, prototipe, dan penyimpanan dokumen proyek (rencana bisnis, rencana pengembangan, kebutuhan, perancangan, dan pengujian).',
        ],
      },
      {
        heading: 'Keuntungan vs Potensi Kerugian CASE',
        points: [
          'Keuntungan: peningkatan produktivitas (generate kode otomatis dari desain), peningkatan kualitas program (mengurangi bug sesuai standar), peningkatan prosedur pengendalian (keamanan, keterauditan, penanganan kesalahan sejak desain), dokumentasi disederhanakan/otomatis, serta hemat biaya, waktu, & sumber daya.',
          'Potensi kerugian: tidak kompatibel dengan lingkungan/proyek, biaya investasi tinggi, dan harapan yang tidak terpenuhi/tidak sesuai ekspektasi.',
        ],
      },
      {
        heading: '4 Langkah Sebelum Menggunakan CASE Tools',
        points: [
          '(1) Studi terhadap teknologi yang ada agar model fleksibel terhadap perubahan.',
          '(2) Evaluasi pembangunan ulang organisasi bila perlu mengambil manfaat teknologi baru.',
          '(3) Menetapkan ketentuan penggantian sistem lama dengan teknologi baru yang paling efektif.',
          '(4) Menentukan metodologi pembangunan sistem sebelum memilih CASE Tools.',
        ],
        codeSnippet:
          '1. Studi teknologi eksisting -> 2. Evaluasi organisasi -> 3. Ketentuan ganti sistem lama -> 4. Tentukan metodologi sistem',
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Peta Fase Upper, Lower & Integrated CASE',
    location: 'Papan Zona Siklus Pengembangan PLG',
    summary:
      'Petakan aktivitas Perencanaan hingga Pemeliharaan ke kelompok Upper CASE, Lower CASE, dan Integrated CASE.',
    xpReward: 175,
    badgeTitle: 'Navigator Siklus CASE',
    badgeSubtitle: 'Memetakan Upper CASE, Lower CASE, dan Integrated CASE sesuai fase proyek',
    studyVisual: {
      imageUrl: CASE_MATERI_IMAGE,
      alt: 'Diagram Integrated CASE yang menyatukan Upper CASE dan Lower CASE',
      caption:
        'Pengelompokan CASE berdasarkan fase proyek membedakan alat hulu (Upper), hilir (Lower), dan ekosistem penuh (Integrated).',
    },
    diagramKey: 'CASE_PHASE_GROUPS',
    studyNotes: [
      {
        heading: '3 Kelompok CASE Berdasarkan Fase Pengembangan',
        points: [
          'Upper CASE Tools: menangani fase awal proyek, yaitu Perencanaan, Analisis, dan Desain.',
          'Lower CASE Tools: menangani fase teknis hilir, yaitu Implementasi (coding), Pengujian (testing), dan Pemeliharaan (maintenance).',
          'Integrated CASE Tools: menggabungkan keduanya untuk mendukung seluruh tahap pengembangan dari awal hingga akhir.',
        ],
        codeSnippet:
          'Upper CASE: Perencanaan · Analisis · Desain | Lower CASE: Implementasi · Pengujian · Pemeliharaan',
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Rak Perkakas Analisis, Desain & Manajemen',
    location: 'Rak Perkakas Hulu (Upper Workshop)',
    summary:
      'Pasangkan 6 kelompok CASE hulu dengan contoh piranti tepat: StarUML, EPF Composer, MsProject, Doxygen, CaseComplete, hingga Animated Software Design.',
    xpReward: 200,
    badgeTitle: 'Kurator Perkakas Hulu',
    badgeSubtitle: 'Menguasai 6 jenis piranti lunak Diagram, Proses, Manajemen, Dokumentasi, Analisis, & Desain',
    studyVisual: {
      imageUrl: CASE_HERO_IMAGE,
      alt: 'Zona papan blueprint dan rak analisis di Bengkel CASE PLG',
      caption:
        'Enam kategori alat bantu hulu memastikan rancangan, jadwal, dokumentasi, dan konsistensi kebutuhan terjaga.',
    },
    diagramKey: 'CASE_UPPER_TOOLS',
    studyNotes: [
      {
        heading: 'Diagram, Pemodelan Proses & Manajemen Proyek',
        points: [
          'Diagram Tools: menyusun diagram analisis, perancangan, dan deployment (MsVisio, StarUML, VisualParadigm, Rational Rose, Sybase Power Designer).',
          'Alat Bantu Pemodelan Proses: memodelkan proses berdasarkan kebutuhan (EPF Composer).',
          'Alat Bantu Manajemen Proyek: perencanaan, estimasi biaya/usaha, penjadwalan, sumber daya, & berbagi info proyek real-time (MsProject, Creative Pro Office, Trac Project, Basecamp).',
        ],
      },
      {
        heading: 'Dokumentasi, Analisis & Desain',
        points: [
          'Alat Bantu Dokumentasi: menghasilkan dokumentasi teknis maupun kebutuhan pengguna (Doxygen, DrExplain, Adobe RoboHelp).',
          'Alat Bantu Analisis: memeriksa konsistensi kebutuhan, ketidakakuratan diagram, redundansi data, atau kelalaian (Accept 360, Accompa, CaseComplete, Visible Analyst).',
          'Alat Bantu Desain: merancang struktur blok dan modul/interkoneksi antar modul (Animated Software Design).',
        ],
        codeSnippet:
          'Diagram: StarUML | Proses: EPF Composer | PM: MsProject | Dok: Doxygen | Analisis: CaseComplete | Desain: Animated Software Design',
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Lini Perakitan Kode, Web, QA & Jembatan OS',
    location: 'Lini Perakitan & Lapisan Sistem Operasi',
    summary:
      'Lengkapi lini hilir dengan Git, Netbeans, Mockup Builder, Laravel, JMeter, dan Bugzilla, lalu aktifkan jembatan Sistem Operasi.',
    xpReward: 225,
    badgeTitle: 'Insinyur Perakitan & OS',
    badgeSubtitle: 'Menguasai 7 perkakas hilir CASE serta peran penghubung Sistem Operasi',
    studyVisual: {
      imageUrl: CASE_MATERI_IMAGE,
      alt: 'Lapisan Sistem Operasi menjembatani Pengguna, Aplikasi, dan Hardware',
      caption:
        'Tujuh kelompok perkakas hilir bekerja di atas fondasi Sistem Operasi yang menjembatani pengguna, software, dan hardware.',
    },
    diagramKey: 'CASE_LOWER_OS_BRIDGE',
    studyNotes: [
      {
        heading: '7 Kategori CASE Hilir (Implementasi – Pemeliharaan)',
        points: [
          'Manajemen Konfigurasi: pelacakan perkembangan otomatis, manajemen versi & rilis (Fossil, Git, Accu REV).',
          'Pengendali Perubahan: mengotomatisasi pelacakan perubahan kode program, manajemen file & kode.',
          'Pemrograman: IDE dengan library bawaan, emulator, & debugging (Netbeans, Eclipse, CScope).',
          'Prototipe: membuat purwa-rupa/simulasi perangkat lunak (Serena, Mockup Builder).',
          'Pengembangan Web: komponen web, framework, & pratinjau laman (Fontello, Adobe Edge Inspect, Foundation 3, Brackets, Code Ignition, Yi, Laravel).',
          'Penjaminan Kualitas: konfigurasi, kontrol perubahan, & pengujian (SoapTest, AppsWatch, JMeter).',
          'Pemeliharaan: pelaporan kesalahan otomatis, tiket penanganan otomatis, & analisis penyebab kesalahan (Bugzilla, HP Quality Center).',
        ],
      },
      {
        heading: 'Pengantar Sistem Operasi (OS)',
        points: [
          'Penghubung antara pengguna, perangkat lunak, dan perangkat keras menggantikan kerumitan sinyal analog/digital pada komputer awal.',
          'Menyediakan model komputer yang lebih sederhana dan bersih serta mengelola seluruh sumber daya perangkat keras.',
        ],
        codeSnippet: 'Pengguna <-> Perangkat Lunak <-> Sistem Operasi (Kelola Sumber Daya) <-> Hardware',
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Kepala Piranti Pengembangan',
    location: 'Ruang Sidang Arsitektur Bengkel PLG',
    summary:
      'Boss Stage: Selesaikan studi kasus terpadu pemilihan 13 jenis CASE Tool, 4 langkah persiapan, risiko, serta peran Sistem Operasi.',
    xpReward: 300,
    badgeTitle: 'Komandan Bengkel CASE & OS',
    badgeSubtitle: 'Lulus sempurna sidang pemilihan piranti pengembangan PLG & konsep Sistem Operasi',
    studyVisual: {
      imageUrl: CASE_HERO_IMAGE,
      alt: 'Sidang Kepala Piranti Pengembangan di Bengkel CASE PLG',
      caption:
        'Keputusan arsitektur yang tepat memadukan kesiapan metodologi, pilihan 13 kategori CASE Tools, dan pemahaman lapisan OS.',
    },
    diagramKey: 'CASE_TOOLCHAIN_MAP',
    studyNotes: [
      {
        heading: 'Audit Menyeluruh Pemilihan CASE & Sistem Operasi',
        points: [
          'Selalu tetapkan metodologi pembangunan sistem dan tinjau teknologi eksisting sebelum membeli CASE Tools agar terhindar dari alat tidak kompatibel dan biaya tinggi.',
          'Bedakan ketelitian fungsi 13 tool: cek konsistensi analisis (Accept 360/Visible Analyst) vs desain modul (Animated Software Design) vs QA (JMeter/SoapTest) vs tiket bug (Bugzilla).',
          'Sistem Operasi menyembunyikan kerumitan sinyal hardware analog/digital menjadi model komputer bersih sekaligus mengelola seluruh sumber daya.',
        ],
        codeSnippet:
          'Hulu: Diagram · Proses · PM · Dok · Analisis · Desain | Hilir: Konfig · Perubahan · IDE · Prototipe · Web · QA · Rawat',
      },
    ],
  },
];

export const CASE_PREP_STEPS: CasePrepStepOption[] = [
  {
    id: 'step-3',
    orderNumber: 3,
    title: 'Menetapkan Ketentuan Penggantian Sistem Lama',
    detail: 'Atur transisi sistem lama dengan teknologi baru yang paling efektif bagi tim.',
  },
  {
    id: 'step-1',
    orderNumber: 1,
    title: 'Studi Terhadap Teknologi yang Ada',
    detail: 'Pastikan model perangkat lunak fleksibel menghadapi perubahan teknologi di masa depan.',
  },
  {
    id: 'step-4',
    orderNumber: 4,
    title: 'Menentukan Metodologi Pembangunan Sistem',
    detail: 'Tetapkan metode pengembangan (misal SDLC/Agile) terlebih dahulu sebelum memilih CASE Tools.',
  },
  {
    id: 'step-2',
    orderNumber: 2,
    title: 'Evaluasi Pembangunan Ulang Organisasi',
    detail: 'Tinjau apakah struktur kerja organisasi perlu ditata ulang untuk menyerap manfaat teknologi baru.',
  },
];

export const CASE_TRADEOFF_SCENARIOS: CaseTradeoffScenario[] = [
  {
    id: 'case-history-docs',
    title: 'Asal-Usul & Gudang Dokumen CASE',
    situation:
      'Tim baru menanyakan tujuan utama hadirnya CASE sejak era 1980-an dan dokumen apa saja yang harus tersimpan rapi di dalamnya.',
    options: [
      {
        label:
          'Menertibkan proyek besar agar bebas cacat; menyimpan rencana bisnis, pengembangan, kebutuhan, perancangan, & pengujian.',
        isCorrect: true,
        delta: { productivity: 10, quality: 10 },
        explanation:
          'Tepat! Sejak 1980-an CASE hadir menertibkan proyek besar, menjaga kualitas bebas cacat, memodelkan diagram, menghasilkan kode/prototipe, dan mengarsipkan 5 dokumen utama tersebut.',
      },
      {
        label:
          'Sekadar mengganti teks editor biasa untuk menulis kode mentah tanpa menyimpan rencana bisnis atau pengujian.',
        isCorrect: false,
        delta: { productivity: -12, quality: -10 },
        explanation:
          'Kurang tepat. CASE mencakup metode berbasis komputer terpadu mulai dari pemodelan diagram hingga repositori rencana bisnis, pengembangan, kebutuhan, desain, dan pengujian.',
      },
      {
        label:
          'Menghapus peran programmer sepenuhnya sehingga tidak perlu rencana kebutuhan maupun pengujian.',
        isCorrect: false,
        delta: { productivity: -10, quality: -14 },
        explanation:
          'Keliru. CASE membantu menertibkan kerja tim dan mengurangi cacat, bukan meniadakan kebutuhan atau pengujian.',
      },
    ],
  },
  {
    id: 'case-advantages-audit',
    title: 'Keuntungan Generate Kode & Pengendalian',
    situation:
      'Manajemen ingin tahu bagaimana CASE meningkatkan produktivitas dan pengendalian program dalam satu waktu.',
    options: [
      {
        label:
          'Generate kode otomatis langsung dari desain, kurangi bug sesuai standar, sederhanakan dokumentasi, serta tingkatkan keamanan & keterauditan sejak desain.',
        isCorrect: true,
        delta: { productivity: 10, quality: 10 },
        explanation:
          'Benar! Itulah paket keuntungan CASE: produktivitas lewat generate kode, kualitas bebas bug, prosedur pengendalian (keamanan, audit, error handling sejak desain), dokumentasi otomatis, dan hemat biaya/waktu/SDM.',
      },
      {
        label:
          'Mengizinkan coding tanpa standar agar cepat selesai walau dokumentasi dihilangkan demi memangkas waktu.',
        isCorrect: false,
        delta: { productivity: -10, quality: -12 },
        explanation:
          'Salah. Salah satu keuntungan utama CASE justru menegakkan standar kualitas dan menyederhanakan/mengotomatiskan dokumentasi, bukan menghilangkannya.',
      },
      {
        label:
          'Menunda penanganan kesalahan (error handling) sampai program dipakai pelanggan.',
        isCorrect: false,
        delta: { productivity: -8, quality: -14 },
        explanation:
          'Berbahaya. Prosedur pengendalian CASE menekankan keamanan, keterauditan, dan penanganan kesalahan sejak tahap desain.',
      },
    ],
  },
  {
    id: 'case-risk-mitigation',
    title: 'Mengantisipasi 3 Potensi Kerugian CASE',
    situation:
      'Sebuah studio membeli paket CASE mahal tanpa mengecek sistem operasi dan metodologi tim, lalu hasilnya mengecewakan. Apa 3 potensi kerugian CASE yang terjadi?',
    options: [
      {
        label: 'Alat tidak kompatibel, biaya investasi tinggi, dan harapan yang tidak terpenuhi/meleset dari ekspektasi.',
        isCorrect: true,
        delta: { productivity: 8, quality: 10 },
        explanation:
          'Akurat! Tanpa 4 langkah kesiapan awal, organisasi rentan terkena 3 kerugian CASE: ketidakkompatibelan, biaya tinggi, dan harapan tidak terpenuhi.',
      },
      {
        label: 'Lisensi gratis permanen, dokumentasi terlalu rapi, dan kecepatan coding terlalu tinggi.',
        isCorrect: false,
        delta: { productivity: -10, quality: -8 },
        explanation:
          'Itu bukan kerugian. Kerugian CASE yang harus diantisipasi meliputi tidak kompatibel, biaya tinggi, dan harapan tidak terpenuhi.',
      },
      {
        label: 'Kode otomatis tidak pernah membutuhkan desain dan tidak memakai sumber daya komputer.',
        isCorrect: false,
        delta: { productivity: -10, quality: -10 },
        explanation:
          'Keliru. Generate kode justru bergantung pada desain yang matang dan memerlukan investasi alat yang kompatibel.',
      },
    ],
  },
];

export const CASE_PHASE_ITEMS: CasePhaseMappingItem[] = [
  {
    id: 'ph-plan',
    taskLabel: 'Perencanaan Proyek & Estimasi Sumber Daya',
    tier: 'UPPER',
    explanation: 'Perencanaan merupakan tahap awal hulu yang masuk kelompok Upper CASE Tools.',
  },
  {
    id: 'ph-analysis',
    taskLabel: 'Analisis Kebutuhan & Pemeriksaan Konsistensi Model',
    tier: 'UPPER',
    explanation: 'Analisis sistem berada di fase hulu sehingga ditangani Upper CASE Tools.',
  },
  {
    id: 'ph-design',
    taskLabel: 'Perancangan Arsitektur Modul & Diagram Desain',
    tier: 'UPPER',
    explanation: 'Desain merupakan bagian dari Upper CASE Tools (Perencanaan, Analisis, Desain).',
  },
  {
    id: 'ph-impl',
    taskLabel: 'Implementasi Penulisan Kode Program & Komponen Web',
    tier: 'LOWER',
    explanation: 'Implementasi berada di fase hilir yang didukung Lower CASE Tools.',
  },
  {
    id: 'ph-test',
    taskLabel: 'Pengujian Fungsional, Performa, & Penjaminan Mutu',
    tier: 'LOWER',
    explanation: 'Pengujian sistem adalah cakupan utama Lower CASE Tools.',
  },
  {
    id: 'ph-maint',
    taskLabel: 'Pemeliharaan, Pelacakan Bug, & Tiket Perbaikan',
    tier: 'LOWER',
    explanation: 'Pemeliharaan pasca-rilis ditangani oleh kelompok Lower CASE Tools.',
  },
  {
    id: 'ph-integrated',
    taskLabel: 'Ekosistem Terpadu dari Perencanaan hingga Pemeliharaan',
    tier: 'INTEGRATED',
    explanation: 'Integrated CASE Tools mencakup dan menghubungkan seluruh tahap pengembangan.',
  },
];

export const CASE_TIER_DECISIONS: CaseTierDecisionScenario[] = [
  {
    id: 'tier-1',
    teamSituation:
      'Tim Analis dan Arsitek Sistem ingin memetakan rencana proyek, memeriksa konsistensi kebutuhan, dan membuat diagram desain sebelum proses coding dimulai.',
    correctTier: 'UPPER',
    options: [
      {
        tier: 'UPPER',
        label: 'Upper CASE Tools',
        explanation: 'Tepat! Upper CASE Tools khusus mendukung tahap Perencanaan, Analisis, dan Desain.',
      },
      {
        tier: 'LOWER',
        label: 'Lower CASE Tools',
        explanation: 'Lower CASE Tools berfokus pada tahap hilir: Implementasi, Pengujian, dan Pemeliharaan.',
      },
      {
        tier: 'INTEGRATED',
        label: 'Integrated CASE Tools',
        explanation: 'Integrated CASE dipakai jika kebutuhan tim sekaligus mencakup fase implementasi hingga pemeliharaan.',
      },
    ],
  },
  {
    id: 'tier-2',
    teamSituation:
      'Perusahaan membutuhkan satu platform terpadu yang mengalirkan diagram desain otomatis menjadi kode, lalu langsung terhubung ke pengujian dan pemeliharaan rilis.',
    correctTier: 'INTEGRATED',
    options: [
      {
        tier: 'UPPER',
        label: 'Upper CASE Tools',
        explanation: 'Upper CASE berhenti pada desain dan tidak menangani implementasi, pengujian, serta pemeliharaan.',
      },
      {
        tier: 'LOWER',
        label: 'Lower CASE Tools',
        explanation: 'Lower CASE tidak menangani perencanaan dan analisis awal.',
      },
      {
        tier: 'INTEGRATED',
        label: 'Integrated CASE Tools',
        explanation: 'Benar! Integrated CASE Tools menyatukan seluruh tahap pengembangan dari hulu ke hilir.',
      },
    ],
  },
];

export const UPPER_TOOL_RACK_CHALLENGES: ToolRackChallenge[] = [
  {
    id: 'rack-diagram',
    categoryName: 'Diagram Tools',
    missionTask: 'Menyusun diagram analisis, perancangan kelas, dan deployment sistem.',
    exampleTools: 'MsVisio, StarUML, VisualParadigm, Rational Rose, Sybase Power Designer',
    options: [
      {
        toolLabel: 'StarUML / VisualParadigm / MsVisio',
        isCorrect: true,
        delta: { productivity: 8, quality: 8 },
        explanation:
          'Tepat! MsVisio, StarUML, VisualParadigm, Rational Rose, dan Sybase Power Designer adalah contoh Diagram Tools.',
      },
      {
        toolLabel: 'Bugzilla / HP Quality Center',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'Bugzilla dan HP Quality Center adalah Alat Bantu Pemeliharaan (pelaporan bug & tiket), bukan Diagram Tools.',
      },
      {
        toolLabel: 'JMeter / SoapTest',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'JMeter dan SoapTest termasuk Alat Bantu Penjaminan Kualitas (QA).',
      },
    ],
  },
  {
    id: 'rack-process',
    categoryName: 'Alat Bantu Pemodelan Proses',
    missionTask: 'Memodelkan alur proses pengembangan berdasarkan kebutuhan spesifik tim.',
    exampleTools: 'EPF Composer',
    options: [
      {
        toolLabel: 'EPF Composer',
        isCorrect: true,
        delta: { productivity: 8, quality: 8 },
        explanation: 'Benar! EPF Composer digunakan untuk memodelkan proses pengembangan berdasarkan kebutuhan.',
      },
      {
        toolLabel: 'Doxygen / Adobe RoboHelp',
        isCorrect: false,
        delta: { productivity: -8, quality: -6 },
        explanation: 'Doxygen dan Adobe RoboHelp termasuk Alat Bantu Dokumentasi.',
      },
      {
        toolLabel: 'Git / Fossil',
        isCorrect: false,
        delta: { productivity: -8, quality: -6 },
        explanation: 'Git dan Fossil adalah Alat Bantu Manajemen Konfigurasi (versi & rilis).',
      },
    ],
  },
  {
    id: 'rack-pm',
    categoryName: 'Alat Bantu Manajemen Proyek',
    missionTask: 'Menghitung estimasi biaya/usaha, penjadwalan, alokasi sumber daya, & berbagi info real-time.',
    exampleTools: 'MsProject, Creative Pro Office, Trac Project, Basecamp',
    options: [
      {
        toolLabel: 'MsProject / Basecamp / Trac Project',
        isCorrect: true,
        delta: { productivity: 8, quality: 8 },
        explanation:
          'Benar! MsProject, Creative Pro Office, Trac Project, dan Basecamp adalah Alat Bantu Manajemen Proyek.',
      },
      {
        toolLabel: 'Netbeans / Eclipse',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'Netbeans dan Eclipse adalah IDE pada Alat Bantu Pemrograman.',
      },
      {
        toolLabel: 'Mockup Builder / Serena',
        isCorrect: false,
        delta: { productivity: -6, quality: -8 },
        explanation: 'Serena dan Mockup Builder termasuk Alat Bantu Prototipe.',
      },
    ],
  },
  {
    id: 'rack-docs',
    categoryName: 'Alat Bantu Dokumentasi',
    missionTask: 'Menyusun dokumentasi teknis kode sekaligus panduan kebutuhan pengguna.',
    exampleTools: 'Doxygen, DrExplain, Adobe RoboHelp',
    options: [
      {
        toolLabel: 'Doxygen / DrExplain / Adobe RoboHelp',
        isCorrect: true,
        delta: { productivity: 8, quality: 8 },
        explanation:
          'Tepat! Doxygen, DrExplain, dan Adobe RoboHelp digunakan untuk menghasilkan dokumentasi teknis dan kebutuhan pengguna.',
      },
      {
        toolLabel: 'CaseComplete / Visible Analyst',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'CaseComplete dan Visible Analyst termasuk Alat Bantu Analisis, bukan dokumentasi akhir.',
      },
      {
        toolLabel: 'Laravel / Brackets',
        isCorrect: false,
        delta: { productivity: -8, quality: -6 },
        explanation: 'Laravel dan Brackets adalah Alat Bantu Pengembangan Web.',
      },
    ],
  },
  {
    id: 'rack-analysis',
    categoryName: 'Alat Bantu Analisis',
    missionTask: 'Memeriksa konsistensi kebutuhan, ketidakakuratan diagram, redundansi data, & kelalaian.',
    exampleTools: 'Accept 360, Accompa, CaseComplete, Visible Analyst',
    options: [
      {
        toolLabel: 'Accept 360 / Accompa / CaseComplete / Visible Analyst',
        isCorrect: true,
        delta: { productivity: 8, quality: 10 },
        explanation:
          'Sempurna! Keempat piranti ini memeriksa konsistensi kebutuhan, keakuratan diagram, redundansi data, dan kelalaian analisis.',
      },
      {
        toolLabel: 'Animated Software Design',
        isCorrect: false,
        delta: { productivity: -6, quality: -8 },
        explanation: 'Animated Software Design berfokus pada perancangan struktur blok & modul (Alat Bantu Desain).',
      },
      {
        toolLabel: 'Fontello / Foundation 3',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'Fontello dan Foundation 3 digunakan untuk pengembangan antarmuka web.',
      },
    ],
  },
  {
    id: 'rack-design',
    categoryName: 'Alat Bantu Desain',
    missionTask: 'Merancang struktur blok sistem serta interkoneksi antar modul program.',
    exampleTools: 'Animated Software Design',
    options: [
      {
        toolLabel: 'Animated Software Design',
        isCorrect: true,
        delta: { productivity: 8, quality: 8 },
        explanation:
          'Benar! Animated Software Design dipakai untuk merancang struktur blok dan interkoneksi antar modul.',
      },
      {
        toolLabel: 'Fossil / Accu REV',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'Fossil dan Accu REV berfungsi untuk manajemen konfigurasi dan versi rilis.',
      },
      {
        toolLabel: 'CScope / Eclipse',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'CScope dan Eclipse merupakan alat bantu pemrograman.',
      },
    ],
  },
];

export const LOWER_TOOL_LINE_CHALLENGES: ToolRackChallenge[] = [
  {
    id: 'line-config-change',
    categoryName: 'Manajemen Konfigurasi & Pengendali Perubahan',
    missionTask:
      'Melacak perkembangan proyek otomatis, mengelola versi rilis, serta mengotomatisasi pelacakan perubahan file & kode program.',
    exampleTools: 'Fossil, Git, Accu REV',
    options: [
      {
        toolLabel: 'Fossil / Git / Accu REV (Konfigurasi) + Tracker Perubahan Kode',
        isCorrect: true,
        delta: { productivity: 8, quality: 8 },
        explanation:
          'Benar! Fossil, Git, dan Accu REV menangani manajemen konfigurasi & versi rilis, didukung Pengendali Perubahan untuk pelacakan file dan kode.',
      },
      {
        toolLabel: 'EPF Composer & Doxygen',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'EPF Composer (pemodelan proses) dan Doxygen (dokumentasi) bukan pengelola versi kode.',
      },
      {
        toolLabel: 'MsVisio & Rational Rose',
        isCorrect: false,
        delta: { productivity: -8, quality: -6 },
        explanation: 'MsVisio dan Rational Rose merupakan Diagram Tools di tahap hulu.',
      },
    ],
  },
  {
    id: 'line-ide-proto',
    categoryName: 'Alat Bantu Pemrograman (IDE) & Prototipe',
    missionTask:
      'Menyediakan IDE lengkap dengan library bawaan, emulator, & debugging serta membuat purwa-rupa simulasi aplikasi sebelum final.',
    exampleTools: 'Pemrograman: Netbeans, Eclipse, CScope · Prototipe: Serena, Mockup Builder',
    options: [
      {
        toolLabel: 'Netbeans / Eclipse / CScope (IDE) + Serena / Mockup Builder (Prototipe)',
        isCorrect: true,
        delta: { productivity: 8, quality: 8 },
        explanation:
          'Tepat! Netbeans, Eclipse, dan CScope adalah alat bantu pemrograman, sedangkan Serena dan Mockup Builder membuat purwa-rupa/simulasi.',
      },
      {
        toolLabel: 'Accept 360 / Visible Analyst + Trac Project',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'Keduanya adalah alat bantu analisis dan manajemen proyek, bukan IDE atau pembuat prototipe.',
      },
      {
        toolLabel: 'Bugzilla + DrExplain',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'Bugzilla untuk pemeliharaan bug dan DrExplain untuk dokumentasi.',
      },
    ],
  },
  {
    id: 'line-web',
    categoryName: 'Alat Bantu Pengembangan Web',
    missionTask: 'Membangun komponen tampilan web, framework aplikasi web, dan pratinjau halaman.',
    exampleTools: 'Fontello, Adobe Edge Inspect, Foundation 3, Brackets, Code Ignition, Yi, Laravel',
    options: [
      {
        toolLabel: 'Laravel / Brackets / Foundation 3 / Fontello / Adobe Edge Inspect / Yi / Code Ignition',
        isCorrect: true,
        delta: { productivity: 8, quality: 8 },
        explanation:
          'Akurat! Ketujuh perangkat lunak tersebut termasuk kelompok Alat Bantu Pengembangan Web.',
      },
      {
        toolLabel: 'Sybase Power Designer / StarUML',
        isCorrect: false,
        delta: { productivity: -8, quality: -6 },
        explanation: 'Sybase Power Designer dan StarUML adalah Diagram Tools.',
      },
      {
        toolLabel: 'AppsWatch / SoapTest',
        isCorrect: false,
        delta: { productivity: -6, quality: -8 },
        explanation: 'AppsWatch dan SoapTest termasuk Alat Bantu Penjaminan Kualitas (QA).',
      },
    ],
  },
  {
    id: 'line-qa-maint',
    categoryName: 'Penjaminan Kualitas (QA) & Pemeliharaan',
    missionTask:
      'Menguji keandalan & kontrol perubahan sebelum rilis, lalu mencatat laporan kesalahan otomatis, tiket penanganan, dan analisis akar masalah.',
    exampleTools: 'QA: SoapTest, AppsWatch, JMeter · Pemeliharaan: Bugzilla, HP Quality Center',
    options: [
      {
        toolLabel: 'SoapTest / AppsWatch / JMeter (QA) + Bugzilla / HP Quality Center (Pemeliharaan)',
        isCorrect: true,
        delta: { productivity: 8, quality: 10 },
        explanation:
          'Tepat! SoapTest, AppsWatch, & JMeter mengawal QA, sedangkan Bugzilla & HP Quality Center menangani pelaporan bug otomatis dan tiket pemeliharaan.',
      },
      {
        toolLabel: 'Basecamp / Creative Pro Office + VisualParadigm',
        isCorrect: false,
        delta: { productivity: -8, quality: -10 },
        explanation: 'Basecamp & Creative Pro Office adalah manajemen proyek, sedangkan VisualParadigm untuk diagram.',
      },
      {
        toolLabel: 'Adobe RoboHelp + Serena',
        isCorrect: false,
        delta: { productivity: -8, quality: -8 },
        explanation: 'Adobe RoboHelp untuk dokumentasi dan Serena untuk prototipe.',
      },
    ],
  },
];

export const OS_BRIDGE_CHALLENGES: OsBridgeChallenge[] = [
  {
    id: 'os-bridge-1',
    prompt:
      'Mengapa pengembang aplikasi dan CASE Tools sangat bergantung pada Sistem Operasi (OS) saat berinteraksi dengan komputer?',
    options: [
      {
        label:
          'OS menjadi penghubung pengguna, perangkat lunak, & perangkat keras, menggantikan kerumitan sinyal analog/digital menjadi model komputer yang bersih serta mengelola seluruh sumber daya.',
        isCorrect: true,
        delta: { productivity: 8, quality: 10 },
        explanation:
          'Sempurna! Tanpa OS, pengguna harus berhadapan langsung dengan sinyal analog/digital perangkat keras yang rumit. OS menyediakan model yang lebih sederhana dan mengelola sumber daya sistem.',
      },
      {
        label:
          'Karena OS hanya berfungsi sebagai aplikasi pengolah gambar diagram UML menggantikan StarUML.',
        isCorrect: false,
        delta: { productivity: -8, quality: -10 },
        explanation:
          'Keliru. Menggambar UML adalah tugas Diagram Tools, sedangkan OS menghubungkan pengguna–software–hardware dan mengatur sumber daya.',
      },
      {
        label:
          'Karena perangkat lunak aplikasi dapat menyalakan sinyal listrik CPU secara langsung tanpa perlu lapisan penghubung.',
        isCorrect: false,
        delta: { productivity: -10, quality: -10 },
        explanation:
          'Salah. Aplikasi membutuhkan Sistem Operasi agar terbebas dari kerumitan sinyal analog/digital perangkat keras.',
      },
    ],
  },
];

export const CASE_BOSS_EVAL_CASES: CaseBossScenario[] = [
  {
    id: 'boss-1',
    focusTag: 'Strategi Persiapan & Pencegahan Kerugian',
    caseBrief:
      'Sebuah sekolah ingin mengadopsi paket CASE komersial untuk 50 siswa RPL, tetapi mereka langsung membeli lisensi sebelum menentukan metodologi pengembangan dan mengecek kompatibilitas PC lab.',
    question: 'Langkah persiapan apa yang dilanggar dan risiko apa yang mengintai?',
    options: [
      {
        label:
          'Melanggar langkah ke-1 (studi teknologi ada) & ke-4 (menentukan metodologi dulu); berisiko alat tidak kompatibel, biaya tinggi terbuang, dan harapan tak terpenuhi.',
        isCorrect: true,
        delta: { productivity: 10, quality: 10 },
        explanation:
          'Tepat sekali! Penentuan metodologi dan studi teknologi eksisting wajib dilakukan sebelum membeli CASE Tools agar tidak terjebak biaya tinggi dan alat tak kompatibel.',
      },
      {
        label:
          'Tidak ada masalah karena CASE Tools langsung otomatis menciptakan metodologi kerja dan mengganti seluruh hardware lab.',
        isCorrect: false,
        delta: { productivity: -12, quality: -12 },
        explanation:
          'Keliru. CASE Tools dipilih setelah metodologi ditetapkan, dan tanpa studi teknologi hasilnya bisa tidak kompatibel serta mengecewakan.',
      },
      {
        label:
          'Cukup pasang Doxygen saja karena alat dokumentasi otomatis memperbaiki perangkat keras yang tidak kompatibel.',
        isCorrect: false,
        delta: { productivity: -10, quality: -10 },
        explanation:
          'Salah. Doxygen hanya membuat dokumentasi, tidak menyelesaikan ketidakcocokan infrastruktur maupun metodologi.',
      },
    ],
  },
  {
    id: 'boss-2',
    focusTag: 'Audit Ketepatan Alat Analisis & Desain',
    caseBrief:
      'Analis sistem menemukan ada redundansi data dan ketidakkonsistenan antara dokumen kebutuhan dan diagram, sementara arsitek modul perlu merancang blok dan interkoneksi modul.',
    question: 'Pasangan CASE Tool mana yang paling tepat dipakai keduanya?',
    options: [
      {
        label: 'CaseComplete / Visible Analyst (Alat Bantu Analisis) + Animated Software Design (Alat Bantu Desain).',
        isCorrect: true,
        delta: { productivity: 8, quality: 10 },
        explanation:
          'Akurat! Alat bantu analisis (Accept 360, Accompa, CaseComplete, Visible Analyst) mengecek konsistensi & redundansi, sedangkan Animated Software Design merancang struktur blok & interkoneksi modul.',
      },
      {
        label: 'Bugzilla (Analisis) + Fossil (Desain Blok Modul).',
        isCorrect: false,
        delta: { productivity: -10, quality: -10 },
        explanation:
          'Tertukar. Bugzilla adalah alat pemeliharaan bug dan Fossil untuk manajemen konfigurasi versi.',
      },
      {
        label: 'Fontello (Analisis Redundansi) + JMeter (Desain Modul).',
        isCorrect: false,
        delta: { productivity: -10, quality: -10 },
        explanation:
          'Salah. Fontello untuk pengembangan web dan JMeter untuk penjaminan kualitas (QA).',
      },
    ],
  },
  {
    id: 'boss-3',
    focusTag: 'Siklus Hilir: Web, QA, & Pemeliharaan',
    caseBrief:
      'Tim web sudah memakai Laravel dan Brackets, namun aplikasi sering down saat trafik tinggi serta laporan error pengguna menumpuk tanpa nomor tiket maupun pelacakan akar masalah.',
    question: 'Kombinasi Lower CASE Tools apa yang harus ditambahkan ke bengkel?',
    options: [
      {
        label: 'JMeter / SoapTest (Penjaminan Kualitas) + Bugzilla / HP Quality Center (Pemeliharaan otomatis & analisis penyebab).',
        isCorrect: true,
        delta: { productivity: 10, quality: 10 },
        explanation:
          'Tepat! QA tools seperti JMeter/SoapTest memastikan ketangguhan & kontrol mutu sebelum rilis, sementara Bugzilla/HP Quality Center mengotomatisasi pelaporan bug, tiket penanganan, dan analisis akar masalah.',
      },
      {
        label: 'EPF Composer + Rational Rose karena keduanya menguji beban web dan menerbitkan tiket bug.',
        isCorrect: false,
        delta: { productivity: -10, quality: -12 },
        explanation:
          'Salah. EPF Composer untuk pemodelan proses dan Rational Rose untuk diagram analisis/desain.',
      },
      {
        label: 'DrExplain + Creative Pro Office agar laporan error dibahas manual tanpa sistem tiket.',
        isCorrect: false,
        delta: { productivity: -10, quality: -10 },
        explanation:
          'Kurang tepat. DrExplain untuk dokumentasi dan Creative Pro Office untuk manajemen proyek, bukan QA maupun tiket bug otomatis.',
      },
    ],
  },
  {
    id: 'boss-4',
    focusTag: 'Kelompok Fase & Peran Sistem Operasi',
    caseBrief:
      'Seorang pimpinan proyek bertanya: apa beda utama Upper vs Lower vs Integrated CASE, dan mengapa Sistem Operasi disebut jembatan paling bersih di dalam mesin komputer?',
    question: 'Manakah ringkasan paling akurat sesuai modul Bab 4?',
    options: [
      {
        label:
          'Upper CASE (Perencanaan, Analisis, Desain), Lower CASE (Implementasi, Pengujian, Pemeliharaan), Integrated CASE (seluruh tahap); sedangkan OS menghubungkan pengguna–software–hardware, menyembunyikan kerumitan sinyal analog/digital, dan mengelola seluruh sumber daya.',
        isCorrect: true,
        delta: { productivity: 10, quality: 10 },
        explanation:
          'Luar biasa! Anda menguasai pemetaan penuh kelompok fase CASE sekaligus esensi Sistem Operasi sebagai jembatan pengguna–software–hardware dan pengelola sumber daya.',
      },
      {
        label:
          'Upper CASE khusus menguji bug di server, Lower CASE khusus membuat jadwal proyek, dan OS hanya menyimpan dokumen rencana bisnis.',
        isCorrect: false,
        delta: { productivity: -12, quality: -12 },
        explanation:
          'Terbalik dan keliru. Upper CASE untuk fase awal (perencanaan–desain), Lower CASE untuk fase hilir (implementasi–pemeliharaan), dan OS mengelola sumber daya serta menjembatani user–software–hardware.',
      },
      {
        label:
          'Integrated CASE hanya dipakai untuk pengembangan web, sedangkan OS berfungsi menggantikan seluruh peran Git dan IDE.',
        isCorrect: false,
        delta: { productivity: -10, quality: -12 },
        explanation:
          'Keliru. Integrated CASE mencakup seluruh tahap SDLC secara terpadu, dan OS adalah penghubung sistem, bukan pengganti Git atau IDE.',
      },
    ],
  },
];
