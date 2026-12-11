import { StageMeta } from '../types/game';

export const BAB3_COMP_HERO_IMAGE = '/src/assets/images/bab3_competency_hero_1796990374476.jpg';
export const BAB3_COMP_MATERI_IMAGE =
  '/src/assets/images/materi_kompetensi_bab3_1796990374416.jpg';

export interface Bab3ProcessMeters {
  processAlignment: number;
  qaReadiness: number;
}

export type Canvas5W1HKey = 'what' | 'why' | 'how' | 'who' | 'where' | 'when';

export interface Minimarket5W1HState {
  what: string;
  why: string;
  how: string;
  who: string;
  where: string;
  when: string;
}

export const INITIAL_MINIMARKET_5W1H: Minimarket5W1HState = {
  what: '',
  why: '',
  how: '',
  who: '',
  where: '',
  when: '',
};

export interface Canvas5W1HSlotMeta {
  key: Canvas5W1HKey;
  title: string;
  subtitle: string;
  stageOwner: string;
  recommendedText: string;
  choices: { label: string; isRecommended: boolean; note: string }[];
}

export const MINIMARKET_5W1H_SLOTS: Canvas5W1HSlotMeta[] = [
  {
    key: 'what',
    title: 'WHAT · Fitur Sistem',
    subtitle: 'Deskripsi produk & fitur inti minimarket',
    stageOwner: 'Pos 1',
    recommendedText:
      'Aplikasi kasir (POS) minimarket untuk transaksi penjualan, pencatatan stok barang real-time, manajemen retur/diskon, dan laporan penjualan harian.',
    choices: [
      {
        label:
          'Aplikasi kasir (POS) minimarket untuk transaksi penjualan, pencatatan stok barang real-time, manajemen retur/diskon, dan laporan penjualan harian.',
        isRecommended: true,
        note: 'Tepat! Merangkum fungsi utama perangkat lunak penjualan minimarket secara terukur.',
      },
      {
        label: 'Aplikasi media sosial hiburan tanpa transaksi barang ataupun laporan stok.',
        isRecommended: false,
        note: 'Tidak sesuai dengan kebutuhan operasional penjualan minimarket.',
      },
    ],
  },
  {
    key: 'why',
    title: 'WHY · Latar Masalah',
    subtitle: 'Alasan operasional fitur dibutuhkan',
    stageOwner: 'Pos 1',
    recommendedText:
      'Pencatatan manual lambat & rawan salah hitung, selisih stok sering luput, dan rekap omzet harian memakan waktu lama saat tutup toko.',
    choices: [
      {
        label:
          'Pencatatan manual lambat & rawan salah hitung, selisih stok sering luput, dan rekap omzet harian memakan waktu lama saat tutup toko.',
        isRecommended: true,
        note: 'Akurat! Mengidentifikasi akar permasalahan operasional toko yang mendorong digitalisasi.',
      },
      {
        label: 'Sekadar ikut tren tampilan warna baru tanpa ada kendala kasir maupun stok.',
        isRecommended: false,
        note: 'Alasan yang lemah; analisis Why harus menjawab masalah bisnis nyata.',
      },
    ],
  },
  {
    key: 'how',
    title: 'HOW · Alur Input–Output',
    subtitle: 'Cara kerja fitur dari masukan hingga keluaran',
    stageOwner: 'Pos 1',
    recommendedText:
      'Kasir pindai barcode/input barang → sistem hitung subtotal, pajak/diskon & potong stok otomatis → terima bayar → cetak struk & perbarui laporan.',
    choices: [
      {
        label:
          'Kasir pindai barcode/input barang → sistem hitung subtotal, pajak/diskon & potong stok otomatis → terima bayar → cetak struk & perbarui laporan.',
        isRecommended: true,
        note: 'Sistematis! Menjelaskan alur masukan, pemrosesan transaksi, hingga keluaran struk & laporan.',
      },
      {
        label: 'Pelanggan menulis harga sendiri di kertas lalu kasir menebak sisa stok gudang.',
        isRecommended: false,
        note: 'Bukan alur proses sistem perangkat lunak yang logis dan akurat.',
      },
    ],
  },
  {
    key: 'who',
    title: 'WHO · Pemangku Kepentingan',
    subtitle: 'Pengguna langsung & tidak langsung beserta perannya',
    stageOwner: 'Pos 2',
    recommendedText:
      'Langsung: Kasir (transaksi cepat), Admin Gudang (stok masuk/keluar), Pemilik (laporan laba). Tidak langsung: Pelanggan (struk akurat) & Tim Pengembang.',
    choices: [
      {
        label:
          'Langsung: Kasir (transaksi cepat), Admin Gudang (stok masuk/keluar), Pemilik (laporan laba). Tidak langsung: Pelanggan (struk akurat) & Tim Pengembang.',
        isRecommended: true,
        note: 'Lengkap! Memetakan pemangku kepentingan langsung dan tidak langsung beserta kebutuhannya.',
      },
      {
        label: 'Hanya programmer saja; kasir dan pemilik toko tidak perlu dilibatkan.',
        isRecommended: false,
        note: 'Keliru! Mengabaikan pengguna akhir membuat sistem gagal menjawab kebutuhan toko.',
      },
    ],
  },
  {
    key: 'where',
    title: 'WHERE · Lokasi & Lingkungan',
    subtitle: 'Tempat serta perangkat implementasi sistem',
    stageOwner: 'Pos 2',
    recommendedText:
      'Di meja kasir & ruang admin minimarket, berjalan pada PC/terminal kasir (Windows/Linux), pemindai barcode, printer struk termal, dan jaringan lokal toko.',
    choices: [
      {
        label:
          'Di meja kasir & ruang admin minimarket, berjalan pada PC/terminal kasir (Windows/Linux), pemindai barcode, printer struk termal, dan jaringan lokal toko.',
        isRecommended: true,
        note: 'Jelas! Menetapkan lokasi fisik serta spesifikasi lingkungan perangkat implementasi.',
      },
      {
        label: 'Di server luar negeri tanpa printer struk maupun komputer kasir di toko.',
        isRecommended: false,
        note: 'Tidak realistis untuk operasional kasir minimarket sehari-hari.',
      },
    ],
  },
  {
    key: 'when',
    title: 'WHEN · Estimasi Waktu Rilis',
    subtitle: 'Jadwal pengerjaan & penyerahan realistis',
    stageOwner: 'Pos 2',
    recommendedText:
      'Total 8 minggu terukur: Minggu 1–2 analisis 5W1H & desain, Minggu 3–5 pengkodean POS/stok, Minggu 6–7 uji Whitebox/Blackbox, Minggu 8 pelatihan kasir & rilis.',
    choices: [
      {
        label:
          'Total 8 minggu terukur: Minggu 1–2 analisis 5W1H & desain, Minggu 3–5 pengkodean POS/stok, Minggu 6–7 uji Whitebox/Blackbox, Minggu 8 pelatihan kasir & rilis.',
        isRecommended: true,
        note: 'Realistis! Memberi ruang pengujian mutu serta pelatihan pengguna sebelum rilis.',
      },
      {
        label: 'Selesai dalam 1 malam langsung pakai tanpa uji coba maupun pelatihan kasir.',
        isRecommended: false,
        note: 'Tidak realistis dan sangat berisiko menimbulkan cacat fatal saat toko ramai.',
      },
    ],
  },
];

