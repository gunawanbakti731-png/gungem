import { StageMeta } from '../types/game';

export const ETHICS_HERO_IMAGE = '/src/assets/images/penjaga_etika_hero_1796921563873.jpg';
export const ETHICS_MATERI_IMAGE = '/src/assets/images/materi_isu_plg_haki_1796921562504.jpg';

export const ETHICS_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Arena Keseimbangan Gim',
    location: 'Zona Dampak & Pencegahan Kecanduan Gim',
    summary:
      'Bedakan dampak positif bermain gim sesuai usia dengan risiko bermain berlebihan, lalu terapkan solusi pencegahan kecanduan.',
    xpReward: 200,
    badgeTitle: 'Penjaga Keseimbangan Gim',
    badgeSubtitle: 'Menguasai dampak positif, risiko, & pencegahan kecanduan gim',
    studyVisual: {
      imageUrl: ETHICS_MATERI_IMAGE,
      alt: 'Ilustrasi keseimbangan pemanfaatan gim dan etika digital',
      caption: 'Gambar: Bermain gim sesuai ketentuan & usia membawa manfaat, sedangkan berlebihan memicu risiko kesehatan & perilaku.',
    },
    diagramKey: 'ETHICS_GAME_BALANCE',
    studyNotes: [
      {
        heading: 'Dampak Positif Bermain Gim (Sesuai Ketentuan & Usia)',
        points: [
          'Mengasah otak, melatih penyelesaian masalah (problem solving), dan meningkatkan kreativitas.',
          'Melatih sportivitas saat menang maupun kalah serta menambah pengetahuan baru.',
        ],
      },
      {
        heading: 'Dampak Negatif Jika Bermain Berlebihan',
        points: [
          'Risiko kesehatan mata akibat menatap layar terlalu lama.',
          'Daya konsentrasi menurun, gangguan motorik, masalah komunikasi sosial, dan dapat memicu keagresifan.',
        ],
      },
      {
        heading: 'Cara Mencegah Kecanduan Gim',
        points: [
          'Mengatur atau membatasi waktu bermain secara disiplin.',
          'Melakukan pendampingan orang tua/guru serta menyediakan kegiatan kreatif atau menyenangkan sebagai alternatif.',
          'Menyepakati aturan bermain bersama beserta konsekuensinya apabila dilanggar.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Grid Kota & Sensor IoT',
    location: 'Zona Dampak & Tantangan Internet of Things',
    summary:
      'Timbang manfaat efisiensi dan bisnis baru IoT melawan risiko keamanan data, konsumsi energi, salah penggunaan, dan dampak sosial.',
    xpReward: 250,
    badgeTitle: 'Pengawas Jaringan IoT',
    badgeSubtitle: 'Mampu mengevaluasi manfaat dan tantangan keamanan sistem IoT',
    studyVisual: {
      imageUrl: ETHICS_HERO_IMAGE,
      alt: 'Peta Grid Kota dan Sensor IoT pada Kota Etika Digital',
      caption: 'Gambar: Jaringan sensor IoT mendorong efisiensi kerja, namun terus terhubung internet sehingga rawan celah keamanan.',
    },
    diagramKey: 'ETHICS_IOT_TRADEOFF',
    studyNotes: [
      {
        heading: 'Manfaat & Dampak Positif IoT',
        points: [
          'Mendorong peningkatan ekonomi, efisiensi kerja, serta menjaga lingkungan lebih bersih.',
          'Memunculkan bisnis baru (seperti sensor dan kamera pintar) serta pengetahuan baru.',
          'Menggeser standarisasi dan kebiasaan masyarakat dari metode konvensional ke sistem IoT.',
        ],
      },
      {
        heading: 'Tantangan & Dampak Negatif IoT',
        points: [
          'Risiko keamanan data & penyimpanan karena perangkat selalu terhubung ke internet (rentan pencurian/pembobolan data).',
          'Komunikasi antar teknologi IoT yang terkadang kurang memadai.',
          'Kebutuhan kapasitas penyimpanan besar (Big Data) dan konsumsi energi yang tinggi.',
          'Kekacauan sistem akibat salah penggunaan serta potensi pengurangan tenaga kerja (PHK).',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Menara Awan & Arsip TI',
    location: 'Zona Cloud Computing & Information Technology',
    summary:
      'Konfigurasikan kelebihan vs tantangan Cloud Computing serta susun 6 fungsi dan 5 komponen Information Technology (TI).',
    xpReward: 300,
    badgeTitle: 'Arsitek Awan & TI',
    badgeSubtitle: 'Menguasai Cloud Computing serta fungsi, komponen, & dampak TI',
    studyVisual: {
      imageUrl: ETHICS_HERO_IMAGE,
      alt: 'Menara Cloud Computing dan Pusat Arsip Information Technology',
      caption: 'Gambar: Cloud Computing mempermudah akses & backup data, didukung 6 fungsi dan 5 komponen TI.',
    },
    diagramKey: 'ETHICS_CLOUD_IT',
    studyNotes: [
      {
        heading: 'Kelebihan vs Tantangan Cloud Computing',
        points: [
          'Kelebihan: biaya lebih hemat, kemudahan manajemen bisnis, akses dari mana saja lewat smartphone, kapasitas penyimpanan hampir tak terbatas, integrasi software otomatis, serta fitur backup & pemulihan data.',
          'Tantangan: risiko keamanan saat berbagi data sensitif ke pihak ketiga, downtime (koneksi internet lambat atau perawatan rutin server), dan pembatasan bandwidth (biaya besar untuk bandwidth tinggi).',
        ],
      },
      {
        heading: 'Fungsi, Komponen, & Dampak Information Technology (TI)',
        points: [
          '6 Fungsi TI: Capture (menangkap), Processing (mengolah), Generating (menghasilkan), Storage (menyimpan), Retrieval (mencari kembali), dan Transmisi.',
          '5 Komponen TI: Hardware, Software, Infoware, Fireware (sesuai modul), dan Brainware.',
          'Dampak TI: memperkaya informasi bagi penguasa teknologi, namun berisiko lintas geografis terhadap stabilitas keamanan negara, penyalahgunaan hak cipta elektronik (menyalin kode program tanpa izin), serta memerlukan regulasi/penyensoran informasi.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Pusat Kendali 5V Big Data',
    location: 'Zona Karakteristik 5V & Evaluasi Big Data',
    summary:
      'Kelompokkan karakteristik 5V (Volume, Velocity, Variety, Veracity, Value) dan evaluasi kelebihan serta kekurangan Big Data.',
    xpReward: 350,
    badgeTitle: 'Analis 5V Big Data',
    badgeSubtitle: 'Menguasai 5V, kelebihan analitik real time, & risiko privasi Big Data',
    studyVisual: {
      imageUrl: ETHICS_MATERI_IMAGE,
      alt: 'Ilustrasi Big Data 5V dan perlindungan privasi data',
      caption: 'Gambar: Big Data melampaui alat basis data konvensional melalui Volume, Velocity, Variety, Veracity, dan Value.',
    },
    diagramKey: 'ETHICS_BIGDATA_5V',
    studyNotes: [
      {
        heading: 'Konsep & Karakteristik 5V Big Data',
        points: [
          'Big Data: kumpulan data bervolume dan berkecepatan sangat tinggi yang melampaui kemampuan basis data maupun perangkat konvensional.',
          'Volume: jumlah/ukuran data yang sangat masif.',
          'Velocity: kecepatan aliran data yang masuk dan harus diproses cepat.',
          'Variety: keberagaman format data (teks, gambar, video, log sensor).',
          'Veracity: tingkat keakuratan, keabsahan, dan kepercayaan data.',
          'Value: nilai manfaat/wawasan bisnis yang dihasilkan dari analisis data.',
        ],
      },
      {
        heading: 'Kelebihan & Kekurangan Big Data',
        points: [
          'Kelebihan: analisis tren pasar, deteksi kegagalan secara real time, deteksi anomali proses bisnis, serta menghemat waktu dan biaya.',
          'Kekurangan: kekhawatiran keamanan data pribadi serta tingginya kebutuhan tenaga ahli dan infrastruktur yang mumpuni.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Gerbang Kehormatan HAKI',
    location: 'Balai Etika Digital & Hak Cipta (Boss Stage)',
    summary:
      'Pecahkan kasus pelanggaran hak cipta digital, penyalinan kode program tanpa izin, pengakuan karya orang lain, dan etika PLG.',
    xpReward: 400,
    badgeTitle: 'Penjaga Kehormatan HAKI',
    badgeSubtitle: 'Menjunjung etika digital dan perlindungan Hak Atas Kekayaan Intelektual',
    studyVisual: {
      imageUrl: ETHICS_MATERI_IMAGE,
      alt: 'Perisai emas Hak Atas Kekayaan Intelektual (HAKI)',
      caption: 'Gambar: HAKI menumbuhkan kesadaran menghargai karya sendiri maupun karya orang lain.',
    },
    diagramKey: 'ETHICS_HAKI_SHIELD',
    studyNotes: [
      {
        heading: 'Pengantar Hak Atas Kekayaan Intelektual (HAKI) di Bidang PLG',
        points: [
          'HAKI berawal dari kesadaran untuk menghargai hasil karya intelektual diri sendiri maupun orang lain.',
          'Menghindari tindakan menggandakan perangkat lunak, aset gim, atau karya digital tanpa izin pencipta.',
          'Menghindari plagiarisme atau mengakui kode program, desain, maupun karya orang lain sebagai milik sendiri.',
          'Menggunakan lisensi resmi, mencantumkan atribusi sumber terbuka yang sah, dan melindungi produk perangkat lunak dengan hak cipta.',
        ],
      },
    ],
  },
];

export interface GameImpactItem {
  id: string;
  statement: string;
  category: 'POSITIF' | 'NEGATIF' | 'PENCEGAHAN';
  explanation: string;
}

export const ETHICS_GAME_IMPACTS: GameImpactItem[] = [
  {
    id: 'gm-1',
    statement: 'Mengasah otak, melatih penyelesaian masalah, dan meningkatkan kreativitas',
    category: 'POSITIF',
    explanation: 'Tepat! Jika dimainkan sesuai usia dan aturan, gim melatih logika pemecahan masalah dan kreativitas.',
  },
  {
    id: 'gm-2',
    statement: 'Melatih sportivitas serta menambah pengetahuan baru',
    category: 'POSITIF',
    explanation: 'Benar! Gim kompetitif yang sehat mengajarkan menerima kekalahan/kemenangan dengan sportif.',
  },
  {
    id: 'gm-3',
    statement: 'Risiko kesehatan mata, daya konsentrasi menurun, dan gangguan motorik',
    category: 'NEGATIF',
    explanation: 'Sesuai! Paparan layar berlebihan merusak fokus, penglihatan, dan ketangkasan gerak fisik.',
  },
  {
    id: 'gm-4',
    statement: 'Masalah komunikasi sosial dan berpotensi memicu keagresifan',
    category: 'NEGATIF',
    explanation: 'Benar! Bermain tanpa kendali mengganggu interaksi sosial nyata dan kestabilan emosi.',
  },
  {
    id: 'gm-5',
    statement: 'Membatasi waktu bermain, pendampingan, serta kegiatan kreatif alternatif',
    category: 'PENCEGAHAN',
    explanation: 'Tepat! Pembatasan durasi, pendampingan, dan aktivitas pengganti mencegah kecanduan.',
  },
  {
    id: 'gm-6',
    statement: 'Menyepakati aturan bermain bersama beserta konsekuensinya',
    category: 'PENCEGAHAN',
    explanation: 'Sempurna! Kesepakatan aturan dan konsekuensi melatih tanggung jawab pemain.',
  },
];

export interface IotDecisionCase {
  id: string;
  scenario: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const ETHICS_IOT_CASES: IotDecisionCase[] = [
  {
    id: 'iot-c1',
    scenario:
      'Sebuah kota memasang sensor lampu jalan dan kamera cerdas. Manfaat ekonomi & lingkungan apa yang langsung terwujud, serta pergeseran apa yang terjadi?',
    options: [
      {
        label: 'Peningkatan ekonomi, efisiensi kerja, lingkungan bersih, bisnis baru (sensor/kamera), & pergeseran kebiasaan konvensional ke IoT',
        isCorrect: true,
        explanation:
          'Benar! IoT menghemat energi lampu, memicu bisnis perangkat sensor/kamera, serta mengubah standarisasi kerja konvensional menuju IoT.',
      },
      {
        label: 'Menghapus kebutuhan jaringan internet dan menghentikan seluruh transaksi digital kota',
        isCorrect: false,
        explanation: 'Keliru. Sistem IoT justru bergantung pada konektivitas jaringan internet.',
      },
    ],
  },
  {
    id: 'iot-c2',
    scenario:
      'Karena ribuan sensor IoT selalu terhubung internet 24 jam, risiko teknis & penyimpanan apa yang harus diwaspadai tim kota?',
    options: [
      {
        label: 'Risiko pembobolan/pencurian data, komunikasi antar perangkat IoT kurang memadai, kebutuhan penyimpanan Big Data, & konsumsi energi tinggi',
        isCorrect: true,
        explanation:
          'Tepat! Koneksi terus-menerus menuntut keamanan siber ketat, kapasitas penyimpanan besar, kompatibilitas komunikasi perangkat, dan daya energi memadai.',
      },
      {
        label: 'Sensor tidak membutuhkan listrik maupun ruang penyimpanan sama sekali',
        isCorrect: false,
        explanation: 'Tidak tepat. Perangkat IoT justru memerlukan konsumsi energi tinggi dan penyimpanan data besar.',
      },
    ],
  },
  {
    id: 'iot-c3',
    scenario:
      'Otomatisasi gudang IoT menyebabkan kekacauan saat operator salah menekan konfigurasi serta memunculkan kekhawatiran PHK. Langkah yang tepat?',
    options: [
      {
        label: 'Terapkan SOP penggunaan IoT agar tidak memicu kekacauan sistem, sertai pelatihan ulang pekerja agar terhindar dari PHK sepihak',
        isCorrect: true,
        explanation:
          'Bijak! Kesalahan penggunaan IoT bisa mengacaukan sistem, sementara pelatihan pekerja meminimalkan dampak sosial PHK.',
      },
      {
        label: 'Biarkan siapa saja mengubah konfigurasi sensor tanpa panduan dan abaikan dampak tenaga kerja',
        isCorrect: false,
        explanation: 'Salah penggunaan IoT dapat memicu kekacauan sistem operasional dan masalah sosial ketenagakerjaan.',
      },
    ],
  },
];

export interface CloudAspectItem {
  id: string;
  text: string;
  kind: 'KELEBIHAN' | 'TANTANGAN';
  explanation: string;
}

export const ETHICS_CLOUD_ASPECTS: CloudAspectItem[] = [
  {
    id: 'cl-1',
    text: 'Biaya lebih hemat & kemudahan manajemen bisnis',
    kind: 'KELEBIHAN',
    explanation: 'Tepat! Cloud mengurangi belanja server fisik dan mempermudah pengelolaan operasional bisnis.',
  },
  {
    id: 'cl-2',
    text: 'Akses dari mana saja lewat smartphone & kapasitas penyimpanan hampir tak terbatas',
    kind: 'KELEBIHAN',
    explanation: 'Benar! Mobilitas akses lewat smartphone dan skalabilitas ruang simpan adalah keunggulan utama Cloud.',
  },
  {
    id: 'cl-3',
    text: 'Integrasi software otomatis serta fitur backup & pemulihan data',
    kind: 'KELEBIHAN',
    explanation: 'Sesuai! Pembaruan dan pencadangan otomatis melindungi keberlangsungan data bisnis.',
  },
  {
    id: 'cl-4',
    text: 'Risiko keamanan berbagi data sensitif ke pihak ketiga',
    kind: 'TANTANGAN',
    explanation: 'Tepat! Menitipkan data sensitif di server penyedia eksternal menuntut kontrak keamanan dan enkripsi.',
  },
  {
    id: 'cl-5',
    text: 'Downtime akibat koneksi lambat atau perawatan rutin server',
    kind: 'TANTANGAN',
    explanation: 'Benar! Ketergantungan internet dan jadwal maintenance dapat menghambat akses sementara.',
  },
  {
    id: 'cl-6',
    text: 'Pembatasan bandwidth & biaya besar untuk bandwidth tinggi',
    kind: 'TANTANGAN',
    explanation: 'Tepat! Trafik data besar memerlukan alokasi bandwidth tinggi yang berbiaya tidak sedikit.',
  },
];

export const ETHICS_IT_FUNCTIONS = [
  { id: 'capture', label: 'Capture (Menangkap)', desc: 'Merekam masukan data dari sumber lapangan atau pengguna' },
  { id: 'processing', label: 'Processing (Mengolah)', desc: 'Mengonversi atau menghitung data menjadi bentuk bermakna' },
  { id: 'generating', label: 'Generating (Menghasilkan)', desc: 'Menyusun informasi/laporan siap pakai seperti grafik atau tabel' },
  { id: 'storage', label: 'Storage (Menyimpan)', desc: 'Menyimpan data dan informasi ke media penyimpanan aman' },
  { id: 'retrieval', label: 'Retrieval (Mencari Kembali)', desc: 'Menelusuri dan memanggil ulang data saat dibutuhkan' },
  { id: 'transmission', label: 'Transmisi (Mengirim)', desc: 'Mengirimkan data antar perangkat melalui jaringan komunikasi' },
];

export const ETHICS_IT_COMPONENTS = [
  { id: 'hardware', label: 'Hardware', valid: true },
  { id: 'software', label: 'Software', valid: true },
  { id: 'infoware', label: 'Infoware', valid: true },
  { id: 'fireware', label: 'Fireware', valid: true },
  { id: 'brainware', label: 'Brainware', valid: true },
  { id: 'stoneware', label: 'Stoneware', valid: false },
];

export interface BigData5VCase {
  id: string;
  clue: string;
  correctV: 'Volume' | 'Velocity' | 'Variety' | 'Veracity' | 'Value';
  explanation: string;
}

export const ETHICS_5V_CASES: BigData5VCase[] = [
  {
    id: 'v-vol',
    clue: 'Platform kota menyimpan puluhan terabita catatan transaksi dan log sensor harian yang melampaui kapasitas basis data biasa.',
    correctV: 'Volume',
    explanation: 'Volume merujuk pada ukuran dan jumlah data yang luar biasa besar.',
  },
  {
    id: 'v-vel',
    clue: 'Jutaan peristiwa klik dan transaksi kartu mengalir masuk setiap detik dan harus dianalisis dalam hitungan milidetik.',
    correctV: 'Velocity',
    explanation: 'Velocity menggambarkan kecepatan aliran dan pemrosesan data secara real time.',
  },
  {
    id: 'v-var',
    clue: 'Data yang masuk berasal dari beragam jenis: tabel angka, teks keluhan warga, rekaman suara, hingga video CCTV.',
    correctV: 'Variety',
    explanation: 'Variety menunjukkan keragaman bentuk dan sumber data (terstruktur maupun tidak terstruktur).',
  },
  {
    id: 'v-ver',
    clue: 'Tim memeriksa apakah data sensor bebas dari duplikasi, gangguan noise, dan sumber palsu sebelum diolah.',
    correctV: 'Veracity',
    explanation: 'Veracity berkaitan dengan kebenaran, kualitas, dan tingkat kepercayaan data.',
  },
  {
    id: 'v-val',
    clue: 'Hasil olahan data menghasilkan rekomendasi rute transportasi yang menghemat biaya operasional kota 25%.',
    correctV: 'Value',
    explanation: 'Value adalah manfaat nyata dan wawasan bernilai guna yang diperoleh dari Big Data.',
  },
];

export interface HakiCase {
  id: string;
  title: string;
  scenario: string;
  options: {
    label: string;
    isEthical: boolean;
    explanation: string;
  }[];
}

export const ETHICS_HAKI_CASES: HakiCase[] = [
  {
    id: 'haki-1',
    title: 'Kasus Penyalinan Kode Program Tanpa Izin',
    scenario:
      'Seorang anggota tim mengambil utuh kode program aplikasi komersial milik studio lain, menghapus nama pembuat aslinya, lalu merilisnya sebagai karya pribadi.',
    options: [
      {
        label: 'Tolak tegas: ini pelanggaran hak cipta elektronik & HAKI; wajib menulis kode sendiri atau memakai pustaka berlisensi resmi dengan izin & atribusi',
        isEthical: true,
        explanation:
          'Tepat! Menyalin kode program tanpa izin dan mengakui karya orang lain sebagai milik sendiri melanggar HAKI serta etika pengembang PLG.',
      },
      {
        label: 'Izinkan selama warna antarmuka aplikasinya sedikit diubah',
        isEthical: false,
        explanation: 'Mengubah tampilan luar tidak menghapus pelanggaran penyalinan kode program tanpa izin.',
      },
    ],
  },
  {
    id: 'haki-2',
    title: 'Kasus Penggandaan Aset Gim & Musik',
    scenario:
      'Demi mempercepat rilis gim sekolah, tim berencana menggandakan aset karakter dan musik berhak cipta dari internet tanpa meminta izin atau lisensi.',
    options: [
      {
        label: 'Gunakan aset buatan sendiri, aset bebas royalti/Creative Commons sesuai syarat, atau beli lisensi resmi untuk menghargai karya kreator',
        isEthical: true,
        explanation:
          'Benar! Inti HAKI adalah kesadaran menghargai karya sendiri maupun karya orang lain dan menghindari penggandaan tanpa izin.',
      },
      {
        label: 'Gunakan saja tanpa mencantumkan sumber karena gimnya hanya untuk dipamerkan',
        isEthical: false,
        explanation: 'Menggandakan dan memakai karya tanpa izin tetap tidak menghargai hak cipta penciptanya.',
      },
    ],
  },
  {
    id: 'haki-3',
    title: 'Kasus Dampak Lintas Geografis & Regulasi Informasi TI',
    scenario:
      'Sebuah portal informasi global menyebarkan perangkat perusak dan hoaks lintas negara yang mengancam stabilitas keamanan informasi publik.',
    options: [
      {
        label: 'Terapkan regulasi/penyensoran informasi yang terukur serta pengamanan TI untuk melindungi stabilitas keamanan negara dan pengguna',
        isEthical: true,
        explanation:
          'Tepat! Dalam modul dampak TI, penyebaran informasi lintas geografis menuntut kewaspadaan keamanan negara serta penyensoran/regulasi yang bertanggung jawab.',
      },
      {
        label: 'Hentikan seluruh pengajaran komputer di sekolah agar masyarakat tidak mengakses informasi',
        isEthical: false,
        explanation: 'Menutup akses pendidikan TI menghilangkan manfaat besar teknologi dalam memperkaya informasi.',
      },
    ],
  },
  {
    id: 'haki-4',
    title: 'Kasus Perlindungan Karya Studio Sendiri',
    scenario:
      'Tim pelajar baru saja menyelesaikan gim edukasi orisinal lengkap dengan kode sumber, cerita, dan ilustrasi buatan sendiri.',
    options: [
      {
        label: 'Daftarkan hak cipta/HAKI, cantumkan lisensi penggunaan yang jelas, dan arsipkan bukti orisinalitas karya',
        isEthical: true,
        explanation:
          'Sempurna! HAKI melindungi karya orisinal kita sekaligus menumbuhkan budaya profesionalisme di industri PLG.',
      },
      {
        label: 'Bagikan file sumber tanpa catatan kepemilikan agar siapa pun bebas mengakuinya sebagai miliknya',
        isEthical: false,
        explanation: 'Karya orisinal perlu dilindungi hak ciptanya agar tidak disalahgunakan pihak tak bertanggung jawab.',
      },
    ],
  },
];
