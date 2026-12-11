import { StageMeta } from '../types/game';

export const TECH_HERO_IMAGE = '/src/assets/images/lintas_era_hero_1796920539175.jpg';

export const TECH_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Portal Tren Masa Depan',
    location: 'Kota Digital Lintas Era',
    summary:
      'Pahami percepatan transformasi digital pasca pandemi dan pasangkan 8 tren teknologi modern dengan masalah nyata di masyarakat.',
    xpReward: 150,
    badgeTitle: 'Visioner Era Digital',
    badgeSubtitle: 'Menguasai peran & tren teknologi modern',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_tren_teknologi_1796920835894.jpg',
      alt: 'Infografis empat pilar tren teknologi: VR, IoT, AI/Machine Learning, dan Cyber Security',
      caption: 'Gambar: Empat pilar utama tren teknologi modern (VR, IoT, AI/ML, dan Cyber Security).',
    },
    studyNotes: [
      {
        heading: 'Transformasi Digital & Peran Teknologi',
        points: [
          'Teknologi berperan besar di bidang pendidikan, medis, komunikasi, dan ekonomi.',
          'Sejak pandemi Covid-19, transformasi digital melesat pesat melalui belanja online (e-commerce), pembayaran digital, serta kerja jarak jauh (teleworking).',
        ],
      },
      {
        heading: '8 Tren Teknologi Modern',
        points: [
          'Artificial Intelligence (AI): kecerdasan buatan yang meniru penalaran manusia.',
          'Machine Learning (ML): sistem yang belajar otomatis dari pola data.',
          'Edge Computing: pemrosesan data dekat dengan sumber perangkat agar latensi sangat rendah.',
          'Quantum Computing: komputasi berkecepatan super memanfaatkan prinsip mekanika kuantum.',
          'Cyber Security: perlindungan sistem, jaringan, dan data dari serangan siber.',
          'Metaverse & Virtual Reality (VR): dunia virtual 3D interaktif yang imersif.',
          'Internet of Things (IoT): jaringan perangkat fisik bersensor yang terhubung ke internet.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Pabrik Klasifikasi Perangkat Lunak',
    location: 'Jalur Produksi Software',
    summary:
      'Sortir perangkat lunak ke kategori Sistem, Aplikasi, atau Kecerdasan Buatan—termasuk peran unik gim.',
    xpReward: 200,
    badgeTitle: 'Analis Klasifikasi Perangkat',
    badgeSubtitle: 'Membedakan PL Sistem, Aplikasi, dan Kecerdasan Buatan',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_tren_teknologi_1796920835894.jpg',
      alt: 'Ilustrasi sistem digital, aplikasi, dan chip kecerdasan buatan',
      caption: 'Gambar: Ekosistem perangkat lunak dari fondasi sistem hingga kecerdasan buatan (termasuk gim).',
    },
    diagramKey: 'TECH_SOFTWARE_CATS',
    studyNotes: [
      {
        heading: 'Tiga Kategori Perangkat Lunak',
        points: [
          'Perangkat Lunak Sistem: melayani perangkat lunak lain & menyediakan platform kerja (contoh: sistem operasi Linux, Windows, Android, compiler, interpreter, driver, dan utilitas).',
          'Perangkat Lunak Aplikasi: mengikuti proses bisnis untuk mendukung operasional & pengambilan keputusan pengguna (contoh: Microsoft Word, Paint 3D).',
          'Perangkat Lunak Kecerdasan Buatan: memanfaatkan heuristik untuk masalah kompleks menyerupai cara berpikir manusia (contoh: robotika, pengenalan pola gambar/suara, pembelajaran mesin, dan gim/permainan).',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Bengkel Studio Developer',
    location: 'Laboratorium Engine & Genre Gim',
    summary:
      'Rakit perangkat pembuat gim, kenali bahasa pemrogramannya, dan cocokkan mekanik permainan dengan genre yang tepat.',
    xpReward: 250,
    badgeTitle: 'Perakit Studio Gim',
    badgeSubtitle: 'Menguasai tools, bahasa pemrograman, & genre gim',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_elemen_gim_1796920833498.jpg',
      alt: 'Diagram alat pengembangan gim 2D: physics engine, editor animasi, tilemap, dan scripting',
      caption: 'Gambar: Komponen kerja di dalam engine pembuat gim (physics, animasi, tilemap, dan pemrograman).',
    },
    studyNotes: [
      {
        heading: 'Aplikasi Pembuat Gim & Bahasa Pemrograman',
        points: [
          'Aplikasi/Engine pembuat gim & aset: Unity, Game Maker Studio, Construct 3, Adventure Game Studio, Quest, Adobe Creative Cloud, dan Autodesk.',
          'Bahasa pemrograman populer untuk gim: C#, C++, Java, Kotlin, Swift, Objective-C, JavaScript, dan Python.',
        ],
      },
      {
        heading: 'Ragam Genre Gim',
        points: [
          'Action (aksi/refleks cepat, misal PUBG), Adventure (eksplorasi cerita), Action-Adventure (gabungan aksi & petualangan, misal Minecraft).',
          'RPG (pengembangan karakter & alur peran), Simulation (simulasi kehidupan/dunia nyata), Strategy (taktik & pengelolaan sumber daya, misal Mobile Legends/Among Us deduksi sosial).',
          'Sports (olahraga kompetitif) dan Idle Gaming (progres otomatis dengan interaksi minimal).',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Ruang Arsitek Gim',
    location: 'Prototipe Elemen Formal vs Dramatis',
    summary:
      'Pisahkan Elemen Formal dan Elemen Dramatis pembentuk gim, lalu uji apakah prototipe gim sah dijalankan.',
    xpReward: 300,
    badgeTitle: 'Arsitek Mekanik Gim',
    badgeSubtitle: 'Menguasai Elemen Formal & Dramatis pembentuk gim',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_elemen_gim_1796920833498.jpg',
      alt: 'Perbandingan papan aturan 2D grid (Elemen Formal) dan alur cerita tokoh (Elemen Dramatis)',
      caption: 'Gambar: Kiri menunjukkan aturan & rintangan (Elemen Formal); kanan menunjukkan tokoh & cerita (Elemen Dramatis).',
    },
    diagramKey: 'TECH_FORMAL_DRAMATIC',
    studyNotes: [
      {
        heading: 'Elemen Formal vs Elemen Dramatis',
        points: [
          'Elemen Formal (struktur wajib agar sah disebut gim): Pemain, Tujuan, Aturan, Prosedur, Sumber Daya, Konflik, Batasan, dan Hasil.',
          'Elemen Dramatis (elemen yang menggugah keterlibatan emosi pemain): Pemain, Tantangan, Karakter, dan Motif.',
          'Perhatikan bahwa "Pemain" hadir sebagai pusat di kedua sisi: secara formal sebagai pelaku aturan, dan secara dramatis sebagai pihak yang merasakan emosi.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Rilis Studio',
    location: 'Panggung Peluncuran Gim Perdana',
    summary:
      'Studi kasus cepat merancang konsep gim dari awal hingga siap rilis bersama seluruh tim studio.',
    xpReward: 400,
    badgeTitle: 'Produser Studio Lintas Era',
    badgeSubtitle: 'Menuntaskan seluruh Misi Studio Gim & Perangkat Lunak',
    studyVisual: {
      imageUrl: '/src/assets/images/lintas_era_hero_1796920539175.jpg',
      alt: 'Suasana studio pengembangan gim modern dengan layar cetak biru 2D dan headset VR',
      caption: 'Gambar: Alur kerja kolaboratif studio gim modern dari konsep desain hingga siap rilis.',
    },
    diagramKey: 'TECH_FORMAL_DRAMATIC',
    studyNotes: [
      {
        heading: 'Kesiapan Rilis Studio Gim & Perangkat Lunak',
        points: [
          'Pilih teknologi tepat guna (IoT, AI/ML, VR, Cyber Security) sesuai kebutuhan pengguna.',
          'Pastikan perangkat lunak pendukung (OS/Compiler/Engine/Bahasa) sesuai target platform.',
          'Pastikan prototipe memiliki seluruh 8 Elemen Formal sebelum masuk tahap produksi cerita dan karakter (Elemen Dramatis).',
        ],
      },
    ],
  },
];

export interface TechTrendCase {
  id: string;
  domain: string;
  scenario: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const TECH_STAGE1_CASES: TechTrendCase[] = [
  {
    id: 'tt-1',
    domain: 'Medis & Rumah Sakit Pintar',
    scenario:
      'Klinik ingin memasang gelang sensor detak jantung pasien yang otomatis mengirim data ke server rumah sakit lewat internet secara waktu nyata.',
    options: ['Internet of Things (IoT)', 'Metaverse', 'Idle Gaming', 'Paint 3D'],
    correctAnswer: 'Internet of Things (IoT)',
    explanation:
      'Internet of Things (IoT) menghubungkan perangkat fisik bersensor ke jaringan internet untuk pemantauan dan pertukaran data otomatis.',
  },
  {
    id: 'tt-2',
    domain: 'Ekonomi & Perubahan Pasca Pandemi',
    scenario:
      'Sejak pandemi Covid-19, perusahaan mengadopsi kerja jarak jauh (teleworking) dan transaksi tanpa uang tunai, sehingga lalu lintas data harus dilindungi dari peretasan.',
    options: ['Virtual Reality (VR)', 'Cyber Security', 'Quantum Computing', 'Adventure Game Studio'],
    correctAnswer: 'Cyber Security',
    explanation:
      'Cyber Security bertugas melindungi sistem, pembayaran digital, dan jaringan teleworking dari pencurian data maupun serangan siber.',
  },
  {
    id: 'tt-3',
    domain: 'Pendidikan & Simulasi Bedah',
    scenario:
      'Mahasiswa kedokteran berlatih prosedur operasi di ruang 3D virtual yang terasa nyata menggunakan kacamata khusus.',
    options: ['Virtual Reality (VR)', 'Edge Computing', 'Compiler', 'Objective-C'],
    correctAnswer: 'Virtual Reality (VR)',
    explanation:
      'Virtual Reality (VR) menghadirkan simulasi lingkungan 3 dimensi imersif untuk pelatihan medis, pendidikan, hingga gim.',
  },
  {
    id: 'tt-4',
    domain: 'Analisis Data Medis & Otomasi',
    scenario:
      'Sistem rumah sakit dilatih menggunakan ribuan citra rontgen untuk mendeteksi pola anomali paru-paru secara otomatis dan cepat.',
    options: ['Machine Learning (ML)', 'Driver Perangkat', 'Autodesk', 'Idle Gaming'],
    correctAnswer: 'Machine Learning (ML)',
    explanation:
      'Machine Learning (bagian dari AI) memampukan perangkat lunak mengenali pola dari kumpulan data besar tanpa diprogram aturan satu per satu.',
  },
  {
    id: 'tt-5',
    domain: 'Pemrosesan Cepat & Riset Kompleks',
    scenario:
      'Kamera lalu lintas memproses pelanggaran langsung di tiang persimpangan (latensi nyaris nol), sementara pusat riset memakai komputer berbasis mekanika kuantum untuk simulasi molekul.',
    options: [
      'Edge Computing & Quantum Computing',
      'Metaverse & Paint 3D',
      'Construct 3 & Swift',
      'Utilitas Disk & Word',
    ],
    correctAnswer: 'Edge Computing & Quantum Computing',
    explanation:
      'Edge Computing memproses data dekat sumber perangkat, sedangkan Quantum Computing menangani perhitungan superkompleks berbasis fisika kuantum.',
  },
];

export interface SoftwareSortItem {
  id: string;
  name: string;
  clue: string;
  category: 'SISTEM' | 'APLIKASI' | 'KECERDASAN_BUATAN';
  explanation: string;
}

export const TECH_STAGE2_SOFTWARE: SoftwareSortItem[] = [
  {
    id: 'sw-1',
    name: 'Linux, Windows & Android',
    clue: 'Sistem operasi yang menjadi fondasi platform bagi perangkat keras dan perangkat lunak lain.',
    category: 'SISTEM',
    explanation:
      'Sistem operasi termasuk Perangkat Lunak Sistem karena menyediakan platform dan melayani perangkat lunak lain.',
  },
  {
    id: 'sw-2',
    name: 'Compiler, Interpreter & Driver',
    clue: 'Menerjemahkan kode sumber dan menjembatani komunikasi dengan perangkat keras.',
    category: 'SISTEM',
    explanation:
      'Compiler, interpreter, driver, dan utilitas merupakan contoh Perangkat Lunak Sistem.',
  },
  {
    id: 'sw-3',
    name: 'Microsoft Word & Paint 3D',
    clue: 'Membantu pengguna membuat dokumen laporan dan ilustrasi grafis sesuai alur kerja harian.',
    category: 'APLIKASI',
    explanation:
      'Microsoft Word dan Paint 3D termasuk Perangkat Lunak Aplikasi yang mendukung operasional dan pekerjaan pengguna.',
  },
  {
    id: 'sw-4',
    name: 'Sistem Pengenalan Suara & Robotika',
    clue: 'Menggunakan heuristik kompleks untuk meniru persepsi dan penalaran manusia.',
    category: 'KECERDASAN_BUATAN',
    explanation:
      'Robotika, pengenalan gambar/suara, dan pembelajaran mesin termasuk Perangkat Lunak Kecerdasan Buatan.',
  },
  {
    id: 'sw-5',
    name: 'Gim / Permainan Interaktif',
    clue: 'Memiliki agen perilaku, heuristik tantangan, dan pengambilan keputusan dinamis melawan pemain.',
    category: 'KECERDASAN_BUATAN',
    explanation:
      'Dalam modul Bab 1, gim/permainan diklasifikasikan ke dalam Perangkat Lunak Kecerdasan Buatan bersama robotika dan pengenalan pola.',
  },
];

export const TECH_STAGE3_TOOLS = [
  { id: 't-unity', name: 'Unity', valid: true },
  { id: 't-gms', name: 'Game Maker Studio', valid: true },
  { id: 't-c3', name: 'Construct 3', valid: true },
  { id: 't-ags', name: 'Adventure Game Studio', valid: true },
  { id: 't-quest', name: 'Quest', valid: true },
  { id: 't-adobe', name: 'Adobe Creative Cloud', valid: true },
  { id: 't-autodesk', name: 'Autodesk', valid: true },
  { id: 't-excel', name: 'Spreadsheet Akuntansi', valid: false },
];

export const TECH_STAGE3_LANGS = [
  { id: 'l-cs', name: 'C#', valid: true },
  { id: 'l-cpp', name: 'C++', valid: true },
  { id: 'l-java', name: 'Java / Kotlin', valid: true },
  { id: 'l-swift', name: 'Swift / Objective-C', valid: true },
  { id: 'l-js', name: 'JavaScript', valid: true },
  { id: 'l-py', name: 'Python', valid: true },
  { id: 'l-html', name: 'CSS Styling', valid: false },
];

export interface GenreMatchChallenge {
  id: string;
  description: string;
  correctGenre: string;
  options: string[];
  explanation: string;
}

export const TECH_STAGE3_GENRES: GenreMatchChallenge[] = [
  {
    id: 'gen-1',
    description:
      'Pemain mengeksplorasi dunia blok terbuka, mengumpulkan sumber daya, membangun benteng, sekaligus bertarung bertahan hidup (contoh: Minecraft).',
    correctGenre: 'Action-Adventure',
    options: ['Action-Adventure', 'Sports', 'Idle Gaming', 'Simulation'],
    explanation:
      'Minecraft memadukan aksi bertahan hidup dengan eksplorasi bebas sehingga populer dalam kategori Action-Adventure / Sandbox.',
  },
  {
    id: 'gen-2',
    description:
      'Pertarungan cepat 5 lawan 5 yang menuntut koordinasi tim, pemilihan item, dan taktik menghancurkan markas lawan (contoh: Mobile Legends).',
    correctGenre: 'Strategy',
    options: ['Idle Gaming', 'Strategy', 'Adventure', 'Sports'],
    explanation:
      'MOBA seperti Mobile Legends menekankan perencanaan taktik, pengelolaan sumber daya, dan strategi tim.',
  },
  {
    id: 'gen-3',
    description:
      'Gim di mana progres pengumpulan poin atau sumber daya berjalan otomatis bahkan saat pemain jarang menekan kontrol.',
    correctGenre: 'Idle Gaming',
    options: ['Action', 'RPG', 'Idle Gaming', 'Sports'],
    explanation:
      'Idle Gaming dirancang agar pemain memperoleh kemajuan otomatis dengan interaksi minimal.',
  },
  {
    id: 'gen-4',
    description:
      'Pemain memerankan tokoh dengan statistik level, perlengkapan, misi alur cerita mendalam, dan pengembangan kemampuan karakter.',
    correctGenre: 'RPG',
    options: ['RPG', 'Sports', 'Action', 'Idle Gaming'],
    explanation:
      'RPG (Role-Playing Game) berfokus pada peran karakter, progres statistik, dan alur cerita.',
  },
];

export interface GameElementItem {
  id: string;
  name: string;
  group: 'FORMAL' | 'DRAMATIS' | 'KEDUANYA';
  description: string;
}

export const TECH_STAGE4_ELEMENTS: GameElementItem[] = [
  { id: 'el-tujuan', name: 'Tujuan (Objective)', group: 'FORMAL', description: 'Target akhir yang harus dicapai untuk menang.' },
  { id: 'el-aturan', name: 'Aturan (Rules)', group: 'FORMAL', description: 'Ketentuan boleh dan tidak boleh selama bermain.' },
  { id: 'el-prosedur', name: 'Prosedur (Procedures)', group: 'FORMAL', description: 'Langkah aksi mulai dari awal hingga akhir gim.' },
  { id: 'el-sumberdaya', name: 'Sumber Daya (Resources)', group: 'FORMAL', description: 'Aset terbatas bernilai (nyawa, koin, energi).' },
  { id: 'el-konflik', name: 'Konflik (Conflict)', group: 'FORMAL', description: 'Rintangan atau lawan yang menghalangi tujuan.' },
  { id: 'el-batasan', name: 'Batasan (Boundaries)', group: 'FORMAL', description: 'Arena fisik/logika yang memisahkan gim dari dunia nyata.' },
  { id: 'el-hasil', name: 'Hasil (Outcome)', group: 'FORMAL', description: 'Kondisi menang, kalah, atau skor akhir yang jelas.' },
  { id: 'el-tantangan', name: 'Tantangan (Challenge)', group: 'DRAMATIS', description: 'Rasa tegang dan pencapaian saat menguji kemampuan.' },
  { id: 'el-karakter', name: 'Karakter (Character)', group: 'DRAMATIS', description: 'Tokoh berjiwa yang membangun empati pemain.' },
  { id: 'el-motif', name: 'Motif / Premis (Premise)', group: 'DRAMATIS', description: 'Latar cerita dan alasan emosional di balik misi.' },
];

export interface TechBossQuestion {
  id: string;
  phaseLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const TECH_STAGE5_BOSS_QUESTIONS: TechBossQuestion[] = [
  {
    id: 'tboss-1',
    phaseLabel: 'Tahap Ide & Tren Teknologi',
    question:
      'Studio ingin membuat gim edukasi medis di mana siswa merasakan simulasi ruang operasi 3D dengan kacamata imersif. Teknologi yang paling tepat digunakan adalah...',
    options: [
      'Virtual Reality (VR)',
      'Compiler C++',
      'Spreadsheet Kasir',
      'Driver Printer',
    ],
    correctIndex: 0,
    explanation:
      'Virtual Reality (VR) memungkinkan pengalaman simulasi visual 3D imersif yang sangat efektif untuk edukasi dan gim.',
  },
  {
    id: 'tboss-2',
    phaseLabel: 'Tahap Klasifikasi Perangkat Lunak',
    question:
      'Setelah gim selesai dibangun, termasuk kategori perangkat lunak apakah produk gim tersebut menurut Bab 1?',
    options: [
      'Perangkat Lunak Sistem',
      'Perangkat Lunak Aplikasi Akuntansi',
      'Perangkat Lunak Kecerdasan Buatan',
      'Perangkat Lunak Driver Utilitas',
    ],
    correctIndex: 2,
    explanation:
      'Gim/permainan masuk dalam kategori Perangkat Lunak Kecerdasan Buatan karena menggunakan heuristik dan logika kompleks dalam interaksinya.',
  },
  {
    id: 'tboss-3',
    phaseLabel: 'Tahap Pemilihan Engine & Bahasa',
    question:
      'Tim pengembang memilih engine Unity untuk merakit gim 2D/3D lintas platform. Bahasa pemrograman utama yang dipasangkan dengan Unity adalah...',
    options: ['C#', 'SQL DDL', 'HTML Statis', 'CSS'],
    correctIndex: 0,
    explanation:
      'Unity menggunakan bahasa pemrograman C# (dari daftar bahasa pembuat gim seperti C#, C++, Java, Kotlin, Swift, JavaScript, Python).',
  },
  {
    id: 'tboss-4',
    phaseLabel: 'Tahap Desain Elemen Formal',
    question:
      'Saat uji coba awal, pemain bisa menggerakkan karakter tetapi tidak ada target akhir maupun aturan kalah-menang. Mengapa prototipe ini belum sah disebut gim?',
    options: [
      'Karena belum menggunakan teknologi Quantum Computing',
      'Karena Elemen Formal (Tujuan, Aturan, dan Hasil) belum terpenuhi',
      'Karena belum memakai aplikasi Microsoft Word',
      'Karena genre gim harus selalu Sports',
    ],
    correctIndex: 1,
    explanation:
      'Suatu sistem baru sah disebut gim jika Elemen Formalnya lengkap (Pemain, Tujuan, Aturan, Prosedur, Sumber Daya, Konflik, Batasan, Hasil).',
  },
  {
    id: 'tboss-5',
    phaseLabel: 'Tahap Penambahan Elemen Dramatis',
    question:
      'Agar pemain merasa terhubung secara emosional dengan perjalanan sang tokoh utama dan alasan misi penyelamatan kota, komponen yang ditambahkan adalah...',
    options: [
      'Karakter dan Motif (Elemen Dramatis)',
      'Interpreter dan Compiler (Perangkat Lunak Sistem)',
      'Driver Kartu Grafis',
      'Edge Computing',
    ],
    correctIndex: 0,
    explanation:
      'Karakter dan Motif (serta Tantangan dan Pemain) merupakan Elemen Dramatis yang membangkitkan keterlibatan emosi pemain.',
  },
  {
    id: 'tboss-6',
    phaseLabel: 'Tahap Keamanan Rilis',
    question:
      'Gim daring studio kini mendukung pembelian item digital secara online. Tren teknologi apa yang wajib diperkuat untuk melindungi akun serta transaksi pemain?',
    options: [
      'Idle Gaming',
      'Cyber Security',
      'Adventure Game Studio',
      'Paint 3D',
    ],
    correctIndex: 1,
    explanation:
      'Cyber Security melindungi layanan pembayaran digital, akun pengguna, dan server gim dari ancaman peretasan.',
  },
];