export interface Bab3CompOption {
  label: string;
  isCorrect: boolean;
  delta: Bab3ProcessMeters;
  explanation: string;
}

export interface Bab3CompChallenge {
  id: string;
  topicTag: string;
  canvasSlot?: Canvas5W1HKey;
  scenario: string;
  question: string;
  options: Bab3CompOption[];
}

export interface Bab3CompBossChallenge {
  id: string;
  examNumber: number;
  topicTag: string;
  scenario: string;
  question: string;
  options: Bab3CompOption[];
}

export const BAB3_COMP_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Meja Investigasi 5W1H (What, Why & How Minimarket)',
    location: 'Zona Analisis Kebutuhan Sistem Penjualan Minimarket',
    summary:
      'Petakan deskripsi fitur utama sistem penjualan minimarket (What), identifikasi akar masalah operasional (Why), dan rancang alur input–output tiap fitur (How) ke dalam Kanvas 5W1H.',
    xpReward: 160,
    badgeTitle: 'Analis 5W1H Hulu Minimarket',
    badgeSubtitle: 'Tepat merumuskan What, Why, dan How pada sistem penjualan minimarket',
    studyVisual: {
      imageUrl: BAB3_COMP_MATERI_IMAGE,
      alt: 'Ilustrasi kanvas analisis 5W1H minimarket, siklus GDLC ular tangga, dan lab pengujian PLG',
      caption:
        'Analisis 5W1H diawali dari What (fitur produk), Why (masalah bisnis yang diatasi), dan How (alur cara kerja dari input hingga output).',
    },
    diagramKey: 'B3COMP_5W1H_TOP',
    studyNotes: [
      {
        heading: 'What, Why & How dalam Analisis Kebutuhan Minimarket',
        points: [
          'What: mendeskripsikan perangkat lunak penjualan minimarket beserta fitur utamanya—seperti transaksi penjualan kasir (POS), pencatatan stok barang masuk/keluar, manajemen transaksi/retur, dan laporan penjualan.',
          'Why: menggali masalah operasional yang melatarbelakangi perlunya fitur tersebut, misalnya pencatatan nota manual yang lambat dan rawan salah hitung, stok gudang sulit dipantau real-time, serta rekapitulasi penjualan harian yang menyita waktu.',
          'How: menjelaskan alur logis cara kerja tiap fitur dari masukan (scan barcode, jumlah barang, nominal bayar), proses (hitung total, diskon, potong stok), hingga keluaran (struk belanja dan pembaruan laporan).',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Pemangku Kepentingan, Where & When',
    location: 'Zona Pemetaan Stakeholder, Lingkungan Implementasi & Rilis',
    summary:
      'Lengkapi Kanvas 5W1H dengan memetakan pemangku kepentingan langsung & tidak langsung (Who), lokasi & perangkat implementasi (Where), serta estimasi jadwal rilis realistis (When).',
    xpReward: 170,
    badgeTitle: 'Arsitek Stakeholder & Jadwal Rilis',
    badgeSubtitle: 'Cermat memetakan Who, Where, dan When implementasi sistem minimarket',
    studyVisual: {
      imageUrl: BAB3_COMP_MATERI_IMAGE,
      alt: 'Pemetaan pemangku kepentingan, lokasi kasir, dan estimasi jadwal rilis minimarket',
      caption:
        'Who memisahkan pengguna langsung dan tidak langsung; Where menentukan lokasi dan perangkat target; When menetapkan tahapan rilis realistis.',
    },
    diagramKey: 'B3COMP_WHO_WHERE_WHEN',
    studyNotes: [
      {
        heading: 'Pemetaan Who, Where & When Sistem Penjualan Minimarket',
        points: [
          'Who: memetakan pemangku kepentingan langsung (kasir mengoperasikan POS cepat, admin gudang memantau stok, pemilik meninjau laporan omzet) dan tidak langsung (pelanggan penerima struk akurat serta tim pengembang pemelihara sistem) beserta peran dan tanggung jawabnya.',
          'Where: menetapkan lokasi dan lingkungan fisik/teknis implementasi, yaitu meja kasir & ruang administrasi minimarket dengan perangkat terminal kasir, pemindai barcode, printer struk, serta jaringan lokal.',
          'When: menyusun estimasi waktu rilis dan tahapan penyerahan yang realistis (analisis, pengembangan, pengujian mutu, pelatihan kasir, dan peluncuran bertahap).',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Studio Alur Proses & Gim Ular Tangga',
    location: 'Zona Siklus Pengembangan Berurutan, Iteratif & GDLC',
    summary:
      'Pahami mengapa alur proses PLG harus dijalankan berurutan dan berulang (iteratif), serta evaluasi fase-fase GDLC pada perancangan gim ular tangga.',
    xpReward: 180,
    badgeTitle: 'Navigator Siklus Proses & GDLC',
    badgeSubtitle: 'Menguasai proses berurutan-iteratif dan fase kritis GDLC gim ular tangga',
    studyVisual: {
      imageUrl: BAB3_COMP_MATERI_IMAGE,
      alt: 'Alur siklus GDLC enam fase pada perancangan gim ular tangga',
      caption:
        'Proses berurutan dan iteratif mencegah kesalahan desain berlarut, sementara setiap fase GDLC gim ular tangga memiliki tantangan dan keputusan kunci.',
    },
    diagramKey: 'B3COMP_GDLC_ULARTANGGA',
    studyNotes: [
      {
        heading: 'Mengapa Proses Pengembangan Harus Berurutan & Iteratif?',
        points: [
          'Menjalankan proses secara berurutan (komunikasi → perencanaan → pemodelan → konstruksi → deployment) memastikan kebutuhan terpetakan dahulu sebelum pengkodean dimulai.',
          'Sifat berulang (iteratif) memungkinkan tim memperoleh umpan balik dini, menyempurnakan desain bertahap, serta mendeteksi cacat sejak awal sehingga biaya perbaikan tidak membengkak.',
        ],
      },
      {
        heading: 'GDLC pada Studi Kasus Gim Ular Tangga',
        points: [
          'Initiation & Pre-production: merumuskan konsep papan 100 petak, aturan dadu, mekanik naik tangga/turun ular, prototipe awal.',
          'Production & Testing: mengimplementasikan logika giliran pemain, animasi bidak, cek kondisi posisi ular/tangga, lalu menguji bug (misalnya bidak melampaui petak 100 atau giliran macet).',
          'Beta & Release: uji coba pemain eksternal untuk menilai keseimbangan keseruan permainan sebelum rilis resmi.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Laboratorium Pengujian & Manajemen Proyek',
    location: 'Zona Budaya Mutu (Whitebox/Blackbox) & Tata Kelola Proyek',
    summary:
      'Bandingkan teknik pengujian Whitebox dan Blackbox beserta kelebihannya, serta rancang manajemen proyek PLG yang terencana dan seimbang.',
    xpReward: 190,
    badgeTitle: 'Inspektur Mutu & Komandan Proyek',
    badgeSubtitle: 'Tepat memadukan Whitebox/Blackbox dan prinsip manajemen proyek terencana',
    studyVisual: {
      imageUrl: BAB3_COMP_MATERI_IMAGE,
      alt: 'Laboratorium pengujian Whitebox vs Blackbox dan segitiga manajemen proyek',
      caption:
        'Whitebox membedah struktur logika internal kode; Blackbox memvalidasi kesesuaian fitur dari sisi input-output pengguna; proyek dikelola terukur melampaui kerja asal-asalan.',
    },
    diagramKey: 'B3COMP_QA_PM',
    studyNotes: [
      {
        heading: 'Budaya Mutu: Whitebox Testing vs Blackbox Testing',
        points: [
          'Whitebox Testing memeriksa struktur logika internal kode: jalur independen, percabangan kondisi true/false, batas perulangan, dan struktur data internal agar celah logika tertangkap.',
          'Blackbox Testing menguji perangkat lunak dari sisi fungsional tanpa membedah kode: menguji masukan valid/invalid, kesesuaian keluaran, kesalahan antarmuka, akses basis data, dan kinerja.',
          'Keduanya saling melengkapi sebagai jaminan mutu sebelum rilis ke pengguna.',
        ],
      },
      {
        heading: 'Manajemen Proyek PLG yang Terencana',
        points: [
          'Proyek PLG bersifat sementara dan unik sehingga wajib dikelola secara terencana—bukan asal langsung coding.',
          'Manajer proyek harus menyeimbangkan ruang lingkup (Scope), waktu (Time), dan biaya (Cost), sekaligus mengelola pemangku kepentingan, kualitas, risiko, serta pemantauan dan pengendalian di sepanjang siklus proyek.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Akhir Uji Kompetensi Bab 3',
    location: 'Evaluasi Uji Kompetensi Bab 3 (5 Tantangan & Studi Kasus Komprehensif)',
    summary:
      'Selesaikan 5 tantangan komprehensif Uji Kompetensi Bab 3 mencakup Kanvas 5W1H Minimarket, Pemangku Kepentingan, Siklus GDLC Ular Tangga, Whitebox vs Blackbox, dan Manajemen Proyek PLG.',
    xpReward: 260,
    badgeTitle: 'Komandan Proses Bisnis PLG Bab 3',
    badgeSubtitle: 'Lulus paripurna Uji Kompetensi Bab 3 Proses Bisnis Pengembangan Perangkat Lunak & Gim',
    studyVisual: {
      imageUrl: BAB3_COMP_MATERI_IMAGE,
      alt: 'Ringkasan Uji Kompetensi Bab 3 mencakup 5W1H, GDLC, Pengujian Mutu, dan Manajemen Proyek',
      caption:
        'Lima tantangan sidang akhir menguji pemahaman menyeluruh dari Aktivitas Belajar 3–7 hingga Uji Kompetensi Bab 3.',
    },
    diagramKey: 'B3COMP_BOSS_EXAM',
    studyNotes: [
      {
        heading: 'Ringkasan 5 Pilar Uji Kompetensi Bab 3',
        points: [
          '1. Analisis 5W1H Sistem Penjualan Minimarket (What, Why, How, Who, Where, When) sebagai fondasi kebutuhan sistem yang akurat.',
          '2. Pemetaan pemangku kepentingan langsung & tidak langsung agar fitur menjawab kebutuhan tiap peran.',
          '3. Alur proses pengembangan berurutan & iteratif (studi kasus GDLC gim ular tangga) untuk mendeteksi cacat sejak dini.',
          '4. Budaya mutu melalui kombinasi pengujian Whitebox (logika internal) & Blackbox (fungsi input-output).',
          '5. Manajemen proyek PLG terencana yang menyeimbangkan Scope, Time, Cost, risiko, kualitas, & pengendalian.',
        ],
      },
    ],
  },
];

export const BAB3_STAGE1_CHALLENGES: Bab3CompChallenge[] = [
  {
    id: 'b3-s1-1',
    topicTag: '5W1H Minimarket · Unsur WHAT',
    canvasSlot: 'what',
    scenario:
      'Tim PPLG ditugaskan merancang perangkat lunak untuk sebuah minimarket lingkungan sekolah yang ingin mengganti buku catatan penjualan manual.',
    question:
      'Dalam analisis kebutuhan berbasis 5W1H, deskripsi unsur WHAT yang paling tepat untuk sistem penjualan minimarket adalah...',
    options: [
      {
        label:
          'Perangkat lunak kasir (POS) dengan fitur transaksi penjualan, pencatatan stok barang, manajemen transaksi, dan laporan penjualan',
        isCorrect: true,
        delta: { processAlignment: 7, qaReadiness: 5 },
        explanation:
          'Tepat! Unsur What menjelaskan apa sistem yang dibuat beserta fitur inti yang dibutuhkan minimarket (transaksi kasir, pencatatan stok, dan laporan penjualan).',
      },
      {
        label: 'Daftar jadwal piket kebersihan lantai minimarket setiap pagi dan sore',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Kurang tepat. Jadwal kebersihan lantai bukan fitur perangkat lunak sistem penjualan minimarket.',
      },
      {
        label: 'Kisah sejarah berdirinya jaringan waralaba ritel sejak 30 tahun lalu',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -8 },
        explanation:
          'Salah. What harus mendeskripsikan produk perangkat lunak dan daftar fiturnya secara jelas.',
      },
    ],
  },
  {
    id: 'b3-s1-2',
    topicTag: '5W1H Minimarket · Unsur WHY',
    canvasSlot: 'why',
    scenario:
      'Pemilik minimarket mengeluh sering terjadi selisih kas di akhir shift, antrean kasir menumpuk saat menghitung manual, dan barang habis di rak tidak segera terdeteksi.',
    question:
      'Pernyataan tersebut paling tepat dipetakan ke unsur 5W1H bagian WHY karena...',
    options: [
      {
        label:
          'Mengidentifikasi permasalahan operasional minimarket yang melatarbelakangi dibutuhkannya fitur POS, stok real-time, dan rekap otomatis',
        isCorrect: true,
        delta: { processAlignment: 8, qaReadiness: 5 },
        explanation:
          'Benar! Unsur Why menjawab alasan masalah nyata operasional minimarket (lambat, rawan keliru, stok tak terpantau, rekap sulit) yang mendasari hadirnya sistem.',
      },
      {
        label: 'Menentukan merk tinta printer struk yang paling murah di pasaran',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -8 },
        explanation:
          'Keliru. Pemilihan perangkat masuk ke pertimbangan teknis/pengadaan, bukan latar belakang masalah Why.',
      },
      {
        label: 'Mengganti seluruh alur algoritma percabangan kode menjadi desain warna banner',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Salah. Why berfokus pada permasalahan bisnis yang melatarbelakangi kebutuhan fitur.',
      },
    ],
  },
  {
    id: 'b3-s1-3',
    topicTag: '5W1H Minimarket · Unsur HOW',
    canvasSlot: 'how',
    scenario:
      'Setelah fitur dan alasan masalah jelas, analis perlu menuliskan bagaimana fitur transaksi kasir bekerja dari awal hingga selesai.',
    question:
      'Rumusan unsur HOW yang paling logis dari masukan hingga keluaran pada fitur kasir minimarket adalah...',
    options: [
      {
        label:
          'Kasir input/scan barcode barang → sistem hitung total, diskon & kurangi stok otomatis → kasir input pembayaran → sistem cetak struk & simpan laporan',
        isCorrect: true,
        delta: { processAlignment: 8, qaReadiness: 6 },
        explanation:
          'Sempurna! Unsur How memetakan alur kerja fitur secara runtut dari input (barcode & bayar), proses (kalkulasi & potong stok), sampai output (struk & laporan).',
      },
      {
        label: 'Struk belanja dicetak terlebih dahulu sebelum pelanggan memilih barang apa pun',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -10 },
        explanation:
          'Tidak logis! Tanpa input barang dan proses hitung, sistem tidak dapat menghasilkan struk transaksi yang benar.',
      },
      {
        label: 'Database stok hanya diperbarui setahun sekali secara manual tanpa terhubung ke transaksi',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -8 },
        explanation:
          'Kurang tepat. Cara kerja sistem penjualan modern menghubungkan transaksi kasir dengan pembaruan stok.',
      },
    ],
  },
];

export const BAB3_STAGE2_CHALLENGES: Bab3CompChallenge[] = [
  {
    id: 'b3-s2-1',
    topicTag: '5W1H Minimarket · Unsur WHO (Stakeholder)',
    canvasSlot: 'who',
    scenario:
      'Pada proyek aplikasi minimarket, selain kasir yang menyentuh layar POS langsung, ada pula pelanggan yang menerima struk serta pemilik toko yang memantau laporan omzet.',
    question:
      'Manakah pemetaan pemangku kepentingan (WHO) yang paling akurat membedakan pihak langsung dan tidak langsung beserta kebutuhannya?',
    options: [
      {
        label:
          'Langsung: Kasir (input cepat), Admin Gudang (pantau stok), Pemilik (laporan penjualan) · Tidak langsung: Pelanggan (struk akurat) & Tim Pengembang',
        isCorrect: true,
        delta: { processAlignment: 8, qaReadiness: 5 },
        explanation:
          'Tepat! Memetakan pemangku kepentingan langsung maupun tidak langsung beserta tugas dan kebutuhannya memastikan tidak ada alur yang terlewat.',
      },
      {
        label: 'Hanya pemilik toko yang dipetakan; kasir dan admin gudang dianggap tidak memengaruhi kebutuhan sistem',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -10 },
        explanation:
          'Keliru! Kasir dan admin gudang adalah pengguna operasional harian yang menentukan kemudahan antarmuka dan alur transaksi.',
      },
      {
        label: 'Semua pemangku kepentingan hanya dikelompokkan sebagai pembeli tanpa membedakan tugas masing-masing',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -8 },
        explanation:
          'Salah. Setiap stakeholder memiliki peran, tanggung jawab, dan hak akses berbeda.',
      },
    ],
  },
  {
    id: 'b3-s2-2',
    topicTag: '5W1H Minimarket · Unsur WHERE',
    canvasSlot: 'where',
    scenario:
      'Tim pengembang perlu memastikan kondisi fisik dan perangkat keras tempat aplikasi minimarket akan dipasang agar antarmuka serta performanya cocok.',
    question:
      'Deskripsi unsur WHERE yang paling relevan untuk sistem penjualan minimarket adalah...',
    options: [
      {
        label:
          'Diterapkan di meja kasir dan ruang admin minimarket pada perangkat komputer POS, barcode scanner, printer struk termal, dan jaringan lokal toko',
        isCorrect: true,
        delta: { processAlignment: 7, qaReadiness: 6 },
        explanation:
          'Akurat! Unsur Where menjelaskan lokasi penerapan beserta lingkungan perangkat keras dan jaringan tempat sistem dijalankan.',
      },
      {
        label: 'Dirancang khusus hanya untuk layar jam tangan pintar tanpa dukungan komputer kasir maupun printer',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -8 },
        explanation:
          'Tidak sesuai konteks minimarket yang membutuhkan meja kasir, pemindai barcode, dan cetak struk.',
      },
      {
        label: 'Tidak perlu memikirkan lokasi implementasi karena semua toko dianggap identik tanpa perangkat khusus',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Salah. Lingkungan implementasi memengaruhi desain UI, koneksi jaringan, hingga integrasi hardware.',
      },
    ],
  },
  {
    id: 'b3-s2-3',
    topicTag: '5W1H Minimarket · Unsur WHEN',
    canvasSlot: 'when',
    scenario:
      'Pemilik minimarket meminta aplikasi langsung dipakai besok pagi tanpa uji coba, padahal pengembang baru saja menyelesaikan analisis 5W1H.',
    question:
      'Bagaimana tim merumuskan estimasi WHEN (waktu rilis & tahapan penyerahan) yang realistis dan profesional?',
    options: [
      {
        label:
          'Menyusun lini masa bertahap (analisis & desain → pengkodean POS/stok → pengujian mutu → pelatihan kasir → serah terima) dengan tenggat realistis',
        isCorrect: true,
        delta: { processAlignment: 8, qaReadiness: 6 },
        explanation:
          'Bijak dan profesional! Estimasi When yang realistis memberi ruang pengujian mutu dan pelatihan pengguna sebelum toko bergantung penuh pada aplikasi.',
      },
      {
        label: 'Menyetujui rilis besok pagi tanpa pengkodean tuntas dan tanpa pengujian kesalahan hitung kasir',
        isCorrect: false,
        delta: { processAlignment: -7, qaReadiness: -12 },
        explanation:
          'Berisiko tinggi! Rilis terburu-buru tanpa uji coba dapat menyebabkan salah hitung harga dan kacaunya stok.',
      },
      {
        label: 'Menunda jadwal tanpa batas waktu yang jelas sehingga pemilik tidak tahu kapan sistem selesai',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -8 },
        explanation:
          'Keliru. Proyek PLG harus memiliki target waktu dan tonggak penyerahan yang jelas.',
      },
    ],
  },
];

export const BAB3_STAGE3_CHALLENGES: Bab3CompChallenge[] = [
  {
    id: 'b3-s3-1',
    topicTag: 'Alur Proses Berurutan & Iteratif',
    scenario:
      'Sebuah tim siswa ingin langsung menulis kode game tanpa melalui analisis kebutuhan atau desain terlebih dahulu, lalu menolak melakukan revisi saat ditemukan bug.',
    question:
      'Mengapa proses pengembangan perangkat lunak dan gim perlu dijalankan secara berurutan sekaligus berulang (iteratif)?',
    options: [
      {
        label:
          'Agar kebutuhan terpetakan jelas, desain terstruktur, cacat/kesalahan terdeteksi sejak dini melalui umpan balik berulang, dan hasil akhir sesuai tujuan',
        isCorrect: true,
        delta: { processAlignment: 8, qaReadiness: 6 },
        explanation:
          'Tepat! Urutan fase menjaga arah kerja terstruktur, sedangkan iterasi memungkinkan perbaikan cepat sebelum cacat menumpuk di akhir.',
      },
      {
        label: 'Supaya tim tidak perlu berbicara dengan pemangku kepentingan dan menghindari pengujian',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -10 },
        explanation:
          'Salah. Justru komunikasi dan pengujian adalah bagian penting dalam siklus proses berurutan dan iteratif.',
      },
      {
        label: 'Hanya untuk memperpanjang durasi proyek tanpa meningkatkan kualitas produk',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -8 },
        explanation:
          'Keliru. Proses berurutan dan iteratif justru menghemat biaya perbaikan besar akibat cacat terlambat ditemukan.',
      },
    ],
  },
  {
    id: 'b3-s3-2',
    topicTag: 'GDLC · Gim Ular Tangga (Fase Pra-Produksi & Produksi)',
    scenario:
      'Tim kelas X PPLG merancang Gim Ular Tangga Digital 100 petak dalam kerangka Game Development Life Cycle (GDLC).',
    question:
      'Aktivitas manakah yang paling menentukan pada fase Pre-production dan Production agar mekanik Ular Tangga berjalan benar?',
    options: [
      {
        label:
          'Pre-production merumuskan konsep papan, aturan dadu & posisi ular/tangga dalam purwa rupa awal; Production menyusun logika giliran, pergerakan bidak, & aset final',
        isCorrect: true,
        delta: { processAlignment: 8, qaReadiness: 5 },
        explanation:
          'Akurat! Tanpa rancangan aturan ular-tangga yang jelas di Pre-production, tahap Production rawan logika lompatan petak yang saling bertabrakan.',
      },
      {
        label: 'Mengunggah poster promosi ke toko aplikasi sebelum menentukan jumlah petak atau aturan dadu',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -10 },
        explanation:
          'Keliru. Promosi dan rilis dilakukan setelah konsep, produksi, dan pengujian build tuntas.',
      },
      {
        label: 'Menghapus fase desain purwa rupa dan menebak koordinat tangga secara acak saat game sudah dirilis',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -10 },
        explanation:
          'Salah. Koordinat papan dan aturan permainan harus dirancang sejak Pre-production dan disempurnakan di Production.',
      },
    ],
  },
  {
    id: 'b3-s3-3',
    topicTag: 'GDLC · Gim Ular Tangga (Testing & Beta)',
    scenario:
      'Saat uji coba Gim Ular Tangga, ditemukan bug ketika pemain berada di petak 98 lalu mendapat dadu 5: bidak keluar papan dan permainan membeku.',
    question:
      'Bagaimana peran fase Testing dan Beta dalam siklus GDLC menangani kasus tersebut?',
    options: [
      {
        label:
          'Testing internal mendeteksi bug logika batas petak 100 sejak awal untuk diperbaiki iteratif; Beta melibatkan pemain luar menguji pengalaman bermain sebelum Release',
        isCorrect: true,
        delta: { processAlignment: 7, qaReadiness: 7 },
        explanation:
          'Sempurna! Testing fokus memburu bug logika dan keseimbangan internal, sementara Beta memvalidasi kesiapan gim oleh pemain/penguji eksternal sebelum Release.',
      },
      {
        label: 'Membiarkan bug petak 98 saat rilis resmi karena dianggap bukan masalah serius',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -12 },
        explanation:
          'Salah besar! Bug yang membuat permainan membeku merusak pengalaman pemain dan reputasi studio.',
      },
      {
        label: 'Menutup proyek tanpa memperbaiki bug dan menyalahkan pemain yang melempar dadu 5',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -10 },
        explanation:
          'Keliru. Kondisi batas seperti petak 98 + dadu 5 wajib diantisipasi dan diuji dalam fase Testing.',
      },
    ],
  },
];

