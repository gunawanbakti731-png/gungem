import { StageMeta } from '../types/game';

export const STARTUP_HERO_IMAGE = '/src/assets/images/startup_career_hero_1796922215246.jpg';
export const STARTUP_MATERI_IMAGE = '/src/assets/images/materi_startup_profesi_1796922214823.jpg';

export type ExecutiveRole = 'CEO' | 'CTO' | 'CFO' | 'CMO' | 'COO';

export interface StartupCrisisCase {
  id: string;
  crisisTitle: string;
  scenario: string;
  correctRole: ExecutiveRole;
  explanation: string;
}

export interface TechnopreneurDecision {
  id: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export type StudioPhase = 'Perencanaan' | 'Implementasi' | 'Pengujian';

export interface StudioPipelineTask {
  id: string;
  phase: StudioPhase;
  taskTitle: string;
  deliverable: string;
  correctRole: string;
  candidateRoles: string[];
  explanation: string;
}

export interface BrandingCardScenario {
  id: string;
  category: 'Kesan' | 'Reputasi' | 'Janji Keahlian';
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    kesanDelta: number;
    reputasiDelta: number;
    explanation: string;
  }[];
}

export interface IdeationProblem {
  id: string;
  problem: string;
  correctSource: 'Hobi' | 'Malas' | 'Sulit';
  businessIdea: string;
  correctModel: string;
  candidateModels: string[];
  explanation: string;
}

export interface PassionVisionMatch {
  id: string;
  statement: string;
  correctType: 'Passion' | 'Vision';
  explanation: string;
}

