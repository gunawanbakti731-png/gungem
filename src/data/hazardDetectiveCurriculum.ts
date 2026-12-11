import { StageMeta } from '../types/game';

export const HAZARD_HERO_IMAGE = '/src/assets/images/hazard_detective_hero_1796922997458.jpg';
export const HAZARD_MATERI_IMAGE = '/src/assets/images/materi_bahaya_k3lh_1796922998993.jpg';

export interface PatrolSpot {
  id: string;
  areaLabel: string;
  hazardTitle: string;
  situationContext: 'Normal' | 'Sibuk';
  clue: string;
  correctAction: string;
  candidateActions: string[];
  explanation: string;
}

export interface UnsafeClassificationItem {
  id: string;
  scenario: string;
  correctCategory: 'TINDAKAN' | 'LINGKUNGAN';
  detailLabel: string;
  explanation: string;
}

export interface SpecialGeneralCase {
  id: string;
  caseText: string;
  correctKind: 'KHUSUS' | 'UMUM';
  impactFocus: string;
  explanation: string;
}

export interface AccidentClassMatch {
  id: string;
  incidentCase: string;
  dimension: 'KECELAKAAN' | 'PENYEBAB' | 'SIFAT_LUKA';
  correctLabel: string;
  options: string[];
  explanation: string;
}

export interface WarningSignTask {
  id: string;
  situation: string;
  signForm: 'GAMBAR' | 'LAMPU_WARNA' | 'KATA_KATA';
  correctSign: string;
  options: string[];
  explanation: string;
}

export interface EmergencyAlarmTask {
  id: string;
  emergencyEvent: string;
  triggerMode: string;
  correctAlarm: string;
  options: string[];
  explanation: string;
}

