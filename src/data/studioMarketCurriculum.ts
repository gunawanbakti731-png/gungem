import { StageMeta } from '../types/game';

export const STUDIO_MARKET_HERO_IMAGE = '/src/assets/images/studio_market_hero_1796924839021.jpg';
export const STUDIO_MARKET_MATERI_IMAGE = '/src/assets/images/materi_sdlc_gdlc_4p_1796924840271.jpg';

export interface ProcessScenarioQuestion {
  id: string;
  topic: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface RpplAllocationItem {
  id: string;
  taskTitle: string;
  context: string;
  correctRole: 'Project Manager' | 'System Analyst' | 'Developer' | 'Tester';
  explanation: string;
}

export interface SdlcDistroScenario {
  id: string;
  category: 'SDLC Model' | 'Pemodelan Analisis & Desain' | 'Jalur Distribusi';
  clientBrief: string;
  correctChoice: string;
  options: string[];
  explanation: string;
}

export interface GdlcGateCase {
  id: string;
  phaseFocus: string;
  buildCondition: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface Marketing4pScenario {
  id: string;
  pillarFocus: string;
  marketBrief: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface StudioMarketBossCase {
  id: string;
  stageContext: string;
  scenario: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const PROCESS_FRAMEWORK_ORDER = [
  'Communication',
  'Planning',
  'Modelling',
  'Construction',
  'Deployment',
] as const;

export const GDLC_PHASE_ORDER = [
  'Initiation',
  'Pre-production',
  'Production',
  'Testing',
  'Beta',
  'Release',
] as const;

export const POS1_COMMUNICATION_QUESTIONS: ProcessScenarioQuestion[] = [
  {
    id: 'sm-p1-1',
    topic: 'Hakikat Rekayasa Perangkat Lunak',
    prompt:
      'Direktur studio bertanya mengapa tim tidak langsung merakit perangkat lunak seperti pabrik perangkat keras di ban berjalan. Manakah prinsip Rekayasa Perangkat Lunak yang paling tepat?',
    options: [
      {
        label:
          'Perangkat lunak direkayasa, bukan dimanufaktur—bertumpu pada fokus kualitas dengan lapisan proses, metode, dan alat bantu (tools)',
        isCorrect: true,
        explanation:
          'Tepat! Menurut prinsip RPL, perangkat lunak direkayasa (engineered) di atas fondasi fokus kualitas yang ditopang lapisan proses, metode teknis, dan alat bantu (tools), bukan diproduksi massal seperti manufaktur fisik.',
      },
      {
        label:
          'Perangkat lunak selalu diproduksi berulang kali di pabrik fisik lalu disalin tanpa perlu metode maupun alat bantu',
        isCorrect: false,
        explanation:
          'Kurang tepat. Rekayasa perangkat lunak mengandalkan lapisan proses, metode, dan alat bantu di atas fokus kualitas, bukan manufaktur pabrik fisik.',
      },
      {
        label:
          'Proses pembuatan perangkat lunak harus selalu kaku satu arah dan dilarang menggunakan pola iteratif',
        isCorrect: false,
        explanation:
          'Keliru. Dalam penerapannya, proses rekayasa perangkat lunak dapat dijalankan secara berurut (sekuensial) maupun berulang (iteratif) sesuai kebutuhan proyek.',
      },
    ],
  },
  {
    id: 'sm-p1-2',
    topic: '6 Aktivitas Kompleks Communication',
    prompt:
      'Untuk mencegah miskomunikasi kebutuhan antara klien dan tim studio pada tahap Communication, aktivitas mana yang mencerminkan urutan 6 aktivitas kompleks yang benar?',
    options: [
      {
        label:
          'Inception -> Elicitation -> Elaboration -> Negotiation -> Specification -> Validation',
        isCorrect: true,
        explanation:
          'Benar! Tahap Communication mencakup 6 aktivitas kompleks: inisiasi (inception), penggalian kebutuhan (elicitation), pendalaman model (elaboration), negosiasi prioritas/biaya (negotiation), penulisan spesifikasi (specification), dan validasi bersama pemangku kepentingan (validation).',
      },
      {
        label:
          'Coding -> Compilation -> Unit Testing -> Pricing -> App Store -> Maintenance',
        isCorrect: false,
        explanation:
          'Itu merupakan tahap Construction, Testing, dan Pemasaran—bukan 6 aktivitas kompleks pada tahap Communication.',
      },
      {
        label:
          'Negotiation -> Deployment -> Brainstorming -> Elicitation -> Release',
        isCorrect: false,
        explanation:
          'Urutan tersebut mencampuradukkan fase pemasaran dan distribusi ke dalam aktivitas Communication.',
      },
    ],
  },
  {
    id: 'sm-p1-3',
    topic: 'Isi Dokumen Perencanaan (SDP / RPPL)',
    prompt:
      'Pada tahap Planning disusun dokumen Software Development Plan (SDP / RPPL). Manakah kelompok elemen inti yang wajib tercantum di dalam RPPL?',
    options: [
      {
        label:
          'Gambaran umum, asumsi & batasan, hasil proyek, organisasi proyek, proses manajemen (estimasi, rencana, jadwal), serta proses teknis & infrastruktur',
        isCorrect: true,
        explanation:
          'Tepat! Rencana Pengembangan Perangkat Lunak (RPPL/SDP) memuat gambaran umum, asumsi & batasan, hasil proyek yang diserahkan, organisasi proyek, proses manajemen, serta proses teknis dan infrastruktur.',
      },
      {
        label:
          'Hanya daftar potongan harga diskon, materi promosi media sosial, dan alamat stan pameran luring',
        isCorrect: false,
        explanation:
          'Itu adalah bagian dari strategi pemasaran produk setelah rilis, bukan komponen perencanaan proyek teknis (RPPL/SDP).',
      },
      {
        label:
          'Hanya kode sumber mentah dan file biner installer tanpa jadwal kerja maupun organisasi proyek',
        isCorrect: false,
        explanation:
          'Kode sumber dan installer dihasilkan pada tahap Construction dan Deployment, sedangkan RPPL berisi rencana kerja, organisasi, estimasi jadwal, dan infrastruktur.',
      },
    ],
  },
];

export const POS1_RPPL_ROLES: RpplAllocationItem[] = [
  {
    id: 'role-pm',
    taskTitle: 'Menyusun estimasi biaya, memantau jadwal proyek, & memimpin koordinasi tim',
    context: 'Bagian Proses Manajemen & Kepemimpinan Organisasi RPPL',
    correctRole: 'Project Manager',
    explanation:
      'Project Manager bertanggung jawab penuh atas manajemen jadwal, estimasi sumber daya, risiko, serta sinkronisasi seluruh tim proyek.',
  },
  {
    id: 'role-sa',
    taskTitle: 'Menggali kebutuhan klien, membuat pemodelan alur kerja, aliran data, & desain antarmuka',
    context: 'Tahap Communication & Modelling',
    correctRole: 'System Analyst',
    explanation:
      'System Analyst menjembatani kebutuhan pemangku kepentingan menjadi spesifikasi dan model sistem yang siap dibangun.',
  },
  {
    id: 'role-dev',
    taskTitle: 'Menerjemahkan model desain menjadi kode program, basis data DBMS, & struktur sistem dengan tools CASE',
    context: 'Tahap Construction',
    correctRole: 'Developer',
    explanation:
      'Developer menulis kode sumber, merangkai basis data melalui DBMS, dan membangun modul perangkat lunak sesuai spesifikasi desain.',
  },
  {
    id: 'role-tester',
    taskTitle: 'Menjalankan pengujian unit, integrasi, validasi, hingga sistem untuk menjamin mutu build',
    context: 'Tahap Construction (Quality Assurance)',
    correctRole: 'Tester',
    explanation:
      'Tester menguji berjenjang (unit, integrasi, validasi, sistem) guna memastikan produk bebas cacat sebelum masuk ke Deployment.',
  },
];

export const POS2_SDLC_DISTRO_SCENARIOS: SdlcDistroScenario[] = [
  {
    id: 'sm-p2-1',
    category: 'SDLC Model',
    clientBrief:
      'Instansi pemerintah memesan sistem arsip pajak dengan persyaratan hukum yang sudah baku, stabil dari awal, dan wajib mengikuti fase sekuensial linier dari analisis hingga operasi.',
    correctChoice: 'Model Waterfall (Air Terjun)',
    options: [
      'Model Waterfall (Air Terjun)',
      'Model Inkremental (Purwa Rupa Bertahap)',
      'Model Integrasi dan Konfigurasi (Reuse)',
    ],
    explanation:
      'Model Waterfall cocok saat kebutuhan sudah jelas dan stabil sejak awal karena fase berjalan sekuensial linier: analisis kebutuhan, desain, implementasi & pengujian unit, integrasi & pengujian sistem, hingga operasi & pemeliharaan.',
  },
  {
    id: 'sm-p2-2',
    category: 'SDLC Model',
    clientBrief:
      'Startup edtech ingin merilis aplikasi belajar bertahap agar siswa bisa langsung mencoba fitur dasar lebih dulu, lalu tim menyempurnakan fitur lanjutan berdasarkan umpan balik berulang.',
    correctChoice: 'Model Inkremental (Purwa Rupa Bertahap)',
    options: [
      'Model Waterfall (Air Terjun)',
      'Model Inkremental (Purwa Rupa Bertahap)',
      'Model Integrasi dan Konfigurasi (Reuse)',
    ],
    explanation:
      'Model Inkremental membangun purwa rupa secara bertahap dan menyerap umpan balik berulang dari pengguna—menjadi cikal bakal pengembangan Agile modern.',
  },
  {
    id: 'sm-p2-3',
    category: 'SDLC Model',
    clientBrief:
      'Studio harus menyelesaikan portal sekolah dalam 3 minggu dengan memanfaatkan library UI yang ada, mengonfigurasi ulang modul login standalone, dan menghubungkan web service pembayaran.',
    correctChoice: 'Model Integrasi dan Konfigurasi (Reuse)',
    options: [
      'Model Waterfall (Air Terjun)',
      'Model Inkremental (Purwa Rupa Bertahap)',
      'Model Integrasi dan Konfigurasi (Reuse)',
    ],
    explanation:
      'Model Integrasi dan Konfigurasi berfokus pada penggunaan kembali (reuse) komponen yang sudah tersedia—baik aplikasi standalone yang dikonfigurasi ulang, library/framework, maupun web service.',
  },
  {
    id: 'sm-p2-4',
    category: 'Pemodelan Analisis & Desain',
    clientBrief:
      'Tim sedang menerjemahkan kebutuhan menjadi diagram struktur data/kelas, rancangan arsitektur sistem, tata letak antarmuka pengguna, dan detail komponen modul.',
    correctChoice: 'Pemodelan Desain (Data/Kelas, Arsitektur, Antarmuka, Komponen)',
    options: [
      'Pemodelan Analisis (Skenario, Kelas, Perilaku, Data, Aliran)',
      'Pemodelan Desain (Data/Kelas, Arsitektur, Antarmuka, Komponen)',
      'Distribusi Biner (Installer Offline)',
    ],
    explanation:
      'Pemodelan desain berfokus pada cetak biru teknis sebelum pengkodean, meliputi desain data/kelas, arsitektur, antarmuka, dan komponen. Sementara pemodelan analisis meliputi skenario, kelas, perilaku, data, dan aliran.',
  },
  {
    id: 'sm-p2-5',
    category: 'Jalur Distribusi',
    clientBrief:
      'Gim mobile kasual studio telah lulus uji sistem dan siap didistribusikan ke pengguna ponsel Android, iOS, serta ekstensi peramban desktop secara resmi.',
    correctChoice: 'Toko Aplikasi (Play Store, App Store, Microsoft Store, Chrome Web Store)',
    options: [
      'Distro Biner / Installer CD Fisik Saja',
      'Komputasi Awan Internal Tanpa Katalog Publik',
      'Toko Aplikasi (Play Store, App Store, Microsoft Store, Chrome Web Store)',
    ],
    explanation:
      'Dalam tahap Deployment/Distribusi modern, produk dapat dirilis sebagai distro biner/installer, layanan cloud computing, maupun dipublikasikan melalui toko aplikasi resmi seperti Google Play Store, Apple App Store, Microsoft Store, dan Chrome Web Store.',
  },
];

export const POS3_GDLC_GATE_CASES: GdlcGateCase[] = [
  {
    id: 'sm-p3-1',
    phaseFocus: 'Initiation & Pre-production',
    buildCondition:
      'Tim baru mengadakan brainstorming ide, menentukan genre RPG 2D, karakter utama, alur cerita, target audiens pelajar, engine Godot/Unity, serta menyusun konsep mekanik dan skema monetasi.',
    question:
      'Aktivitas brainstorming konsep awal dan pembuatan purwa rupa struktur permainan tersebut berada pada fase GDLC mana?',
    options: [
      {
        label: 'Initiation (inisiasi ide & target) diikuti Pre-production (konsep, mekanik, monetasi, & purwa rupa awal)',
        isCorrect: true,
        explanation:
          'Tepat! Initiation menampung brainstorming ide, genre, gameplay, karakter, 2D/3D, cerita, audiens, platform, dan mesin; sedangkan Pre-production merumuskan konsep, mekanik, monetasi, dan purwa rupa awal hingga struktur.',
      },
      {
        label: 'Testing dan Beta karena langsung diuji oleh calon pembeli dan pengulas eksternal',
        isCorrect: false,
        explanation:
          'Testing dan Beta terjadi setelah aset dan kode sumber terintegrasi pada tahap Production, bukan saat brainstorming ide awal.',
      },
      {
        label: 'Release karena gim langsung dipasarkan sebelum memiliki purwa rupa',
        isCorrect: false,
        explanation:
          'Keliru. Release hanya dilakukan setelah lolos evaluasi internal (Testing) dan uji pihak ketiga (Beta).',
      },
    ],
  },
  {
    id: 'sm-p3-2',
    phaseFocus: 'Production & Formal Details Prototype',
    buildCondition:
      'Tim artist dan programmer sedang membuat aset grafis, audio, menulis kode sumber, dan mengintegrasikannya menjadi prototipe mekanik lengkap.',
    question:
      'Dua jenis prototipe utama yang dihasilkan dan disempurnakan selama tahap Production GDLC adalah...',
    options: [
      {
        label: 'Formal Details Prototype dan Refinement Prototype',
        isCorrect: true,
        explanation:
          'Benar! Pada tahap Production, pengintegrasian aset dan kode sumber menghasilkan Formal Details Prototype yang disempurnakan menjadi Refinement Prototype sebelum masuk Testing.',
      },
      {
        label: 'Waterfall Prototype dan Cashback Prototype',
        isCorrect: false,
        explanation:
          'Waterfall adalah model SDLC, sedangkan cashback adalah teknik insentif pemasaran—bukan prototipe GDLC tahap Production.',
      },
      {
        label: 'Draft Initiator dan Release Portfolio',
        isCorrect: false,
        explanation:
          'Draft awal ada di Pre-production, sedangkan dokumentasi portofolio dibuat saat penutupan proyek di tahap Release.',
      },
    ],
  },
  {
    id: 'sm-p3-3',
    phaseFocus: 'Testing Gatekeeper (Perbaikan Internal)',
    buildCondition:
      'Saat evaluasi build internal pada tahap Testing, QA menemukan bug tabrakan dinding di Level 2 dan tingkat kesulitan bos yang terlalu mustahil dikalahkan pemain baru.',
    question:
      'Sesuai alur GDLC yang benar, keputusan apa yang harus diambil tim pada tahap Testing ini?',
    options: [
      {
        label:
          'Tahan dulu sebelum Beta: tambal bug dan seimbangkan tingkat kesulitan (atau ulangi desain di Pre-production bila mekanik dasar bermasalah) hingga lulus skenario tes internal',
        isCorrect: true,
        explanation:
          'Tepat! Tahap Testing mengevaluasi build internal (bug, keseimbangan kesulitan, skenario tes). Jika gagal atau desain cacat, tim harus memperbaikinya atau kembali ke Pre-production sebelum lanjut ke Beta.',
      },
      {
        label:
          'Langsung luncurkan ke tahap Release di Play Store sambil berharap pemain tidak menyadari bug Level 2',
        isCorrect: false,
        explanation:
          'Berbahaya! Merilis build bermasalah tanpa lolos Testing dan Beta merusak reputasi produk dan kepuasan konsumen.',
      },
      {
        label:
          'Hapus seluruh dokumen portofolio dan hentikan fase Pre-production tanpa pengujian ulang',
        isCorrect: false,
        explanation:
          'Tidak tepat. Kesalahan build internal harus diperbaiki dan diuji kembali sesuai skenario tes.',
      },
    ],
  },
  {
    id: 'sm-p3-4',
    phaseFocus: 'Beta & Release',
    buildCondition:
      'Build internal telah lolos Testing. Kini pengembang mengundang penerbit, pengulas media gim, dan calon pembeli terpilih mencoba versi uji, lalu bersiap meluncurkan gim final ke pasar.',
    question:
      'Apa perbedaan peran tahap Beta dan tahap Release pada penutup siklus GDLC?',
    options: [
      {
        label:
          'Beta melibatkan pengujian pihak ketiga (penerbit, calon pembeli, pengulas) untuk perbaikan akhir; Release meluncurkan gim ke pasar sekaligus menutup proyek dan menyusun dokumentasi/portofolio',
        isCorrect: true,
        explanation:
          'Benar! Beta memvalidasi gim bersama pihak eksternal sebelum rilis final, sedangkan Release menandai peluncuran resmi, penutupan proyek, serta pengarsipan dokumentasi dan portofolio studio.',
      },
      {
        label:
          'Beta hanya dilakukan programmer internal tanpa pihak luar, sedangkan Release berarti memulai brainstorming ide baru dari nol',
        isCorrect: false,
        explanation:
          'Keliru. Pengujian internal dilakukan pada tahap Testing, sedangkan Beta melibatkan pihak ketiga (eksternal).',
      },
      {
        label:
          'Release tidak memerlukan dokumentasi maupun portofolio karena produk langsung dihapus setelah terbit',
        isCorrect: false,
        explanation:
          'Salah. Tahap Release mencakup peluncuran ke pasar, penutupan proyek, serta dokumentasi dan portofolio karya studio.',
      },
    ],
  },
];

export const POS4_MARKETING_4P_SCENARIOS: Marketing4pScenario[] = [
  {
    id: 'sm-p4-1',
    pillarFocus: 'Riset Pasar & Prinsip 4P (Kotler & Keller)',
    marketBrief:
      'Aplikasi produktivitas pelajar baru saja rampung, namun belum ada yang mengenal mereknya. Studio ingin memastikan strategi peluncuran tepat sasaran.',
    question:
      'Mengapa riset pasar wajib dilakukan sebelum memasarkan produk, dan apa saja 4 pilar pemasaran menurut Kotler & Keller?',
    options: [
      {
        label:
          'Agar produk dikenal dan mampu bersaing di pasar; berpedoman pada 4P: Product, Price (kompetitif sesuai kualitas), Promotion, dan Place (termasuk landing page/web)',
        isCorrect: true,
        explanation:
          'Tepat! Riset pasar memastikan produk dikenal dan kompetitif. Empat pilar 4P (Kotler & Keller) meliputi Product, Price, Promotion, dan Place.',
      },
      {
        label:
          'Agar tim bisa menaikkan harga setinggi mungkin tanpa mempedulikan kualitas, dengan pilar Planning, Production, Patching, dan Porting',
        isCorrect: false,
        explanation:
          'Keliru. Harga (Price) harus kompetitif sesuai kualitas produk, dan 4P pemasaran adalah Product, Price, Promotion, Place.',
      },
      {
        label:
          'Riset pasar hanya diperlukan jika perusahaan gagal membuat landing page',
        isCorrect: false,
        explanation:
          'Riset pasar justru dilakukan sebelum memasarkan produk agar strategi 4P dan penetapan landing page (Place) tepat sasaran.',
      },
    ],
  },
  {
    id: 'sm-p4-2',
    pillarFocus: 'Sudut Pandang Konsumen (4C)',
    marketBrief:
      'Hasil survei menunjukkan calon pengguna sering batal membeli karena proses unduh berbelit-belit, harga langganan dirasa tidak sepadan, dan tim jarang membalas pertanyaan mereka.',
    question:
      'Empat aspek sudut pandang konsumen yang harus dipenuhi agar selaras dengan strategi 4P studio adalah...',
    options: [
      {
        label:
          'Customer needs and wants (kebutuhan & keinginan), Cost to the customer (biaya bagi konsumen), Convenience (kenyamanan akses), dan Communication (komunikasi dua arah)',
        isCorrect: true,
        explanation:
          'Benar! Keempat sudut pandang konsumen (4C) melengkapi 4P: kebutuhan & keinginan konsumen, biaya total bagi konsumen, kenyamanan memperoleh produk, serta komunikasi aktif.',
      },
      {
        label:
          'Coding, Compiling, Caching, dan Cloud Hosting',
        isCorrect: false,
        explanation:
          'Itu adalah istilah teknis rekayasa sistem, bukan sudut pandang konsumen dalam pemasaran.',
      },
      {
        label:
          'Copyright, Contract, C-Level, dan Cashflow',
        isCorrect: false,
        explanation:
          'Meskipun penting bagi bisnis, keempat hal tersebut bukan elemen sudut pandang konsumen (needs & wants, cost, convenience, communication).',
      },
    ],
  },
  {
    id: 'sm-p4-3',
    pillarFocus: 'Kanal Daring, Luring & 5 Teknik Pemasaran',
    marketBrief:
      'Studio ingin memadukan kanal pemasaran daring dan luring untuk mendongkrak adopsi gim edukasi Nusantara.',
    question:
      'Manakah kombinasi kanal luring dan teknik pemasaran PLG yang paling lengkap dan akurat sesuai materi?',
    options: [
      {
        label:
          'Luring lewat pameran teknologi/inovasi, jejaring, & pertemuan langsung; dipadukan optimasi media sosial, promosi person-to-person (mulut ke mulut), branding, insentif cashback/bonus, & diskon',
        isCorrect: true,
        explanation:
          'Sempurna! Pemasaran luring memanfaatkan pameran teknologi/inovasi, jejaring, dan pertemuan langsung, sementara teknik promosinya mencakup optimasi medsos, word-of-mouth (person to person), branding produk, insentif cashback/bonus, dan potongan harga.',
      },
      {
        label:
          'Hanya menunggu di toko aplikasi tanpa landing page, pameran, media sosial, maupun branding',
        isCorrect: false,
        explanation:
          'Pasif tanpa promosi dan branding membuat produk sulit dikenal dan kalah bersaing di pasar.',
      },
      {
        label:
          'Menyebarkan perangkat lunak bajakan secara diam-diam agar cepat populer',
        isCorrect: false,
        explanation:
          'Membajak perangkat lunak melanggar HAKI dan merusak integritas bisnis studio.',
      },
    ],
  },
];

export const POS5_LAUNCH_BOSS_CASES: StudioMarketBossCase[] = [
  {
    id: 'sm-boss-1',
    stageContext: 'Sidang Gerbang 1 · Proses & Pemodelan RPL',
    scenario:
      'Klien UMKM meminta aplikasi kasir dengan kebutuhan yang diprediksi berkembang tiap bulan. Tim analis sudah menyiapkan dokumen RPPL dan memilih model purwa rupa bertahap.',
    question:
      'Model SDLC dan kategori pemodelan analisis manakah yang tepat dijalankan sebelum masuk ke penulisan kode?',
    options: [
      {
        label:
          'Model Inkremental dengan pemodelan analisis berbasis skenario, kelas, perilaku, data, dan aliran untuk menghasilkan purwa rupa bertahap',
        isCorrect: true,
        explanation:
          'Tepat! Kebutuhan yang berkembang cocok ditangani Model Inkremental (umpan balik berulang), dan pemodelan analisis mencakup skenario, kelas, perilaku, data, serta aliran.',
      },
      {
        label:
          'Model Waterfall kaku tanpa pemodelan analisis maupun komunikasi lanjutan dengan klien',
        isCorrect: false,
        explanation:
          'Model Waterfall cocok untuk kebutuhan yang stabil sejak awal, bukan kebutuhan UMKM yang berubah-ubah tiap bulan.',
      },
      {
        label:
          'Langsung masuk ke Deployment di App Store tanpa Construction dan pengujian unit',
        isCorrect: false,
        explanation:
          'Deployment tidak mungkin dilakukan sebelum Construction dan pengujian berjenjang selesai.',
      },
    ],
  },
  {
    id: 'sm-boss-2',
    stageContext: 'Sidang Gerbang 2 · GDLC Production ke Beta',
    scenario:
      'Pada proyek gim edukasi sejarah, pengembang telah menghasilkan Refinement Prototype. Namun pengulas Beta eksternal melaporkan layar menu macet pada perangkat RAM 4 GB.',
    question:
      'Langkah manakah yang menjaga kualitas build sekaligus mematuhi alur GDLC?',
    options: [
      {
        label:
          'Catat temuan Beta dari pengulas eksternal, perbaiki optimasi build agar lancar di RAM 4 GB, uji ulang sebelum melanjutkan ke Release & penyusunan portofolio',
        isCorrect: true,
        explanation:
          'Tepat! Fungsi fase Beta adalah menampung umpan balik pihak ketiga (penerbit, calon pembeli, pengulas) untuk perbaikan akhir sebelum Release resmi.',
      },
      {
        label:
          'Abaikan laporan pengulas Beta dan tutup proyek sambil menaikkan harga jual',
        isCorrect: false,
        explanation:
          'Mengabaikan temuan Beta membuat gim rilis dalam kondisi rusak dan memicu ulasan buruk dari konsumen.',
      },
      {
        label:
          'Kembali ke fase Initiation untuk mengganti genre gim menjadi aplikasi kasir',
        isCorrect: false,
        explanation:
          'Masalah performa RAM cukup diperbaiki pada build dan pengujian, bukan mengubah seluruh konsep proyek.',
      },
    ],
  },
  {
    id: 'sm-boss-3',
    stageContext: 'Sidang Gerbang 3 · Strategi 4P + 4C Peluncuran',
    scenario:
      'Gim versi 1.0 lolos Release. Tim menyiapkan landing page resmi, menetapkan harga Rp35.000 dengan diskon pekan perdana 20% dan bonus skin karakter, serta membuka booth di pameran teknologi.',
    question:
      'Bagaimana pemetaan strategi tersebut ke dalam kerangka 4P Kotler & Keller serta sudut pandang konsumen (4C)?',
    options: [
      {
        label:
          'Landing page memperkuat Place & Convenience; harga Rp35.000 + diskon/bonus mengoptimalkan Price & Cost to customer; pameran luring & promo membangun Promotion, Communication, serta Branding Product sesuai needs & wants',
        isCorrect: true,
        explanation:
          'Analisis sempurna! Seluruh elemen 4P (Product, Price, Promotion, Place) terhubung harmonis dengan 4C (needs & wants, cost, convenience, communication) serta teknik pemasaran daring & luring.',
      },
      {
        label:
          'Landing page termasuk tahap Construction, sedangkan diskon pekan perdana adalah bagian dari model Waterfall',
        isCorrect: false,
        explanation:
          'Keliru. Landing page merupakan saluran Place dalam pemasaran, sementara diskon/bonus adalah teknik promosi.',
      },
      {
        label:
          'Pameran teknologi luring dilarang dalam pemasaran perangkat lunak karena semua produk digital hanya boleh dijual lewat pesan pribadi',
        isCorrect: false,
        explanation:
          'Pemasaran luring melalui pameran teknologi/inovasi, jejaring, dan pertemuan langsung sangat efektif untuk membangun kepercayaan dan person-to-person promotion.',
      },
    ],
  },
  {
    id: 'sm-boss-4',
    stageContext: 'Sidang Gerbang 4 · Integrasi & Penutupan Proyek',
    scenario:
      'Aplikasi web layanan perpustakaan memakai framework UI open-source dan web service katalog nasional, lalu didistribusikan via cloud computing serta dipublikasikan melalui portofolio resmi.',
    question:
      'Kombinasi model SDLC dan langkah penutupan proyek manakah yang menggambarkan kasus ini secara akurat?',
    options: [
      {
        label:
          'Model Integrasi dan Konfigurasi (Reuse framework & web service) dengan Deployment berbasis cloud computing serta dokumentasi/portofolio pada penutupan rilis',
        isCorrect: true,
        explanation:
          'Benar! Pemanfaatan library/framework dan web service mencerminkan Model Integrasi dan Konfigurasi, cloud computing adalah jalur distribusi Deployment, dan dokumentasi/portofolio menutup fase Release.',
      },
      {
        label:
          'Model Waterfall murni tanpa penggunaan ulang komponen eksternal dan tanpa dokumentasi',
        isCorrect: false,
        explanation:
          'Menggunakan framework dan web service yang sudah ada adalah ciri khas Model Integrasi dan Konfigurasi (Reuse).',
      },
      {
        label:
          'Tahap Inception pada Communication yang belum memiliki produk maupun saluran distribusi',
        isCorrect: false,
        explanation:
          'Produk sudah selesai terintegrasi dan siap didistribusikan melalui cloud computing.',
      },
    ],
  },
];

export const STUDIO_MARKET_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Peta Jalan & RPPL',
    location: 'Studio Perencanaan RPL · Sayap Komunikasi',
    summary:
      'Mengurutkan 5 kerangka kerja proses perangkat lunak (Communication–Deployment), mencegah miskomunikasi kebutuhan lewat 6 aktivitas kompleks, dan menugaskan peran RPPL.',
    xpReward: 150,
    badgeTitle: 'Process Roadmapper',
    badgeSubtitle: 'Menguasai 5 kerangka proses RPL, 6 aktivitas Communication, & dokumen RPPL',
    studyVisual: {
      imageUrl: STUDIO_MARKET_MATERI_IMAGE,
      alt: 'Ilustrasi cetak biru rekayasa perangkat lunak, prototipe gim, server cloud, dan grafik pemasaran 4P',
      caption: 'Keterpaduan cetak biru RPL, siklus produksi gim GDLC, distribusi cloud, dan analitik pemasaran.',
    },
    diagramKey: 'SM_PROCESS_FRAMEWORK',
    studyNotes: [
      {
        heading: 'Hakikat RPL & 5 Kerangka Kerja Proses (Pressman & Maxim)',
        points: [
          'Perangkat lunak direkayasa (engineered), bukan dimanufaktur; bertumpu pada fokus kualitas dengan lapisan proses, metode, dan alat bantu (tools).',
          '5 kerangka kerja umum proses: Communication → Planning → Modelling → Construction → Deployment (dapat dijalankan berurut/sekuensial maupun iteratif).',
          'Communication memiliki 6 aktivitas kompleks: inception, elicitation, elaboration, negotiation, specification, dan validation.',
          'Construction menerjemahkan desain ke kode program & database (bahasa pemrograman, DBMS, CASE tools), lalu diuji unit, integrasi, validasi, hingga sistem.',
        ],
      },
      {
        heading: 'Isi Dokumen RPPL (SDP) & Organisasi Proyek',
        points: [
          'Dokumen RPPL/SDP memuat gambaran umum, asumsi & batasan, hasil proyek, organisasi proyek, proses manajemen (estimasi, rencana, jadwal), serta proses teknis/infrastruktur.',
          'Empat peran inti organisasi proyek: Project Manager (jadwal & koordinasi), System Analyst (kebutuhan & model), Developer (kode & DB), serta Tester (pengujian berjenjang).',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Laboratorium SDLC & Distribusi',
    location: 'Sayap Arsitektur Sistem & Rilis Cloud',
    summary:
      'Memilih model SDLC yang tepat (Waterfall, Inkremental, atau Integrasi & Konfigurasi / Reuse), membedakan pemodelan analisis vs desain, serta menetapkan jalur Deployment.',
    xpReward: 160,
    badgeTitle: 'SDLC & Distro Architect',
    badgeSubtitle: 'Tepat memilih model SDLC, pemodelan analisis/desain, & kanal distribusi',
    studyVisual: {
      imageUrl: STUDIO_MARKET_MATERI_IMAGE,
      alt: 'Ilustrasi arsitektur SDLC dan distribusi aplikasi',
      caption: 'Pemilihan model proses menentukan alur desain, integrasi komponen ulang (reuse), dan kanal rilis.',
    },
    diagramKey: 'SM_SDLC_MODELS',
    studyNotes: [
      {
        heading: 'Tiga Model Proses Pengembangan (SDLC)',
        points: [
          'Model Waterfall (Air Terjun): fase sekuensial linier (specification, development, validation, evolution / analisis, desain, implementasi & uji unit, integrasi & uji sistem, operasi & pemeliharaan).',
          'Model Inkremental: membangun purwa rupa bertahap dengan umpan balik berulang (cikal bakal agile development).',
          'Model Integrasi dan Konfigurasi: penggunaan kembali (reuse) komponen/sistem yang ada—aplikasi standalone terkonfigurasi ulang, library/framework, maupun web service.',
        ],
      },
      {
        heading: 'Pemodelan Analisis/Desain & Jalur Distribusi',
        points: [
          'Pemodelan analisis: skenario, kelas, perilaku, data, dan aliran. Pemodelan desain: data/kelas, arsitektur, antarmuka, dan komponen.',
          'Jalur Deployment/Distribusi: distro biner/installer, cloud computing, dan toko aplikasi (Play Store, App Store, Microsoft Store, Chrome Web Store).',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Studio GDLC (Inisiasi hingga Rilis)',
    location: 'Bengkel Prototipe Gim Nusantara',
    summary:
      'Merangkai 6 fase siklus pengembangan gim (GDLC) dari Initiation hingga Release serta mengambil keputusan perbaikan bug dan keseimbangan gameplay.',
    xpReward: 170,
    badgeTitle: 'GDLC Studio Producer',
    badgeSubtitle: 'Mengendalikan siklus Initiation, Pre-production, Production, Testing, Beta, & Release',
    studyVisual: {
      imageUrl: STUDIO_MARKET_HERO_IMAGE,
      alt: 'Ilustrasi studio pengembangan gim terhubung dengan panggung rilis aplikasi',
      caption: 'Alur produksi gim bergerak dari prototipe awal menuju Refinement Prototype, Testing internal, Beta pihak ketiga, hingga Release.',
    },
    diagramKey: 'SM_GDLC_CYCLE',
    studyNotes: [
      {
        heading: 'Enam Fase Game Development Life Cycle (GDLC)',
        points: [
          'Initiation: brainstorming ide, genre, gameplay, karakter, 2D/3D, cerita, audiens, platform, dan mesin (engine).',
          'Pre-production: konsep, mekanik, monetasi, serta purwa rupa awal hingga struktur gim.',
          'Production: pembuatan aset, penulisan kode sumber, dan integrasi menjadi Formal Details Prototype serta Refinement Prototype.',
        ],
      },
      {
        heading: 'Testing, Beta, & Penutupan Release',
        points: [
          'Testing: evaluasi build internal (bug, keseimbangan kesulitan, skenario tes). Jika bermasalah, perbaiki atau kembali ke Pre-production.',
          'Beta: pengujian oleh pihak ketiga (penerbit, calon pembeli, pengulas) untuk perbaikan akhir sebelum peluncuran.',
          'Release: peluncuran gim ke pasar, penutupan proyek, serta pengarsipan dokumentasi dan portofolio.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Arena Riset & Strategi 4P',
    location: 'Paviliun Pemasaran & Landing Page Digital',
    summary:
      'Menyelaraskan riset pasar, strategi 4P (Kotler & Keller) dengan sudut pandang konsumen (4C), serta memadukan kanal daring/luring dan teknik promosi.',
    xpReward: 180,
    badgeTitle: '4P Market Strategist',
    badgeSubtitle: 'Menguasai strategi 4P + 4C serta teknik pemasaran daring & luring PLG',
    studyVisual: {
      imageUrl: STUDIO_MARKET_HERO_IMAGE,
      alt: 'Ilustrasi panggung peluncuran produk digital dan etalase toko aplikasi',
      caption: 'Produk unggul membutuhkan riset pasar, landing page, pameran luring, dan teknik promosi 4P agar kompetitif.',
    },
    diagramKey: 'SM_MARKETING_4P_4C',
    studyNotes: [
      {
        heading: 'Riset Pasar, Prinsip 4P & Sudut Pandang Konsumen (4C)',
        points: [
          'Riset pasar dilakukan sebelum memasarkan agar produk yang telah dibangun dikenal luas dan mampu bersaing.',
          'Prinsip 4P (Kotler & Keller): Product, Price (kompetitif sesuai kualitas), Promotion, dan Place (termasuk landing page / alamat web).',
          'Sudut pandang konsumen (4C): customer needs and wants, cost to the customer, convenience, dan communication.',
        ],
      },
      {
        heading: 'Pemasaran Daring/Luring & 5 Teknik Pemasaran',
        points: [
          'Pemasaran luring dilakukan melalui pameran teknologi/inovasi, jejaring, dan pertemuan langsung.',
          '5 teknik pemasaran efektif: optimasi media sosial, promosi person to person (mulut ke mulut), branding produk, insentif (cashback, bonus), serta diskon/potongan harga.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Peluncuran Produk PLG (Boss Stage)',
    location: 'Panggung Rilis Studio & Pasar Digital',
    summary:
      'Uji kompetensi terpadu peluncuran produk perangkat lunak dan gim: menilai kesesuaian kerangka proses, model SDLC/GDLC, kualitas build, kanal distribusi, dan strategi pemasaran 4P.',
    xpReward: 220,
    badgeTitle: 'Master Studio & Pasar PLG',
    badgeSubtitle: 'Lulus Sidang Peluncuran Terpadu RPL, SDLC, GDLC, & Pemasaran Digital',
    studyVisual: {
      imageUrl: STUDIO_MARKET_HERO_IMAGE,
      alt: 'Panggung rilis produk perangkat lunak dan gim menuju pasar digital',
      caption: 'Keberhasilan rilis ditentukan oleh mutu rekayasa sejak Communication hingga ketepatan strategi pemasaran 4P.',
    },
    diagramKey: 'SM_END_TO_END_LAUNCH',
    studyNotes: [
      {
        heading: 'Peta Terpadu Rekayasa hingga Peluncuran Pasar',
        points: [
          'Fondasi mutu dibangun dari Communication (6 aktivitas), Planning (RPPL), Modelling (analisis & desain), Construction (kode, DB, pengujian berjenjang), hingga Deployment.',
          'Pilih model SDLC (Waterfall / Inkremental / Reuse) atau GDLC (Initiation–Release) sesuai karakteristik proyek.',
          'Pastikan build lolos Testing internal & Beta pihak ketiga sebelum menutup proyek (portofolio) dan memasarkan lewat strategi 4P + 4C.',
        ],
      },
    ],
  },
];
