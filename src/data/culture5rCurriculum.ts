import { StageMeta } from '../types/game';

export const BUDAYA5R_HERO_IMAGE = '/src/assets/images/budaya5r_lab_hero_1796923652979.jpg';
export const BUDAYA5R_MATERI_IMAGE = '/src/assets/images/materi_budaya5r_k3lh_1796923654926.jpg';

export interface RingkasSortItem {
  id: string;
  itemName: string;
  conditionNote: string;
  correctBucket: 'SIMPAN' | 'SINGKIRKAN';
  explanation: string;
}

export interface RingkasChecklistRule {
  id: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface RapiPlacementTask {
  id: string;
  toolName: string;
  frequency: 'Sering Dipakai' | 'Jarang / Khusus';
  featureType: 'Penyimpanan Terbuka' | 'Penyimpanan Tertutup';
  correctPlacement: string;
  options: string[];
  explanation: string;
}

export interface ResikCleanTask {
  id: string;
  areaZone: string;
  issueFound: string;
  correctAction: string;
  options: string[];
  explanation: string;
}

export interface RawatRajinScenario {
  id: string;
  situation: string;
  pillarFocus: 'RAWAT (Seiketsu)' | 'RAJIN (Shitsuke)';
  correctChoice: string;
  options: string[];
  explanation: string;
}

export interface Budaya5rBossCase {
  id: string;
  scenario: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const BUDAYA5R_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Zona Ringkas (Seiri)',
    location: 'Meja Praktik & Lemari Barang Bengkel',
    summary:
      'Pilah barang yang diperlukan dan tidak diperlukan, bedakan barang layak pakai vs tidak terpakai (Simpan vs Singkirkan), buat ceklis kondisi barang, dan cegah pemakaian alat/bahan berlebihan.',
    xpReward: 140,
    badgeTitle: 'Ahli Ringkas',
    badgeSubtitle: 'Menguasai Prinsip Ringkas (Seiri) dalam Memilah & Mengelola Penyimpanan',
    studyVisual: {
      imageUrl: BUDAYA5R_MATERI_IMAGE,
      alt: 'Lima pilar budaya kerja industri Ringkas Seiri, Rapi Seiton, Resik Seiso, Rawat Seiketsu, Rajin Shitsuke',
      caption: 'Ringkas (Seiri) memisahkan barang layak/diperlukan dari barang tak terpakai agar ruang lega dan akses cepat.',
    },
    diagramKey: 'FIVE_R_RINGKAS',
    studyNotes: [
      {
        heading: 'Ringkas (Seiri) di Bengkel & Lab',
        points: [
          'Memilah barang yang benar-benar diperlukan dengan yang tidak diperlukan di area kerja maupun benda sehari-hari di sekitar meja praktik.',
          'Membedakan barang yang masih layak pakai melawan barang rusak atau tidak terpakai.',
          'Mengatur penyimpanan barang layak pakai agar mudah diakses serta menghindari pemakaian alat atau bahan secara berlebihan.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Zona Rapi (Seiton)',
    location: 'Rak Peralatan & Laci Penyimpanan Berlabel',
    summary:
      'Tempatkan alat sesuai fungsi, frekuensi pemakaian, dan fitur penyimpanan (terbuka/tertutup), pasang label identifikasi, cegah barang tercecer, dan kembalikan ke tempat semula setelah dipakai.',
    xpReward: 150,
    badgeTitle: 'Master Rapi',
    badgeSubtitle: 'Menguasai Prinsip Rapi (Seiton) dengan Penataan & Pelabelan Presisi',
    studyVisual: {
      imageUrl: BUDAYA5R_HERO_IMAGE,
      alt: 'Laboratorium komputer dan bengkel kerja tertata rapi dengan rak alat berlabel dan kabinet terorganisir',
      caption: 'Rapi (Seiton) memastikan setiap alat punya tempat khusus sesuai fungsi, frekuensi, fitur terbuka/tertutup, dan label jelas.',
    },
    diagramKey: 'FIVE_R_RAPI',
    studyNotes: [
      {
        heading: 'Rapi (Seiton) dan Aturan Penempatan Alat',
        points: [
          'Menempatkan barang pada tempatnya sesuai fungsi alat, frekuensi pemakaian (sering vs jarang), serta fitur alat (rak terbuka vs lemari tertutup).',
          'Memasang label identifikasi yang jelas agar barang mudah ditemukan kembali oleh siapa saja tanpa tercecer.',
          'Membiasakan mengembalikan peralatan ke tempat semula segera setelah selesai digunakan.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Zona Resik (Seiso)',
    location: 'Area Stasiun Komputer & Mesin Bengkel',
    summary:
      'Bersihkan debu, kotoran, dan bau pada ruang kerja serta mesin/peralatan, pastikan perlengkapan kebersihan tersedia lengkap, dan terapkan kebersihan sebagai kebiasaan seluruh personel.',
    xpReward: 150,
    badgeTitle: 'Penjaga Resik',
    badgeSubtitle: 'Menguasai Prinsip Resik (Seiso) & Tanggung Jawab Kebersihan Bersama',
    studyVisual: {
      imageUrl: BUDAYA5R_MATERI_IMAGE,
      alt: 'Pilar Resik Seiso menjaga kebersihan komputer, mesin, serta peralatan kerja bebas debu dan kotoran',
      caption: 'Resik (Seiso) berarti membersihkan sekaligus menjaga alat dan tempat kerja bebas debu, kotoran, dan bau.',
    },
    diagramKey: 'FIVE_R_RESIK',
    studyNotes: [
      {
        heading: 'Resik (Seiso): Kebersihan adalah Kebiasaan Bersama',
        points: [
          'Menjaga kebersihan tempat kerja, mesin, perangkat komputer, dan peralatan agar bebas debu, kotoran, dan bau.',
          'Menyediakan alat kebersihan (lap mikrofiber, kuas debu, sapu, tempat sampah) di titik yang mudah dijangkau.',
          'Menjadikan kegiatan bersih-bersih sebagai kebiasaan dan tanggung jawab seluruh personel, bukan hanya satu petugas saja.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Zona Rawat & Rajin (Seiketsu & Shitsuke)',
    location: 'Pusat Standarisasi & Disiplin Praktikum',
    summary:
      'Pelihara hasil Ringkas-Rapi-Resik lewat standarisasi (Rawat/Seiketsu) serta bangun disiplin positif "lakukan yang harus dilakukan, jangan lakukan yang tidak boleh dilakukan" (Rajin/Shitsuke).',
    xpReward: 160,
    badgeTitle: 'Duta 5R',
    badgeSubtitle: 'Menjaga Standar Berkelanjutan (Seiketsu) & Disiplin Diri (Shitsuke)',
    studyVisual: {
      imageUrl: BUDAYA5R_HERO_IMAGE,
      alt: 'Siswa mengisi ceklis inspeksi standar 5R pada laboratorium komputer dan meja kerja bengkel',
      caption: 'Rawat (Seiketsu) menstandarkan 3R awal, sedangkan Rajin (Shitsuke) menjadikannya disiplin kebiasaan.',
    },
    diagramKey: 'FIVE_R_RAWAT_RAJIN',
    studyNotes: [
      {
        heading: 'Rawat (Seiketsu) & Rajin (Shitsuke)',
        points: [
          'Rawat (Seiketsu): memelihara hasil Ringkas-Rapi-Resik secara berkelanjutan melalui standarisasi SOP dan optimalisasi tata ruang praktik.',
          'Rajin (Shitsuke): membangun disiplin tinggi dan kebiasaan positif dengan prinsip "lakukan yang harus dilakukan, jangan lakukan yang tidak boleh dilakukan".',
          'Rajin mencakup menjalankan standar kerja, menjaga efisiensi penggunaan sarana/bahan, serta melakukan evaluasi berkala.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Benteng Pencegahan Kecelakaan Kerja',
    location: 'Ruang Audit 5R & Mitigasi Risiko Industri',
    summary:
      'Uji penguasaan padanan 5R–5S Jepang, tiga manfaat utama budaya 5R, serta pencegahan kecelakaan kerja yang menimbulkan kerugian material dan moril (kerusakan alat, cacat fisik, hingga nyawa).',
    xpReward: 190,
    badgeTitle: 'Master Budaya 5R',
    badgeSubtitle: 'Menuntaskan Seluruh Pos 5R & Pencegahan Kecelakaan Kerja Industri',
    studyVisual: {
      imageUrl: BUDAYA5R_MATERI_IMAGE,
      alt: 'Ringkasan 5R/5S dan tameng keamanan tempat kerja pencegah kerugian material dan moril',
      caption: 'Budaya 5R mempercepat kerja, menjaga mutu produk, melatih disiplin, dan mencegah kecelakaan kerja.',
    },
    diagramKey: 'FIVE_R_ACCIDENT_PREV',
    studyNotes: [
      {
        heading: 'Manfaat 5R & Pencegahan Kecelakaan Kerja',
        points: [
          'Manfaat Budaya 5R: (1) proses kerja lebih cepat selesai, (2) kualitas produk lebih terjaga, dan (3) pribadi menjadi lebih disiplin.',
          'Kecelakaan kerja adalah kejadian tak terduga yang sebenarnya dapat dicegah atau diminimalisir dengan budaya kerja 5R dan K3LH.',
          'Kecelakaan kerja menimbulkan kerugian material (seperti kerusakan alat praktik dan fasilitas) maupun kerugian moril (seperti cacat fisik hingga kematian).',
        ],
      },
    ],
  },
];

export const RINGKAS_SORT_ITEMS: RingkasSortItem[] = [
  {
    id: 'r1',
    itemName: 'Obeng Presisi Set & Tang Krimping Lengkap',
    conditionNote: 'Kondisi baik · Sering dipakai merakit perangkat lab',
    correctBucket: 'SIMPAN',
    explanation:
      'Benar! Alat kerja yang masih layak pakai dan dibutuhkan dalam praktik masuk kategori Simpan/Gunakan di penyimpanan yang mudah diakses.',
  },
  {
    id: 'r2',
    itemName: 'Kabel LAN Putus & Bungkus Snack Kemarin',
    conditionNote: 'Rusak berat / sampah sisa pribadi · Tidak dipakai praktik',
    correctBucket: 'SINGKIRKAN',
    explanation:
      'Tepat! Barang rusak tak terpakai dan sampah pribadi di meja praktik harus masuk kategori Singkirkan/Tidak Terpakai agar meja kerja ringkas.',
  },
  {
    id: 'r3',
    itemName: 'Multimeter Digital Terkalibrasi',
    conditionNote: 'Berfungsi akurat · Dibutuhkan untuk mengecek arus & tegangan',
    correctBucket: 'SIMPAN',
    explanation:
      'Benar! Multimeter layak pakai yang dibutuhkan saat praktik wajib disimpan rapi agar mudah diakses.',
  },
  {
    id: 'r4',
    itemName: 'Botol Lem Kering & Tumpukan Kertas Coretan Lama',
    conditionNote: 'Isi mengeras / dokumen usang · Menghambat ruang gerak',
    correctBucket: 'SINGKIRKAN',
    explanation:
      'Tepat! Bahan habis pakai yang sudah rusak/mengering dan kertas tak terpakai wajib disingkirkan sesuai prinsip Ringkas (Seiri).',
  },
];

export const RINGKAS_CHECKLIST_RULES: RingkasChecklistRule[] = [
  {
    id: 'rc1',
    prompt:
      'Selain memisahkan barang layak pakai vs tidak terpakai melalui ceklis kondisi barang, langkah penting Ringkas (Seiri) dalam penggunaan perlengkapan praktik adalah...',
    options: [
      {
        label: 'Mengatur penyimpanan barang terpakai agar mudah diakses dan menghindari pemakaian alat/bahan secara berlebihan',
        isCorrect: true,
        explanation:
          'Benar! Ringkas juga melatih penghematan dan pencegahan pemakaian alat maupun bahan praktik secara berlebihan.',
      },
      {
        label: 'Mengambil bahan praktik sebanyak-banyaknya ke meja pribadi meski tidak dibutuhkan',
        isCorrect: false,
        explanation:
          'Keliru. Menumpuk dan memakai bahan secara berlebihan bertentangan dengan prinsip Ringkas (Seiri).',
      },
    ],
  },
];

export const RAPI_PLACEMENT_TASKS: RapiPlacementTask[] = [
  {
    id: 'rp1',
    toolName: 'Mouse, Keyboard Cadangan & Kabel Patch Harian',
    frequency: 'Sering Dipakai',
    featureType: 'Penyimpanan Terbuka',
    correctPlacement: 'Rak Terbuka Jangkauan Tangan + Label "Perangkat Input & Kabel Harian"',
    options: [
      'Rak Terbuka Jangkauan Tangan + Label "Perangkat Input & Kabel Harian"',
      'Gudang Tertutup Terkunci di Gudang Belakang Tanpa Label',
      'Diletakkan acak di lantai kolong meja agar cepat diambil',
    ],
    explanation:
      'Benar! Barang yang sering dipakai ditempatkan pada penyimpanan terbuka di area mudah dijangkau dengan label identifikasi jelas.',
  },
  {
    id: 'rp2',
    toolName: 'Kamera Dokumentasi, Lens Kit & Alat Ukur Sensitif',
    frequency: 'Jarang / Khusus',
    featureType: 'Penyimpanan Tertutup',
    correctPlacement: 'Lemari Kabinet Tertutup Anti-Debu + Label "Alat Ukur & Optik Khusus"',
    options: [
      'Lemari Kabinet Tertutup Anti-Debu + Label "Alat Ukur & Optik Khusus"',
      'Rak Terbuka di Sebelah Wastafel Tanpa Label',
      'Disimpan di dalam tas ransel siswa masing-masing',
    ],
    explanation:
      'Tepat! Alat khusus/sensitif yang jarang dipakai ditempatkan di penyimpanan tertutup berlabel agar terlindung dan tetap mudah ditemukan.',
  },
  {
    id: 'rp3',
    toolName: 'Solder & Tang Potong Setelah Selesai Praktikum',
    frequency: 'Sering Dipakai',
    featureType: 'Penyimpanan Terbuka',
    correctPlacement: 'Kembalikan ke Papan Dudukan Berlabel Setelah Dipakai agar Tidak Tercecer',
    options: [
      'Kembalikan ke Papan Dudukan Berlabel Setelah Dipakai agar Tidak Tercecer',
      'Biarkan tergeletak di meja kerja untuk dipakai kelas besok',
      'Pindahkan ke laci komponen elektronika kecil tanpa memberi tahu siapa pun',
    ],
    explanation:
      'Sempurna! Inti Rapi (Seiton) adalah mencegah barang tercecer dengan mengembalikan setiap alat ke tempat berlabelnya setelah dipakai.',
  },
];

export const RESIK_CLEAN_TASKS: ResikCleanTask[] = [
  {
    id: 'rs1',
    areaZone: 'Unit PC Praktik, Ventilasi CPU & Keyboard',
    issueFound: 'Debu menebal di kisi kipas CPU, celah keyboard kotor, dan ruang terasa pengap berbau.',
    correctAction: 'Bersihkan debu & kotoran memakai kuas/lap mikrofiber yang tersedia hingga bebas debu dan bau',
    options: [
      'Bersihkan debu & kotoran memakai kuas/lap mikrofiber yang tersedia hingga bebas debu dan bau',
      'Biarkan debu menumpuk karena hanya petugas kebersihan gedung yang wajib membersihkan',
      'Semprotkan air sabun langsung ke motherboard dan lubang ventilasi CPU',
    ],
    explanation:
      'Benar! Resik (Seiso) menjaga tempat kerja, mesin, dan peralatan bebas debu, kotoran, dan bau dengan alat kebersihan yang sesuai.',
  },
  {
    id: 'rs2',
    areaZone: 'Sudut Peralatan Kebersihan & Jadwal Piket Lab',
    issueFound: 'Alat kebersihan tidak tersedia lengkap di ruang praktik dan siswa menganggap bersih-bersih bukan tanggung jawabnya.',
    correctAction: 'Sediakan alat kebersihan di titik tetap & jadikan kebersihan kebiasaan seluruh personel lab',
    options: [
      'Sediakan alat kebersihan di titik tetap & jadikan kebersihan kebiasaan seluruh personel lab',
      'Sembunyikan sapu dan lap agar siswa fokus menulis kode saja',
      'Tunggu akhir semester baru membersihkan ruangan satu kali',
    ],
    explanation:
      'Tepat! Resik menuntut tersedianya perlengkapan kebersihan sekaligus membangun budaya bahwa kebersihan adalah kebiasaan seluruh personel.',
  },
];

export const RAWAT_RAJIN_SCENARIOS: RawatRajinScenario[] = [
  {
    id: 'rr1',
    situation:
      'Hasil Ringkas, Rapi, dan Resik minggu lalu mulai berantakan lagi karena setiap kelas menaruh barang dengan aturan berbeda-beda.',
    pillarFocus: 'RAWAT (Seiketsu)',
    correctChoice: 'Tetapkan standarisasi tata letak, ceklis harian 3R, & optimalisasi ruang praktik secara berkelanjutan',
    options: [
      'Tetapkan standarisasi tata letak, ceklis harian 3R, & optimalisasi ruang praktik secara berkelanjutan',
      'Hapus semua label lemari agar tiap kelompok bebas menaruh alat di mana saja',
      'Ulangi merapikan hanya ketika ada kunjungan pengawas saja',
    ],
    explanation:
      'Benar! Rawat (Seiketsu) memelihara hasil Ringkas-Rapi-Resik secara berkelanjutan melalui standarisasi dan optimalisasi ruang praktik.',
  },
  {
    id: 'rr2',
    situation:
      'Saat tidak ada guru di ruang praktik, siswa tetap mematuhi standar penggunaan alat, hemat bahan, dan ikut evaluasi rutin mingguan.',
    pillarFocus: 'RAJIN (Shitsuke)',
    correctChoice: 'Terapkan disiplin diri "lakukan yang harus dilakukan, jangan lakukan yang tidak boleh dilakukan" serta efisiensi sarana',
    options: [
      'Terapkan disiplin diri "lakukan yang harus dilakukan, jangan lakukan yang tidak boleh dilakukan" serta efisiensi sarana',
      'Mengubah SOP sesuka hati ketika tidak diawasi pengajar',
      'Menggunakan bahan praktik secara boros agar cepat selesai',
    ],
    explanation:
      'Sempurna! Rajin (Shitsuke) menanamkan disiplin tinggi, menjalankan standar, efisiensi penggunaan sarana, dan evaluasi berkala.',
  },
];

export const BUDAYA5R_BOSS_CASES: Budaya5rBossCase[] = [
  {
    id: 'b5r-1',
    scenario:
      'Di sekolah kejuruan PLG, istilah budaya kerja 5R sering disandingkan dengan konsep asalnya dari Jepang yaitu 5S.',
    question: 'Pasangan padanan 5R dan 5S Jepang manakah yang 100% akurat secara berurutan?',
    options: [
      {
        label: 'Ringkas (Seiri) · Rapi (Seiton) · Resik (Seiso) · Rawat (Seiketsu) · Rajin (Shitsuke)',
        isCorrect: true,
        explanation:
          'Tepat! Urutan padanan baku 5R dengan 5S Jepang adalah Ringkas = Seiri, Rapi = Seiton, Resik = Seiso, Rawat = Seiketsu, dan Rajin = Shitsuke.',
      },
      {
        label: 'Ringkas (Seiso) · Rapi (Seiri) · Resik (Shitsuke) · Rawat (Seiton) · Rajin (Seiketsu)',
        isCorrect: false,
        explanation:
          'Tertukar. Seiri adalah Ringkas, Seiton adalah Rapi, Seiso adalah Resik, Seiketsu adalah Rawat, dan Shitsuke adalah Rajin.',
      },
    ],
  },
  {
    id: 'b5r-2',
    scenario:
      'Manajer studio perangkat lunak dan bengkel hardware mengevaluasi dampak penerapan rutin budaya 5R selama satu semester.',
    question: 'Tiga manfaat utama penerapan budaya kerja 5R bagi hasil kerja dan pekerja adalah...',
    options: [
      {
        label: 'Proses kerja lebih cepat selesai, kualitas produk lebih terjaga, dan pribadi menjadi lebih disiplin',
        isCorrect: true,
        explanation:
          'Benar! Budaya 5R menghasilkan proses kerja lebih cepat, kualitas produk terjaga, serta membentuk pribadi yang lebih disiplin.',
      },
      {
        label: 'Biaya listrik meningkat tajam, alat lebih cepat rusak, dan jadwal kerja menjadi kacau',
        isCorrect: false,
        explanation:
          'Salah. Penerapan 5R justru mempercepat proses kerja, menjaga kualitas produk, dan melatih kedisiplinan pribadi.',
      },
    ],
  },
  {
    id: 'b5r-3',
    scenario:
      'Sebuah bengkel mengabaikan 5R: kabel dan barang tak terpakai berserakan, oli dan debu menumpuk, serta alat tidak berlabel. Akibatnya seorang teknisi terpeleset dan mesin penguji rusak parah.',
    question: 'Bagaimana konsep Kecelakaan Kerja dan kerugiannya dijelaskan menurut modul K3LH?',
    options: [
      {
        label: 'Kecelakaan kerja adalah kejadian tak terduga yang dapat dicegah/diminimalisir; kerugiannya meliputi kerugian material (kerusakan alat praktik) dan moril (cacat fisik hingga kematian)',
        isCorrect: true,
        explanation:
          'Sempurna! Kecelakaan kerja dapat dicegah atau diminimalisir lewat 5R dan K3LH; dampaknya mencakup kerugian material (kerusakan alat) maupun moril (cacat fisik hingga kematian).',
      },
      {
        label: 'Kecelakaan kerja pasti terjadi tanpa bisa dicegah dan hanya berdampak pada hilangnya catatan rapat',
        isCorrect: false,
        explanation:
          'Keliru. Kecelakaan kerja merupakan kejadian tak terduga yang DAPAT dicegah/diminimalisir, serta berdampak material (alat rusak) dan moril (cacat fisik hingga kematian).',
      },
    ],
  },
  {
    id: 'b5r-4',
    scenario:
      'Saat praktik merakit jaringan LAN dan perangkat komputer, seorang siswa melihat sisa potongan kabel berserakan di lantai, tang krimping tidak dikembalikan ke rak berlabel, dan debu tebal di ventilasi PC.',
    question: 'Tindakan 5R terpadu apa yang paling tepat dijalankan?',
    options: [
      {
        label: 'Singkirkan potongan kabel tak terpakai (Ringkas), kembalikan tang ke rak berlabel (Rapi), bersihkan debu PC (Resik), lalu jadikan ceklis standar harian (Rawat & Rajin)',
        isCorrect: true,
        explanation:
          'Sempurna! Seluruh lima pilar 5R (Ringkas, Rapi, Resik, Rawat, Rajin) bekerja saling melengkapi mencegah kecelakaan kerja.',
      },
      {
        label: 'Biarkan saja sampai akhir tahun karena praktik komputer tidak membutuhkan kerapian dan kebersihan',
        isCorrect: false,
        explanation:
          'Salah. Kabel berserakan dan debu menumpuk berisiko memicu kecelakaan kerja serta merusak perangkat praktik.',
      },
    ],
  },
];