export const BAB3_STAGE4_CHALLENGES: Bab3CompChallenge[] = [
  {
    id: 'b3-s4-1',
    topicTag: 'Budaya Mutu · Whitebox Testing',
    scenario:
      'Penguji memeriksa kode fungsi perhitungan diskon minimarket: memastikan setiap cabang `if (total >= 100000)` bernilai true/false tereksekusi dan batas loop keranjang belanja tidak meleset 1 angka.',
    question:
      'Berdasarkan fokus pada struktur logika, jalur, kondisi, dan batas kode internal, pengujian tersebut merupakan...',
    options: [
      {
        label:
          'Whitebox Testing — kelebihannya mampu menemukan kesalahan logika tersembunyi, cabang tak terlewati, dan cacat struktur internal kode sejak awal',
        isCorrect: true,
        delta: { processAlignment: 6, qaReadiness: 8 },
        explanation:
          'Tepat! Whitebox Testing menguji jalur independen, kondisi percabangan, batas perulangan, dan struktur data internal kode secara mendalam.',
      },
      {
        label: 'Blackbox Testing — karena penguji tidak melihat kode sama sekali dan hanya menilai warna tombol',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -10 },
        explanation:
          'Keliru. Pemeriksaan cabang kondisi dan batas loop di dalam kode adalah ciri khas Whitebox Testing.',
      },
      {
        label: 'Riset Pemasaran 4P untuk menentukan harga jual paket minimarket',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Salah. Itu berkaitan dengan strategi pemasaran, bukan verifikasi struktur kode program.',
      },
    ],
  },
  {
    id: 'b3-s4-2',
    topicTag: 'Budaya Mutu · Blackbox Testing',
    scenario:
      'Penguji QA mencoba kasir POS seperti pengguna asli: memasukkan barcode valid, menguji kuantitas 0 atau negatif, memeriksa pesan kesalahan di layar, dan mengecek apakah struk serta basis data stok tercatat benar.',
    question:
      'Mengapa Blackbox Testing wajib melengkapi Whitebox Testing sebelum aplikasi dirilis?',
    options: [
      {
        label:
          'Karena Blackbox menguji kesesuaian kebutuhan fungsional dari sudut pandang input–output, antarmuka, dan basis data tanpa bergantung pada cara kode ditulis',
        isCorrect: true,
        delta: { processAlignment: 6, qaReadiness: 8 },
        explanation:
          'Benar! Blackbox Testing menangkap fungsi yang hilang/salah, kesalahan antarmuka, serta kegagalan interaksi input-output & basis data dari perspektif pengguna.',
      },
      {
        label: 'Karena Blackbox menggantikan seluruh manajemen proyek sehingga tidak perlu perencanaan jadwal',
        isCorrect: false,
        delta: { processAlignment: -5, qaReadiness: -10 },
        explanation:
          'Salah. Pengujian mutu tetap membutuhkan manajemen proyek yang terencana.',
      },
      {
        label: 'Karena Blackbox hanya memeriksa komentar kode tanpa menjalankan antarmuka aplikasi',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -10 },
        explanation:
          'Kebalik! Blackbox justru menjalankan aplikasi dan menguji masukan-keluaran melalui antarmuka tanpa membedah kode.',
      },
    ],
  },
  {
    id: 'b3-s4-3',
    topicTag: 'Manajemen Proyek PLG Terencana',
    scenario:
      'Klien minimarket tiba-tiba meminta tambahan fitur belanja daring di minggu ke-7, padahal anggaran dan tenggat waktu rilis tinggal 1 minggu lagi.',
    question:
      'Prinsip manajemen proyek PLG terencana manakah yang harus diterapkan agar proyek tidak kacau atau dikerjakan asal-asalan?',
    options: [
      {
        label:
          'Mengendalikan perubahan ruang lingkup (Scope) dengan menyeimbangkan Waktu (Time) & Biaya (Cost), mengevaluasi risiko & mutu, serta bernegosiasi dengan pemangku kepentingan (mis. masuk fase rilis berikutnya)',
        isCorrect: true,
        delta: { processAlignment: 8, qaReadiness: 7 },
        explanation:
          'Tepat sekali! Manajemen proyek menyeimbangkan Triple Constraint (Scope, Time, Cost), risiko, kualitas, stakeholder, dan pengendalian perubahan di seluruh siklus proyek.',
      },
      {
        label: 'Langsung memasukkan semua fitur baru secara diam-diam tanpa menyesuaikan jadwal, biaya, maupun pengujian mutu',
        isCorrect: false,
        delta: { processAlignment: -7, qaReadiness: -12 },
        explanation:
          'Berbahaya! Penambahan lingkup tanpa kendali (scope creep) merusak jadwal, anggaran, dan mutu perangkat lunak.',
      },
      {
        label: 'Membiarkan proyek berjalan asal-asalan tanpa pemantauan kemajuan maupun komunikasi kepada pemilik minimarket',
        isCorrect: false,
        delta: { processAlignment: -7, qaReadiness: -10 },
        explanation:
          'Salah. Pengelolaan proyek profesional selalu mengedepankan perencanaan, pemantauan, pengendalian, dan komunikasi stakeholder.',
      },
    ],
  },
];