export interface HazardEvalCase {
  id: string;
  scenario: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const HAZARD_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Patroli Area & Deteksi Risiko',
    location: 'Koridor Sekolah, Bengkel & Lab Komputer',
    summary:
      'Temukan potensi bahaya di situasi normal maupun sibuk (cairan tumpah, benda jatuh, barang pecah, listrik & radiasi komputer), lalu bedakan Tindakan Tidak Aman dari Kondisi Lingkungan Tidak Aman.',
    xpReward: 150,
    badgeTitle: 'Detektif Risiko',
    badgeSubtitle: 'Mengidentifikasi Risiko Area & Memilah Tindakan vs Lingkungan Tidak Aman',
    studyVisual: {
      imageUrl: HAZARD_HERO_IMAGE,
      alt: 'Petugas keselamatan memeriksa rambu pintu darurat, lantai basah, panel listrik, dan bengkel praktik',
      caption: 'Bahaya dapat muncul di situasi normal maupun sibuk sehingga perlu deteksi dini di setiap area.',
    },
    diagramKey: 'HAZARD_UNSAFE_ACT_COND',
    studyNotes: [
      {
        heading: 'Kemunculan Bahaya & Risiko Praktik Komputer',
        points: [
          'Bahaya dapat muncul baik pada situasi kerja normal maupun sibuk, seperti cairan pembersih tumpah, benda jatuh, dan barang pecah.',
          'Saat praktik komputer, dua bahaya utama yang wajib diwaspadai adalah risiko tersengat aliran listrik serta paparan radiasi komputer.',
        ],
      },
      {
        heading: 'Tindakan Tidak Aman vs Kondisi Lingkungan Tidak Aman',
        points: [
          'Tindakan tidak aman (dari diri sendiri atau orang lain): bekerja terburu-buru/tergesa-gesa, tidak menggunakan alat pelindung diri (APD) yang disediakan, sengaja melanggar peraturan keselamatan, serta bekerja sambil bercanda/bergurau.',
          'Kondisi/lingkungan kerja tidak aman: mesin rusak tanpa pengaman, konstruksi kurang aman, bising/suara keras, alat kerja rusak, lingkungan becek/licin, ventilasi/pertukaran udara buruk, suhu tempat kerja ekstrem, dan tata ruang/kebersihan yang tidak terjaga.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Laboratorium Klasifikasi Bahaya',
    location: 'Ruang Analisis Kecelakaan & Kerugian Kerja',
    summary:
      'Pilah Bahaya Khusus (kerugian materil sarana/prasarana) vs Bahaya Umum (kerugian non-materil proses kerja), serta cocokkan klasifikasi menurut kecelakaan, penyebab, dan sifat luka/kelainan.',
    xpReward: 160,
    badgeTitle: 'Analis Klasifikasi',
    badgeSubtitle: 'Menguasai Bahaya Khusus vs Umum serta Klasifikasi Kecelakaan, Penyebab, & Luka',
    studyVisual: {
      imageUrl: HAZARD_MATERI_IMAGE,
      alt: 'Infografis simbol keselamatan kerja, helm dan sarung tangan APD, rambu lantai basah, dan alarm darurat',
      caption: 'Klasifikasi bahaya membedakan kerugian materil sarana, non-materil proses kerja, penyebab, hingga sifat luka.',
    },
    diagramKey: 'HAZARD_SPECIAL_GENERAL',
    studyNotes: [
      {
        heading: 'Bahaya Khusus vs Bahaya Umum',
        points: [
          'Bahaya Khusus berkaitan dengan kerugian materil pada sarana dan prasarana kerja (misalnya tidak tersedianya peralatan keamanan atau perlindungan kerja).',
          'Bahaya Umum berkaitan dengan kerugian non-materil dalam proses kerja (misalnya pekerja kurang istirahat saat bekerja atau prosedur kerja tidak diterapkan dengan baik).',
        ],
      },
      {
        heading: 'Klasifikasi Jenis Bahaya / Akibat Kerja',
        points: [
          'Menurut kecelakaan: terjatuh, tertimpa benda jatuh, terjepit benda, tertumbuk/terkena benda, dan pengaruh suhu tinggi.',
          'Menurut penyebab: mesin, alat angkut, atau peralatan lainnya.',
          'Menurut sifat luka/kelainan: patah tulang, keseleo, luka bakar, dan amputasi.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Pusat Rambu & Alarm Keselamatan',
    location: 'Panel Rambu Peringatan & Sirine Darurat',
    summary:
      'Pasang Tanda Peringatan Bahaya sebelum bahaya terjadi (bentuk gambar, lampu warna, dan kata-kata) serta aktifkan Tanda Bahaya darurat (alarm kebakaran/gas/pencurian & sirine ambulans).',
    xpReward: 160,
    badgeTitle: 'Penjaga Rambu & Alarm',
    badgeSubtitle: 'Tepat Memasang Tanda Peringatan Gambar, Warna, Kata-Kata & Alarm Darurat',
    studyVisual: {
      imageUrl: HAZARD_MATERI_IMAGE,
      alt: 'Simbol larangan handphone, lampu lalu lintas merah kuning hijau, papan peringatan, dan alarm manual',
      caption: 'Tanda peringatan mencegah bahaya sebelum terjadi; alarm dan sirine aktif saat kondisi darurat.',
    },
    diagramKey: 'HAZARD_SIGNS_ALARMS',
    studyNotes: [
      {
        heading: 'Tanda Peringatan Bahaya (Sebelum Bahaya Terjadi)',
        points: [
          'Bentuk Gambar: contohnya tanda dilarang mengaktifkan handphone di area sensitif.',
          'Bentuk Lampu Warna: contohnya lampu rambu lalu lintas merah, kuning, hijau atau lampu sirine yang berkelip.',
          'Bentuk Kata-kata: contohnya papan bertuliskan "PINTU DARURAT", "RAWAN KECELAKAAN", dan "JALAN PELAN-PELAN, BANYAK ANAK-ANAK".',
        ],
      },
      {
        heading: 'Tanda Bahaya (Peringatan Awal / Situasi Darurat)',
        points: [
          'Tanda bahaya berbunyi atau menyala secara otomatis maupun manual saat terjadi kondisi darurat.',
          'Contoh tanda bahaya: alarm kebocoran gas, alarm kebakaran, alarm pencurian, serta sirine ambulans.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Inspeksi Akhir & Evaluasi K3LH',
    location: 'Ruang Audit Keselamatan Kerja Terpadu',
    summary:
      'Uji ketajaman Detektif Risiko melalui studi kasus terpadu menganalisis kondisi berpotensi bahaya, mengklasifikasikan dampaknya, dan memilih tanda peringatan atau alarm darurat yang paling tepat.',
    xpReward: 190,
    badgeTitle: 'Komandan Detektif Risiko',
    badgeSubtitle: 'Menuntaskan Audit Kondisi Bahaya & Penentuan Rambu K3LH Secara Paripurna',
    studyVisual: {
      imageUrl: HAZARD_HERO_IMAGE,
      alt: 'Audit akhir kesiapan keselamatan di laboratorium komputer dan bengkel praktik',
      caption: 'Audit akhir menyatukan deteksi bahaya, klasifikasi K3LH, dan pemasangan rambu keselamatan.',
    },
    diagramKey: 'HAZARD_EVAL_MATRIX',
    studyNotes: [
      {
        heading: 'Langkah Audit Keselamatan Kerja K3LH',
        points: [
          '1. Kenali sumber bahaya di situasi normal/sibuk dan bedakan apakah berasal dari tindakan tidak aman atau lingkungan kerja tidak aman.',
          '2. Tentukan apakah risiko termasuk Bahaya Khusus (sarana/materil) atau Bahaya Umum (proses kerja/non-materil), serta antisipasi jenis kecelakaan dan lukanya.',
          '3. Terapkan tanda peringatan bahaya (gambar, lampu warna, kata-kata) sebelum insiden terjadi dan siapkan alarm/sirine darurat bila keadaan genting.',
        ],
      },
    ],
  },
];

export const HAZARD_PATROL_SPOTS: PatrolSpot[] = [
  {
    id: 'spot-spill',
    areaLabel: 'Koridor Depan Ruang Praktik',
    hazardTitle: 'Cairan Pembersih Tumpah di Lantai',
    situationContext: 'Normal',
    clue: 'Meski suasana lorong sedang normal dan tenang, ember pembersih tersenggol sehingga lantai menjadi basah dan licin.',
    correctAction: 'Pasang penanda lantai licin, bersihkan tumpahan cairan pembersih segera, & amankan area',
    candidateActions: [
      'Pasang penanda lantai licin, bersihkan tumpahan cairan pembersih segera, & amankan area',
      'Biarkan mengering sendiri karena koridor terlihat sepi pada jam normal',
      'Berlari melompati genangan cairan pembersih agar cepat sampai ruang kerja',
    ],
    explanation:
      'Tepat! Bahaya seperti cairan pembersih tumpah bisa muncul pada situasi normal maupun sibuk dan harus segera diamankan agar tidak menyebabkan terpeleset/terjatuh.',
  },
  {
    id: 'spot-glass',
    areaLabel: 'Meja Kerja Bengkel & Rak Peralatan',
    hazardTitle: 'Benda Jatuh & Barang Pecah',
    situationContext: 'Sibuk',
    clue: 'Saat aktivitas sibuk memindahkan perlengkapan, wadah kaca terjatuh dari tepi rak dan menyisakan pecahan tajam serta baut berserakan.',
    correctAction: 'Hentikan lalu-lalang sejenak, pakai sarung tangan APD, bersihkan pecahan & rapikan rak',
    candidateActions: [
      'Hentikan lalu-lalang sejenak, pakai sarung tangan APD, bersihkan pecahan & rapikan rak',
      'Memungut pecahan kaca dengan tangan kosong sambil bercanda dengan teman',
      'Menyapu pecahan ke bawah meja kerja agar tidak terlihat pengawas',
    ],
    explanation:
      'Benar! Benda jatuh dan barang pecah adalah bahaya nyata di area kerja; pembersihan wajib memakai APD yang sesuai dan tidak sambil bergurau.',
  },
  {
    id: 'spot-pc-lab',
    areaLabel: 'Stasiun Kerja Praktik Komputer',
    hazardTitle: 'Kabel Terkelupas & Duduk Lama di Depan Monitor',
    situationContext: 'Sibuk',
    clue: 'Praktikan sedang sibuk menyelesaikan tugas pemrograman di dekat kabel power yang terkelupas dan layar monitor menyala terang tanpa jeda.',
    correctAction: 'Putus/perbaiki sumber arus listrik tidak aman untuk cegah sengatan & atur jarak/jeda radiasi monitor',
    candidateActions: [
      'Putus/perbaiki sumber arus listrik tidak aman untuk cegah sengatan & atur jarak/jeda radiasi monitor',
      'Tetap mengetik cepat karena tugas hampir selesai meski kabel mengeluarkan percikan',
      'Memegang kabel terkelupas dengan tangan basah untuk menggesernya ke bawah CPU',
    ],
    explanation:
      'Sempurna! Bahaya khas saat praktik komputer meliputi risiko tersengat aliran listrik dan paparan radiasi monitor komputer.',
  },
];

export const HAZARD_UNSAFE_ITEMS: UnsafeClassificationItem[] = [
  {
    id: 'unsafe-rush',
    scenario: 'Praktikan bekerja terburu-buru (tergesa-gesa) mengejar batas waktu hingga mengabaikan urutan kerja aman.',
    correctCategory: 'TINDAKAN',
    detailLabel: 'Tindakan Tidak Aman',
    explanation:
      'Benar! Bekerja terburu-buru/tergesa-gesa berasal dari perilaku individu sehingga termasuk Tindakan Tidak Aman.',
  },
  {
    id: 'unsafe-no-apd',
    scenario: 'Teknisi tidak mengenakan Alat Pelindung Diri (APD) seperti sarung tangan atau kacamata pelindung yang sudah disediakan.',
    correctCategory: 'TINDAKAN',
    detailLabel: 'Tindakan Tidak Aman',
    explanation:
      'Tepat! Mengabaikan atau tidak memakai APD yang sudah disediakan adalah Tindakan Tidak Aman dari pekerja.',
  },
  {
    id: 'unsafe-joke',
    scenario: 'Dua siswa mengoperasikan peralatan bengkel dan kelistrikan sambil bercanda / bergurau serta sengaja melanggar peraturan keselamatan.',
    correctCategory: 'TINDAKAN',
    detailLabel: 'Tindakan Tidak Aman',
    explanation:
      'Benar! Bekerja sambil bercanda/bergurau dan sengaja melanggar peraturan keselamatan tergolong Tindakan Tidak Aman.',
  },
  {
    id: 'cond-machine',
    scenario: 'Mesin pemotong bekerja dalam keadaan rusak tanpa pengaman, alat kerja aus, dan mengeluarkan suara bising keras.',
    correctCategory: 'LINGKUNGAN',
    detailLabel: 'Kondisi / Lingkungan Tidak Aman',
    explanation:
      'Tepat! Mesin rusak tanpa pengaman, alat kerja rusak, dan kebisingan suara keras adalah Kondisi/Lingkungan Kerja Tidak Aman.',
  },
  {
    id: 'cond-room',
    scenario: 'Ruang kerja bersuhu pengap karena ventilasi/pertukaran udara buruk, lantai becek licin, dan tata ruang berantakan.',
    correctCategory: 'LINGKUNGAN',
    detailLabel: 'Kondisi / Lingkungan Tidak Aman',
    explanation:
      'Benar! Lantai becek/licin, ventilasi buruk, suhu tempat kerja, dan tata ruang/kebersihan tidak terjaga merupakan Kondisi/Lingkungan Tidak Aman.',
  },
];

export const HAZARD_SPECIAL_GENERAL_CASES: SpecialGeneralCase[] = [
  {
    id: 'sg-1',
    caseText: 'Laboratorium tidak menyediakan peralatan keamanan dan perlindungan kerja (seperti APAR, sarung tangan isolasi, atau pelindung mesin), sehingga merusak sarana dan prasarana.',
    correctKind: 'KHUSUS',
    impactFocus: 'Kerugian Materil (Sarana & Prasarana)',
    explanation:
      'Benar! Bahaya Khusus berkaitan dengan kerugian materil pada sarana dan prasarana kerja, contohnya tidak tersedianya peralatan keamanan/perlindungan.',
  },
  {
    id: 'sg-2',
    caseText: 'Tim pengembang bekerja lembur tanpa istirahat yang cukup sehingga fokus turun dan terjadi kesalahan dalam proses kerja.',
    correctKind: 'UMUM',
    impactFocus: 'Kerugian Non-Materil (Proses Kerja)',
    explanation:
      'Tepat! Bahaya Umum berkaitan dengan kerugian non-materil dalam proses kerja, seperti pekerja kurang istirahat saat bekerja.',
  },
  {
    id: 'sg-3',
    caseText: 'Prosedur kerja baku K3LH di ruang praktik tidak diterapkan dengan baik oleh regu piket sehingga alur aktivitas terganggu.',
    correctKind: 'UMUM',
    impactFocus: 'Kerugian Non-Materil (Proses Kerja)',
    explanation:
      'Benar! Prosedur kerja yang tidak diterapkan dengan baik berdampak non-materil pada kelancaran proses kerja sehingga masuk kategori Bahaya Umum.',
  },
  {
    id: 'sg-4',
    caseText: 'Ketiadaan penutup pelindung panel daya dan alat pemadam menyebabkan kerusakan fisik unit peralatan laboratorium.',
    correctKind: 'KHUSUS',
    impactFocus: 'Kerugian Materil (Sarana & Prasarana)',
    explanation:
      'Tepat! Ketiadaan perlengkapan proteksi yang menimbulkan kerugian materil pada sarana dan prasarana termasuk Bahaya Khusus.',
  },
];

export const HAZARD_ACCIDENT_MATCHES: AccidentClassMatch[] = [
  {
    id: 'acc-1',
    incidentCase: 'Teknisi tersandung kabel di lantai licin hingga terpeleset dari pijakan tangga kerja.',
    dimension: 'KECELAKAAN',
    correctLabel: 'Terjatuh (Klasifikasi Menurut Kecelakaan)',
    options: [
      'Terjatuh (Klasifikasi Menurut Kecelakaan)',
      'Patah tulang (Klasifikasi Menurut Sifat Luka)',
      'Alat angkut (Klasifikasi Menurut Penyebab)',
    ],
    explanation:
      'Benar! Terjatuh, tertimpa benda jatuh, terjepit benda, tertumbuk/terkena benda, dan pengaruh suhu tinggi adalah klasifikasi bahaya menurut kecelakaannya.',
  },
  {
    id: 'acc-2',
    incidentCase: 'Jari operator mengalami cedera karena komponen roda gigi mesin press bergerak tanpa pelindung.',
    dimension: 'PENYEBAB',
    correctLabel: 'Mesin (Klasifikasi Menurut Penyebab)',
    options: [
      'Mesin (Klasifikasi Menurut Penyebab)',
      'Terjepit benda (Klasifikasi Menurut Sifat Luka)',
      'Suhu tinggi (Klasifikasi Menurut Penyebab)',
    ],
    explanation:
      'Tepat! Klasifikasi bahaya menurut penyebabnya terbagi menjadi mesin, alat angkut, atau peralatan lainnya.',
  },
  {
    id: 'acc-3',
    incidentCase: 'Akibat menyentuh elemen pemanas solder bersuhu tinggi tanpa alas pelindung, kulit tangan melepuh.',
    dimension: 'SIFAT_LUKA',
    correctLabel: 'Luka bakar (Klasifikasi Menurut Sifat Luka/Kelainan)',
    options: [
      'Luka bakar (Klasifikasi Menurut Sifat Luka/Kelainan)',
      'Peralatan lainnya (Klasifikasi Menurut Sifat Luka)',
      'Tertumbuk benda (Klasifikasi Menurut Sifat Luka)',
    ],
    explanation:
      'Benar! Klasifikasi menurut sifat luka atau kelainan meliputi patah tulang, keseleo, luka bakar, dan amputasi.',
  },
  {
    id: 'acc-4',
    incidentCase: 'Pekerja mengalami pergeseran sendi pergelangan kaki setelah mengangkat beban miring dengan posisi salah.',
    dimension: 'SIFAT_LUKA',
    correctLabel: 'Keseleo (Klasifikasi Menurut Sifat Luka/Kelainan)',
    options: [
      'Keseleo (Klasifikasi Menurut Sifat Luka/Kelainan)',
      'Alat angkut (Klasifikasi Menurut Sifat Luka)',
      'Pengaruh suhu tinggi (Klasifikasi Menurut Kecelakaan)',
    ],
    explanation:
      'Tepat! Keseleo bersama patah tulang, luka bakar, dan amputasi merupakan pengelompokan akibat kerja menurut sifat luka atau kelainan.',
  },
];

export const HAZARD_WARNING_SIGNS: WarningSignTask[] = [
  {
    id: 'sign-phone',
    situation: 'Area pengisian bahan bakar bengkel dan ruang peralatan elektronik sensitif membutuhkan peringatan visual agar tidak ada sinyal ponsel aktif.',
    signForm: 'GAMBAR',
    correctSign: 'Gambar: Tanda Dilarang Mengaktifkan Handphone',
    options: [
      'Gambar: Tanda Dilarang Mengaktifkan Handphone',
      'Kata-kata: "PINTU DARURAT"',
      'Lampu Warna: Rambu Lalu Lintas Hijau',
    ],
    explanation:
      'Benar! Tanda peringatan bahaya dalam bentuk gambar contohnya adalah ikon/tanda dilarang mengaktifkan handphone.',
  },
  {
    id: 'sign-traffic',
    situation: 'Persimpangan jalur kendaraan angkut di area kawasan industri memerlukan sinyal visual berkode warna untuk mengatur berhenti, hati-hati, dan jalan.',
    signForm: 'LAMPU_WARNA',
    correctSign: 'Lampu Warna: Rambu Merah, Kuning, Hijau / Lampu Sirine Berkelip',
    options: [
      'Lampu Warna: Rambu Merah, Kuning, Hijau / Lampu Sirine Berkelip',
      'Gambar: Tanda Dilarang Mengaktifkan Handphone',
      'Kata-kata: "JALAN PELAN-PELAN, BANYAK ANAK-ANAK"',
    ],
    explanation:
      'Tepat! Tanda peringatan dalam bentuk lampu warna meliputi lampu rambu lalu lintas merah, kuning, hijau atau lampu sirine yang berkelip.',
  },
  {
    id: 'sign-school-road',
    situation: 'Jalan di depan gedung sekolah sering dilalui siswa saat jam pulang sehingga pengendara harus diimbau memperlambat laju kendaraan.',
    signForm: 'KATA_KATA',
    correctSign: 'Kata-kata: "JALAN PELAN-PELAN, BANYAK ANAK-ANAK"',
    options: [
      'Kata-kata: "JALAN PELAN-PELAN, BANYAK ANAK-ANAK"',
      'Kata-kata: "PINTU DARURAT"',
      'Gambar: Ikon Dilarang Mengaktifkan Handphone',
    ],
    explanation:
      'Benar! Papan bertuliskan "JALAN PELAN-PELAN, BANYAK ANAK-ANAK" adalah tanda peringatan bahaya berbentuk kata-kata sebelum kecelakaan terjadi.',
  },
  {
    id: 'sign-exit-danger',
    situation: 'Koridor jalur evakuasi laboratorium serta tikungan bengkel berisiko tinggi memerlukan penanda teks yang jelas sebelum insiden terjadi.',
    signForm: 'KATA_KATA',
    correctSign: 'Kata-kata: "PINTU DARURAT" & "RAWAN KECELAKAAN"',
    options: [
      'Kata-kata: "PINTU DARURAT" & "RAWAN KECELAKAAN"',
      'Lampu Sirine Ambulans Menyala di Atap',
      'Alarm Kebocoran Gas Berbunyi Otomatis',
    ],
    explanation:
      'Sempurna! "PINTU DARURAT" dan "RAWAN KECELAKAAN" adalah tanda peringatan bahaya berbentuk kata-kata yang dipasang sebelum bahaya terjadi.',
  },
];

export const HAZARD_EMERGENCY_ALARMS: EmergencyAlarmTask[] = [
  {
    id: 'alarm-gas',
    emergencyEvent: 'Sensor mendeteksi kebocoran pipa gas di ruang bengkel kimia/pendingin.',
    triggerMode: 'Bunyi/nyala otomatis lewat sensor gas atau tombol manual',
    correctAlarm: 'Alarm Kebocoran Gas',
    options: ['Alarm Kebocoran Gas', 'Alarm Pencurian', 'Sirine Ambulans'],
    explanation:
      'Benar! Alarm kebocoran gas adalah tanda bahaya darurat (otomatis/manual) untuk memperingatkan pekerja segera mengevakuasi diri dan menutup katup.',
  },
  {
    id: 'alarm-fire',
    emergencyEvent: 'Asap tebal dan percikan api muncul dari ruang panel listrik laboratorium.',
    triggerMode: 'Detektor asap otomatis atau tuas tarik manual di dinding',
    correctAlarm: 'Alarm Kebakaran',
    options: ['Alarm Kebakaran', 'Alarm Pencurian', 'Rambu Lalu Lintas Hijau'],
    explanation:
      'Tepat! Alarm kebakaran menyala/berbunyi otomatis atau manual sebagai tanda bahaya situasi darurat kebakaran.',
  },
  {
    id: 'alarm-theft-amb',
    emergencyEvent: 'Pintu gudang perangkat dibobol paksa pada malam hari, sementara di jalan raya petugas medis mengevakuasi korban kecelakaan kerja.',
    triggerMode: 'Alarm keamanan gedung & sirine kendaraan darurat',
    correctAlarm: 'Alarm Pencurian & Sirine Ambulans',
    options: [
      'Alarm Pencurian & Sirine Ambulans',
      'Papan Kata "JALAN PELAN-PELAN"',
      'Gambar Dilarang Mengaktifkan Handphone',
    ],
    explanation:
      'Benar! Selain alarm kebocoran gas dan kebakaran, alarm pencurian dan sirine ambulans termasuk tanda bahaya saat situasi darurat.',
  },
];

export const HAZARD_EVAL_CASES: HazardEvalCase[] = [
  {
    id: 'heval-1',
    scenario:
      'Di bengkel teknologi, seorang siswa bekerja tergesa-gesa tanpa memakai sarung tangan pelindung yang sudah disiapkan di dekat mesin pengupas kabel yang penutup pengamannya lepas, sementara lantai di sekitarnya basah oleh cairan pembersih.',
    question: 'Manakah analisis K3LH yang paling lengkap dan akurat atas kondisi tersebut?',
    options: [
      {
        label: 'Terdapat Tindakan Tidak Aman (tergesa-gesa & tanpa APD) sekaligus Kondisi Lingkungan Tidak Aman (mesin tanpa pengaman & lantai basah licin)',
        isCorrect: true,
        explanation:
          'Sempurna! Tergesa-gesa dan tidak memakai APD berasal dari tindakan pekerja, sedangkan mesin tanpa pengaman dan lantai basah adalah kondisi lingkungan kerja tidak aman.',
      },
      {
        label: 'Hanya tergolong Bahaya Umum karena siswa sudah memiliki pengalaman praktik sebelumnya',
        isCorrect: false,
        explanation:
          'Kurang tepat. Kombinasi perilaku tanpa APD/terburu-buru serta mesin tanpa pengaman & lantai basah mencakup tindakan tidak aman sekaligus kondisi lingkungan tidak aman.',
      },
    ],
  },
  {
    id: 'heval-2',
    scenario:
      'Manajemen sekolah menemukan bahwa di ruang server tidak tersedia alat pemadam dan pelindung arus listrik sama sekali, sementara di tim programmer jadwal lembur membuat staf kurang istirahat dan mengabaikan SOP.',
    question: 'Bagaimana pengelompokan dua temuan tersebut berdasarkan kategori bahaya kerja?',
    options: [
      {
        label: 'Ketiadaan alat keamanan sarana adalah Bahaya Khusus (materil), sedangkan kurang istirahat & abaikan SOP proses kerja adalah Bahaya Umum (non-materil)',
        isCorrect: true,
        explanation:
          'Benar! Bahaya Khusus terkait kerugian materil sarana/prasarana (alat keamanan tidak tersedia), sedangkan Bahaya Umum terkait kerugian non-materil proses kerja (kurang istirahat/prosedur).',
      },
      {
        label: 'Keduanya merupakan klasifikasi menurut sifat luka berupa patah tulang dan amputasi',
        isCorrect: false,
        explanation:
          'Keliru. Patah tulang, keseleo, luka bakar, dan amputasi adalah klasifikasi menurut sifat luka/kelainan, bukan pembeda Bahaya Khusus vs Bahaya Umum.',
      },
    ],
  },
  {
    id: 'heval-3',
    scenario:
      'Menjelang pembukaan pameran karya teknologi di aula sekolah yang berdekatan dengan jalan akses kendaraan, Anda diminta memasang tanda peringatan sebelum bahaya terjadi serta menyiapkan tanda bahaya darurat.',
    question: 'Pasangan mana yang paling tepat membedakan Tanda Peringatan Bahaya vs Tanda Bahaya Darurat?',
    options: [
      {
        label: 'Papan "RAWAN KECELAKAAN" / "PINTU DARURAT" / ikon larangan HP & lampu rambu adalah Tanda Peringatan; alarm kebakaran/gas & sirine ambulans adalah Tanda Bahaya darurat',
        isCorrect: true,
        explanation:
          'Tepat sekali! Tanda peringatan (gambar, lampu warna, kata-kata) dipasang sebelum bahaya terjadi, sedangkan alarm kebakaran/kebocoran gas/pencurian dan sirine ambulans aktif saat situasi darurat.',
      },
      {
        label: 'Sirine ambulans dipasang di depan pintu kelas untuk mencegah lantai basah, sedangkan papan "PINTU DARURAT" dibunyikan otomatis saat kebakaran',
        isCorrect: false,
        explanation:
          'Terbalik. Papan kata "PINTU DARURAT" adalah tanda peringatan statis sebelum bahaya terjadi, sedangkan alarm/sirine adalah tanda bahaya yang berbunyi atau menyala saat darurat.',
      },
    ],
  },
  {
    id: 'heval-4',
    scenario:
      'Sebuah laporan insiden mencatat: operator terkena serpihan panas dari mesin gerinda berpelindung rusak dan mengalami luka bakar pada lengan.',
    question: 'Bagaimana pemetaan 3 dimensi klasifikasi (Kecelakaan · Penyebab · Sifat Luka) laporan tersebut?',
    options: [
      {
        label: 'Kecelakaan: tertumbuk/terkena benda & suhu tinggi · Penyebab: mesin · Sifat luka: luka bakar',
        isCorrect: true,
        explanation:
          'Sempurna! Anda memetakan ketiga dimensi klasifikasi (kecelakaan, penyebab mesin, serta sifat luka berupa luka bakar) secara tepat.',
      },
      {
        label: 'Kecelakaan: amputasi · Penyebab: keseleo · Sifat luka: terjatuh',
        isCorrect: false,
        explanation:
          'Tertukar antar dimensi klasifikasi. Amputasi dan keseleo adalah sifat luka/kelainan, sedangkan terjatuh adalah jenis kecelakaan.',
      },
    ],
  },
];
