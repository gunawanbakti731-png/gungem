import { StageMeta } from '../types/game';

export const ERGONOMICS_HERO_IMAGE = '/src/assets/images/ergonomics_lab_hero_1796923957294.jpg';
export const ERGONOMICS_MATERI_IMAGE = '/src/assets/images/materi_ergonomi_lab_1796923957154.jpg';

export interface AccidentFactorItem {
  id: string;
  incidentTitle: string;
  detail: string;
  correctFactor: 'KECEROBOHAN' | 'KONDISI_ALAT_LINGKUNGAN';
  accidentType: string;
  explanation: string;
}

export interface AccidentLossQuiz {
  id: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface PostureCheckQuestion {
  id: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface DeviceCheckQuestion {
  id: string;
  device: 'Monitor' | 'Keyboard' | 'Mouse';
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface LabRoomInspectionItem {
  id: string;
  roomCandidate: string;
  observation: string;
  category: 'Pemilihan Ruang' | 'Persyaratan Teknis Ruang';
  correctVerdict: 'LAYAK' | 'TIDAK_LAYAK';
  explanation: string;
}

export interface ErgonomicsBossCase {
  id: string;
  scenario: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const ERGONOMICS_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Analisis Kecelakaan Kerja',
    location: 'Unit Investigasi Insiden & Prosedur K3LH',
    summary:
      'Bedakan kecelakaan akibat kecerobohan/kelalaian pekerja vs kondisi alat/tempat kerja tidak aman, kenali 10 jenis kecelakaan kerja, serta dampak kerugian material dan moril.',
    xpReward: 140,
    badgeTitle: 'Analis Pencegahan K3LH',
    badgeSubtitle: 'Menguasai Faktor Penyebab, Jenis Kecelakaan, & Dampak Material/Moril',
    studyVisual: {
      imageUrl: ERGONOMICS_MATERI_IMAGE,
      alt: 'Diagram keselamatan kerja, postur ergonomis, dan tata ruang laboratorium komputer aman',
      caption: 'Kecelakaan kerja dapat dicegah/diminimalisir dengan mengendalikan kelalaian manusia serta kondisi alat dan lingkungan kerja.',
    },
    diagramKey: 'ERGO_ACCIDENT_FACTORS',
    studyNotes: [
      {
        heading: 'Kecelakaan Kerja, Penyebab, & Jenis Kecelakaan',
        points: [
          'Kecelakaan kerja adalah kejadian tak terduga yang dapat dicegah/diminimalisir; menimbulkan kerugian material (kerusakan alat praktik) dan moril (cacat fisik hingga kematian).',
          'Dua faktor utama: (1) tindakan pekerja yang ceroboh (misalnya bercanda/berkelakar berlebihan, tidak mengikuti prosedur) dan (2) kondisi alat/tempat kerja yang rusak atau tidak aman (alat kerja rusak, lingkungan berbahaya, prosedur kerja salah).',
          'Jenis kecelakaan saat bekerja: sengatan arus listrik, tersambar petir, tertimpa benda jatuh, tertumbuk/terkena benda, terpeleset, terjatuh, terjepit benda kerja, gerakan melebihi kemampuan, pengaruh suhu tinggi, dan kontak bahan berbahaya.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Studio Postur Ergonomis (Duduk, Siku & Mata)',
    location: 'Stasiun Simulasi Postur Kerja Komputer',
    summary:
      'Atur postur tubuh di depan komputer: duduk rileks dengan punggung bawah tersandar & kaki menumpu rata, sudut siku >90°, jarak mata 45–60 cm, serta pencahayaan ruang yang tepat.',
    xpReward: 150,
    badgeTitle: 'Spesialis Postur Ergonomis',
    badgeSubtitle: 'Menguasai Standar Duduk, Siku >90°, Jarak Mata 45–60 cm & Pencahayaan',
    studyVisual: {
      imageUrl: ERGONOMICS_HERO_IMAGE,
      alt: 'Postur duduk ergonomis dengan punggung tersandar, kaki rata di lantai, siku lebih dari 90 derajat, dan jarak mata 45-60 cm',
      caption: 'Posisi duduk rileks dari kepala hingga kaki dengan jarak layar 45–60 cm dan siku >90° mencegah kelelahan otot & mata.',
    },
    diagramKey: 'ERGO_POSTURE_SITTING',
    studyNotes: [
      {
        heading: 'Pencahayaan, Posisi Duduk, Siku & Jarak Mata',
        points: [
          'Pencahayaan ruang komputer harus baik, tepat, dan sesuai kebutuhan agar praktik efektif.',
          'Duduk rileks dari kepala, bahu, pinggang, paha hingga kaki; paha horizontal, punggung bawah/pinggang tersandar (hindari duduk di ujung kursi; beri bantalan bila perlu), telapak kaki rata di lantai (pakai penyangga kaki bila kursi terlalu tinggi), serta ubah posisi duduk berkala.',
          'Jarak mata ke monitor idealnya 45–60 cm (tidak terlalu dekat/jauh agar mata tidak tegang), serta lengan di samping badan dengan siku membentuk sudut lebih besar dari 90 derajat.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Kalibrasi Perangkat (Monitor, Keyboard & Mouse)',
    location: 'Meja Kerja Kalibrasi Periferal Ergonomis',
    summary:
      'Kalibrasi tinggi tepi atas monitor (sejajar mata 5–6 cm), pasang filter anti-silau & bersihkan layar, luruskan pergelangan di keyboard, dan posisikan mouse dekat keyboard tanpa menumpu tepi meja.',
    xpReward: 160,
    badgeTitle: 'Kalibrator Perangkat Kerja',
    badgeSubtitle: 'Menguasai Ergonomi Monitor, Keyboard, & Mouse Bebas Cedera Pergelangan',
    studyVisual: {
      imageUrl: ERGONOMICS_MATERI_IMAGE,
      alt: 'Kalibrasi ketinggian monitor 5-6 cm, pergelangan tangan lurus pada keyboard, dan posisi mouse dekat keyboard',
      caption: 'Monitor sejajar 5–6 cm, keyboard searah monitor dengan pergelangan lurus, dan mouse dekat keyboard menjaga otot tetap rileks.',
    },
    diagramKey: 'ERGO_DEVICES_CALIBRATION',
    studyNotes: [
      {
        heading: 'Ergonomi Monitor, Keyboard, & Mouse',
        points: [
          'Monitor: kurangi pantulan cahaya/silau, gunakan filter monitor pengurang radiasi, sejajarkan mata dengan tepi atas monitor (5–6 cm; terlalu rendah memicu sakit leher & pundak), jarak 45–60 cm, dan jaga kebersihan layar agar tidak buram.',
          'Keyboard: posisikan searah monitor, jaga pergelangan tangan tetap lurus (tidak menekuk ke atas/bawah), serta tekan tombol secara halus agar jari dan tangan rileks.',
          'Mouse: pilih ukuran sesuai tangan, letakkan dekat keyboard agar lengan tidak teregang/tegang, pegang seringan mungkin dengan klik tegas, dan pergelangan tangan tidak bertumpu pada tepi depan meja saat menggeser mouse.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Inspeksi Ruang Lab Komputer',
    location: 'Zona Audit Tata Ruang & Lingkungan Laboratorium',
    summary:
      'Periksa kelayakan lokasi & persyaratan teknis lab komputer: jauhi bawah area berair, medan listrik/magnet, ruang kimia, serta jaga temperatur, kelembaban, dan kebersihan udara dari debu, getaran, dan gas.',
    xpReward: 160,
    badgeTitle: 'Inspektur Tata Ruang Lab',
    badgeSubtitle: 'Menguasai Standar Pemilihan Ruang & Persyaratan Teknis Laboratorium Komputer',
    studyVisual: {
      imageUrl: ERGONOMICS_HERO_IMAGE,
      alt: 'Laboratorium komputer bersih dengan suhu terkendali dan jauh dari sumber air, medan magnet, serta bahan kimia',
      caption: 'Pemilihan ruang & kendali temperatur, kelembaban, debu, getaran, serta zat kimia menjamin perangkat awet dan teknisi aman.',
    },
    diagramKey: 'ERGO_LAB_ROOM',
    studyNotes: [
      {
        heading: 'Pengaturan & Persyaratan Ruang Laboratorium Komputer',
        points: [
          'Pemilihan ruang: tidak berada langsung di bawah lantai yang banyak memakai air, tidak dekat pusat medan listrik atau medan magnet, serta dijauhkan dari ruang proses kimia.',
          'Persyaratan teknis ruang: temperatur dan kelembaban harus terjaga baik.',
          'Ruangan laboratorium komputer harus bebas dari debu, medan magnet, getaran, zat kimia, serta gas-gas tertentu.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sertifikasi Teknisi K3LH & Ergonomi',
    location: 'Dewan Uji Kompetensi Arsitek Lab Ergonomis',
    summary:
      'Uji evaluasi menyeluruh kasus pencegahan kecelakaan kerja, ergonomi postur duduk & perangkat komputer, serta tata ruang laboratorium komputer.',
    xpReward: 200,
    badgeTitle: 'Arsitek Lab Ergonomis',
    badgeSubtitle: 'Menuntaskan Seluruh Pos Pencegahan Kecelakaan Kerja & Ergonomi Lab',
    studyVisual: {
      imageUrl: ERGONOMICS_MATERI_IMAGE,
      alt: 'Rangkuman ergonomi kerja komputer, pencegahan kecelakaan kerja, dan standar ruang lab',
      caption: 'Kombinasi K3LH, ergonomi postur/perangkat, dan tata ruang lab melindungi manusia sekaligus perangkat keras.',
    },
    diagramKey: 'ERGO_FULL_AUDIT',
    studyNotes: [
      {
        heading: 'Evaluasi Terpadu K3LH & Ergonomi Lab',
        points: [
          'Cegah kecelakaan kerja dengan menertibkan perilaku kerja (hentikan bercanda berlebihan/abaikan prosedur) dan memperbaiki alat atau lingkungan kerja yang rusak.',
          'Terapkan ergonomi menyeluruh: duduk bersandar (kaki rata), siku >90°, jarak mata 45–60 cm, tepi atas monitor sejajar 5–6 cm, filter anti-silau, pergelangan lurus di keyboard/mouse.',
          'Pastikan lab berada di lokasi aman (bukan di bawah lantai basah, medan magnet/listrik kuat, atau dekat ruang kimia) dengan temperatur, kelembaban, dan kebersihan udara terjaga.',
        ],
      },
    ],
  },
];

export const ACCIDENT_FACTOR_ITEMS: AccidentFactorItem[] = [
  {
    id: 'af1',
    incidentTitle: 'Siswa bercanda dorong-dorongan di dekat rak server hingga salah satu terjatuh & mengenai kabel daya',
    detail: 'Perilaku berkelakar berlebihan dan tidak mengikuti prosedur tertib laboratorium.',
    correctFactor: 'KECEROBOHAN',
    accidentType: 'Terjatuh & risiko sengatan arus listrik',
    explanation:
      'Benar! Bercanda/berkelakar berlebihan dan mengabaikan prosedur termasuk faktor tindakan pekerja yang ceroboh.',
  },
  {
    id: 'af2',
    incidentTitle: 'Stopkontak dinding lab retak dengan kabel terkelupas tanpa penutup membuat teknisi tersengat listrik',
    detail: 'Alat kerja rusak dan kondisi lingkungan berisiko tinggi tidak segera diperbaiki.',
    correctFactor: 'KONDISI_ALAT_LINGKUNGAN',
    accidentType: 'Sengatan arus listrik',
    explanation:
      'Tepat! Alat kerja/instalasi rusak serta lingkungan berbahaya termasuk faktor kondisi alat dan tempat kerja yang tidak aman.',
  },
  {
    id: 'af3',
    incidentTitle: 'Lantai ruang server basah oleh rembesan AC tanpa rambu peringatan sehingga praktikan terpeleset',
    detail: 'Kondisi tempat kerja licin/berbahaya dan prosedur pemeriksaan ruangan tidak dijalankan benar.',
    correctFactor: 'KONDISI_ALAT_LINGKUNGAN',
    accidentType: 'Terpeleset / terjatuh',
    explanation:
      'Benar! Lantai basah berbahaya dan prosedur kerja salah masuk faktor kondisi alat/tempat kerja yang tidak aman.',
  },
  {
    id: 'af4',
    incidentTitle: 'Teknisi memaksa mengangkat UPS super berat sendirian tanpa troli hingga mengalami cedera punggung',
    detail: 'Gerakan melebihi kemampuan tubuh akibat melanggar prosedur angkat aman.',
    correctFactor: 'KECEROBOHAN',
    accidentType: 'Gerakan melebihi kemampuan',
    explanation:
      'Tepat! Mengabaikan prosedur angkat aman dan memaksakan gerakan melebihi kemampuan merupakan tindakan pekerja yang ceroboh.',
  },
];

export const ACCIDENT_LOSS_QUIZZES: AccidentLossQuiz[] = [
  {
    id: 'alq1',
    prompt:
      'Di bengkel perakitan komputer, sebuah rak komponen yang tidak terpasang kuat jatuh menimpa monitor praktik hingga pecah, sekaligus membuat tangan siswa terjepit benda kerja. Bagaimana pembagian jenis kerugiannya?',
    options: [
      {
        label:
          'Monitor pecah adalah kerugian material (kerusakan alat praktik), sedangkan cedera/cacat fisik hingga risiko nyawa adalah kerugian moril; keduanya berasal dari kecelakaan tertimpa benda jatuh & terjepit benda kerja',
        isCorrect: true,
        explanation:
          'Sempurna! Kecelakaan kerja menimbulkan kerugian material (seperti kerusakan alat praktik) maupun moril (cacat fisik hingga kematian), dan sebenarnya dapat dicegah atau diminimalisir.',
      },
      {
        label:
          'Monitor pecah adalah kerugian moril, sementara terjepit benda kerja bukan termasuk jenis kecelakaan kerja karena terjadi di dalam ruangan',
        isCorrect: false,
        explanation:
          'Keliru. Tertimpa benda jatuh dan terjepit benda kerja adalah jenis kecelakaan kerja; kerusakan alat termasuk kerugian material, sedangkan cacat fisik hingga nyawa adalah kerugian moril.',
      },
    ],
  },
  {
    id: 'alq2',
    prompt:
      'Manakah daftar yang seluruhnya merupakan jenis kecelakaan kerja yang dibahas dalam modul K3LH?',
    options: [
      {
        label:
          'Sengatan arus listrik, tersambar petir, tertimpa benda jatuh, tertumbuk benda, terpeleset, terjatuh, terjepit benda kerja, gerakan melebihi kemampuan, pengaruh suhu tinggi, & kontak bahan berbahaya',
        isCorrect: true,
        explanation:
          'Benar! Kesepuluh kejadian tersebut merupakan jenis-jenis kecelakaan saat bekerja yang harus diantisipasi melalui K3LH.',
      },
      {
        label:
          'Kehabisan kuota internet, lupa menyimpan file tugas, dan baterai mouse habis saat presentasi',
        isCorrect: false,
        explanation:
          'Salah. Itu gangguan teknis biasa, bukan daftar jenis kecelakaan kerja yang mengancam keselamatan fisik dan alat.',
      },
    ],
  },
];

export const POSTURE_CHECK_QUESTIONS: PostureCheckQuestion[] = [
  {
    id: 'pc1',
    prompt:
      'Jika kursi laboratorium terlalu tinggi sehingga telapak kaki tidak dapat menumpu rata di lantai, atau punggung bawah terasa kosong tidak tersandar, tindakan ergonomis apa yang tepat?',
    options: [
      {
        label:
          'Gunakan penyangga kaki agar telapak kaki menumpu rata, hindari duduk di ujung kursi dengan memberi bantalan pada punggung bawah/pinggang, serta ubah posisi duduk secara berkala',
        isCorrect: true,
        explanation:
          'Benar! Paha horizontal, punggung bawah tersandar (pakai bantalan bila perlu), kaki rata memakai penyangga kaki bila kursi tinggi, serta mengubah posisi secara berkala mencegah tubuh kaku.',
      },
      {
        label:
          'Duduk di ujung kursi sambil menggantungkan kedua kaki agar lebih cepat berdiri',
        isCorrect: false,
        explanation:
          'Keliru. Duduk di ujung kursi tanpa sandaran punggung dan membiarkan kaki menggantung membuat pinggang dan paha cepat tegang.',
      },
    ],
  },
  {
    id: 'pc2',
    prompt:
      'Bagaimana pengaturan pencahayaan ruangan, sudut siku lengan, dan jarak mata ke monitor yang ideal menurut standar ergonomi?',
    options: [
      {
        label:
          'Pencahayaan baik & sesuai kebutuhan, lengan di samping badan dengan sudut siku >90°, dan jarak mata ke monitor 45–60 cm',
        isCorrect: true,
        explanation:
          'Tepat! Pencahayaan yang tepat, sudut siku lebih besar dari 90 derajat, serta jarak mata 45–60 cm menjaga efektivitas kerja dan mencegah mata maupun lengan cepat lelah.',
      },
      {
        label:
          'Ruangan digelapkan total agar layar kontras, siku ditekuk sempit <60°, dan jarak mata 20 cm dari layar',
        isCorrect: false,
        explanation:
          'Salah. Layar terlalu dekat (<45 cm) dan ruangan terlalu gelap/silau membuat mata cepat tegang, sedangkan siku terlalu sempit memicu kelelahan lengan.',
      },
    ],
  },
];

export const DEVICE_CHECK_QUESTIONS: DeviceCheckQuestion[] = [
  {
    id: 'dc1',
    device: 'Monitor',
    prompt:
      'Seorang programmer sering mengeluh sakit leher dan pundak setelah 2 jam menulis kode, serta matanya silau karena pantulan jendela. Bagaimana perbaikan ergonomi monitor yang benar?',
    options: [
      {
        label:
          'Sejajarkan mata dengan tepi atas monitor (sekitar 5–6 cm; tidak terlalu rendah), pasang filter monitor anti-radiasi, atur jarak 45–60 cm, kurangi pantulan cahaya, dan jaga layar tetap bersih tidak buram',
        isCorrect: true,
        explanation:
          'Benar! Posisi monitor terlalu rendah memang memicu sakit leher & pundak; tepi atas harus sejajar 5–6 cm dengan mata, berjarak 45–60 cm, bersih, serta bebas silau dengan filter monitor.',
      },
      {
        label:
          'Turunkan monitor serendah mungkin hingga ke permukaan meja dan arahkan langsung menghadap jendela terang',
        isCorrect: false,
        explanation:
          'Keliru. Monitor terlalu rendah memicu sakit leher dan pundak, sedangkan pantulan cahaya langsung menyilaukan mata.',
      },
    ],
  },
  {
    id: 'dc2',
    device: 'Keyboard',
    prompt: 'Bagaimana posisi keyboard dan teknik penekanan tombol yang ergonomis saat praktik ngoding?',
    options: [
      {
        label:
          'Letakkan keyboard searah monitor, jaga pergelangan tangan tetap lurus (tidak menekuk ke atas/bawah), dan tekan tombol secara halus agar jari & tangan rileks',
        isCorrect: true,
        explanation:
          'Tepat! Pergelangan tangan yang lurus searah monitor dan tekanan jari yang halus mencegah cedera pergelangan serta ketegangan jari.',
      },
      {
        label:
          'Miringkan keyboard jauh ke samping kanan sambil menekuk pergelangan tangan ke atas dan memukul tombol sekuat tenaga',
        isCorrect: false,
        explanation:
          'Salah. Pergelangan menekuk ke atas/bawah dan penekanan tombol terlalu keras cepat menyebabkan nyeri pergelangan dan jari.',
      },
    ],
  },
  {
    id: 'dc3',
    device: 'Mouse',
    prompt: 'Apa aturan ergonomi penggunaan mouse yang benar agar otot lengan dan pergelangan tangan tidak tegang?',
    options: [
      {
        label:
          'Pilih ukuran mouse sesuai tangan, letakkan dekat keyboard agar lengan tidak teregang, pegang seringan mungkin dengan klik tegas, dan jangan menumpukan pergelangan pada tepi depan meja saat menggeser mouse',
        isCorrect: true,
        explanation:
          'Sempurna! Mouse yang jauh dari keyboard memaksa seluruh lengan teregang sehingga otot tegang; menumpukan pergelangan di tepi meja juga menghambat aliran dan menekan pergelangan.',
      },
      {
        label:
          'Letakkan mouse sejauh mungkin di pojok kanan meja sambil menekan pergelangan tangan kuat-kuat pada sudut tepi meja',
        isCorrect: false,
        explanation:
          'Keliru. Mengulurkan lengan terlalu jauh menegangkan otot bahu/lengan dan menumpukan pergelangan di tepi meja berisiko menimbulkan cedera tekan.',
      },
    ],
  },
];

export const LAB_ROOM_INSPECTIONS: LabRoomInspectionItem[] = [
  {
    id: 'lr1',
    roomCandidate: 'Ruang Lantai 1 — Tepat di Bawah Kamar Mandi & Tangki Pencucian Lantai 2',
    observation: 'Berada langsung di bawah lantai yang banyak memakai air.',
    category: 'Pemilihan Ruang',
    correctVerdict: 'TIDAK_LAYAK',
    explanation:
      'Tepat ditolak! Ruang lab komputer tidak boleh berada langsung di bawah lantai yang banyak memakai air karena rawan kebocoran/kelembaban yang merusak perangkat & memicu sengatan listrik.',
  },
  {
    id: 'lr2',
    roomCandidate: 'Ruang Sayap Timur — Bersebelahan Langsung dengan Gardu Trafo Medan Listrik Besar',
    observation: 'Dekat pusat medan listrik/magnet kuat dan menimbulkan getaran mekanis.',
    category: 'Pemilihan Ruang',
    correctVerdict: 'TIDAK_LAYAK',
    explanation:
      'Tepat ditolak! Lab komputer harus dijauhkan dari pusat medan listrik maupun medan magnet kuat serta harus bebas dari getaran.',
  },
  {
    id: 'lr3',
    roomCandidate: 'Ruang Sayap Barat — Dekat Lab Praktik Proses Kimia & Gudang Gas Pelarut',
    observation: 'Berdekatan dengan ruang proses kimia yang mengeluarkan uap zat kimia & gas tertentu.',
    category: 'Pemilihan Ruang',
    correctVerdict: 'TIDAK_LAYAK',
    explanation:
      'Tepat ditolak! Lab komputer harus dijauhkan dari ruang proses kimia serta wajib bebas dari zat kimia dan gas-gas tertentu yang korosif dan berbahaya.',
  },
  {
    id: 'lr4',
    roomCandidate: 'Ruang Lantai 2 — Ber-AC Terkontrol, Higrometri Stabil, & Terisolasi dari Area Basah/Kimia',
    observation:
      'Temperatur & kelembaban terjaga baik, bebas debu, medan magnet, getaran, zat kimia, serta gas tertentu.',
    category: 'Persyaratan Teknis Ruang',
    correctVerdict: 'LAYAK',
    explanation:
      'Benar! Ruangan memenuhi seluruh syarat pemilihan ruang dan persyaratan teknis lab komputer (suhu & kelembaban terjaga serta bebas debu, medan magnet, getaran, zat kimia, dan gas).',
  },
];

export const ERGONOMICS_BOSS_CASES: ErgonomicsBossCase[] = [
  {
    id: 'eb1',
    scenario:
      'Seorang siswa bermain lempar penghapus saat praktik instalasi perangkat di lab komputer hingga menyenggol kabel daya rusak yang terbuka. Monitor terjatuh retak dan siswa tersengat arus listrik ringan.',
    question: 'Analisis penyebab, jenis kecelakaan, dan kerugian yang tepat atas insiden tersebut adalah...',
    options: [
      {
        label:
          'Gabungan faktor pekerja ceroboh (bercanda berlebihan) & kondisi alat tidak aman (kabel rusak); jenis kecelakaan sengatan arus listrik & tertimpa benda; menimbulkan kerugian material (monitor rusak) serta risiko kerugian moril (cedera/cacat)',
        isCorrect: true,
        explanation:
          'Sempurna! Kedua faktor utama kecelakaan kerja muncul bersama di kasus ini dan membuktikan mengapa K3LH harus menertibkan perilaku sekaligus kondisi peralatan.',
      },
      {
        label:
          'Hanya nasib buruk yang tidak dapat dicegah oleh prosedur K3LH ataupun pemeliharaan alat',
        isCorrect: false,
        explanation:
          'Salah. Kecelakaan kerja merupakan kejadian tak terduga yang justru DAPAT dicegah atau diminimalisir dengan K3LH.',
      },
    ],
  },
  {
    id: 'eb2',
    scenario:
      'Hasil audit postur meja kerja menunjukkan: jarak mata 30 cm, sudut siku 75°, tepi atas monitor berada 18 cm di bawah garis mata, dan telapak kaki menggantung.',
    question: 'Paket kalibrasi ergonomi manakah yang 100% akurat sesuai standar?',
    options: [
      {
        label:
          'Jauhkan jarak mata menjadi 45–60 cm, lebarkan sudut siku >90°, naikkan monitor hingga tepi atas sejajar sekitar 5–6 cm dari mata, pasang penyangga kaki agar telapak kaki rata, dan sandarkan pinggang/punggung bawah',
        isCorrect: true,
        explanation:
          'Tepat sekali! Semua parameter kritis (45–60 cm, siku >90°, tepi atas monitor 5–6 cm sejajar mata, kaki rata, pinggang tersandar) terpenuhi.',
      },
      {
        label:
          'Dekatkan monitor jadi 20 cm dan turunkan kursi agar leher menunduk lebih dalam ke layar',
        isCorrect: false,
        explanation:
          'Keliru. Jarak terlalu dekat merusak kenyamanan mata dan posisi monitor terlalu rendah memicu sakit leher serta pundak.',
      },
    ],
  },
  {
    id: 'eb3',
    scenario:
      'Pengembang perangkat lunak mengeluhkan pergelangan tangan pegal karena menekuk ke atas saat mengetik, dan bahu kanannya kaku karena mouse diletakkan jauh di sisi meja dengan pergelangan menekan tepi meja.',
    question: 'Solusi ergonomi keyboard dan mouse yang benar adalah...',
    options: [
      {
        label:
          'Posisikan keyboard searah monitor dengan pergelangan tangan lurus & tekan tombol halus; dekatkan mouse berukuran pas ke samping keyboard, pegang ringan, dan hindari menumpu pergelangan pada tepi depan meja',
        isCorrect: true,
        explanation:
          'Benar! Menjaga pergelangan lurus di keyboard, meletakkan mouse dekat keyboard, serta tidak bertumpu di tepi meja langsung menghilangkan ketegangan bahu dan pergelangan.',
      },
      {
        label:
          'Tekan pergelangan tangan lebih kuat ke tepi meja agar posisi mouse tidak bergeser-geser',
        isCorrect: false,
        explanation:
          'Salah. Pergelangan tangan justru dilarang bertumpu pada tepi depan meja saat menggeser mouse.',
      },
    ],
  },
  {
    id: 'eb4',
    scenario:
      'Sekolah hendak memindahkan lab RPL/PPLG ke ruang baru. Kandidat ruang A tepat di bawah toilet lantai atas; ruang B dekat bengkel las/medan listrik besar; ruang C tenang, bersuhu & lembab terkendali, bebas debu, getaran, medan magnet, zat kimia, dan gas.',
    question: 'Manakah keputusan arsitek lab yang memenuhi seluruh syarat lokasi & teknis ruang?',
    options: [
      {
        label:
          'Pilih Ruang C karena terhindar dari lantai atas berair, medan listrik/magnet, serta proses kimia, sekaligus menjaga temperatur, kelembaban, dan bebas debu/getaran/zat kimia/gas',
        isCorrect: true,
        explanation:
          'Sempurna! Ruang C memenuhi seluruh standar pemilihan ruang maupun persyaratan teknis ruang laboratorium komputer.',
      },
      {
        label:
          'Pilih Ruang A agar dekat sumber air bila sewaktu-waktu lantai ingin dipel, atau Ruang B agar dekat trafo utama',
        isCorrect: false,
        explanation:
          'Keliru. Lab komputer dilarang berada di bawah lantai yang banyak memakai air maupun dekat pusat medan listrik/magnet atau ruang proses kimia.',
      },
    ],
  },
];
