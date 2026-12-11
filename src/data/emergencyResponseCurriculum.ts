import { StageMeta } from '../types/game';

export const EMERGENCY_HERO_IMAGE = '/src/assets/images/emergency_k3lh_hero_1796923346978.jpg';
export const EMERGENCY_MATERI_IMAGE = '/src/assets/images/materi_darurat_k3lh_1796923349219.jpg';

export interface PreparednessAspectTask {
  id: string;
  aspectTitle: string;
  prompt: string;
  correctAction: string;
  candidateActions: string[];
  explanation: string;
}

export interface EmergencyCategoryCase {
  id: string;
  incidentReport: string;
  scopeSummary: string;
  correctCategory: 'KATEGORI_1' | 'KATEGORI_2' | 'KATEGORI_3';
  explanation: string;
}

export interface CrisisTriadTask {
  id: string;
  scenario: string;
  correctPillar: 'SIKAP' | 'PENGETAHUAN' | 'KETERAMPILAN';
  detailPoint: string;
  explanation: string;
}

export interface CrisisResponseStep {
  id: string;
  situation: string;
  calmBoost: number;
  correctToolAction: string;
  options: string[];
  explanation: string;
}

export interface EmergencyBossCase {
  id: string;
  scenario: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const EMERGENCY_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Markas Kesiapsiagaan K3LH',
    location: 'Ruang Perencanaan Darurat Gedung & Lab',
    summary:
      'Susun rencana kesiapan darurat dengan melengkapi 5 aspek prosedur: identifikasi bahaya, ketersediaan APAR/alarm kebakaran/P3K, tim tanggap darurat K3LH, sosialisasi prosedur, dan pelatihan berkala.',
    xpReward: 150,
    badgeTitle: 'Perencana K3LH',
    badgeSubtitle: 'Melengkapi 5 Aspek Penyusunan Prosedur Keadaan Darurat',
    studyVisual: {
      imageUrl: EMERGENCY_HERO_IMAGE,
      alt: 'Tim keselamatan K3LH memeriksa panel alarm kebakaran, APAR, kotak P3K, dan peta evakuasi',
      caption: 'Kesiapsiagaan darurat dimulai dari identifikasi bahaya, perlengkapan APAR/alarm/P3K, tim, sosialisasi, dan pelatihan.',
    },
    diagramKey: 'EMERGENCY_FIVE_ASPECTS',
    studyNotes: [
      {
        heading: 'Lima Aspek Penyusunan Prosedur Keadaan Darurat',
        points: [
          '1. Mengidentifikasi jenis-jenis bahaya yang berpotensi menimbulkan kecelakaan kerja di gedung, bengkel, maupun laboratorium.',
          '2. Ketersediaan perlengkapan darurat yang berfungsi baik: Alat Pemadam Api Ringan (APAR), alarm kebakaran, dan alat P3K.',
          '3. Pembentukan dan kesiapan tim tanggap darurat K3LH yang memiliki pembagian tugas jelas.',
          '4. Pelaksanaan sosialisasi prosedur tanggap darurat kepada seluruh personel agar semua penghuni gedung memahami jalur dan aturan.',
          '5. Pelaksanaan pelatihan terkait keadaan darurat secara berkala agar kesiapan tim dan personel tetap terjaga.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Komando Kategori Darurat',
    location: 'Pusat Kendali Eskalasi Insiden',
    summary:
      'Analisis laporan insiden dan tentukan tingkat penanganannya: Kategori 1 (skala kecil/internal), Kategori 2 (kecelakaan besar butuh bantuan luar), atau Kategori 3 (bencana dahsyat tingkat nasional/internasional).',
    xpReward: 160,
    badgeTitle: 'Analis Krisis',
    badgeSubtitle: 'Tepat Mengklasifikasikan Keadaan Darurat Kategori 1, 2, dan 3',
    studyVisual: {
      imageUrl: EMERGENCY_MATERI_IMAGE,
      alt: 'Diagram perlengkapan darurat dan 3 tingkatan kategori eskalasi keadaan darurat',
      caption: 'Skala penanganan darurat terbagi menjadi Kategori 1 (internal), Kategori 2 (bantuan luar), dan Kategori 3 (nasional/internasional).',
    },
    diagramKey: 'EMERGENCY_CATEGORIES',
    studyNotes: [
      {
        heading: 'Klasifikasi Kategori Keadaan Darurat (1, 2, & 3)',
        points: [
          'Kategori 1: keadaan darurat yang dapat menimbulkan kecelakaan skala kecil dan tetap berpotensi mengancam nyawa manusia (dapat ditangani oleh tim dan perlengkapan internal).',
          'Kategori 2: keadaan darurat yang berpotensi menimbulkan kecelakaan besar, di mana petugas tim dan peralatan pencegahan internal tidak mampu mengendalikannya, berisiko menimbulkan banyak korban, serta membutuhkan bantuan dari luar.',
          'Kategori 3: keadaan darurat berskala bencana dahsyat yang memerlukan bantuan dan koordinasi tingkat nasional bahkan internasional.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Simulasi Situasi Kritis',
    location: 'Zona Uji Sikap, Pengetahuan & Keterampilan',
    summary:
      'Hadapi percikan api korsleting dan tamu mencurigakan! Jaga meteran Ketenangan & Kecepatan, bedakan pilar Sikap, Pengetahuan, dan Keterampilan, serta operasikan APAR, alarm kebakaran, dan P3K.',
    xpReward: 170,
    badgeTitle: 'Operator APAR & P3K',
    badgeSubtitle: 'Menguasai Sikap Tenang-Tanggap, Pengetahuan Bahaya, & Keterampilan APAR/Alarm/P3K',
    studyVisual: {
      imageUrl: EMERGENCY_HERO_IMAGE,
      alt: 'Simulasi tim keselamatan mengoperasikan alarm kebakaran, APAR, dan P3K dengan tenang',
      caption: 'Ketenangan sikap, ketajaman pengetahuan, dan keterampilan mengoperasikan APAR/alarm/P3K menyelamatkan zona kerja.',
    },
    diagramKey: 'EMERGENCY_SKILLS_TRIAD',
    studyNotes: [
      {
        heading: 'Tiga Pilar Kesiapan Pekerja Saat Keadaan Darurat',
        points: [
          'Sikap: (1) cepat dan tanggap, (2) memiliki kesadaran mencegah terjadinya keadaan darurat yang menimbulkan kecelakaan, (3) selalu tenang menghadapi keadaan darurat dan bertindak cepat menanganinya.',
          'Pengetahuan: (1) mengetahui jenis dan tanda peringatan bahaya di sekitar, (2) mengidentifikasi keadaan yang berpotensi bahaya, (3) mengenali karakteristik orang yang mencurigakan, (4) mengetahui prosedur keadaan darurat di lokasi berada.',
          'Keterampilan: (1) selalu mengikuti dan mematuhi setiap tanda peringatan bahaya di sekitar, (2) mampu menentukan langkah-langkah cepat yang tepat saat darurat, (3) mampu mengoperasikan dan menggunakan perlengkapan keadaan darurat (APAR, alarm kebakaran, dan P3K).',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Evaluasi Komandan Tanggap Darurat',
    location: 'Ruang Sidang Komando K3LH',
    summary:
      'Tuntaskan studi kasus campuran lintas kategori keadaan darurat (1, 2, 3), aspek prosedur kesiapan, serta penerapan sikap, pengetahuan, dan keterampilan tenaga kerja.',
    xpReward: 190,
    badgeTitle: 'Komandan Tanggap Darurat',
    badgeSubtitle: 'Menuntaskan Seluruh Misi Prosedur Keadaan Darurat K3LH dengan Paripurna',
    studyVisual: {
      imageUrl: EMERGENCY_MATERI_IMAGE,
      alt: 'Ringkasan perlengkapan tanggap darurat APAR, alarm, P3K, dan tiga tingkat kategori krisis',
      caption: 'Komandan tanggap darurat memadukan kesiapan prosedur, ketepatan kategori, sikap tenang, dan aksi terampil.',
    },
    diagramKey: 'EMERGENCY_BOSS_FLOW',
    studyNotes: [
      {
        heading: 'Ringkasan Komando Tanggap Darurat K3LH',
        points: [
          'Pastikan 5 aspek prosedur darurat lengkap sebelum kejadian (identifikasi bahaya, APAR/alarm/P3K, tim K3LH, sosialisasi, pelatihan berkala).',
          'Sesuaikan eskalasi respons: Kategori 1 (internal), Kategori 2 (butuh bantuan luar karena banyak korban & alat internal tak cukup), Kategori 3 (bencana dahsyat skala nasional/internasional).',
          'Saat krisis terjadi, padukan sikap tenang & cepat tanggap, pengetahuan tanda peringatan/orang mencurigakan/prosedur lokasi, serta keterampilan memakai APAR, alarm, dan P3K.',
        ],
      },
    ],
  },
];

export const EMERGENCY_ASPECT_TASKS: PreparednessAspectTask[] = [
  {
    id: 'asp-1',
    aspectTitle: 'Aspek 1 · Identifikasi Potensi Bahaya',
    prompt: 'Langkah paling awal saat menyusun prosedur keadaan darurat di gedung laboratorium dan bengkel adalah...',
    correctAction: 'Mengidentifikasi jenis-jenis bahaya yang berpotensi menimbulkan kecelakaan kerja',
    candidateActions: [
      'Mengidentifikasi jenis-jenis bahaya yang berpotensi menimbulkan kecelakaan kerja',
      'Menunggu kecelakaan terjadi terlebih dahulu baru mencatat bahayanya',
      'Menyembunyikan laporan kabel listrik atau area rawan agar gedung terlihat rapi',
    ],
    explanation:
      'Benar! Mengidentifikasi jenis-jenis bahaya yang berpotensi menimbulkan kecelakaan kerja merupakan fondasi pertama penyusunan prosedur darurat.',
  },
  {
    id: 'asp-2',
    aspectTitle: 'Aspek 2 · Ketersediaan Perlengkapan Darurat',
    prompt: 'Tiga perlengkapan darurat pokok yang wajib tersedia dan siap pakai di zona kerja sekolah/perusahaan adalah...',
    correctAction: 'Alat Pemadam Api Ringan (APAR), alarm kebakaran, dan alat P3K',
    candidateActions: [
      'Alat Pemadam Api Ringan (APAR), alarm kebakaran, dan alat P3K',
      'Mesin pembuat kopi, speaker hiburan, dan lampu disko',
      'Hanya meja lipat tanpa alat pemadam atau kotak medis',
    ],
    explanation:
      'Tepat! Ketersediaan APAR, alarm kebakaran, dan alat P3K wajib dipastikan sebagai perlengkapan utama penanganan keadaan darurat.',
  },
  {
    id: 'asp-3',
    aspectTitle: 'Aspek 3 · Tim Tanggap Darurat K3LH',
    prompt: 'Agar perlengkapan darurat terkoordinasi dengan baik saat krisis, manajemen wajib memastikan...',
    correctAction: 'Pembentukan dan kesiapan tim tanggap darurat K3LH dengan peran jelas',
    candidateActions: [
      'Pembentukan dan kesiapan tim tanggap darurat K3LH dengan peran jelas',
      'Semua orang bertindak sendiri-sendiri tanpa ketua atau koordinator',
      'Menyerahkan seluruh tanggung jawab hanya kepada tamu yang baru berkunjung',
    ],
    explanation:
      'Benar! Pembentukan dan kesiapan tim tanggap darurat K3LH menjamin respons cepat dan teratur saat keadaan darurat muncul.',
  },
  {
    id: 'asp-4',
    aspectTitle: 'Aspek 4 · Sosialisasi Prosedur',
    prompt: 'Setelah prosedur darurat dan tim K3LH terbentuk, langkah agar seluruh penghuni gedung memahaminya adalah...',
    correctAction: 'Pelaksanaan sosialisasi prosedur tanggap darurat kepada seluruh personel',
    candidateActions: [
      'Pelaksanaan sosialisasi prosedur tanggap darurat kepada seluruh personel',
      'Menyimpan dokumen prosedur di brankas terkunci tanpa pernah dibagikan',
      'Memberi tahu prosedur hanya kepada satu ruangan saja',
    ],
    explanation:
      'Tepat! Pelaksanaan sosialisasi prosedur tanggap darurat kepada seluruh personel memastikan semua orang tahu langkah penyelamatan diri.',
  },
  {
    id: 'asp-5',
    aspectTitle: 'Aspek 5 · Pelatihan Berkala',
    prompt: 'Agar seluruh personel tidak panik dan terbiasa menggunakan perlengkapan darurat, organisasi perlu mengadakan...',
    correctAction: 'Pelaksanaan pelatihan terkait keadaan darurat secara berkala',
    candidateActions: [
      'Pelaksanaan pelatihan terkait keadaan darurat secara berkala',
      'Membaca brosur sekali sepuluh tahun tanpa pernah praktik simulasi',
      'Melarang simulasi evakuasi karena dianggap membuang waktu',
    ],
    explanation:
      'Sempurna! Pelaksanaan pelatihan terkait keadaan darurat secara berkala melatih kecepatan, ketenangan, dan keterampilan seluruh personel.',
  },
];

export const EMERGENCY_CATEGORY_CASES: EmergencyCategoryCase[] = [
  {
    id: 'cat-1',
    incidentReport:
      'Percikan api kecil muncul dari stopkontak meja praktik dan langsung padam ketika petugas keamanan internal sekolah menyemprotkan APAR serta memeriksa siswa yang tergores ringan dengan alat P3K.',
    scopeSummary: 'Kecelakaan skala kecil · Tetap berpotensi mengancam nyawa · Dapat ditangani internal',
    correctCategory: 'KATEGORI_1',
    explanation:
      'Benar! Kategori 1 adalah keadaan darurat yang menimbulkan kecelakaan skala kecil namun tetap berpotensi mengancam nyawa, dan mampu ditangani oleh tim serta perlengkapan internal.',
  },
  {
    id: 'cat-2',
    incidentReport:
      'Kebakaran besar melalap gudang kabel dan menjalar cepat ke lantai dua; APAR internal tidak mampu memadamkannya, asap pekat mengepung banyak personel yang berisiko menjadi korban sehingga butuh mobil pemadam dan ambulans dari luar.',
    scopeSummary: 'Kecelakaan besar · Tim & alat internal tak mampu · Berisiko banyak korban · Butuh bantuan luar',
    correctCategory: 'KATEGORI_2',
    explanation:
      'Tepat! Kategori 2 adalah keadaan darurat yang berpotensi menimbulkan kecelakaan besar, tidak mampu dikendalikan tim dan alat pencegahan internal, berisiko banyak korban, serta membutuhkan bantuan dari luar.',
  },
  {
    id: 'cat-3',
    incidentReport:
      'Gempa bumi dahsyat merobohkan banyak gedung fasilitas publik lintas wilayah provinsi, memutus jaringan listrik dan akses logistik sehingga membutuhkan bantuan serta koordinasi tingkat nasional hingga internasional.',
    scopeSummary: 'Bencana dahsyat · Memerlukan bantuan dan koordinasi nasional hingga internasional',
    correctCategory: 'KATEGORI_3',
    explanation:
      'Benar! Kategori 3 mencakup keadaan darurat berskala bencana dahsyat yang memerlukan bantuan dan koordinasi tingkat nasional bahkan internasional.',
  },
  {
    id: 'cat-4',
    incidentReport:
      'Kebocoran gas masif di kawasan industri kimia menyebabkan ledakan area produksi yang melampaui kapasitas tim dan peralatan pencegahan pabrik sehingga perlu evakuasi banyak korban oleh tim SAR dan pemadam eksternal.',
    scopeSummary: 'Skala besar · Peralatan pencegahan internal tidak sanggup · Perlu bantuan eksternal',
    correctCategory: 'KATEGORI_2',
    explanation:
      'Tepat! Karena tim dan alat internal tidak mampu mengendalikan dan berisiko banyak korban sehingga memerlukan bantuan luar, insiden ini masuk Kategori 2.',
  },
];

export const EMERGENCY_TRIAD_TASKS: CrisisTriadTask[] = [
  {
    id: 'tri-1',
    scenario: 'Saat mendengar bunyi alarm darurat, petugas tetap tenang (tidak panik), berpikir jernih, dan bertindak cepat menangani sumber bahaya.',
    correctPillar: 'SIKAP',
    detailPoint: 'Cepat & tanggap · Kesadaran mencegah · Selalu tenang & bertindak cepat',
    explanation:
      'Benar! Selalu tenang menghadapi keadaan darurat, cepat dan tanggap, serta memiliki kesadaran mencegah kecelakaan merupakan pilar Sikap saat keadaan darurat.',
  },
  {
    id: 'tri-2',
    scenario: 'Seorang teknisi mengenali tanda peringatan bahaya di sekitar, mengenali karakteristik orang mencurigakan yang masuk tanpa izin ke ruang server, dan hafal prosedur darurat lokasi.',
    correctPillar: 'PENGETAHUAN',
    detailPoint: 'Tahu tanda peringatan · Identifikasi potensi bahaya · Kenali orang mencurigakan · Tahu prosedur lokasi',
    explanation:
      'Tepat! Mengetahui tanda peringatan bahaya, mengidentifikasi potensi bahaya, mengenali karakteristik orang mencurigakan, dan memahami prosedur lokasi adalah pilar Pengetahuan.',
  },
  {
    id: 'tri-3',
    scenario: 'Ketika terjadi korsleting berapi kecil dan luka bakar ringan, operator langsung mematuhi rambu peringatan, menentukan langkah cepat tepat, menarik pin APAR, menekan alarm kebakaran, dan memakai kotak P3K.',
    correctPillar: 'KETERAMPILAN',
    detailPoint: 'Patuhi tanda peringatan · Tentukan langkah cepat tepat · Operasikan APAR, alarm, & P3K',
    explanation:
      'Sempurna! Mematuhi tanda peringatan bahaya, menentukan langkah cepat yang tepat, serta mampu mengoperasikan APAR, alarm kebakaran, dan P3K adalah pilar Keterampilan.',
  },
];

export const EMERGENCY_CRISIS_SIM_STEPS: CrisisResponseStep[] = [
  {
    id: 'sim-1',
    situation:
      'Di koridor laboratorium tampak seseorang tak dikenal berperilaku gelisah mencoba membuka panel listrik utama sambil membawa benda tajam, sementara di ujung meja muncul percikan api dari kabel CPU.',
    calmBoost: 15,
    correctToolAction:
      'Tetap tenang & tanggap: kenali karakteristik orang mencurigakan, ikuti prosedur keamanan lokasi, & bunyikan alarm untuk memanggil tim tanggap darurat K3LH',
    options: [
      'Tetap tenang & tanggap: kenali karakteristik orang mencurigakan, ikuti prosedur keamanan lokasi, & bunyikan alarm untuk memanggil tim tanggap darurat K3LH',
      'Berteriak panik tanpa mengaktifkan alarm maupun melapor kepada tim K3LH',
      'Mengabaikan orang mencurigakan dan percikan kabel agar pekerjaan mengetik tidak terhenti',
    ],
    explanation:
      'Benar! Anda memadukan sikap tenang & cepat tanggap, pengetahuan mengenali orang mencurigakan serta prosedur lokasi, dan keterampilan membunyikan alarm darurat.',
  },
  {
    id: 'sim-2',
    situation:
      'Api kecil mulai muncul dari tumpukan kardus dekat sakelar setelah arus diputus oleh panel pengaman. Rekan Anda juga mengalami luka bakar ringan saat menjauhkan perangkat.',
    calmBoost: 15,
    correctToolAction:
      'Operasikan APAR dengan teknik tepat untuk memadamkan api skala kecil (Kategori 1), lalu berikan pertolongan pertama memakai alat P3K',
    options: [
      'Operasikan APAR dengan teknik tepat untuk memadamkan api skala kecil (Kategori 1), lalu berikan pertolongan pertama memakai alat P3K',
      'Menyiram panel listrik yang masih tersambung dengan air keran tanpa mengecek P3K',
      'Menutup pintu lalu meninggalkan korban luka bakar ringan tanpa pertolongan P3K',
    ],
    explanation:
      'Sempurna! Keterampilan mengoperasikan APAR dan menggunakan perlengkapan P3K menuntaskan insiden Kategori 1 dengan selamat.',
  },
];

export const EMERGENCY_BOSS_CASES: EmergencyBossCase[] = [
  {
    id: 'eboss-1',
    scenario:
      'Sekolah telah membeli APAR dan kotak P3K, namun tidak pernah membentuk tim tanggap darurat K3LH, tidak mensosialisasikan prosedur ke siswa, dan tidak pernah menggelar pelatihan berkala.',
    question: 'Evaluasi aspek penyusunan prosedur darurat mana yang masih diabaikan oleh sekolah tersebut?',
    options: [
      {
        label: 'Aspek pembentukan & kesiapan tim tanggap darurat K3LH, sosialisasi prosedur kepada seluruh personel, serta pelatihan keadaan darurat secara berkala',
        isCorrect: true,
        explanation:
          'Tepat! Penyusunan prosedur darurat tidak cukup hanya punya alat; wajib mencakup identifikasi bahaya, APAR/alarm/P3K, tim tanggap darurat K3LH, sosialisasi prosedur, dan pelatihan berkala.',
      },
      {
        label: 'Hanya aspek pembelian sirine ambulans tingkat internasional saja',
        isCorrect: false,
        explanation:
          'Kurang tepat. Yang terlewat adalah kesiapan tim tanggap darurat K3LH, sosialisasi prosedur ke seluruh personel, serta pelatihan berkala.',
      },
    ],
  },
  {
    id: 'eboss-2',
    scenario:
      'Kebakaran besar melanda lantai produksi gedung bertingkat; alat pemadam internal habis, tim internal kewalahan mengendalikan api, banyak karyawan terjebak sehingga membutuhkan bantuan pemadam kota dan tim medis eksternal.',
    question: 'Termasuk kategori keadaan darurat manakah situasi di atas?',
    options: [
      {
        label: 'Kategori 2 — kecelakaan besar di mana tim & peralatan pencegahan internal tidak mampu mengendalikan, berisiko banyak korban, & butuh bantuan luar',
        isCorrect: true,
        explanation:
          'Benar! Ciri utama Kategori 2 adalah potensi kecelakaan besar yang tak mampu dikendalikan tim & alat internal, berisiko banyak korban, serta membutuhkan bantuan luar.',
      },
      {
        label: 'Kategori 1 — cukup ditangani satu orang siswa dengan kotak P3K saja',
        isCorrect: false,
        explanation:
          'Salah. Kategori 1 hanya untuk skala kecil yang masih bisa ditangani tim dan perlengkapan internal.',
      },
    ],
  },
  {
    id: 'eboss-3',
    scenario:
      'Ketika terjadi bencana alam dahsyat (gempa & tsunami besar) yang melumpuhkan infrastruktur sebuah provinsi hingga memerlukan dukungan logistik dan tim penyelamat lintas negara.',
    question: 'Klasifikasi keadaan darurat apakah yang tepat untuk kondisi tersebut?',
    options: [
      {
        label: 'Kategori 3 — keadaan darurat berskala bencana dahsyat yang memerlukan bantuan & koordinasi tingkat nasional hingga internasional',
        isCorrect: true,
        explanation:
          'Tepat! Kategori 3 adalah keadaan darurat berskala bencana dahsyat yang membutuhkan bantuan dan koordinasi nasional bahkan internasional.',
      },
      {
        label: 'Kategori 1 — dapat diselesaikan dengan pembersihan meja kerja biasa',
        isCorrect: false,
        explanation:
          'Keliru. Bencana dahsyat lintas wilayah yang butuh koordinasi nasional/internasional termasuk Kategori 3.',
      },
    ],
  },
  {
    id: 'eboss-4',
    scenario:
      'Seorang koordinator ruang kerja melihat potensi bahaya kabel terkelupas dan asap tipis. Ia tetap tenang, langsung mengikuti tanda peringatan bahaya, memandu rekan menjauh, dan mengoperasikan alarm kebakaran serta APAR.',
    question: 'Kombinasi kompetensi darurat apa yang ditunjukkan oleh koordinator tersebut?',
    options: [
      {
        label: 'Sikap (tenang, cepat tanggap, kesadaran mencegah), Pengetahuan (identifikasi potensi bahaya, tanda peringatan, prosedur lokasi), dan Keterampilan (patuh rambu, langkah cepat tepat, operasikan alarm & APAR)',
        isCorrect: true,
        explanation:
          'Sempurna! Ketiga pilar—Sikap, Pengetahuan, dan Keterampilan saat keadaan darurat—terpenuhi secara menyeluruh.',
      },
      {
        label: 'Hanya keberuntungan tanpa perlu pengetahuan prosedur maupun keterampilan mengoperasikan APAR',
        isCorrect: false,
        explanation:
          'Salah. Penanganan yang tenang dan terukur itu merupakan penerapan nyata Sikap, Pengetahuan, dan Keterampilan tanggap darurat K3LH.',
      },
    ],
  },
];
