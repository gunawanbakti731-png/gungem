import { StageMeta } from '../types/game';

export const UI_STUDIO_HERO_IMAGE = '/src/assets/images/ui_studio_hero_1796928196801.jpg';
export const UI_STUDIO_MATERI_IMAGE = '/src/assets/images/materi_ui_arsitektur_1796928197719.jpg';

export interface UiUsabilityMeters {
  uxScore: number;
  usabilityScore: number;
}

export type UiTypeId =
  | 'GUI'
  | 'CLI'
  | 'MENU_DRIVEN'
  | 'TOUCH'
  | 'VUI'
  | 'FORM_BASED'
  | 'NATURAL_LANGUAGE';

export interface UiTypeCardChallenge {
  id: string;
  scenario: string;
  exampleClue: string;
  correctType: UiTypeId;
  options: {
    typeId: UiTypeId;
    label: string;
    delta: UiUsabilityMeters;
    explanation: string;
  }[];
}

export interface MayhewPrincipleChallenge {
  id: string;
  principleNumber: string;
  situation: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: UiUsabilityMeters;
    explanation: string;
  }[];
}

export interface LayoutPrincipleChallenge {
  id: string;
  morenoAspect:
    | 'Ukuran & Adaptif'
    | 'Perjalanan Visual'
    | 'Tata Letak Asimetris'
    | 'Ruang Negatif'
    | 'Patahkan Pola'
    | 'Superposisi'
    | 'Sistem Grid';
  caseBrief: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: UiUsabilityMeters;
    explanation: string;
  }[];
}

export interface ColorSystemChallenge {
  id: string;
  mediumTag: string;
  scenario: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: UiUsabilityMeters;
    explanation: string;
  }[];
}

export interface TypographyChallenge {
  id: string;
  topicTag: string;
  scenario: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: UiUsabilityMeters;
    explanation: string;
  }[];
}

export interface UiBossCaseStudy {
  id: string;
  focusTag: string;
  deviceScope: string;
  caseBrief: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: UiUsabilityMeters;
    explanation: string;
  }[];
}