export interface StartupBossChallenge {
  id: string;
  stageTag: string;
  investorPrompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const STARTUP_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Rapat Pendiri Startup',
    location: 'Balai Eksekutif Nusantara Labs',
    summary:
      'Susun kabinet pimpinan C-Level (CEO, CTO, CFO, CMO, COO) untuk menanggapi krisis perusahaan dan ambil keputusan technopreneur.',
    xpReward: 130,
    badgeTitle: 'Arsitek Kabinet Startup',
    badgeSubtitle: 'Menguasai Technopreneurship & Struktur C-Level',
    studyVisual: {
      imageUrl: STARTUP_HERO_IMAGE,
      alt: 'Kolaborasi tim pendiri startup perangkat lunak dan gim',
      caption: 'Struktur kepemimpinan C-Level dan sikap technopreneurship di studio PLG modern.',
    },
    diagramKey: 'STARTUP_CLEVEL',
    studyNotes: [
      {
        heading: 'Pengertian & Sikap Technopreneurship',
        points: [
          'Technopreneurship adalah wirausahawan yang memanfaatkan teknologi untuk menciptakan produk atau solusi inovatif sehingga mengubah cara kerja tradisional menjadi lebih efektif.',
          'Empat sikap kunci technopreneur: berani bereksperimen dengan teknologi baru, kuat dalam problem solving, cermat mengambil keputusan di situasi tidak pasti, dan mampu menyusun strategi implementasi bisnis.',
        ],
      },
      {
        heading: 'Jajaran Eksekutif Startup (C-Level)',
        points: [
          'CEO (Chief Executive Officer): pimpinan tertinggi, penentu arah visi perusahaan, dan wakil utama perusahaan kepada investor maupun publik.',
          'CTO (Chief Technology Officer): penanggung jawab kualitas teknis akhir, arsitektur teknologi, tim engineering, serta proses pelaksanaan pengembangan.',
          'CFO (Chief Financial Officer): mengelola keuangan, pembukuan, penggalangan dana (fundraising), serta penganggaran modal startup.',
          'CMO (Chief Marketing Officer): merancang strategi pemasaran, akuisisi pengguna, riset pasar, dan promosi produk.',
          'COO (Chief Operating Officer): mengatur organisasi perusahaan, manajemen karyawan/SDM, serta kelancaran operasional kantor sehari-hari.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Studio Produksi Perangkat Lunak & Gim',
    location: 'Lantai Produksi Digital',
    summary:
      'Tugaskan 10 profesi teknis PLG secara berurutan dari Perencanaan (Pra-Produksi), Implementasi, hingga Pengujian (QA/Tester).',
    xpReward: 150,
    badgeTitle: 'Sutradara Alur Produksi PLG',
    badgeSubtitle: 'Menguasai 10 Profesi Perencanaan, Implementasi, & Pengujian',
    studyVisual: {
      imageUrl: STARTUP_MATERI_IMAGE,
      alt: 'Ilustrasi alur kerja profesi perangkat lunak dan gim',
      caption: 'Kolaborasi lintas divisi mulai dari pra-produksi hingga penjaminan mutu.',
    },
    diagramKey: 'STARTUP_PLG_ROLES',
    studyNotes: [
      {
        heading: 'Tahap 1 · Perencanaan (Pra-Produksi)',
        points: [
          'Game Designer: menyusun konsep awal di tahap pra-produksi seperti membuat mockup gim, storyboard, aturan main, dan penentuan genre.',
          'System Analyst: menganalisis kebutuhan sistem, alur proses bisnis, dan spesifikasi teknis sebelum pengkodean dimulai.',
          'Data Analyst: mengolah dan menganalisis data pengguna, metrik pasar, atau pola performa untuk dasar keputusan tim.',
        ],
      },
      {
        heading: 'Tahap 2 · Implementasi (Produksi)',
        points: [
          'UI Designer: merancang tampilan antarmuka (ikon, tipografi, tata letak layar) agar estetis dan menarik secara visual.',
          'UX Designer: memastikan kenyamanan, kemudahan navigasi, dan manfaat nyata dalam pengalaman pengguna.',
          'Game Artist: menciptakan aset visual gim yang menarik (karakter, latar, efek 2D/3D).',
          'Front End Developer: membangun tampilan halaman web atau antarmuka interaktif yang langsung dilihat pengguna.',
          'Back End Developer: membangun logika bisnis, server, basis data, dan aksi di balik layar web/aplikasi.',
          'Software Engineer: menerapkan prinsip serta teknik rekayasa perangkat lunak secara sistematis agar sistem skalabel dan tangguh.',
        ],
      },
      {
        heading: 'Tahap 3 · Pengujian (Quality Assurance)',
        points: [
          'Quality Assurance (QA) / Tester: menguji produk secara menyeluruh untuk menemukan bug, cacat logika, dan menjamin mutu sebelum dirilis ke publik.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Panggung Citra & Portofolio',
    location: 'Galeri Personal Branding',
    summary:
      'Bangun Brand Value profesional dengan menyeimbangkan Kesan dan Reputasi serta menepati janji keahlian di hadapan rekruter & investor.',
    xpReward: 140,
    badgeTitle: 'Kurator Brand Value',
    badgeSubtitle: 'Menjaga Keseimbangan Kesan, Reputasi, & Konsistensi Janji',
    studyVisual: {
      imageUrl: STARTUP_MATERI_IMAGE,
      alt: 'Galeri pameran portofolio personal branding',
      caption: 'Brand Value lahir dari perpaduan Kesan positif dan Reputasi kompetensi yang terbukti.',
    },
    diagramKey: 'STARTUP_BRANDING',
    studyNotes: [
      {
        heading: 'Konsep Personal Branding: Kesan + Reputasi = Brand Value',
        points: [
          'Personal branding adalah citra diri dan "janji" kualitas yang harus ditepati secara konsisten di dunia nyata maupun digital.',
          'Kesan dibentuk oleh ucapan, penampilan rapi, bahasa tubuh meyakinkan, dan kepribadian yang ramah serta profesional.',
          'Reputasi dibentuk oleh wawasan pengetahuan yang luas, keterampilan teknis tinggi, dan pengalaman nyata (proyek/portofolio).',
        ],
      },
      {
        heading: 'Manfaat Personal Branding untuk Karier & Startup',
        points: [
          'Dianggap sebagai ahli di bidangnya oleh rekan kerja, klien, maupun investor.',
          'Reputasi dan kepercayaan meningkat sehingga peluang kerja atau pendanaan terbuka lebih lebar.',
          'Memperoleh penghargaan atas karya serta mendapatkan rekomendasi otomatis dari orang lain.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Inkubator Ide Bisnis PLG',
    location: 'Hub Inovasi & Peluang Usaha',
    summary:
      'Ubah masalah harian menjadi peluang bisnis dari 3 sumber ide (Hobi, Malas, Sulit), pilih model bisnis PLG, dan selaraskan Passion & Vision.',
    xpReward: 150,
    badgeTitle: 'Inkubator Bisnis Digital',
    badgeSubtitle: 'Mengubah Masalah Menjadi Model Usaha Bervisi Jelas',
    studyVisual: {
      imageUrl: STARTUP_HERO_IMAGE,
      alt: 'Ruang diskusi inkubator ide bisnis PLG',
      caption: 'Pengamatan lingkungan usaha, tiga sumber ide bisnis, dan model usaha bidang PLG.',
    },
    diagramKey: 'STARTUP_BUSINESS_IDEAS',
    studyNotes: [
      {
        heading: 'Pengamatan Lingkungan & Penilaian Risiko Usaha',
        points: [
          'Amati 5 faktor lingkungan usaha: kondisi ekonomi, peta persaingan, kebutuhan pasar, perkembangan teknologi, serta letak geografi.',
          'Nilai risiko dan imbalan berdasarkan: lama masa peluang, keadaan pasar/industri, tujuan & kompetensi pengusaha, kondisi lingkungan, dan tingkat persaingan.',
        ],
      },
      {
        heading: '3 Sumber Ide Bisnis & 6 Peluang Usaha PLG',
        points: [
          'Hobi: peluang dari hal yang disukai (contoh: jual beli diamond/item gim, aksesori gaming).',
          'Malas: mengatasi keengganan manusia bergerak (contoh: aplikasi transportasi online, ojek/kurir pesan-antar, perpesanan instan).',
          'Sulit: mempermudah urusan rumit (contoh: aplikasi navigasi pencari alamat).',
          '6 Model Peluang Bisnis PLG: Web Development, SaaS & Mobile Apps Development, Layanan Digital Marketing, VAR (Value-Added Reseller), Konsultan Big Data, serta Kreator Theme & Plugin CMS.',
        ],
      },
      {
        heading: 'Passion vs Vision',
        points: [
          'Passion: semangat/antusiasme melakukan sesuatu dengan senang hati meski tanpa imbalan materi dan tetap memberi manfaat.',
          'Vision: visi atau gambaran realistis tentang tujuan jangka pendek maupun jangka panjang yang ingin dicapai oleh pendiri startup.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Demo Day & Uji Kompetensi',
    location: 'Auditorium Investor Nasional (Boss Stage)',
    summary:
      'Hadapi panel dewan investor! Selesaikan simulasi pitching lintas materi C-Level, siklus profesi PLG, personal branding, dan peluang usaha.',
    xpReward: 180,
    badgeTitle: 'Founder & Technopreneur Unggul',
    badgeSubtitle: 'Lulus Sidang Demo Day Startup PLG',
    studyVisual: {
      imageUrl: STARTUP_HERO_IMAGE,
      alt: 'Presentasi Demo Day di hadapan panel investor',
      caption: 'Ujian komprehensif membangun startup teknologi yang berdaya saing dan bereputasi.',
    },
    diagramKey: 'STARTUP_PASSION_VISION',
    studyNotes: [
      {
        heading: 'Checklist Kesiapan Demo Day Technopreneur',
        points: [
          'Pastikan pembagian tugas C-Level (CEO, CTO, CFO, CMO, COO) jelas dan tim teknis PLG bekerja sesuai urutan Perencanaan → Implementasi → Pengujian.',
          'Tunjukkan Brand Value (Kesan + Reputasi) yang konsisten dengan janji keahlian produk.',
          'Sajikan model bisnis PLG berbasis riset lingkungan, penilaian risiko, sumber ide nyata (Hobi/Malas/Sulit), serta keselarasan Passion dan Vision.',
        ],
      },
    ],
  },
];

export const STARTUP_POS1_CRISES: StartupCrisisCase[] = [
  {
    id: 'crisis-cto',
    crisisTitle: 'Server Rilis Gim Alami Lonjakan Error',
    scenario:
      'Menjelang peluncuran beta, kualitas kode arsitektur server menurun dan tim pengembang butuh keputusan penjaminan kualitas teknis akhir serta alur kerja rekayasa.',
    correctRole: 'CTO',
    explanation:
      'CTO (Chief Technology Officer) bertanggung jawab atas kualitas teknis akhir, kepemimpinan tim teknologi, serta proses pelaksanaan pengembangan.',
  },
  {
    id: 'crisis-cfo',
    crisisTitle: 'Kas Operasional Menipis Sebelum Seri Pendanaan',
    scenario:
      'Startup perlu menyusun pembukuan arus kas yang rapi, menganggarkan ulang biaya cloud bulanan, dan menyiapkan materi penggalangan dana investor.',
    correctRole: 'CFO',
    explanation:
      'CFO (Chief Financial Officer) bertugas mengelola keuangan perusahaan, pembukuan, penganggaran, dan strategi penggalangan dana.',
  },
  {
    id: 'crisis-cmo',
    crisisTitle: 'Unduhan Aplikasi Stagnan di Minggu Pertama',
    scenario:
      'Produk sudah siap pakai, tetapi pasar belum mengenal merek startup kita. Dibutuhkan kampanye promosi digital dan strategi pemasaran terarah.',
    correctRole: 'CMO',
    explanation:
      'CMO (Chief Marketing Officer) memimpin strategi pemasaran, perluasan jangkauan pasar, dan promosi produk kepada pengguna.',
  },
  {
    id: 'crisis-coo',
    crisisTitle: 'Jadwal Kerja Tim Lintas Divisi Bentrok',
    scenario:
      'Jumlah karyawan bertambah cepat namun aturan jam kerja, koordinasi ruang kantor, dan tata kelola organisasi harian mulai kacau.',
    correctRole: 'COO',
    explanation:
      'COO (Chief Operating Officer) mengatur organisasi perusahaan, pengelolaan karyawan, serta kelancaran operasional kantor sehari-hari.',
  },
  {
    id: 'crisis-ceo',
    crisisTitle: 'Undangan Forum Mitra Strategis Nasional',
    scenario:
      'Kementerian dan mitra korporasi meminta pimpinan utama startup hadir untuk menentukan arah kerja sama strategis dan mewakili perusahaan.',
    correctRole: 'CEO',
    explanation:
      'CEO (Chief Executive Officer) berperan sebagai pimpinan tertinggi dan wakil resmi perusahaan dalam mengambil arah keputusan strategis.',
  },
];

export const STARTUP_POS1_TECHNO_DECISIONS: TechnopreneurDecision[] = [
  {
    id: 'tp-1',
    prompt:
      'Sebagai seorang technopreneur, toko kelontong di sekitar Anda masih mencatat stok secara manual di buku tulis dan sering salah hitung. Sikap manakah yang paling mencerminkan technopreneurship?',
    options: [
      {
        label: 'Mengubah cara kerja tradisional dengan merancang aplikasi kasir & stok sederhana, lalu berani menguji coba ke pedagang sekitar.',
        isCorrect: true,
        explanation:
          'Benar! Technopreneur memanfaatkan teknologi untuk menciptakan solusi inovatif yang mengubah cara kerja tradisional, didukung keberanian bereksperimen dan problem solving.',
      },
      {
        label: 'Menunggu perusahaan raksasa membuat sistem serupa lalu sekadar meniru brosurnya tanpa menguji masalah pengguna.',
        isCorrect: false,
        explanation:
          'Kurang tepat. Technopreneur menuntut keberanian bereksperimen, problem solving langsung, dan strategi implementasi sendiri.',
      },
    ],
  },
  {
    id: 'tp-2',
    prompt:
      'Prototipe fitur AI rekomendasi buku di aplikasi Anda gagal memberi hasil akurat saat uji awal. Langkah apa yang sesuai dengan sikap technopreneur?',
    options: [
      {
        label: 'Mengevaluasi akar masalah (problem solving), menyesuaikan model data, dan mengambil keputusan iterasi strategi implementasi.',
        isCorrect: true,
        explanation:
          'Tepat! Kegagalan eksperimen adalah bagian dari proses. Technopreneur menyelesaikan masalah dengan analisis dan keputusan implementasi yang terukur.',
      },
      {
        label: 'Langsung menutup startup tanpa mengevaluasi penyebab kesalahan teknis maupun kebutuhan pengguna.',
        isCorrect: false,
        explanation:
          'Keliru. Sikap technopreneur mengutamakan ketangguhan problem solving dan keberanian bereksperimen.',
      },
    ],
  },
];

export const STARTUP_POS2_PIPELINE: StudioPipelineTask[] = [
  {
    id: 'task-gd',
    phase: 'Perencanaan',
    taskTitle: 'Menyusun Mockup Gim, Storyboard, & Genre',
    deliverable: 'Dokumen pra-produksi: alur cerita, sketsa layar, dan genre RPG edukasi.',
    correctRole: 'Game Designer',
    candidateRoles: ['Game Designer', 'Game Artist', 'Front End Developer', 'QA / Tester'],
    explanation:
      'Game Designer bekerja di tahap pra-produksi (perencanaan) untuk membuat mockup gim, storyboard, serta menentukan genre dan mekanika permainan.',
  },
  {
    id: 'task-sa',
    phase: 'Perencanaan',
    taskTitle: 'Menganalisis Alur Sistem & Kebutuhan Fitur',
    deliverable: 'Spesifikasi proses bisnis, struktur alur data, dan kebutuhan fungsional aplikasi.',
    correctRole: 'System Analyst',
    candidateRoles: ['System Analyst', 'Back End Developer', 'UI Designer', 'CMO'],
    explanation:
      'System Analyst melakukan analisis menyeluruh terhadap kebutuhan dan rancangan sistem sebelum tim programmer menulis kode.',
  },
  {
    id: 'task-da',
    phase: 'Perencanaan',
    taskTitle: 'Mengolah Data Perilaku Pengguna & Riset Metrik',
    deliverable: 'Laporan insight tren penggunaan untuk menentukan prioritas fitur.',
    correctRole: 'Data Analyst',
    candidateRoles: ['Data Analyst', 'UX Designer', 'Software Engineer', 'COO'],
    explanation:
      'Data Analyst menganalisis kumpulan data menjadi informasi bermakna sebagai bahan perencanaan pengembangan produk.',
  },
  {
    id: 'task-uiux',
    phase: 'Implementasi',
    taskTitle: 'Merancang Tampilan Antarmuka Menarik & Kenyamanan Alur Pakai',
    deliverable: 'Sistem visual tombol/warna yang estetis sekaligus alur navigasi nyaman bagi pengguna.',
    correctRole: 'UI / UX Designer',
    candidateRoles: ['UI / UX Designer', 'Back End Developer', 'Data Analyst', 'QA / Tester'],
    explanation:
      'UI Designer fokus pada tampilan antarmuka yang menarik, sedangkan UX Designer memastikan kenyamanan dan manfaat pengalaman pengguna.',
  },
  {
    id: 'task-ga',
    phase: 'Implementasi',
    taskTitle: 'Menggambar Aset Visual Karakter & Latar Gim',
    deliverable: 'Sprite karakter, ilustrasi latar arena, dan ikon visual gim.',
    correctRole: 'Game Artist',
    candidateRoles: ['Game Artist', 'Game Designer', 'System Analyst', 'CFO'],
    explanation:
      'Game Artist bertugas memproduksi seluruh visual dan aset grafis gim agar menarik dan sesuai arahan Game Designer.',
  },
  {
    id: 'task-fe',
    phase: 'Implementasi',
    taskTitle: 'Mengubah Desain Menjadi Tampilan Halaman Web Interaktif',
    deliverable: 'Halaman web responsif yang tampil langsung di browser pengguna.',
    correctRole: 'Front End Developer',
    candidateRoles: ['Front End Developer', 'Back End Developer', 'QA / Tester', 'Data Analyst'],
    explanation:
      'Front End Developer membangun tampilan halaman web beserta interaksi antarmuka yang dilihat langsung oleh pengguna.',
  },
  {
    id: 'task-be',
    phase: 'Implementasi',
    taskTitle: 'Membangun Logika Server, Autentikasi, & Aksi di Balik Web',
    deliverable: 'API pengolahan data, penyimpanan skor aman, dan logika server.',
    correctRole: 'Back End Developer',
    candidateRoles: ['Back End Developer', 'Front End Developer', 'UI / UX Designer', 'Game Artist'],
    explanation:
      'Back End Developer menangani logika serta aksi di balik web/aplikasi agar data berjalan akurat dan aman.',
  },
  {
    id: 'task-se',
    phase: 'Implementasi',
    taskTitle: 'Menerapkan Prinsip Rekayasa Perangkat Lunak Terstruktur',
    deliverable: 'Arsitektur kode modular yang mudah dirawat dan diskalakan.',
    correctRole: 'Software Engineer',
    candidateRoles: ['Software Engineer', 'CMO', 'Game Designer', 'Data Analyst'],
    explanation:
      'Software Engineer menerapkan prinsip dan teknik rekayasa perangkat lunak secara sistematis dalam membangun sistem.',
  },
  {
    id: 'task-qa',
    phase: 'Pengujian',
    taskTitle: 'Uji Coba Produk, Pelacakan Bug, & Penjaminan Mutu Rilis',
    deliverable: 'Laporan pengujian skenario lengkap sehingga produk bebas bug fatal saat rilis.',
    correctRole: 'Quality Assurance (QA) / Tester',
    candidateRoles: ['Quality Assurance (QA) / Tester', 'Front End Developer', 'System Analyst', 'UI / UX Designer'],
    explanation:
      'Quality Assurance (QA) / Tester berada di tahap pengujian untuk memastikan kualitas produk terjamin sebelum sampai ke tangan pengguna.',
  },
];

export const STARTUP_POS3_BRANDING: BrandingCardScenario[] = [
  {
    id: 'brand-1',
    category: 'Kesan',
    prompt:
      'Anda diundang wawancara sebagai kandidat Junior Front End Developer. Bagaimana Anda membangun elemen KESAN pertama yang kuat?',
    options: [
      {
        label: 'Berpakaian rapi, menyapa dengan tutur kata sopan, menjaga kontak mata (bahasa tubuh terbuka), dan bersikap antusias.',
        isCorrect: true,
        kesanDelta: 35,
        reputasiDelta: 5,
        explanation:
          'Tepat! Kesan dalam personal branding terbentuk dari ucapan, penampilan, bahasa tubuh, dan kepribadian saat berinteraksi.',
      },
      {
        label: 'Datang terlambat dengan kaus kusut lalu berbicara ketus sambil menunduk menatap ponsel.',
        isCorrect: false,
        kesanDelta: -15,
        reputasiDelta: 0,
        explanation:
          'Keliru. Penampilan, ucapan, dan bahasa tubuh yang buruk langsung meruntuhkan kesan pertama sebelum kompetensi Anda dinilai.',
      },
    ],
  },
  {
    id: 'brand-2',
    category: 'Reputasi',
    prompt:
      'Untuk memperkuat elemen REPUTASI sebagai calon Software Engineer atau Game Artist, bukti apakah yang paling meyakinkan rekruter?',
    options: [
      {
        label: 'Menunjukkan portofolio proyek nyata, keterampilan teknis teruji, serta menjelaskan wawasan solusi dari pengalaman magang/lomba.',
        isCorrect: true,
        kesanDelta: 5,
        reputasiDelta: 35,
        explanation:
          'Benar! Reputasi dibangun oleh wawasan pengetahuan, keterampilan tinggi, dan pengalaman nyata sehingga orang mengakui keahlian Anda.',
      },
      {
        label: 'Membuat klaim "Pakar Teknologi Dunia" di bio media sosial tanpa satu pun proyek atau bukti keterampilan.',
        isCorrect: false,
        kesanDelta: 0,
        reputasiDelta: -15,
        explanation:
          'Salah. Klaim kosong tanpa wawasan, keterampilan tinggi, dan pengalaman tidak membentuk reputasi—justru merusak kredibilitas.',
      },
    ],
  },
  {
    id: 'brand-3',
    category: 'Janji Keahlian',
    prompt:
      'Anda mempromosikan diri sebagai UI/UX Designer yang "ramah aksesibilitas & tepat waktu". Klien memberi proyek uji coba pertama. Apa arti "janji" dalam personal branding?',
    options: [
      {
        label: 'Menepati konsistensi kualitas desain aksesibel dan menyerahkan hasil tepat waktu sehingga memicu rekomendasi otomatis dari klien.',
        isCorrect: true,
        kesanDelta: 20,
        reputasiDelta: 25,
        explanation:
          'Tepat! Personal branding adalah janji kualitas yang harus ditepati konsisten. Manfaatnya: dianggap ahli, reputasi naik, dihargai, dan mendapat rekomendasi otomatis.',
      },
      {
        label: 'Menunda pekerjaan berminggu-minggu karena menganggap reputasi lama sudah cukup membuat klien tetap bertahan.',
        isCorrect: false,
        kesanDelta: -10,
        reputasiDelta: -20,
        explanation:
          'Keliru. Mengingkari janji kualitas menghancurkan Brand Value yang telah dibangun susah payah.',
      },
    ],
  },
  {
    id: 'brand-4',
    category: 'Reputasi',
    prompt:
      'Manakah pernyataan yang paling akurat mengenai manfaat utama personal branding yang kuat bagi siswa lulusan baru maupun wirausahawan?',
    options: [
      {
        label: 'Dianggap ahli di bidangnya, reputasi meningkat, memperoleh penghargaan, dan mendapat rekomendasi otomatis dari orang lain.',
        isCorrect: true,
        kesanDelta: 15,
        reputasiDelta: 25,
        explanation:
          'Benar sekali! Keempat manfaat itulah yang mendorong lulusan baru cepat direkrut dan startup lebih mudah dipercaya pelanggan maupun investor.',
      },
      {
        label: 'Menjamin produk langsung laku meskipun kualitas aplikasi penuh bug dan layanan buruk.',
        isCorrect: false,
        kesanDelta: 0,
        reputasiDelta: -15,
        explanation:
          'Salah. Personal branding tidak menutupi produk rusak—ia justru menuntut konsistensi kualitas nyata.',
      },
    ],
  },
];

export const STARTUP_POS4_IDEATION: IdeationProblem[] = [
  {
    id: 'idea-hobi',
    problem:
      'Banyak pelajar gemar bermain gim kompetitif dan rutin membutuhkan voucher diamond/item resmi serta aksesori gaming terpercaya.',
    correctSource: 'Hobi',
    businessIdea: 'Platform Top-Up Diamond Resmi & Toko Perlengkapan Gaming Terverifikasi',
    correctModel: 'VAR (Value-Added Reseller)',
    candidateModels: [
      'VAR (Value-Added Reseller)',
      'Konsultan Big Data',
      'Kreator Theme & Plugin CMS',
      'SaaS & Mobile Apps Development',
    ],
    explanation:
      'Peluang dari kegemaran bermain gim berasal dari sumber HOBI. Menjual ulang voucher/perangkat dengan nilai tambah layanan resmi merupakan contoh model VAR (Value-Added Reseller).',
  },
  {
    id: 'idea-malas',
    problem:
      'Warga malas keluar rumah di siang terik untuk membeli makan siang atau mengantarkan dokumen ke lokasi lain.',
    correctSource: 'Malas',
    businessIdea: 'Aplikasi Layanan Pesan-Antar & Transportasi Online Berbasis Langganan Toko',
    correctModel: 'SaaS & Mobile Apps Development',
    candidateModels: [
      'SaaS & Mobile Apps Development',
      'Kreator Theme & Plugin CMS',
      'Konsultan Big Data',
      'Layanan Digital Marketing',
    ],
    explanation:
      'Keengganan bergerak secara manual (seperti transportasi online & perpesanan) adalah sumber ide MALAS. Membangun produk aplikasi mobile/layanan cloud merupakan peluang SaaS & Mobile Apps Development.',
  },
  {
    id: 'idea-sulit',
    problem:
      'Pengunjung kota sering kesulitan menemukan alamat gang sempit serta rute tercepat saat jam sibuk, sementara pemilik UMKM butuh situs profil agar mudah ditemukan di pencarian.',
    correctSource: 'Sulit',
    businessIdea: 'Web Direktori Peta Lokal UMKM & Integrasi Navigasi Alamat Akurat',
    correctModel: 'Web Development',
    candidateModels: [
      'Web Development',
      'VAR (Value-Added Reseller)',
      'Layanan Digital Marketing',
      'Konsultan Big Data',
    ],
    explanation:
      'Menyelesaikan urusan rumit mencari alamat berangkat dari sumber ide SULIT (seperti aplikasi navigasi), dan membangun portal web direktori bisnis termasuk peluang Web Development.',
  },
  {
    id: 'idea-cms-data',
    problem:
      'Ratusan toko online berbasis WordPress sulit membuat tampilan etalase cepat dan gagal membaca data pola pembelian pelanggan mereka.',
    correctSource: 'Sulit',
    businessIdea: 'Paket Template E-Commerce Cepat untuk WordPress & Dasbor Analisis Data Pelanggan',
    correctModel: 'Kreator Theme & Plugin CMS',
    candidateModels: [
      'Kreator Theme & Plugin CMS',
      'VAR (Value-Added Reseller)',
      'SaaS & Mobile Apps Development',
      'Web Development',
    ],
    explanation:
      'Membuat template/fitur tambahan untuk platform seperti WordPress adalah peluang Kreator Theme & Plugin CMS, melengkapi peluang Konsultan Big Data dan Digital Marketing.',
  },
];

export const STARTUP_POS4_PASSION_VISION: PassionVisionMatch[] = [
  {
    id: 'pv-1',
    statement:
      'Raka tetap bersemangat merancang mekanika gim edukasi anak setiap akhir pekan dengan senang hati meski belum dibayar karena melihat adik-adiknya terbantu belajar.',
    correctType: 'Passion',
    explanation:
      'Passion adalah semangat/antusiasme melakukan suatu kegiatan dengan senang hati meski tanpa imbalan materi dan tetap memberi manfaat.',
  },
  {
    id: 'pv-2',
    statement:
      'Dalam 1 tahun menembus 50 sekolah mitra di Jawa-Bali, dan dalam 5 tahun menjadi platform edukasi gim interaktif utama di Asia Tenggara.',
    correctType: 'Vision',
    explanation:
      'Vision (visi) adalah gambaran realistis mengenai tujuan jangka pendek maupun jangka panjang yang ingin dicapai oleh pengusaha/startup.',
  },
];

export const STARTUP_POS5_BOSS: StartupBossChallenge[] = [
  {
    id: 'boss-1',
    stageTag: 'Panel 1 · Struktur C-Level',
    investorPrompt:
      'Investor bertanya: "Jika startup Anda kehabisan anggaran promosi sekaligus mengalami kebuntuan koordinasi karyawan kantor, dua posisi C-Level mana yang wajib segera berkoordinasi?"',
    options: [
      {
        label: 'CFO (penganggaran dana), CMO (strategi pemasaran), dan COO (pengaturan karyawan & operasional kantor)',
        isCorrect: true,
        explanation:
          'Tepat! CFO mengatur penganggaran dan dana, CMO mengarahkan strategi pemasaran, dan COO menata organisasi karyawan serta operasional kantor.',
      },
      {
        label: 'Game Artist untuk pembukuan dana dan QA Tester untuk strategi promosi nasional',
        isCorrect: false,
        explanation:
          'Keliru. Game Artist dan QA Tester adalah profesi teknis produksi/pengujian, bukan jajaran eksekutif keuangan, pemasaran, atau operasional.',
      },
    ],
  },
  {
    id: 'boss-2',
    stageTag: 'Panel 2 · Siklus Profesi PLG',
    investorPrompt:
      'Dewan teknis memeriksa alur kerja studio: "Manakah urutan kolaborasi profesi yang tepat dari Pra-Produksi, Implementasi, hingga Pengujian sebelum aplikasi web dirilis?"',
    options: [
      {
        label: 'System Analyst & Game/UI/UX Design di awal → Front End, Back End, & Software Engineer saat implementasi → QA / Tester di pengujian akhir',
        isCorrect: true,
        explanation:
          'Benar! Tahap perencanaan (System Analyst, Data Analyst, Game Designer) mendahului implementasi (UI/UX, Game Artist, Front End, Back End, Software Engineer) dan diakhiri QA / Tester.',
      },
      {
        label: 'QA / Tester merilis aplikasi lebih dulu baru kemudian System Analyst membuat rencana sistemnya',
        isCorrect: false,
        explanation:
          'Salah fatal. Pengujian QA hanya bisa dilakukan setelah perencanaan dan implementasi selesai dikerjakan.',
      },
    ],
  },
  {
    id: 'boss-3',
    stageTag: 'Panel 3 · Personal Branding',
    investorPrompt:
      'Investor mengamati profil pendiri: "Mengapa pendiri startup yang baru merintis tetap harus menjaga Personal Branding secara konsisten?"',
    options: [
      {
        label: 'Karena perpaduan Kesan dan Reputasi membentuk Brand Value—janji kualitas yang membuat pendiri dianggap ahli, dihargai, dan direkomendasikan otomatis.',
        isCorrect: true,
        explanation:
          'Sempurna! Kesan + Reputasi = Brand Value, dan menepati janji keahlian menghasilkan kepercayaan serta rekomendasi otomatis.',
      },
      {
        label: 'Agar bisa menyembunyikan kekurangan wawasan dan pengalaman teknis selamanya dari investor',
        isCorrect: false,
        explanation:
          'Salah. Personal branding justru menuntut reputasi nyata (wawasan, keterampilan tinggi, pengalaman) dan janji yang ditepati.',
      },
    ],
  },
  {
    id: 'boss-4',
    stageTag: 'Panel 4 · Peluang Usaha & Lingkungan',
    investorPrompt:
      'Juri menanyakan validasi ide usaha: "Apa saja 5 faktor lingkungan usaha dan 3 sumber ide bisnis utama yang Anda gunakan sebelum memilih model bisnis PLG?"',
    options: [
      {
        label: 'Mengamati ekonomi, persaingan, pasar, teknologi, & geografi, lalu menggali peluang dari sumber Hobi, Malas, atau Sulit (misal menjadi Konsultan Big Data atau SaaS).',
        isCorrect: true,
        explanation:
          'Benar! Pengamatan 5 faktor lingkungan usaha + 5 penilaian risiko (lama peluang, keadaan pasar, tujuan/kompetensi, lingkungan, persaingan) memandu ide dari Hobi/Malas/Sulit.',
      },
      {
        label: 'Menebak ide tanpa riset pasar dan tanpa mempertimbangkan lama peluang, kondisi lingkungan, maupun persaingan.',
        isCorrect: false,
        explanation:
          'Keliru. Pengusaha wajib mengamati lingkungan usaha dan menilai risiko serta imbalan sebelum mengeksekusi model bisnis.',
      },
    ],
  },
  {
    id: 'boss-5',
    stageTag: 'Panel 5 · Technopreneurship, Passion & Vision',
    investorPrompt:
      'Pertanyaan penutup Demo Day: "Bagaimana membedakan Passion dan Vision agar startup PLG Anda bertahan dalam jangka panjang?"',
    options: [
      {
        label: 'Passion adalah antusiasme berkarya dengan senang hati memberi manfaat meski tanpa imbalan, sedangkan Vision adalah gambaran realistis target jangka pendek & panjang startup.',
        isCorrect: true,
        explanation:
          'Luar biasa! Passion menjaga nyala semangat saat tantangan berat, sementara Vision memberi kompas realistis arah pertumbuhan jangka pendek dan panjang.',
      },
      {
        label: 'Passion adalah daftar gaji bulanan karyawan, sedangkan Vision adalah tampilan warna logo perusahaan.',
        isCorrect: false,
        explanation:
          'Kurang tepat. Passion berkaitan dengan semangat/antusiasme bermanfaat tanpa pamrih, sedangkan Vision adalah tujuan realistis jangka pendek dan panjang.',
      },
    ],
  },
];
