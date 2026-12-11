import { StageMeta } from '../types/game';

export const IND4_CITY_IMAGE = '/src/assets/images/pabrik40_kota_siber_1796921129489.jpg';
export const IND4_PILLARS_IMAGE = '/src/assets/images/materi_industri40_pilar_1796921131449.jpg';

export const IND4_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Sektor 1',
    title: 'Museum Mesin Waktu',
    location: 'Zona Evolusi Industri 1.0 – 4.0',
    summary:
      'Pulihkan 4 generator sejarah revolusi industri dari mesin uap abad ke-18 hingga kolaborasi teknologi siber Industri 4.0.',
    xpReward: 200,
    badgeTitle: 'Penjelajah Lintas Revolusi',
    badgeSubtitle: 'Menguasai evolusi Revolusi Industri 1.0 hingga 4.0',
    studyVisual: {
      imageUrl: IND4_CITY_IMAGE,
      alt: 'Peta Kota Siber menampilkan Museum Mesin Waktu dan zona industri modern',
      caption: 'Gambar: Sektor Museum Mesin Waktu menjadi titik awal pemulihan teknologi Kota Siber.',
    },
    diagramKey: 'IND4_EVOLUTION',
    studyNotes: [
      {
        heading: 'Evolusi Revolusi Industri (1.0 – 4.0)',
        points: [
          'Industri 1.0 (Abad ke-18): ditandai penemuan mesin uap untuk tenaga produksi massal awal dan transportasi.',
          'Industri 2.0 (Awal Abad ke-20): pemanfaatan tenaga listrik dan sistem ban berjalan (assembly line), memicu transisi masyarakat agraris menuju masyarakat industri.',
          'Industri 3.0: hadirnya komputer dan robot otomatis yang mulai menggantikan peran operator manual manusia.',
          'Industri 4.0: kolaborasi teknologi siber (internet, cloud, AI, IoT) dan otomatisasi cerdas yang meningkatkan efektivitas serta efisiensi kerja.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Sektor 2',
    title: 'Distrik IoT Nusantara',
    location: 'Zona Sensor & Konektivitas Lokal',
    summary:
      'Hubungkan 4 komponen IoT secara berurutan dan aktifkan inovasi lokal eFishery, Gowes, Qlue, serta Hara.',
    xpReward: 250,
    badgeTitle: 'Komandan Jaringan IoT',
    badgeSubtitle: 'Menguasai 4 komponen IoT & studi kasus inovasi Nusantara',
    studyVisual: {
      imageUrl: IND4_PILLARS_IMAGE,
      alt: 'Infografis 5 Pilar Industri 4.0 termasuk Internet of Things',
      caption: 'Gambar: Pilar Internet of Things (IoT) menghubungkan perangkat sensor hingga antarmuka pengguna.',
    },
    diagramKey: 'IND4_IOT_FLOW',
    studyNotes: [
      {
        heading: '4 Komponen Utama Internet of Things (IoT)',
        points: [
          '1) Perangkat Sensor: menangkap kondisi fisik di lapangan (suhu, gerak, kualitas air, lokasi).',
          '2) Konektivitas: mengirimkan data sensor melalui jaringan (Wi-Fi, seluler, LoRa) ke server.',
          '3) Pemrosesan Data: perangkat lunak menganalisis data mentah menjadi informasi bermakna.',
          '4) Antarmuka Pengguna: aplikasi atau dasbor tempat pengguna memantau dan mengambil tindakan.',
        ],
      },
      {
        heading: 'Studi Kasus IoT di Indonesia',
        points: [
          'eFishery: pemberi pakan ikan/udang pintar berbasis sensor untuk sektor perikanan.',
          'Gowes: layanan berbagi sepeda pintar terhubung IoT untuk mobilitas perkotaan.',
          'Qlue: platform tata kota cerdas (smart city) untuk pemantauan dan laporan warga.',
          'Hara: platform berbasis data & sensor untuk ketahanan pangan dan pertanian.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Sektor 3',
    title: 'Pusat Data Awan & Keamanan Siber',
    location: 'Menara Cloud, AI, Big Data & 3D Print',
    summary:
      'Tangkal kecurangan lewat Big Data Fraud Detection, konfigurasi layanan Cloud lokal, AI, dan cetak suku cadang 3D.',
    xpReward: 300,
    badgeTitle: 'Arsitek Awan & Siber',
    badgeSubtitle: 'Menguasai Big Data, AI, Cloud Computing, & Additive Manufacturing',
    studyVisual: {
      imageUrl: IND4_PILLARS_IMAGE,
      alt: '5 Pilar Industri 4.0: IoT, Big Data, AI, Cloud Computing, dan 3D Printing',
      caption: 'Gambar: Sinergi Big Data, AI, Cloud Computing (SaaS/PaaS/IaaS), dan 3D Printing.',
    },
    diagramKey: 'IND4_CLOUD_MODELS',
    studyNotes: [
      {
        heading: 'Big Data, AI, Cloud Computing & Additive Manufacturing',
        points: [
          'Big Data: menganalisis volume data raksasa untuk keputusan bisnis serta deteksi kecurangan transaksi (Fraud Detection) di perbankan.',
          'Artificial Intelligence (AI): kecerdasan mesin berbasis data latih untuk prediksi dan interaksi, seperti chatbot dan face recognition.',
          'Cloud Computing: layanan komputasi lewat internet dalam 3 model — IaaS (infrastruktur server), PaaS (platform pengembangan), dan SaaS (aplikasi siap pakai). Penyedia lokal di Indonesia meliputi K-Cloud, CloudKilat, Dewaweb, IDCloudHost, dan FreeCloud.',
          'Additive Manufacturing (3D Printing): mesin pencetak 3D yang mencetak objek fisik nyata lapis demi lapis sesuai desain, ukuran, dan skala digital.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Sektor 4',
    title: 'Dewan Etika & Isu PLG',
    location: 'Balai Kebijakan Kota Siber',
    summary:
      'Selesaikan dilema penerapan Gim, IoT, Cloud Computing, IT, dan Big Data dengan menyeimbangkan inovasi dan mitigasi risiko.',
    xpReward: 350,
    badgeTitle: 'Komandan Etika Kota Siber',
    badgeSubtitle: 'Mengevaluasi manfaat, risiko, & regulasi isu penting PLG',
    studyVisual: {
      imageUrl: IND4_CITY_IMAGE,
      alt: 'Balai Dewan Etika Kota Siber untuk perumusan kebijakan teknologi',
      caption: 'Gambar: Dewan Etika menimbang manfaat inovasi melawan risiko privasi, keamanan, dan regulasi gim.',
    },
    diagramKey: 'IND4_ETHICS_MATRIX',
    studyNotes: [
      {
        heading: 'Evaluasi Isu Penting Bidang PLG',
        points: [
          'Gim: bermanfaat melatih strategi, koordinasi, dan edukasi, namun berisiko kecanduan/paparan konten tidak sesuai usia sehingga perlu regulasi rating usia & batas waktu bermain.',
          'IoT: mempercepat otomatisasi rumah dan kota, namun memiliki risiko celah keamanan perangkat serta pelacakan data lokasi pribadi.',
          'Cloud Computing: hemat biaya infrastruktur & akses fleksibel, namun bergantung pada koneksi internet serta risiko kebocoran data di pihak ketiga.',
          'Information Technology & Big Data: mendorong efisiensi keputusan bisnis, namun menuntut perlindungan privasi data pengguna serta kesiapan SDM menghadapi kesenjangan digital.',
        ],
      },
    ],
  },
];

export interface EraRepairTask {
  id: string;
  eraLabel: string;
  period: string;
  brokenSymptom: string;
  options: {
    label: string;
    trigger: string;
    impact: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export const IND4_SECTOR1_ERAS: EraRepairTask[] = [
  {
    id: 'era-1',
    eraLabel: 'Generator Industri 1.0',
    period: 'Abad ke-18',
    brokenSymptom: 'Kereta angkut dan mesin pemintal di sektor museum berhenti bergerak karena tenaga otot tidak memadai.',
    options: [
      {
        label: 'Pasang Mesin Uap (Steam Engine)',
        trigger: 'Mesin uap berbahan batu bara & air',
        impact: 'Menggerakkan mekanisasi pabrik dan transportasi awal',
        isCorrect: true,
        feedback:
          'Tepat! Revolusi Industri 1.0 pada abad ke-18 dipicu oleh mesin uap untuk produksi dan transportasi.',
      },
      {
        label: 'Pasang Server Cloud & Chatbot AI',
        trigger: 'Layanan internet berkecepatan tinggi',
        impact: 'Otomatisasi siber jarak jauh',
        isCorrect: false,
        feedback:
          'Belum tepat. Cloud & AI merupakan ciri Industri 4.0, bukan abad ke-18.',
      },
    ],
  },
  {
    id: 'era-2',
    eraLabel: 'Generator Industri 2.0',
    period: 'Awal Abad ke-20',
    brokenSymptom: 'Jalur perakitan produk masih lambat dan masyarakat masih didominasi pertanian tradisional.',
    options: [
      {
        label: 'Aktifkan Robot Terhubung Internet',
        trigger: 'Sensor IoT nirkabel',
        impact: 'Menghapus jalur kabel pabrik',
        isCorrect: false,
        feedback:
          'Kurang tepat. Konektivitas siber IoT hadir pada era Industri 4.0.',
      },
      {
        label: 'Aktifkan Tenaga Listrik & Ban Berjalan',
        trigger: 'Listrik & ban berjalan (assembly line)',
        impact: 'Memicu produksi massal & transisi masyarakat agraris ke industri',
        isCorrect: true,
        feedback:
          'Benar! Industri 2.0 pada awal abad ke-20 bertumpu pada tenaga listrik dan ban berjalan sehingga terjadi transisi masyarakat agraris ke industri.',
      },
    ],
  },
  {
    id: 'era-3',
    eraLabel: 'Generator Industri 3.0',
    period: 'Pertengahan–Akhir Abad ke-20',
    brokenSymptom: 'Pengendali lini produksi masih dikerjakan manual satu per satu oleh operator tanpa komputasi.',
    options: [
      {
        label: 'Integrasikan Komputer & Robot Otomatis',
        trigger: 'Elektronika, komputer, & mesin terprogram',
        impact: 'Mulai menggantikan peran operator manual dengan otomatisasi',
        isCorrect: true,
        feedback:
          'Tepat! Industri 3.0 menghadirkan komputer dan robot otomatis yang mulai menggantikan pekerjaan operator manual.',
      },
      {
        label: 'Gunakan Mesin Uap Tekanan Tinggi',
        trigger: 'Tungku uap mekanis',
        impact: 'Menggantikan listrik dengan uap',
        isCorrect: false,
        feedback:
          'Kurang tepat. Mesin uap adalah ciri khas era Industri 1.0.',
      },
    ],
  },
  {
    id: 'era-4',
    eraLabel: 'Generator Industri 4.0',
    period: 'Era Kontemporer',
    brokenSymptom: 'Mesin pabrik bekerja terpisah tanpa pertukaran data waktu nyata maupun kecerdasan analitik.',
    options: [
      {
        label: 'Jalankan Kolaborasi Siber & Otomatisasi',
        trigger: 'IoT, Big Data, AI, Cloud, & 3D Printing',
        impact: 'Meningkatkan efektivitas dan efisiensi kerja lintas sistem secara cerdas',
        isCorrect: true,
        feedback:
          'Sempurna! Industri 4.0 memadukan teknologi siber dengan otomatisasi sehingga efektivitas dan efisiensi kerja melonjak.',
      },
      {
        label: 'Kembali ke Pencatatan Kertas Agraris',
        trigger: 'Buku catatan manual tanpa listrik',
        impact: 'Mengurangi penggunaan komputer',
        isCorrect: false,
        feedback:
          'Tidak sesuai. Industri 4.0 justru menggabungkan sistem siber dan otomatisasi digital.',
      },
    ],
  },
];

export interface IotStartupCase {
  id: string;
  name: string;
  sectorHint: string;
  options: string[];
  correctTarget: string;
  explanation: string;
}

export const IND4_IOT_STARTUPS: IotStartupCase[] = [
  {
    id: 'iot-efishery',
    name: 'eFishery',
    sectorHint: 'Memasang sensor getaran dan pengatur pakan otomatis di kolam budidaya.',
    options: ['Tambak Perikanan Pintar', 'Transportasi Berbagi Sepeda', 'Pelaporan Tata Kota', 'Pertanian Pangan'],
    correctTarget: 'Tambak Perikanan Pintar',
    explanation: 'eFishery merupakan inovasi IoT Indonesia untuk otomatisasi pakan dan pemantauan tambak perikanan.',
  },
  {
    id: 'iot-gowes',
    name: 'Gowes',
    sectorHint: 'Sepeda dilengkapi kunci pintar IoT & GPS yang dibuka lewat aplikasi ponsel.',
    options: ['Tambak Perikanan Pintar', 'Transportasi Berbagi Sepeda', 'Pelaporan Tata Kota', 'Pertanian Pangan'],
    correctTarget: 'Transportasi Berbagi Sepeda',
    explanation: 'Gowes memanfaatkan perangkat IoT untuk layanan transportasi ramah lingkungan berbasis berbagi sepeda.',
  },
  {
    id: 'iot-qlue',
    name: 'Qlue',
    sectorHint: 'Menghubungkan laporan warga, CCTV, dan sensor kota langsung ke dasbor pemerintah daerah.',
    options: ['Tambak Perikanan Pintar', 'Transportasi Berbagi Sepeda', 'Pelaporan Tata Kota', 'Pertanian Pangan'],
    correctTarget: 'Pelaporan Tata Kota',
    explanation: 'Qlue adalah platform smart city lokal untuk pemantauan serta tata kota cerdas.',
  },
  {
    id: 'iot-hara',
    name: 'Hara',
    sectorHint: 'Mengumpulkan data lahan, cuaca, dan hasil panen petani untuk ketahanan pangan.',
    options: ['Tambak Perikanan Pintar', 'Transportasi Berbagi Sepeda', 'Pelaporan Tata Kota', 'Pertanian Pangan'],
    correctTarget: 'Pertanian Pangan',
    explanation: 'Hara menerapkan IoT dan analitik data untuk memberdayakan sektor pertanian dan pangan di Indonesia.',
  },
];

export interface BankTransaction {
  id: string;
  account: string;
  amount: string;
  pattern: string;
  isFraud: boolean;
  reason: string;
}

export const IND4_FRAUD_TRANSACTIONS: BankTransaction[] = [
  {
    id: 'tx-1',
    account: 'Nasabah #4021 (Jakarta)',
    amount: 'Rp 250.000',
    pattern: 'Pembelian bahan pokok di gerai langganan pukul 10.15 WIB',
    isFraud: false,
    reason: 'Pola lokasi, nominal, dan waktu sesuai kebiasaan normal nasabah.',
  },
  {
    id: 'tx-2',
    account: 'Nasabah #1890 (Bandung)',
    amount: 'Rp 48.500.000',
    pattern: '14 percobaan transfer beruntun ke rekening asing dalam 40 detik pukul 03.10 WIB',
    isFraud: true,
    reason: 'Big Data Fraud Detection menandai lonjakan frekuensi, nominal ekstrem, dan lokasi/waktu anomali sebagai indikasi penipuan!',
  },
  {
    id: 'tx-3',
    account: 'Nasabah #7734 (Surabaya)',
    amount: 'Rp 85.000',
    pattern: 'Pembayaran tagihan listrik bulanan otomatis',
    isFraud: false,
    reason: 'Transaksi rutin berulang yang aman dan terverifikasi.',
  },
];

export const IND4_LOCAL_PROVIDERS = [
  { id: 'prov-kcloud', name: 'K-Cloud', valid: true },
  { id: 'prov-kilat', name: 'CloudKilat', valid: true },
  { id: 'prov-dewa', name: 'Dewaweb', valid: true },
  { id: 'prov-idcloud', name: 'IDCloudHost', valid: true },
  { id: 'prov-free', name: 'FreeCloud', valid: true },
  { id: 'prov-kertas', name: 'Arsip Kertas Lokal', valid: false },
];

export interface EthicsPolicyCase {
  id: string;
  domain: 'Gim' | 'IoT' | 'Cloud Computing' | 'Information Technology' | 'Big Data';
  dilemma: string;
  options: {
    label: string;
    balanced: boolean;
    explanation: string;
  }[];
}

export const IND4_ETHICS_CASES: EthicsPolicyCase[] = [
  {
    id: 'eth-1',
    domain: 'Gim',
    dilemma:
      'Gim daring edukatif Kota Siber sangat diminati pelajar untuk melatih strategi, tetapi muncul keluhan siswa bermain hingga larut malam dan mengakses fitur belanja tanpa pengawasan.',
    options: [
      {
        label: 'Terapkan regulasi klasifikasi usia, pengingat batas waktu bermain, dan kontrol orang tua tanpa menutup akses edukatifnya',
        balanced: true,
        explanation:
          'Kebijakan seimbang! Manfaat gim (melatih strategi & edukasi) tetap terjaga sembari memitigasi risiko kecanduan serta paparan konten/transaksi.',
      },
      {
        label: 'Hapus seluruh gim dari kota dan melarang total pengembangan gim selamanya',
        balanced: false,
        explanation:
          'Terlalu ekstrem sehingga menghilangkan manfaat positif industri gim bagi edukasi dan ekonomi kreatif.',
      },
      {
        label: 'Biarkan tanpa batasan usia maupun pengingat waktu demi mengejar jumlah jam main maksimal',
        balanced: false,
        explanation:
          'Mengabaikan risiko kesehatan, kecanduan, dan perlindungan anak di ruang digital.',
      },
    ],
  },
  {
    id: 'eth-2',
    domain: 'IoT',
    dilemma:
      'Sensor rumah pintar dan transportasi kota mempermudah otomatisasi, tetapi data lokasi warga berpotensi disalahgunakan bila perangkat tidak diamankan.',
    options: [
      {
        label: 'Matikan seluruh sensor lampu lalu lintas dan tambak ikan',
        balanced: false,
        explanation: 'Menghilangkan manfaat efisiensi otomatisasi IoT di berbagai sektor kota.',
      },
      {
        label: 'Wajibkan enkripsi konektivitas, pembaruan firmware berkala, dan izin privasi data bagi pengguna',
        balanced: true,
        explanation:
          'Tepat! Otomatisasi IoT tetap berjalan sekaligus menutup celah keamanan perangkat dan melindungi privasi warga.',
      },
    ],
  },
  {
    id: 'eth-3',
    domain: 'Cloud Computing',
    dilemma:
      'Sekolah dan UMKM beralih ke aplikasi SaaS di Cloud agar hemat biaya server, namun khawatir layanan lumpuh saat internet gangguan atau terjadi kebocoran akun.',
    options: [
      {
        label: 'Gunakan autentikasi ganda (2FA), cadangan data berkala, serta jalur koneksi cadangan',
        balanced: true,
        explanation:
          'Benar! Keunggulan fleksibilitas dan efisiensi biaya Cloud tetap dimanfaatkan sambil memitigasi risiko ketergantungan jaringan dan akses ilegal.',
      },
      {
        label: 'Simpan kata sandi bersama di papan pengumuman umum agar mudah diingat',
        balanced: false,
        explanation:
          'Berbahaya karena memicu kebocoran akun dan pelanggaran keamanan Cloud.',
      },
    ],
  },
  {
    id: 'eth-4',
    domain: 'Big Data',
    dilemma:
      'Sistem Big Data bank berhasil mendeteksi kecurangan transaksi (Fraud Detection), tetapi tim pemasaran meminta seluruh riwayat pribadi nasabah dijual ke pihak luar.',
    options: [
      {
        label: 'Tolak penjualan data pribadi; batasi pemrosesan Big Data hanya untuk analisis sah dengan anonimisasi & persetujuan nasabah',
        balanced: true,
        explanation:
          'Kebijakan etis yang tepat! Big Data tetap kuat untuk analisis bisnis dan Fraud Detection tanpa melanggar privasi individu.',
      },
      {
        label: 'Jual seluruh data identitas nasabah karena ukuran datanya sangat besar',
        balanced: false,
        explanation:
          'Melanggar etika privasi dan hukum perlindungan data pribadi.',
      },
    ],
  },
  {
    id: 'eth-5',
    domain: 'Information Technology',
    dilemma:
      'Otomatisasi TI meningkatkan kecepatan layanan kota secara drastis, namun sebagian pekerja senior belum menguasai perangkat digital baru.',
    options: [
      {
        label: 'Berhentikan seluruh pekerja senior secara mendadak tanpa pelatihan',
        balanced: false,
        explanation:
          'Memperlebar kesenjangan digital dan memicu masalah sosial ketenagakerjaan.',
      },
      {
        label: 'Adakan pelatihan literasi digital bertahap agar SDM beradaptasi bersama teknologi TI baru',
        balanced: true,
        explanation:
          'Sempurna! Peningkatan efektivitas TI berjalan beriringan dengan peningkatan kompetensi sumber daya manusia.',
      },
    ],
  },
];
