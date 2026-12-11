import { StageMeta } from '../types/game';

export const K3LH_HERO_IMAGE = '/src/assets/images/k3lh_lab_hero_1796922518043.jpg';
export const K3LH_MATERI_IMAGE = '/src/assets/images/materi_k3lh_komputer_1796922519749.jpg';

export interface PeripheralPortTask {
  id: string;
  deviceName: string;
  description: string;
  correctPort: string;
  candidatePorts: string[];
  explanation: string;
}

export interface SafetyRiskQuestion {
  id: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface BootSequenceStep {
  id: string;
  stepNumber: number;
  label: string;
  detail: string;
}

export interface HazardDeskItem {
  id: string;
  label: string;
  kind: 'FOOD' | 'DRINK' | 'SAFE';
  location: string;
  riskSummary: string;
  explanation: string;
}

export interface ShutdownSequenceStep {
  id: string;
  stepNumber: number;
  label: string;
  detail: string;
}

export const K3LH_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Inspeksi Meja & Port Perangkat',
    location: 'Zona Persiapan Meja Kerja Lab',
    summary:
      'Periksa potensi bahaya radiasi monitor & sengatan listrik, lalu pasangkan mouse, keyboard, printer, alat scan, speaker, dan kabel LAN ke dudukan port yang tepat.',
    xpReward: 140,
    badgeTitle: 'Inspector Port',
    badgeSubtitle: 'Menguasai Keselamatan Kerja & Pemasangan Perangkat Pendukung',
    studyVisual: {
      imageUrl: K3LH_MATERI_IMAGE,
      alt: 'Ilustrasi stasiun kerja komputer aman dengan port perangkat dan zona bebas makanan',
      caption: 'Koneksi tepat 6 perangkat pendukung serta kesadaran risiko listrik dan radiasi sebelum ngoding.',
    },
    diagramKey: 'K3LH_PORTS_RISK',
    studyNotes: [
      {
        heading: 'Kesadaran Risiko Kerja di Laboratorium Komputer',
        points: [
          'Bekerja lama di depan komputer saat menulis kode program memiliki potensi bahaya berupa paparan radiasi monitor serta risiko tersengat arus listrik apabila kabel atau instalasi tidak aman.',
          'Mematuhi prosedur K3LH sebelum, selama, dan sesudah praktik menjaga kesehatan tubuh (mata, postur, keselamatan listrik) sekaligus mencegah kerusakan perangkat keras.',
        ],
      },
      {
        heading: 'Pengecekan & Penyambungan Perangkat Pendukung',
        points: [
          'Sebelum menyalakan komputer, pastikan perangkat eksternal terpasang erat dan tepat pada dudukannya/port yang sesuai:',
          'Mouse & Keyboard → port USB (atau PS/2 sesuai dudukan); Printer & Alat Scan (Scanner) → port USB data & kabel daya; Speaker → jack Audio Out hijau 3.5 mm (serta daya USB/listrik); Kabel LAN → port RJ-45 Ethernet.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Kendali Daya (Booting)',
    location: 'Panel Kelistrikan & Sistem Operasi',
    summary:
      'Jalankan urutan baku menyalakan komputer: nyalakan stabilizer, tekan tombol power CPU & tunggu booting OS, masukkan username & password, hingga desktop & pointer mouse siap.',
    xpReward: 150,
    badgeTitle: 'Operator Prosedur',
    badgeSubtitle: 'Menjalankan Prosedur Baku Menyalakan Komputer Tanpa Kesalahan',
    studyVisual: {
      imageUrl: K3LH_HERO_IMAGE,
      alt: 'Siswa mengoperasikan komputer dengan stabilizer dan kabel tertata rapi',
      caption: 'Menyalakan stabilizer lebih dulu melindungi komponen CPU dari lonjakan tegangan awal.',
    },
    diagramKey: 'K3LH_BOOT_FLOW',
    studyNotes: [
      {
        heading: 'Urutan Baku Menghidupkan (Booting) Komputer',
        points: [
          'Langkah 1: Nyalakan stabilizer terlebih dahulu (jika tersedia) agar arus listrik menuju komputer stabil.',
          'Langkah 2: Tekan tombol power pada CPU, lalu tunggu komputer menyelesaikan proses booting dan memuat sistem operasi.',
          'Langkah 3: Masukkan username dan password yang sesuai jika diminta oleh layar masuk sistem.',
          'Langkah 4: Pastikan tampilan desktop serta pointer mouse sudah muncul di layar sebagai tanda komputer siap digunakan untuk praktik.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Patroli Zona Steril Makanan & Minuman',
    location: 'Area Meja & Perangkat Keras Lab',
    summary:
      'Singkirkan seluruh remah makanan dan gelas minuman dari area meja komputer untuk mencegah serangan semut ke komponen internal maupun tumpahan air pemicu korsleting.',
    xpReward: 150,
    badgeTitle: 'Penjaga Lab Steril',
    badgeSubtitle: 'Melindungi Perangkat dari Serangan Semut & Korsleting Listrik',
    studyVisual: {
      imageUrl: K3LH_MATERI_IMAGE,
      alt: 'Zona aman tanpa makanan dan minuman di meja komputer',
      caption: 'Area komputer wajib steril dari makanan dan minuman agar bebas semut dan arus pendek.',
    },
    diagramKey: 'K3LH_FOOD_DRINK',
    studyNotes: [
      {
        heading: 'Larangan Makan & Minum di Area Komputer',
        points: [
          'Dilarang keras makan atau menaruh sisa makanan maupun minuman di dekat perangkat komputer.',
          'Risiko sisa makanan: mengundang semut masuk ke dalam casing CPU atau celah keyboard, membuat sarang, dan merusak komponen elektronik internal.',
          'Risiko minuman: air mudah tumpah atau menetes mengenai perangkat sehingga merusak rangkaian dan memicu arus pendek listrik (korsleting) saat komputer dinyalakan.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Prosedur Penutupan Lab & Evaluasi Akhir',
    location: 'Meja Pengawasan & Penguncian Lab',
    summary:
      'Urutkan prosedur baku Shut Down komputer (tutup semua aplikasi -> Start -> Power -> Shut Down -> tunggu mati total -> matikan stabilizer) dan tuntaskan evaluasi kasus K3LH.',
    xpReward: 180,
    badgeTitle: 'Komandan K3LH Lab',
    badgeSubtitle: 'Menuntaskan Prosedur Shut Down Baku & Evaluasi K3LH Praktik Komputer',
    studyVisual: {
      imageUrl: K3LH_HERO_IMAGE,
      alt: 'Laboratorium komputer rapi setelah prosedur penutupan K3LH',
      caption: 'Menutup aplikasi, Shut Down lewat menu Start, dan mematikan stabilizer menjaga keawetan sistem.',
    },
    diagramKey: 'K3LH_SHUTDOWN_FLOW',
    studyNotes: [
      {
        heading: 'Urutan Baku Mematikan (Shut Down) Komputer',
        points: [
          'Langkah 1: Tutup (close) seluruh aplikasi atau editor kode yang telah digunakan agar tidak ada data belum tersimpan.',
          'Langkah 2: Arahkan pointer mouse ke tombol Start (ikon jendela/Windows), lalu klik tombol Power.',
          'Langkah 3: Pilih dan klik opsi Shut Down.',
          'Langkah 4: Tunggu hingga layar dan unit komputer benar-benar mati sepenuhnya (lampu indikator padam).',
          'Langkah 5: Matikan stabilizer (jika digunakan) sebagai langkah penutupan arus listrik.',
        ],
      },
    ],
  },
];

export const K3LH_POS1_PORTS: PeripheralPortTask[] = [
  {
    id: 'port-mouse-kb',
    deviceName: 'Mouse & Keyboard',
    description: 'Perangkat input utama untuk menggerakkan kursor dan mengetik kode program.',
    correctPort: 'Port USB (atau PS/2 sesuai dudukan)',
    candidatePorts: [
      'Port USB (atau PS/2 sesuai dudukan)',
      'Port RJ-45 Ethernet',
      'Jack Audio Out 3.5 mm (Hijau)',
      'Port HDMI / VGA Display',
    ],
    explanation:
      'Benar! Mouse dan keyboard dihubungkan pada port USB (atau PS/2 pada komputer lama) yang sesuai dudukannya sebelum menyalakan komputer.',
  },
  {
    id: 'port-printer-scan',
    deviceName: 'Printer & Alat Scan (Scanner)',
    description: 'Perangkat cetak dokumen dan pemindai berkas praktikum.',
    correctPort: 'Port USB Data + Kabel Daya Listrik',
    candidatePorts: [
      'Port USB Data + Kabel Daya Listrik',
      'Jack Audio Out 3.5 mm (Hijau)',
      'Port RJ-45 Ethernet',
      'Slot SD Card Depan',
    ],
    explanation:
      'Tepat! Printer dan alat scan umumnya terhubung lewat port USB data ke CPU sekaligus kabel daya listrik yang terpasang aman.',
  },
  {
    id: 'port-speaker',
    deviceName: 'Speaker',
    description: 'Perangkat keluaran suara untuk memutar audio edukasi atau hasil uji multimedia.',
    correctPort: 'Jack Audio Out 3.5 mm (Hijau)',
    candidatePorts: [
      'Jack Audio Out 3.5 mm (Hijau)',
      'Port RJ-45 Ethernet',
      'Port VGA Monitor',
      'Port PS/2 Ungu',
    ],
    explanation:
      'Benar! Speaker dipasang pada port Audio Out 3.5 mm (berwarna hijau pada panel audio) agar suara keluar jelas tanpa merusak port lain.',
  },
  {
    id: 'port-lan',
    deviceName: 'Kabel LAN',
    description: 'Kabel jaringan berkepala konektor klip transparan untuk koneksi internet lokal lab.',
    correctPort: 'Port RJ-45 Ethernet',
    candidatePorts: [
      'Port RJ-45 Ethernet',
      'Jack Audio Out 3.5 mm (Hijau)',
      'Port USB (atau PS/2 sesuai dudukan)',
      'Port HDMI Monitor',
    ],
    explanation:
      'Sempurna! Kabel LAN dipasang tepat hingga berbunyi klik pada port RJ-45 Ethernet agar tidak mudah terlepas saat praktik.',
  },
];

export const K3LH_POS1_RISKS: SafetyRiskQuestion[] = [
  {
    id: 'risk-1',
    prompt:
      'Saat mengetik kode program berjam-jam di depan komputer lab, dua potensi bahaya K3LH utama yang wajib Anda waspadai adalah...',
    options: [
      {
        label: 'Paparan radiasi monitor ke mata dan risiko tersengat arus listrik dari kabel/perangkat tidak aman',
        isCorrect: true,
        explanation:
          'Tepat! Bekerja lama di depan komputer berisiko menimbulkan paparan radiasi monitor serta potensi tersengat listrik apabila instalasi tidak diperiksa.',
      },
      {
        label: 'Kecepatan mengetik meningkat drastis dan monitor berubah menjadi layar sentuh otomatis',
        isCorrect: false,
        explanation:
          'Kurang tepat. Fokus K3LH saat bekerja di depan komputer adalah mencegah paparan radiasi monitor dan risiko tersengat listrik.',
      },
    ],
  },
  {
    id: 'risk-2',
    prompt:
      'Mengapa prosedur K3LH wajib dipatuhi pada tiga fase (sebelum, selama, dan sesudah praktik komputer)?',
    options: [
      {
        label: 'Agar kesehatan tubuh tetap terjaga dan seluruh perangkat lab komputer tidak mengalami kerusakan',
        isCorrect: true,
        explanation:
          'Benar! Kepatuhan prosedur sebelum, selama, dan sesudah praktik melindungi keselamatan penggunanya serta menjaga keawetan perangkat lab.',
      },
      {
        label: 'Hanya untuk mempercepat proses penyusunan tampilan CSS tanpa memikirkan perangkat keras',
        isCorrect: false,
        explanation:
          'Salah. Prosedur K3LH dirancang untuk menjaga kesehatan pengguna sekaligus mencegah kerusakan perangkat komputer.',
      },
    ],
  },
];

export const K3LH_BOOT_STEPS: BootSequenceStep[] = [
  {
    id: 'boot-1',
    stepNumber: 1,
    label: 'Nyalakan Stabilizer',
    detail: 'Aktifkan sakelar stabilizer terlebih dahulu (jika tersedia) untuk menstabilkan tegangan.',
  },
  {
    id: 'boot-2',
    stepNumber: 2,
    label: 'Tekan Tombol Power CPU & Tunggu Booting',
    detail: 'Tekan tombol power pada CPU lalu tunggu komputer selesai booting memuat sistem operasi.',
  },
  {
    id: 'boot-3',
    stepNumber: 3,
    label: 'Masukkan Username & Password',
    detail: 'Ketikkan username dan password akun praktik yang sesuai apabila diminta oleh sistem.',
  },
  {
    id: 'boot-4',
    stepNumber: 4,
    label: 'Pastikan Desktop & Pointer Mouse Muncul',
    detail: 'Verifikasi tampilan desktop dan kursor pointer mouse telah muncul sebagai tanda siap pakai.',
  },
];

export const K3LH_DESK_HAZARDS: HazardDeskItem[] = [
  {
    id: 'haz-crumbs',
    label: 'Remah Biskuit di Celah Keyboard',
    kind: 'FOOD',
    location: 'Samping Keyboard & Casing CPU',
    riskSummary: 'Mengundang semut masuk & bersarang di komponen internal',
    explanation:
      'Diamankan! Sisa atau remah makanan mengundang semut masuk ke dalam casing/keyboard, membuat sarang, dan merusak komponen internal.',
  },
  {
    id: 'haz-tea',
    label: 'Gelas Es Teh Penuh di Sebelah CPU',
    kind: 'DRINK',
    location: 'Dekat Stopkontak & Ventilasi CPU',
    riskSummary: 'Berisiko tumpah & memicu arus pendek listrik (korsleting)',
    explanation:
      'Diamankan! Minuman yang tumpah atau menetes ke perangkat dapat merusak komponen serta memicu arus pendek listrik (korsleting) saat dinyalakan.',
  },
  {
    id: 'haz-snack',
    label: 'Bungkus Gorengan Berminyak',
    kind: 'FOOD',
    location: 'Atas Meja Dekat Mousepad',
    riskSummary: 'Meninggalkan sisa makanan pemancing semut ke dalam perangkat',
    explanation:
      'Diamankan! Makanan di meja komputer mengundang semut serta kotoran yang berpotensi masuk ke celah perangkat keras.',
  },
  {
    id: 'haz-water',
    label: 'Botol Air Mineral Terbuka',
    kind: 'DRINK',
    location: 'Dekat Kabel LAN & Power Strip',
    riskSummary: 'Tetesan air pada kabel/CPU memicu korsleting listrik',
    explanation:
      'Diamankan! Tetesan air dari botol terbuka sangat berbahaya bagi rangkaian listrik dan dapat menyebabkan korsleting.',
  },
  {
    id: 'safe-notebook',
    label: 'Buku Catatan & Alat Tulis Rapi',
    kind: 'SAFE',
    location: 'Sudut Kiri Meja Kerja',
    riskSummary: 'Aman · perlengkapan belajar praktikum yang diperbolehkan',
    explanation:
      'Buku catatan dan alat tulis aman berada di meja kerja; hanya makanan dan minuman yang wajib disingkirkan dari area komputer.',
  },
  {
    id: 'safe-flashdrive',
    label: 'Flashdisk Cadangan Tertutup Rapat',
    kind: 'SAFE',
    location: 'Samping Monitor',
    riskSummary: 'Aman · media penyimpanan data praktik yang sah',
    explanation:
      'Perangkat penyimpanan seperti flashdisk aman dan tidak menimbulkan bahaya semut maupun cairan.',
  },
];

export const K3LH_SHUTDOWN_STEPS: ShutdownSequenceStep[] = [
  {
    id: 'shut-1',
    stepNumber: 1,
    label: 'Close Semua Aplikasi',
    detail: 'Tutup seluruh aplikasi atau editor kode yang telah digunakan selama praktikum.',
  },
  {
    id: 'shut-2',
    stepNumber: 2,
    label: 'Klik Tombol Start lalu Klik Power',
    detail: 'Arahkan pointer mouse ke ikon jendela (Start), lalu klik ikon menu Power.',
  },
  {
    id: 'shut-3',
    stepNumber: 3,
    label: 'Pilih dan Klik Shut Down',
    detail: 'Klik opsi Shut Down agar sistem operasi menutup layanan dengan aman.',
  },
  {
    id: 'shut-4',
    stepNumber: 4,
    label: 'Tunggu Komputer Mati Sepenuhnya',
    detail: 'Pastikan layar padam, kipas berhenti berputar, dan lampu indikator CPU benar-benar mati.',
  },
  {
    id: 'shut-5',
    stepNumber: 5,
    label: 'Matikan Stabilizer',
    detail: 'Matikan sakelar stabilizer (jika digunakan) setelah komputer mati total.',
  },
];

export const K3LH_POS4_EVAL_CASES: SafetyRiskQuestion[] = [
  {
    id: 'eval-1',
    prompt:
      'Siswa langsung mencabut kabel listrik dari stopkontak saat editor kode masih terbuka tanpa mengklik Shut Down. Apa dampak terburuk dari pelanggaran prosedur ini?',
    options: [
      {
        label: 'Data praktik hilang/rusak, sistem operasi berisiko korup, dan komponen daya dapat terganggu',
        isCorrect: true,
        explanation:
          'Benar! Prosedur baku mewajibkan menutup semua aplikasi, memilih Start -> Power -> Shut Down, menunggu mati total, baru mematikan stabilizer.',
      },
      {
        label: 'Komputer otomatis menginstal ulang driver speaker dan kabel LAN menjadi lebih cepat',
        isCorrect: false,
        explanation:
          'Keliru. Memutus arus secara paksa sebelum Shut Down selesai berisiko merusak data dan komponen perangkat.',
      },
    ],
  },
  {
    id: 'eval-2',
    prompt:
      'Mengapa semut yang terpancing sisa makanan di meja komputer sangat berbahaya bagi unit CPU atau keyboard?',
    options: [
      {
        label: 'Semut dapat masuk ke dalam perangkat, membuat sarang, dan merusak komponen internal elektronik',
        isCorrect: true,
        explanation:
          'Tepat! Sarang dan tubuh semut di dalam papan sirkuit/komponen internal dapat mengganggu aliran listrik dan merusak hardware.',
      },
      {
        label: 'Semut akan mengganti password login Windows siswa secara otomatis',
        isCorrect: false,
        explanation:
          'Salah. Bahaya nyata dari sisa makanan adalah semut masuk bersarang dan merusak komponen fisik komputer.',
      },
    ],
  },
  {
    id: 'eval-3',
    prompt:
      'Jika setelah menekan tombol power CPU di Pos Booting tampilan desktop belum muncul, langkah apa yang harus dilakukan sesuai prosedur?',
    options: [
      {
        label: 'Menunggu proses booting OS selesai, memasukkan username & password jika diminta, lalu memastikan desktop dan pointer mouse tampil',
        isCorrect: true,
        explanation:
          'Sempurna! Booting membutuhkan waktu memuat sistem operasi dan autentikasi login sebelum desktop serta pointer mouse siap digunakan.',
      },
      {
        label: 'Menekan tombol power CPU berkali-kali secepat mungkin sambil menyiram air dingin ke stabilizer',
        isCorrect: false,
        explanation:
          'Sangat berbahaya! Menekan power berulang saat booting merusak sistem, dan cairan memicu korsleting listrik.',
      },
    ],
  },
];