export const BAB3_BOSS_CHALLENGES: Bab3CompBossChallenge[] = [
  {
    id: 'b3-boss-1',
    examNumber: 1,
    topicTag: 'Soal 1 · Analisis Kebutuhan 5W1H Minimarket',
    scenario:
      'Sebuah minimarket mengalami keterlambatan antrean karena kasir mencatat harga secara manual, stok gudang sering selisih tanpa ketahuan, dan rekap penjualan harian harus dihitung ulang hingga malam.',
    question:
      'Jika masalah tersebut dianalisis dengan kerangka 5W1H, pasangan unsur dan isi yang paling akurat adalah...',
    options: [
      {
        label:
          'Why = lambatnya catat manual & stok tak terpantau; What = sistem POS, pencatatan stok & laporan; How = scan barcode → hitung & potong stok → cetak struk & laporan',
        isCorrect: true,
        delta: { processAlignment: 4, qaReadiness: 4 },
        explanation:
          'Tepat! Masalah operasional masuk ke Why, fitur produk ke What, dan alur input-proses-output ke How.',
      },
      {
        label:
          'What = jadwal libur kasir; Why = jumlah lantai toko; Where = hanya proses pengkodean variabel',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Keliru. What adalah deskripsi perangkat lunak dan fiturnya, Why adalah latar masalah, dan Where adalah lokasi/lingkungan implementasi.',
      },
      {
        label:
          'When = daftar nama pembeli; Who = merk printer termal; How = warna cat dinding minimarket',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Salah besar. When adalah estimasi jadwal rilis, Who adalah pemangku kepentingan, dan How adalah cara kerja fitur.',
      },
    ],
  },
  {
    id: 'b3-boss-2',
    examNumber: 2,
    topicTag: 'Soal 2 · Pemangku Kepentingan & Lingkungan (Who, Where, When)',
    scenario:
      'Sebelum membangun aplikasi penjualan minimarket, analis harus memetakan siapa saja yang terdampak oleh sistem, di mana sistem dijalankan, dan kapan sistem siap diserahkan.',
    question:
      'Mengapa pemetaan Who (langsung & tidak langsung), Where, dan When sangat krusial sebelum tahap pengkodean dimulai?',
    options: [
      {
        label:
          'Karena hak akses dan kebutuhan tiap peran (kasir, gudang, pemilik, pelanggan) terjawab, perangkat/lokasi kasir sesuai, dan jadwal pengembangan-pengujian-pelatihan terukur realistis',
        isCorrect: true,
        delta: { processAlignment: 4, qaReadiness: 4 },
        explanation:
          'Benar! Pemetaan Who, Where, dan When mencegah aplikasi melenceng dari pengguna nyata, lingkungan perangkat keras toko, dan batas waktu proyek.',
      },
      {
        label: 'Agar pengembang bisa langsung merilis aplikasi tanpa tahu siapa kasir atau kapan toko buka',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Salah. Justru pemetaan tersebut memastikan sistem cocok dengan pengguna dan lingkungan operasional minimarket.',
      },
      {
        label: 'Supaya tim tidak perlu membuat dokumentasi kebutuhan maupun pelatihan pengguna',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Keliru. Pemetaan ini menjadi dasar dokumentasi kebutuhan dan jadwal serah terima termasuk pelatihan kasir.',
      },
    ],
  },
  {
    id: 'b3-boss-3',
    examNumber: 3,
    topicTag: 'Soal 3 · Alur Proses & GDLC Gim Ular Tangga',
    scenario:
      'Dalam pengembangan Gim Ular Tangga, tim menerapkan alur GDLC dari Initiation, Pre-production, Production, Testing, Beta, hingga Release secara berurutan dan iteratif.',
    question:
      'Apa dampak positif utama menjalankan alur proses secara berurutan dan berulang (iteratif) pada proyek gim ular tangga tersebut?',
    options: [
      {
        label:
          'Kebutuhan mekanik papan terpetakan sejak awal, desain aturan tangga/ular jelas sebelum koding berat, bug logika terdeteksi dini, dan kualitas gim sesuai tujuan pemain',
        isCorrect: true,
        delta: { processAlignment: 4, qaReadiness: 4 },
        explanation:
          'Akurat! Urutan fase menjaga struktur desain, sementara pengulangan (iterasi) mempercepat koreksi cacat mekanik maupun keseimbangan permainan.',
      },
      {
        label: 'Menjamin tidak perlu ada uji coba Beta karena kode pasti sempurna di percobaan pertama',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Salah. Pengujian internal dan Beta tetap esensial dalam GDLC untuk memvalidasi bug dan pengalaman bermain.',
      },
      {
        label: 'Membuat tim boleh melompati perancangan aturan permainan langsung ke pemasaran',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Keliru. Melompati Pre-production memicu kekacauan mekanik saat Production.',
      },
    ],
  },
  {
    id: 'b3-boss-4',
    examNumber: 4,
    topicTag: 'Soal 4 · Budaya Mutu (Whitebox & Blackbox Testing)',
    scenario:
      'Sebuah aplikasi kasir lolos pengecekan tampilan tombol oleh penguji pengguna, namun saat transaksi diskon bertingkat dijalankan terjadi kesalahan hitung akibat kondisi `else if` yang tertukar di dalam kode.',
    question:
      'Pembelajaran budaya mutu PLG apakah yang paling tepat dari kasus tersebut?',
    options: [
      {
        label:
          'Pengujian harus memadukan Whitebox Testing (memeriksa logika cabang, jalur, kondisi, & batas kode) dan Blackbox Testing (menguji input–output fungsional, antarmuka, & basis data)',
        isCorrect: true,
        delta: { processAlignment: 4, qaReadiness: 4 },
        explanation:
          'Tepat sekali! Whitebox menemukan cacat logika internal kode, sementara Blackbox memvalidasi kesesuaian fitur dari sisi kebutuhan pengguna.',
      },
      {
        label: 'Cukup mengandalkan tampilan visual bagus tanpa menguji logika kode maupun skenario masukan salah',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Salah. Keindahan UI tidak menjamin ketepatan logika perhitungan di balik layar.',
      },
      {
        label: 'Pengujian hanya dilakukan setelah pelanggan mengeluh di toko',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Keliru. Budaya mutu menuntut verifikasi menyeluruh sebelum produk diserahkan kepada klien.',
      },
    ],
  },
  {
    id: 'b3-boss-5',
    examNumber: 5,
    topicTag: 'Soal 5 · Manajemen Proyek PLG Terencana',
    scenario:
      'Tim pengembang PLG mengelola proyek pembuatan sistem toko dan gim edukasi dengan target tenggat ketat, anggaran terbatas, dan beberapa pemangku kepentingan.',
    question:
      'Manakah sikap manajemen proyek PLG yang mencerminkan pengelolaan terencana sepanjang siklus proyek?',
    options: [
      {
        label:
          'Menyeimbangkan ruang lingkup (Scope), waktu (Time), dan biaya (Cost) sambil mengelola pemangku kepentingan, risiko, mutu, serta pemantauan dan pengendalian rutin',
        isCorrect: true,
        delta: { processAlignment: 4, qaReadiness: 4 },
        explanation:
          'Paripurna! Pengelolaan proyek PLG yang terencana menyelaraskan Triple Constraint (Scope, Time, Cost) bersama mutu, risiko, komunikasi stakeholder, dan pengendalian progres.',
      },
      {
        label: 'Mengerjakan fitur secara acak tanpa jadwal, tanpa anggaran, dan tanpa memantau risiko perubahan lingkup',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Salah. Pekerjaan asal-asalan memicu keterlambatan, pembengkakan biaya, dan kegagalan mutu.',
      },
      {
        label: 'Hanya fokus pada biaya termurah sambil mengabaikan seluruh pengujian dan kebutuhan pengguna',
        isCorrect: false,
        delta: { processAlignment: -6, qaReadiness: -8 },
        explanation:
          'Keliru. Mutu dan pemenuhan kebutuhan stakeholder harus tetap dijaga seimbang dengan biaya dan waktu.',
      },
    ],
  },
];