export const UI_STUDIO_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Galeri Jenis & Prinsip UI',
    location: 'Galeri Interaksi & Prinsip Mayhew (2008)',
    summary:
      'Identifikasi 7 jenis User Interface (GUI, CLI, Menu-Driven, Touch, VUI, Form-Based, Natural Language) serta terapkan 16 prinsip UI Deborah J. Mayhew (2008).',
    xpReward: 160,
    badgeTitle: 'Kurator Interaksi & Prinsip Mayhew',
    badgeSubtitle: 'Menguasai 7 jenis UI dan 16 prinsip perancangan antarmuka ramah pengguna',
    studyVisual: {
      imageUrl: UI_STUDIO_HERO_IMAGE,
      alt: 'Stasiun kerja arsitektur UI menampilkan wireframe desktop, mobile, dan panduan hierarki',
      caption:
        'User Interface (UI) adalah titik sentuh visual pertama yang menentukan kualitas User Experience (UX) sesuai profil pengguna.',
    },
    diagramKey: 'UI_PRINCIPLES_7TYPES',
    studyNotes: [
      {
        heading: 'Pengertian UI, Kaitan UX & 16 Prinsip Mayhew (2008)',
        points: [
          'User Interface (UI) adalah tampilan visual pertama yang bersentuhan langsung dengan pengguna dan berhubungan erat dengan pengalaman pengguna (UX) serta riset profil pengguna.',
          '16 prinsip perancangan UI menurut Deborah J. Mayhew (2008): (1) kesesuaian dengan pengguna, (2) kesesuaian dengan produk sebelumnya, (3) kesesuaian dengan tugas user, (4) kesesuaian dengan alur pekerjaan, (5) konsistensi, (6) keakraban, (7) kesederhanaan, (8) manipulasi langsung.',
          'Lanjutan prinsip Mayhew: (9) kontrol oleh pengguna, (10) WYSIWYG (What You See is What You Get), (11) fleksibel, (12) responsif, (13) kerumitan teknologi tersembunyi, (14) tangguh, (15) proteksi dari kesalahan manusia, dan (16) mudah dipelajari serta mudah digunakan.',
        ],
      },
      {
        heading: '7 Jenis Antarmuka Pengguna (User Interface)',
        points: [
          '1. Graphical User Interface (GUI): tombol, menu, taskbar, & ikon dengan pointer mouse (contoh: taskbar, Start menu, notification area Windows).',
          '2. Command Line Interface (CLI): baris perintah teks yang lebih cepat untuk tugas tertentu (contoh: MS-DOS, terminal Mac/Linux).',
          '3. Menu-Driven UI: opsi menu terbatas tanpa perlu memahami sistem internal (contoh: mesin ATM, menu USSD ponsel).',
          '4. Touch UI: sentuhan langsung di layar display (smartphone/tablet). 5. Voice UI (VUI): perintah suara untuk aksesibilitas penglihatan/gerak terbatas (asisten virtual, talk-to-text, GPS).',
          '6. Form-Based UI: input data via formulir/pilihan terbatas (formulir kontak web, Google Formulir). 7. Natural Language UI: interaksi bahasa alami manusia tulisan/suara (Google Search, ChatGPT, chatbot).',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Tata Letak (Layout Studio)',
    location: 'Studio Wireframe Desktop & Mobile (Moreno, 2020)',
    summary:
      'Uji live preview desktop vs mobile serta atur ukuran hierarki, perjalanan visual, asimetris, ruang negatif, patahkan pola, superposisi aman, dan grid.',
    xpReward: 180,
    badgeTitle: 'Arsitek Grid & Tata Letak Adaptif',
    badgeSubtitle: 'Menguasai 7 kaidah tata letak Moreno (2020) lintas layar desktop dan mobile',
    studyVisual: {
      imageUrl: UI_STUDIO_MATERI_IMAGE,
      alt: 'Panel kisi tata letak modular 12 kolom dengan kolom dan gutter serta perbandingan komponen UI',
      caption:
        'Tata letak yang baik memandu mata pengguna lewat hierarki ukuran, ruang negatif, dan grid matematis yang responsif.',
    },
    diagramKey: 'UI_LAYOUT_MORENO',
    studyNotes: [
      {
        heading: '7 Aspek Tata Letak Menurut Moreno (2020)',
        points: [
          'Ukuran: membangun hierarki penekanan informasi dan bersifat adaptif lintas piranti (desktop vs mobile).',
          'Perjalanan Visual: memandu urutan prioritas pandang pengguna—jangan memaksa atau menjadikan semua item sama mencolok.',
          'Asimetris: menciptakan keseimbangan dinamis serta hierarki kreatif dibanding susunan simetris kaku.',
          'Ruang (Spasi Negatif): menjaga jarak bernapas antar elemen dan menampakkan asosiasi kedekatan fungsi.',
        ],
      },
      {
        heading: 'Inovasi Pola, Superposisi, dan Grid Matematis',
        points: [
          'Patahkan Pola (Inovasi): ubah ritme tata letak untuk mencegah kejenuhan pengguna selama skema tetap fungsional.',
          'Superposisi: menyusun kedalaman lapisan/tumpang tindih antar elemen dengan kontras teks memadai agar tidak melelahkan/stres dibaca.',
          'Grid: fondasi proporsi matematis dan konsistensi spasi antar kolom di desktop maupun ponsel.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Laboratorium Warna (RGB vs CMYK)',
    location: 'Ruang Kalibrasi Cahaya Layar & Tinta Cetak',
    summary:
      'Bedakan warna Additive (RGB, Lab Color, HLS untuk layar/gim/web) melawan Subtractive (CMYK untuk media cetak) serta uji kontras teks-latar di live preview.',
    xpReward: 180,
    badgeTitle: 'Kalibrator Warna & Kontras',
    badgeSubtitle: 'Membedakan sistem Additive RGB/Lab/HLS vs Subtractive CMYK dan kontras aman',
    studyVisual: {
      imageUrl: UI_STUDIO_MATERI_IMAGE,
      alt: 'Perbandingan sistem warna Additive RGB untuk layar digital dan Subtractive CMYK untuk media cetak',
      caption:
        'Layar digital memancarkan cahaya (Additive: RGB, Lab Color, HLS), sedangkan kertas cetak menyerap cahaya lewat tinta CMYK (Subtractive).',
    },
    diagramKey: 'UI_COLOR_ADDITIVE_SUBTRACTIVE',
    studyNotes: [
      {
        heading: 'Warna Additive (Layar Digital) vs Subtractive (Media Cetak)',
        points: [
          'Additive Color: penggabungan cahaya pada layar digital — contoh model warna RGB (Red, Green, Blue), Lab Color, dan HLS — digunakan pada gim, website, aplikasi, dan video. Pencampuran cahaya penuh menghasilkan putih.',
          'Subtractive Color: pengurangan pantulan cahaya oleh pigmen/tinta — contoh CMYK (Cyan, Magenta, Yellow, Key/Black) — digunakan khusus pada media cetak seperti poster, buku, dan kemasan.',
        ],
      },
      {
        heading: 'Kontras Visual & Keterbacaan Warna UI',
        points: [
          'Kombinasi warna latar dan teks harus memiliki rasio kontras tinggi (misal teks gelap di atas latar putih/terang, atau teks terang di atas latar biru tua).',
          'Hindari menempatkan teks kuning terang di atas latar putih atau biru tua di atas hitam karena melemahkan kontras dan melelahkan mata.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Tipografi: Readability vs Legibility',
    location: 'Ruang Spesimen Huruf & Keamanan CAPTCHA',
    summary:
      'Atur Text Type vs Display Type di live preview, optimalkan readability (ukuran, kontras, kerning, spasi, perataan), & pahami legibility pada CAPTCHA.',
    xpReward: 200,
    badgeTitle: 'Master Tipografi & Keterbacaan',
    badgeSubtitle: 'Menguasai Text vs Display Type, Readability, dan konsep Legibility CAPTCHA',
    studyVisual: {
      imageUrl: UI_STUDIO_MATERI_IMAGE,
      alt: 'Spesimen tipografi perbandingan Text Type sans-serif untuk bodi naskah dan Display Type untuk judul',
      caption:
        'Text Type mengutamakan kenyamanan baca paragraf panjang, sedangkan Display Type menonjolkan karakter judul.',
    },
    diagramKey: 'UI_TYPOGRAPHY_READABILITY',
    studyNotes: [
      {
        heading: 'Text Type vs Display Type',
        points: [
          'Text Type: huruf naskah/bodi yang tidak terlalu tebal dan tidak memiliki banyak lekukan dekoratif agar nyaman dibaca dalam paragraf panjang.',
          'Display Type: huruf judul atau penekanan yang lebih ekspresif dan fleksibel mengikuti tema produk/gim, dipakai terbatas pada judul utama.',
        ],
      },
      {
        heading: 'Readability vs Legibility (dan Kasus CAPTCHA)',
        points: [
          'Readability: seberapa nyaman dan mudah susunan teks dibaca sebagai kesatuan kalimat/paragraf; dipengaruhi ukuran huruf, kontras warna, kerning (jarak antar huruf), spasi baris, dan perataan.',
          'Legibility: seberapa mudah mata mengenali bentuk masing-masing karakter/huruf secara individual (misal membedakan huruf I, l, dan angka 1).',
          'Pada mekanisme keamanan CAPTCHA, legibility huruf sengaja ditantang (dipelintir/diberi garis gangguan) agar tidak mudah dibaca bot otomatis sementara manusia masih bisa mengenalinya.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Direktur UI & Logika Dasar',
    location: 'Aula Evaluasi Lintas Perangkat & Algoritma',
    summary:
      'Pecahkan studi kasus perancangan UI web/aplikasi lintas desktop–mobile serta praktikkan pengantar algoritma (analogi menukar 2 gelas berwarna dengan gelas bantu).',
    xpReward: 230,
    badgeTitle: 'Direktur Arsitektur UI & Algoritma',
    badgeSubtitle: 'Menyelesaikan desain UI lintas perangkat dan logika dasar algoritma pemrograman',
    studyVisual: {
      imageUrl: UI_STUDIO_HERO_IMAGE,
      alt: 'Integrasi desain antarmuka desktop, smartphone, dan bagan alur algoritma di studio UI',
      caption:
        'UI memikat harus ditopang alur algoritma terurut karena komputer hanya mengeksekusi perintah langkah demi langkah.',
    },
    diagramKey: 'UI_BOSS_ALGORITHM',
    studyNotes: [
      {
        heading: 'Pengantar Dasar Algoritma Pemrograman & Analogi Dua Gelas',
        points: [
          'Komputer tidak langsung memahami bahasa manusia atau maksud tersirat tanpa baris perintah yang jelas, terstruktur, dan berurutan dalam bahasa mesin/algoritma.',
          'Analogi klasik algoritma: menukar isi Gelas A (cairan merah) dan Gelas B (cairan biru) membutuhkan 1 gelas bantu kosong (Gelas C): (1) Tuang A ke C, (2) Tuang B ke A, (3) Tuang C ke B.',
        ],
      },
      {
        heading: 'Sintesis Rancangan UI Lintas Perangkat (Desktop & Mobile)',
        points: [
          'Desain lintas perangkat memadukan prinsip Mayhew (konsistensi, responsif, proteksi kesalahan, kontrol pengguna), tata letak adaptif Moreno (grid & spasi negatif), warna Additive RGB ber-kontras aman, serta Text/Display Type ber-readability tinggi.',
        ],
      },
    ],
  },
];

export const UI_TYPE_CHALLENGES: UiTypeCardChallenge[] = [
  {
    id: 'ui-type-1',
    scenario:
      'Seorang administrator server perlu mengeksekusi perintah instalasi paket dan konfigurasi jaringan secara cepat melalui teks tanpa menggeser mouse.',
    exampleClue: 'Contoh nyata: Terminal Linux / MacOS atau MS-DOS.',
    correctType: 'CLI',
    options: [
      {
        typeId: 'CLI',
        label: 'Command Line Interface (CLI)',
        delta: { uxScore: 7, usabilityScore: 7 },
        explanation:
          'Tepat! CLI mengandalkan baris perintah teks dan sangat cepat bagi pengguna mahir untuk mengeksekusi perintah sistem tertentu.',
      },
      {
        typeId: 'MENU_DRIVEN',
        label: 'Menu-Driven User Interface',
        delta: { uxScore: -6, usabilityScore: -6 },
        explanation:
          'Kurang tepat. Menu-Driven menyajikan pilihan menu terbatas (seperti ATM/USSD), bukan baris perintah teks bebas.',
      },
      {
        typeId: 'FORM_BASED',
        label: 'Form-Based User Interface',
        delta: { uxScore: -6, usabilityScore: -6 },
        explanation:
          'Keliru. Form-Based memakai kotak isian/pilihan terbatas seperti formulir kontak web atau Google Formulir.',
      },
    ],
  },
  {
    id: 'ui-type-2',
    scenario:
      'Pengemudi kendaraan maupun pengguna dengan keterbatasan penglihatan/gerak tangan membutuhkan navigasi GPS bebas sentuh menggunakan ucapan langsung.',
    exampleClue: 'Contoh nyata: Asisten virtual, fitur talk-to-text, & navigasi suara.',
    correctType: 'VUI',
    options: [
      {
        typeId: 'GUI',
        label: 'Graphical User Interface (GUI)',
        delta: { uxScore: -6, usabilityScore: -6 },
        explanation:
          'Kurang tepat. GUI mengandalkan tombol, ikon, taskbar, dan pointer mouse pada layar.',
      },
      {
        typeId: 'VUI',
        label: 'Voice User Interface (VUI)',
        delta: { uxScore: 7, usabilityScore: 7 },
        explanation:
          'Benar! Voice User Interface (VUI) memakai pengenalan suara sehingga sangat membantu aksesibilitas penglihatan maupun gerak terbatas.',
      },
      {
        typeId: 'TOUCH',
        label: 'Touch User Interface',
        delta: { uxScore: -6, usabilityScore: -6 },
        explanation:
          'Belum tepat. Touch UI menuntut sentuhan langsung jari pada layar display seperti pada smartphone.',
      },
    ],
  },
  {
    id: 'ui-type-3',
    scenario:
      'Nasabah bank menarik uang tunai dari mesin dengan memilih opsi bahasa dan nominal yang sudah dibatasi layar tanpa perlu tahu sistem internal perbankan.',
    exampleClue: 'Contoh nyata: Mesin ATM & menu layanan USSD *123# ponsel.',
    correctType: 'MENU_DRIVEN',
    options: [
      {
        typeId: 'MENU_DRIVEN',
        label: 'Menu-Driven User Interface',
        delta: { uxScore: 7, usabilityScore: 7 },
        explanation:
          'Tepat! Menu-Driven UI membimbing pengguna lewat daftar opsi terbatas langkah demi langkah tanpa harus memahami sistem internalnya.',
      },
      {
        typeId: 'NATURAL_LANGUAGE',
        label: 'Natural Language User Interface',
        delta: { uxScore: -6, usabilityScore: -6 },
        explanation:
          'Salah. Natural Language UI memproses kalimat bebas bahasa manusia seperti Google Search atau ChatGPT.',
      },
      {
        typeId: 'CLI',
        label: 'Command Line Interface (CLI)',
        delta: { uxScore: -6, usabilityScore: -6 },
        explanation:
          'Salah. Mesin ATM dan USSD tidak meminta pengguna mengetik perintah teks mentah CLI.',
      },
    ],
  },
  {
    id: 'ui-type-4',
    scenario:
      'Aplikasi edukasi menggabungkan panel Start menu/taskbar di PC, pendaftaran peserta lewat Google Formulir, dan chatbot tanya jawab bahasa sehari-hari.',
    exampleClue: 'Identifikasi urutan 3 jenis UI yang dipakai bersamaan pada skenario ini!',
    correctType: 'NATURAL_LANGUAGE',
    options: [
      {
        typeId: 'NATURAL_LANGUAGE',
        label: 'GUI (taskbar/Start) + Form-Based (formulir) + Natural Language (chatbot)',
        delta: { uxScore: 7, usabilityScore: 7 },
        explanation:
          'Tepat sekali! Taskbar/Start menu adalah GUI, isian formulir terstruktur adalah Form-Based UI, dan chatbot bahasa manusia adalah Natural Language UI.',
      },
      {
        typeId: 'TOUCH',
        label: 'CLI + Menu-Driven + Touch UI saja',
        delta: { uxScore: -6, usabilityScore: -6 },
        explanation:
          'Kurang akurat. Chatbot tanya jawab memakai Natural Language UI, bukan perintah CLI, sedangkan formulir pendaftaran termasuk Form-Based UI.',
      },
      {
        typeId: 'VUI',
        label: 'Touch UI + VUI + CLI',
        delta: { uxScore: -6, usabilityScore: -6 },
        explanation:
          'Keliru. Skenario ini memadukan GUI desktop, Form-Based UI, dan Natural Language UI.',
      },
    ],
  },
];

export const MAYHEW_PRINCIPLE_CHALLENGES: MayhewPrincipleChallenge[] = [
  {
    id: 'mayhew-1',
    principleNumber: 'Prinsip Mayhew #10 & #15',
    situation:
      'Pengguna sedang menyusun poster di editor web dan hendak menghapus seluruh kanvas secara tidak sengaja. Solusi UI apa yang memenuhi prinsip WYSIWYG dan Proteksi Kesalahan Manusia?',
    options: [
      {
        label:
          'Tampilan kanvas akurat seperti hasil akhir (WYSIWYG) dan muncul dialog konfirmasi + tombol Undo sebelum menghapus kanvas',
        isCorrect: true,
        delta: { uxScore: 8, usabilityScore: 8 },
        explanation:
          'Benar! WYSIWYG memastikan tampilan layar sesuai hasil nyata, sementara konfirmasi/Undo melindungi pengguna dari kesalahan manusia (human error).',
      },
      {
        label:
          'Tampilkan kode koordinat mentah menggantikan pratinjau kanvas dan hapus instan tanpa peringatan',
        isCorrect: false,
        delta: { uxScore: -8, usabilityScore: -8 },
        explanation:
          'Melanggar prinsip WYSIWYG, kesederhanaan, dan proteksi dari kesalahan manusia (Mayhew, 2008).',
      },
    ],
  },
  {
    id: 'mayhew-2',
    principleNumber: 'Prinsip Mayhew #5, #9 & #13',
    situation:
      'Aplikasi kasir sekolah memiliki banyak query basis data di balik layar. Bagaimana menerapkan prinsip Konsistensi, Kontrol oleh Pengguna, dan Kerumitan Teknologi Tersembunyi?',
    options: [
      {
        label:
          'Menampilkan raw stack trace SQL di beranda dan mengubah letak tombol Simpan di tiap halaman',
        isCorrect: false,
        delta: { uxScore: -8, usabilityScore: -8 },
        explanation:
          'Salah! Memajang kerumitan teknis membingungkan pengguna awam, dan tombol berpindah posisi melanggar prinsip Konsistensi.',
      },
      {
        label:
          'Menyamakan posisi/ikon tombol di seluruh halaman (konsistensi), menyediakan tombol batal/kembali (kontrol pengguna), dan menyembunyikan kerumitan query DB',
        isCorrect: true,
        delta: { uxScore: 8, usabilityScore: 8 },
        explanation:
          'Tepat! Prinsip Mayhew menuntut antarmuka yang konsisten, memberi kendali penuh ke pengguna, serta menyembunyikan kompleksitas teknologi di balik antarmuka sederhana.',
      },
    ],
  },
];

export const LAYOUT_MORENO_CHALLENGES: LayoutPrincipleChallenge[] = [
  {
    id: 'layout-1',
    morenoAspect: 'Perjalanan Visual',
    caseBrief:
      'Desainer menandai SEMUA 12 kartu fitur di halaman utama dengan warna kuning mencolok dan ukuran huruf raksasa yang sama sehingga pengguna bingung harus melihat ke mana lebih dulu.',
    options: [
      {
        label:
          'Salah — melanggar Perjalanan Visual & Ukuran (Moreno, 2020); bedakan ukuran judul utama, subjudul, dan tombol aksi utama agar urutan prioritas jelas',
        isCorrect: true,
        delta: { uxScore: 7, usabilityScore: 8 },
        explanation:
          'Tepat! Perjalanan visual harus memandu mata mengikuti urutan prioritas secara alami, bukan memaksa seluruh item tampil sama mencolok.',
      },
      {
        label:
          'Benar — semua komponen wajib dibuat mencolok secara merata agar pengguna merasa seluruh fitur bernilai setara',
        isCorrect: false,
        delta: { uxScore: -7, usabilityScore: -7 },
        explanation:
          'Keliru. Jika semua elemen berteriak paling keras, tidak ada hierarki visual sehingga pengguna justru lelah mencari informasi inti.',
      },
    ],
  },
  {
    id: 'layout-2',
    morenoAspect: 'Ruang Negatif',
    caseBrief:
      'Pada layar smartphone, tombol "Simpan" dan "Hapus Akun" ditempel rapat tanpa jarak (0px margin), sementara label formulir lebih dekat ke kolom di bawahnya daripada kolom miliknya.',
    options: [
      {
        label:
          'Tambahkan ruang negatif (whitespace) memadai di antara tombol serta rapatkan label dengan input terkait agar asosiasi kedekatan jelas',
        isCorrect: true,
        delta: { uxScore: 7, usabilityScore: 7 },
        explanation:
          'Benar! Menurut Moreno (2020), ruang negatif memberi jeda visual sekaligus menunjukkan elemen mana yang saling berasosiasi.',
      },
      {
        label:
          'Isi setiap celah kosong dengan garis kotak tebal agar layar ponsel penuh tanpa spasi tersisa',
        isCorrect: false,
        delta: { uxScore: -7, usabilityScore: -7 },
        explanation:
          'Kurang tepat. Memadati ruang kosong dengan garis berlebihan membuat antarmuka sesak dan meningkatkan risiko salah sentuh.',
      },
    ],
  },
  {
    id: 'layout-3',
    morenoAspect: 'Superposisi',
    caseBrief:
      'Kartu promo menumpuk teks deskripsi tipis tepat di atas foto keramaian yang terang-gelap tidak merata tanpa lapisan scrim atau peredam kontras.',
    options: [
      {
        label:
          'Pertahankan tanpa overlay agar foto asli terlihat 100% meski tulisan sedikit menyatu dengan foto',
        isCorrect: false,
        delta: { uxScore: -7, usabilityScore: -7 },
        explanation:
          'Berisiko! Superposisi tanpa kontras memadai membuat mata stres saat membaca teks di atas lapisan gambar.',
      },
      {
        label:
          'Tambahkan lapisan gelap transparan (scrim) atau kartu latar solid agar kedalaman superposisi tetap memukau tanpa mengorbankan kontras teks',
        isCorrect: true,
        delta: { uxScore: 7, usabilityScore: 8 },
        explanation:
          'Tepat! Superposisi menciptakan kedalaman lapisan visual, tetapi kontras teks terhadap latar wajib dijaga agar nyaman dibaca.',
      },
    ],
  },
];

export const COLOR_SYSTEM_CHALLENGES: ColorSystemChallenge[] = [
  {
    id: 'color-1',
    mediumTag: 'Media Layar Digital (Gim & Web)',
    scenario:
      'Studio mengembangkan gim petualangan 2D dan portal web yang tampil langsung di monitor PC, laptop, serta layar ponsel.',
    options: [
      {
        label: 'Gunakan sistem warna Additive (RGB / Lab Color / HLS) karena mengolah pancaran cahaya layar',
        isCorrect: true,
        delta: { uxScore: 7, usabilityScore: 7 },
        explanation:
          'Tepat! Sistem warna Additive (seperti RGB, Lab Color, HLS) menambah spektrum cahaya sehingga dirancang khusus untuk gim, web, aplikasi, dan video.',
      },
      {
        label: 'Gunakan profil tinta cetak Subtractive CMYK untuk seluruh file gambar web agar warna layar makin pekat',
        isCorrect: false,
        delta: { uxScore: -7, usabilityScore: -7 },
        explanation:
          'Salah! CMYK adalah sistem warna Subtractive (tinta cetak). Jika dipakai di layar web/gim, warna tampil kusam dan tidak akurat.',
      },
    ],
  },
  {
    id: 'color-2',
    mediumTag: 'Media Cetak Poster & Buku Panduan',
    scenario:
      'Tim desain menyiapkan brosur peluncuran gim dan buku panduan fisik yang akan dicetak di mesin percetakan offset menggunakan tinta cyan, magenta, dan kuning.',
    options: [
      {
        label: 'Tetap ekspor file cetak dalam mode RGB tanpa konversi warna',
        isCorrect: false,
        delta: { uxScore: -7, usabilityScore: -7 },
        explanation:
          'Keliru. Monitor RGB memiliki gamut cahaya lebih luas daripada tinta kertas sehingga hasil cetak bisa meleset jika tidak dikonversi ke CMYK.',
      },
      {
        label: 'Gunakan sistem warna Subtractive (CMYK — Cyan, Magenta, Yellow, Key/Black) karena bekerja mengurangi pantulan cahaya di kertas',
        isCorrect: true,
        delta: { uxScore: 7, usabilityScore: 7 },
        explanation:
          'Benar! Warna Subtractive (CMYK) mencampur pigmen tinta di media cetak dengan menyerap/mengurangi sebagian panjang gelombang cahaya pantul.',
      },
    ],
  },
  {
    id: 'color-3',
    mediumTag: 'Audit Kontras Antarmuka',
    scenario:
      'Pada kotak notifikasi penting, desainer memasang teks kuning pastel terang (#FEF08A) di atas latar putih bersih (#FFFFFF). Apa dampaknya dan bagaimana perbaikannya?',
    options: [
      {
        label:
          'Kontras sangat rendah sehingga sulit dibaca; ubah menjadi teks gelap (#0F172A) di latar putih atau gunakan kuning amber sebagai aksen bertepi teks gelap',
        isCorrect: true,
        delta: { uxScore: 8, usabilityScore: 8 },
        explanation:
          'Tepat! Teks terang di atas latar putih melanggar standar kontras WCAG maupun kenyamanan baca. Kuning paling efektif dipakai bersama teks gelap.',
      },
      {
        label:
          'Tidak perlu diubah karena warna kuning melambangkan energi positif meski hurufnya samar',
        isCorrect: false,
        delta: { uxScore: -8, usabilityScore: -8 },
        explanation:
          'Keliru! Makna warna tidak berguna apabila teks tidak dapat dibaca pengguna.',
      },
    ],
  },
];

export const TYPOGRAPHY_CHALLENGES: TypographyChallenge[] = [
  {
    id: 'typo-1',
    topicTag: 'Text Type vs Display Type',
    scenario:
      'Halaman panduan tata cara penggunaan aplikasi berisi 4 paragraf instruksi panjang berukuran 15px. Manakah jenis tipografi yang tepat untuk isi paragraf tersebut?',
    options: [
      {
        label:
          'Text Type — huruf bodi yang bersih, tidak terlalu tebal, dan minim lekukan agar mata tidak cepat lelah saat membaca naskah',
        isCorrect: true,
        delta: { uxScore: 7, usabilityScore: 7 },
        explanation:
          'Benar! Text Type dirancang khusus untuk keterbacaan paragraf panjang, sedangkan Display Type lebih cocok untuk judul singkat atau penekanan visual.',
      },
      {
        label:
          'Display Type bergaya ukiran klasik penuh lekukan tebal untuk seluruh paragraf panjang',
        isCorrect: false,
        delta: { uxScore: -7, usabilityScore: -7 },
        explanation:
          'Kurang tepat. Display Type berlekuk tebal melelahkan mata bila dipaksakan pada teks bodi panjang.',
      },
    ],
  },
  {
    id: 'typo-2',
    topicTag: 'Readability (Kenyamanan Membaca)',
    scenario:
      'Teks artikel tutorial terasa sesak, jarak antar huruf saling bertabrakan, dan baris terlalu rapat. Parameter tipografi manakah yang perlu disetel ulang untuk menaikkan Readability?',
    options: [
      {
        label:
          'Mengganti warna huruf menjadi abu-abu tipis agar terkesan minimalis',
        isCorrect: false,
        delta: { uxScore: -7, usabilityScore: -7 },
        explanation:
          'Keliru! Menurunkan kontras menjadi abu-abu tipis justru memperburuk readability.',
      },
      {
        label:
          'Menyesuaikan ukuran huruf, kontras warna, kerning (jarak antar huruf), spasi antar baris, dan perataan teks',
        isCorrect: true,
        delta: { uxScore: 8, usabilityScore: 7 },
        explanation:
          'Tepat! Readability mengukur kenyamanan membaca susunan kata/paragraf yang sangat ditentukan oleh ukuran, kontras, kerning, spasi, dan perataan.',
      },
    ],
  },
  {
    id: 'typo-3',
    topicTag: 'Legibility & Keamanan CAPTCHA',
    scenario:
      'Mengapa teks pada verifikasi CAPTCHA sengaja dibuat miring, bergelombang, dan diberi garis silang?',
    options: [
      {
        label:
          'Untuk menantang legibility secara terukur agar bot/mesin otomatis gagal mengenali bentuk huruf, sementara manusia tetap mampu membacanya',
        isCorrect: true,
        delta: { uxScore: 7, usabilityScore: 8 },
        explanation:
          'Tepat sekali! Legibility adalah kemudahan mengenali rupa karakter. CAPTCHA sengaja menurunkan legibility bagi mesin demi keamanan dari spam/bot.',
      },
      {
        label:
          'Karena server web tidak sanggup merender huruf lurus sehingga gambar teks rusak otomatis',
        isCorrect: false,
        delta: { uxScore: -7, usabilityScore: -7 },
        explanation:
          'Salah. Efek distorsi CAPTCHA disengaja sebagai mekanisme pembeda manusia dan bot otomatis.',
      },
    ],
  },
];

export const UI_BOSS_CASES: UiBossCaseStudy[] = [
  {
    id: 'ui-boss-1',
    focusTag: 'Kasus 1 · Arsitektur Lintas Perangkat (Desktop & Mobile)',
    deviceScope: 'Desktop 1440px & Smartphone 375px',
    caseBrief:
      'Klien meminta aplikasi pemesanan tiket perpustakaan dipakai di komputer desktop petugas (banyak input data sekaligus) dan di smartphone siswa (pencarian cepat dan tiket QR).',
    question:
      'Rancangan UI manakah yang memadukan prinsip Mayhew (2008), tata letak Moreno (2020), dan komponen warna/tipografi secara akurat?',
    options: [
      {
        label:
          'Grid responsif lintas desktop–mobile, Form-Based + Touch UI intuitif, warna Additive RGB kontras tinggi, Text Type nyaman dibaca, serta konsistensi & proteksi salah input',
        isCorrect: true,
        delta: { uxScore: 9, usabilityScore: 9 },
        explanation:
          'Luar biasa! Ukuran adaptif + grid menjaga tata letak desktop dan mobile tetap rapi, prinsip Mayhew melindungi pengguna, dan warna RGB + Text Type menjamin kenyamanan visual.',
      },
      {
        label:
          'Memaksakan tabel desktop 10 kolom ke layar smartphone 375px dengan teks Display Type tipis kuning di atas putih',
        isCorrect: false,
        delta: { uxScore: -10, usabilityScore: -10 },
        explanation:
          'Berbahaya! Memaksakan layout desktop kaku di mobile merusak hierarki/ruang negatif, sedangkan teks kuning di atas putih gagal memenuhi kontras warna.',
      },
    ],
  },
  {
    id: 'ui-boss-2',
    focusTag: 'Kasus 2 · Integrasi Pengenalan Suara & Bahasa Alami',
    deviceScope: 'Aplikasi Edukasi Inklusif',
    caseBrief:
      'Sekolah ingin siswa tunanetra maupun pengguna awam bisa mencari buku tanpa menghafal sintaks pencarian rumit.',
    question:
      'Kombinasi jenis antarmuka dan prinsip Mayhew manakah yang paling tepat?',
    options: [
      {
        label:
          'Mewajibkan perintah CLI SQL agar pencarian presisi seperti administrator basis data',
        isCorrect: false,
        delta: { uxScore: -9, usabilityScore: -9 },
        explanation:
          'Salah! CLI menuntut hafalan perintah teks dan tidak ramah untuk aksesibilitas tunanetra maupun pengguna awam.',
      },
      {
        label:
          'Voice User Interface (VUI) + Natural Language UI agar pengguna cukup berbicara/mengetik bahasa alami, sembari menyembunyikan kerumitan query di balik layar',
        isCorrect: true,
        delta: { uxScore: 9, usabilityScore: 9 },
        explanation:
          'Tepat! VUI mendukung aksesibilitas gerak/penglihatan terbatas, Natural Language memahami bahasa manusia sehari-hari, dan prinsip Mayhew #13 menyembunyikan kerumitan teknis.',
      },
    ],
  },
  {
    id: 'ui-boss-3',
    focusTag: 'Kasus 3 · Pengantar Logika Algoritma Pemrograman',
    deviceScope: 'Transisi dari Desain UI ke Implementasi Kode',
    caseBrief:
      'Saat fitur tombol "Tukar Posisi Kartu A & Kartu B" di UI studio diuji, programmer pemula langsung menulis perintah `A = B; B = A;` tanpa variabel/gelas bantu, sehingga kedua kartu menjadi bernilai B semua.',
    question:
      'Mengapa hal ini terjadi dan bagaimana langkah algoritma yang benar (seperti analogi menukar dua gelas berwarna)?',
    options: [
      {
        label:
          'Komputer hanya mengeksekusi baris perintah berurutan tanpa menebak maksud manusia; gunakan 1 gelas/variabel bantu C: (1) C = A, (2) A = B, (3) B = C',
        isCorrect: true,
        delta: { uxScore: 10, usabilityScore: 10 },
        explanation:
          'Sempurna! Komputer tidak memahami maksud tersirat manusia tanpa algoritma berurutan yang jelas. Variabel/gelas bantu C menyimpan sementara isi A agar tidak tertimpa saat A diisi B.',
      },
      {
        label:
          'Komputer otomatis mengerti niat tukar nilai bila warna kartu A dan B dibuat kontras CMYK di layar',
        isCorrect: false,
        delta: { uxScore: -10, usabilityScore: -10 },
        explanation:
          'Keliru! Warna UI tidak menggantikan logika algoritma. Tanpa variabel bantu C, nilai awal A pasti hilang tertimpa B.',
      },
    ],
  },
];
