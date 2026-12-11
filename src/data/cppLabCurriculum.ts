import { StageMeta } from '../types/game';

export const CPP_HERO_IMAGE = '/src/assets/images/cpp_compiler_lab_hero_1796944823974.jpg';
export const CPP_MATERI_IMAGE = '/src/assets/images/materi_cpp_typedata_operator_1796944826177.jpg';

export interface CppCompilerMeters {
  compilerStability: number;
  logicHp: number;
}

export interface CppChallengeOption {
  label: string;
  isCorrect: boolean;
  delta: CppCompilerMeters;
  explanation: string;
}

export interface CppStage1Challenge {
  id: string;
  focusTag: string;
  question: string;
  codeSnippet: string;
  options: CppChallengeOption[];
}

export interface CppStage2Challenge {
  id: string;
  priorityTag: string;
  expressionPrompt: string;
  helperNote: string;
  options: CppChallengeOption[];
}

export interface CppStage3Challenge {
  id: string;
  gateTag: string;
  scenario: string;
  codeSnippet: string;
  options: CppChallengeOption[];
}

export interface CppStage4Challenge {
  id: string;
  assignTag: string;
  scenario: string;
  codeSnippet: string;
  options: CppChallengeOption[];
}

export interface CppBossChallenge {
  id: string;
  focusTag: string;
  scenario: string;
  codeSnippet: string;
  question: string;
  options: CppChallengeOption[];
}

export const CPP_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Deklarasi & Identifier',
    location: 'Zona Tipe Data Dasar, Array & Konstanta C++',
    summary:
      'Bedah cuplikan kode C++ (int, float, char, bool, int a[12], for, cin, cout), bedakan variabel vs konstanta, dan deteksi bug deklarasi.',
    xpReward: 160,
    badgeTitle: 'Arsitek Tipe & Identifier C++',
    badgeSubtitle: 'Menguasai int, float, char, bool, array, variabel & konstanta',
    studyVisual: {
      imageUrl: CPP_MATERI_IMAGE,
      alt: 'Diagram tipe data dasar C++, prioritas aritmatika, gerbang relasi, dan alur penugasan kanan-ke-kiri',
      caption:
        'Setiap nilai di C++ memerlukan tipe data tepat (int, float, char, bool) serta identifier yang jelas apakah bersifat variabel atau konstanta.',
    },
    diagramKey: 'CPP_DECLARATION_TYPES',
    studyNotes: [
      {
        heading: '4 Tipe Data Dasar C++ & Fungsi Penanda Status',
        points: [
          'int (Bilangan Bulat): menyimpan angka bulat tanpa pecahan desimal (contoh: int a = 10; atau larik int a[12]; untuk 12 elemen).',
          'float (Bilangan Riil): menyimpan angka pecahan desimal (contoh: float nilai = 87.5; saat input atau hasil bagi butuh ketelitian koma).',
          'char (Karakter): menyimpan tepat satu karakter yang wajib diapit tanda kutip tunggal, seperti char kode = \'C\'; atau char op = \'+\';.',
          'bool (Boolean): bernilai true (1) atau false (0); sangat sering dipakai sebagai penanda apakah suatu proses sudah selesai atau belum (misal bool sudahSelesai = false;).',
        ],
      },
      {
        heading: 'Identifier: Variabel vs Konstanta & Komponen I/O C++',
        points: [
          'Identifier adalah nama penampung nilai/data dalam program. Variabel nilainya dapat diubah lewat operator penugasan (=), sedangkan konstanta (const) nilainya tetap sepanjang eksekusi.',
          'Aturan nama identifier C++: diawali huruf atau garis bawah (_), tanpa spasi, peka huruf besar-kecil (case-sensitive), dan tidak memakai kata kunci C++ (seperti int, for, bool).',
          'cin >> var membaca masukan dari keyboard; cout << expr mencetak output ke layar; for (int i = 0; i < 12; i++) mengulang pengisian array int a[12].',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Aritmatika & Prioritas Operator',
    location: 'Meja Kalkulasi Ekspresi int, Modulo (%) & Tanda Kurung',
    summary:
      'Uji urutan prioritas operator *, /, % dibanding +, -, perbedaan pembagian int vs float, dan dampak tanda kurung (...) pada hasil akhir.',
    xpReward: 180,
    badgeTitle: 'Navigator Prioritas Aritmatika',
    badgeSubtitle: 'Presisi menghitung ekspresi int, modulo (%), dan tanda kurung',
    studyVisual: {
      imageUrl: CPP_MATERI_IMAGE,
      alt: 'Diagram urutan prioritas tanda kurung dan operator aritmatika C++',
      caption:
        'Tanda kurung (...) dievaluasi paling awal, disusul *, /, % dari kiri ke kanan, lalu + dan - dari kiri ke kanan.',
    },
    diagramKey: 'CPP_ARITHMETIC_PRIORITY',
    studyNotes: [
      {
        heading: 'Urutan Prioritas Operator Aritmatika C++',
        points: [
          'Level 1 (Tertinggi): Tanda kurung (...) dikerjakan terlebih dahulu dari dalam ke luar.',
          'Level 2: Perkalian (*), pembagian (/), dan sisa bagi/modulo (%) memiliki prioritas sama dan dievaluasi dari kiri ke kanan.',
          'Level 3: Penjumlahan (+) dan pengurangan (-) dievaluasi paling akhir dari kiri ke kanan.',
        ],
      },
      {
        heading: 'Kasus Klasik Modulo (%) & Pembagian Bilangan Bulat (int)',
        points: [
          '10 + 4 * 2 / 4: hitung 4 * 2 = 8, lalu 8 / 4 = 2, terakhir 10 + 2 = 12.',
          '(10 + 4) * 2 / 4: kurung dulu 14, lalu 14 * 2 = 28, terakhir 28 / 4 = 7.',
          '20 % 3 * 2: karena % dan * setara, kerjakan kiri-ke-kanan: 20 % 3 = 2, lalu 2 * 2 = 4. Sedangkan 20 % (3 * 2) = 20 % 6 = 2.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Gerbang Relasi & Ekspresi OR / AND',
    location: 'Panel Komparator >, <, ==, != & Gerbang Logika && / ||',
    summary:
      'Evaluasi perbandingan relasional menjadi 1 (true) atau 0 (false) lalu gabungkan kondisi memakai && (AND) dan || (OR).',
    xpReward: 190,
    badgeTitle: 'Pengendali Gerbang Relasi & Boolean',
    badgeSubtitle: 'Mahir mengevaluasi operator relasi dan logika && / ||',
    studyVisual: {
      imageUrl: CPP_MATERI_IMAGE,
      alt: 'Diagram gerbang relasi dan operator logika Boolean AND serta OR',
      caption:
        'Setiap ekspresi relasi maupun gabungan logika di C++ menghasilkan nilai kebenaran integer/boolean 1 (true) atau 0 (false).',
    },
    diagramKey: 'CPP_RELATIONAL_LOGIC',
    studyNotes: [
      {
        heading: '6 Operator Relasi di C++ (Hasil 1 atau 0)',
        points: [
          'Operator >, <, >=, <= membandingkan besar-kecil dua nilai; == memeriksa kesamaan nilai (hati-hati, bukan =); != (di beberapa buku ditulis <> secara konseptual) memeriksa ketidaksamaan.',
          'Di C++, saat dicetak dengan cout, ekspresi relasi yang benar menampilkan 1 (true) dan yang salah menampilkan 0 (false).',
        ],
      },
      {
        heading: 'Operator Logika Gabungan: && (AND) dan || (OR)',
        points: [
          '&& (AND): bernilai 1 (true) HANYA JIKA semua kondisi di kiri dan kanan bernilai benar (1). Jika salah satu 0, hasilnya 0.',
          '|| (OR): bernilai 1 (true) JIKA minimal salah satu kondisi bernilai benar (1). Hanya bernilai 0 jika keduanya 0.',
          'Prioritas relatif: aritmatika dikerjakan dulu, lalu relasi (<, >, ==, !=), lalu logika && sebelum ||.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Ruang Penugasan Kanan-ke-Kiri & Negasi (!)',
    location: 'Jalur Assignment (=), Alur Kanan → Kiri & Flag Status Bool',
    summary:
      'Lacak alur penugasan variabel dari kanan ke kiri (a = 2, b = (a + 8 < 12), c = !(b)) serta kendalikan negasi (!) dan penanda bool.',
    xpReward: 200,
    badgeTitle: 'Pelacak Assignment & Negasi',
    badgeSubtitle: 'Menguasai arah kanan-ke-kiri operator =, negasi !, dan flag bool',
    studyVisual: {
      imageUrl: CPP_MATERI_IMAGE,
      alt: 'Diagram arah operator penugasan dari kanan ke kiri dan negasi boolean',
      caption:
        'Operator = di C++ selalu mengevaluasi ekspresi sisi kanan terlebih dahulu, lalu menyalin hasilnya ke variabel sisi kiri.',
    },
    diagramKey: 'CPP_ASSIGNMENT_NEGATION',
    studyNotes: [
      {
        heading: 'Operator Penugasan (=) Selalu Kanan → Kiri',
        points: [
          'Pada a = 2;, nilai 2 disalin ke ruang memori variabel a. Penulisan 2 = a; tidak valid karena sisi kiri wajib berupa variabel penampung.',
          'Pada b = (a + 8 < 12); dengan a = 2: sisi kanan dievaluasi dulu → (2 + 8 < 12) → (10 < 12) → true (1), lalu disimpan ke b = 1.',
        ],
      },
      {
        heading: 'Operator Negasi (!) & Penanda Proses Bool',
        points: [
          'Operator ! (NOT) membalik nilai logika: !(1) menjadi 0 (false), dan !(0) menjadi 1 (true). Jadi c = !(b); dengan b = 1 menghasilkan c = 0.',
          'Dalam program nyata, flag bool seperti bool prosesSelesai = false; dibalik menjadi !prosesSelesai ketika memantau kondisi masih berjalan.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5 (Boss)',
    title: 'Sidang Kompilator Pemula',
    location: 'Ruang Pengujian Program C++ Utuh & Prediksi Output cout',
    summary:
      'Baca program C++ lengkap, simulasikan nilai input dengan mini konsol, prediksi output layar cout, dan temukan bug tipe data atau logika.',
    xpReward: 250,
    badgeTitle: 'Komandan Lab Kompilator C++',
    badgeSubtitle: 'Lulus ujian menyeluruh tipe data, operator, relasi, dan assignment C++',
    studyVisual: {
      imageUrl: CPP_MATERI_IMAGE,
      alt: 'Diagram alur evaluasi program C++ dari deklarasi hingga output cout',
      caption:
        'Ketelitian membaca tipe data, prioritas operator, dan arah penugasan memastikan program C++ bebas bug logika saat dikompilasi.',
    },
    diagramKey: 'CPP_COMPILER_BOSS',
    studyNotes: [
      {
        heading: 'Checklist Audit Kode C++ Sebelum Kompilasi',
        points: [
          '1. Cek deklarasi tipe data: apakah bilangan desimal memakai float (bukan int yang memotong koma), karakter memakai \'...\' (char), dan status memakai bool.',
          '2. Cek ketelitian = vs ==: = adalah penugasan (kanan ke kiri), sedangkan == adalah pembanding kesamaan di dalam kondisi.',
          '3. Cek prioritas tanda kurung dan modulo (%) agar output cout sesuai rancangan logika.',
        ],
      },
    ],
  },
];

export const CPP_STAGE1_CHALLENGES: CppStage1Challenge[] = [
  {
    id: 'cpp1-array-loop',
    focusTag: 'Analisis Kode & Array int',
    question:
      'Perhatikan cuplikan program C++ di bawah ini. Apa fungsi tipe data `int` pada baris deklarasi `int a[12];` dan variabel `i`?',
    codeSnippet: `int a[12];
int i;
for (i = 0; i < 12; i++) {
  cin >> a[i];
}`,
    options: [
      {
        label: 'Menyimpan 12 bilangan bulat dalam larik a serta indeks pencacah bulat i (0 sampai 11)',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 8 },
        explanation:
          'Tepat! int menyimpan bilangan bulat tanpa koma desimal. int a[12] menyiapkan 12 slot angka bulat indeks 0..11, dan i menjadi pencacah bulatnya.',
      },
      {
        label: 'Menyimpan 12 karakter huruf tunggal dan angka pecahan desimal otomatis',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Keliru. Karakter tunggal memakai char dan angka desimal memakai float, sedangkan int khusus bilangan bulat.',
      },
      {
        label: 'Membuat konstanta tetap yang nilainya tidak dapat diisi ulang oleh perintah cin',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah. int a[12] adalah variabel array yang justru diisi nilainya saat runtime menggunakan cin >> a[i].',
      },
    ],
  },
  {
    id: 'cpp1-bool-char-float',
    focusTag: 'Tipe Data Dasar',
    question:
      'Pasangan deklarasi yang tepat untuk menyimpan: (1) penanda apakah proses kompilasi sudah selesai, (2) satu simbol operasi, dan (3) rata-rata nilai desimal adalah...',
    codeSnippet: `// Pilih kombinasi tipe data yang paling akurat:`,
    options: [
      {
        label: "bool sudahSelesai = false;  char op = '+';  float rata = 86.5;",
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          "Benar! bool dipakai sebagai penanda status selesai/belum (true/false), char mengapit satu karakter dengan kutip tunggal '+', dan float menampung desimal 86.5.",
      },
      {
        label: 'int sudahSelesai = false;  char op = "+";  int rata = 86.5;',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Kurang tepat: char wajib kutip tunggal \'+\' (bukan kutip ganda "+"), dan int rata = 86.5 akan memotong bagian .5 menjadi 86.',
      },
      {
        label: "float sudahSelesai = true;  bool op = 'C';  char rata = 86.5;",
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Tertukar: true/false adalah nilai bool, karakter \'C\' adalah char, dan angka desimal 86.5 adalah float.',
      },
    ],
  },
  {
    id: 'cpp1-var-vs-const',
    focusTag: 'Variabel vs Konstanta',
    question:
      'Manakah pernyataan yang paling tepat mengenai identifier variabel dan konstanta dalam kode C++ berikut?',
    codeSnippet: `const int BATAS_MAKS = 100;
int skorPemain = 40;
skorPemain = 75;`,
    options: [
      {
        label: 'BATAS_MAKS adalah konstanta bernilai tetap 100, sedangkan skorPemain variabel yang nilainya dapat berubah menjadi 75',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 8 },
        explanation:
          'Akurat! Kata kunci const mengunci nilai BATAS_MAKS agar tidak berubah, sedangkan variabel skorPemain bebas diperbarui lewat penugasan (=).',
      },
      {
        label: 'Keduanya akan error karena identifier tidak boleh memakai huruf kapital atau garis bawah',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah. Huruf kapital dan garis bawah (_) justru sah dan umum dipakai pada penamaan identifier di C++.',
      },
      {
        label: 'BATAS_MAKS bisa diubah kapan saja dengan menulis BATAS_MAKS = 200 di baris berikutnya',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Salah. Mengubah nilai konstanta const setelah dideklarasikan akan ditolak oleh kompilator C++ (compile error).',
      },
    ],
  },
  {
    id: 'cpp1-syntax-bug',
    focusTag: 'Deteksi Bug Deklarasi',
    question:
      'Baris kode C++ berikut gagal dikompilasi. Kesalahan deklarasi atau penulisan manakah yang menjadi penyebabnya?',
    codeSnippet: `int jumlah siswa = 30;
char grade = "A";
cout << jumlah;`,
    options: [
      {
        label: 'Identifier "jumlah siswa" mengandung spasi dan nilai char "A" memakai kutip ganda (seharusnya \'A\')',
        isCorrect: true,
        delta: { compilerStability: 12, logicHp: 10 },
        explanation:
          'Jitu! Nama identifier tidak boleh mengandung spasi (gunakan jumlahSiswa atau jumlah_siswa), dan tipe char wajib memakai kutip tunggal \'A\'.',
      },
      {
        label: 'Perintah cout tidak bisa menampilkan variabel bertipe int',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Keliru. cout sangat umum dipakai untuk mencetak variabel int ke layar.',
      },
      {
        label: 'Tipe int tidak boleh diberi nilai 30 secara langsung saat deklarasi',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah. Inisialisasi langsung seperti int x = 30; sepenuhnya valid di C++.',
      },
    ],
  },
];

export const CPP_STAGE2_CHALLENGES: CppStage2Challenge[] = [
  {
    id: 'cpp2-expr-1',
    priorityTag: 'Prioritas * / vs +',
    expressionPrompt: 'int hasil = 10 + 4 * 2 / 4;',
    helperNote: 'Ingat: * dan / dikerjakan sebelum +, berurutan dari kiri ke kanan.',
    options: [
      {
        label: '12  (karena 4 * 2 = 8, lalu 8 / 4 = 2, kemudian 10 + 2 = 12)',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          'Benar! Tanpa tanda kurung, 4 * 2 / 4 dievaluasi lebih dulu dari kiri ke kanan menghasilkan 2, lalu dijumlahkan ke 10 menjadi 12.',
      },
      {
        label: '7  (karena 10 + 4 = 14, lalu * 2 / 4 = 7)',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Tertukar! Hasil 7 hanya terjadi jika ada tanda kurung (10 + 4) * 2 / 4. Tanpa kurung, perkalian dan pembagian mendahului penjumlahan.',
      },
      {
        label: '10  (karena 2 / 4 diabaikan menjadi 0)',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah urutan! Karena * dan / setara, 4 * 2 dikerjakan lebih dulu menjadi 8, baru dibagi 4 = 2.',
      },
    ],
  },
  {
    id: 'cpp2-expr-2',
    priorityTag: 'Efek Tanda Kurung (...)',
    expressionPrompt: 'int hasil = (10 + 4) * 2 / 4;',
    helperNote: 'Kurung (...) selalu memaksa penjumlahan di dalamnya selesai terlebih dahulu.',
    options: [
      {
        label: '7  (karena (10 + 4) = 14, lalu 14 * 2 = 28, dan 28 / 4 = 7)',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          'Tepat sekali! Tanda kurung menaikkan prioritas (10 + 4) menjadi 14, lalu 14 * 2 / 4 menghasilkan 7.',
      },
      {
        label: '12  (sama saja dengan tanpa tanda kurung)',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Keliru. Penambahan tanda kurung mengubah urutan evaluasi dari 10 + 2 menjadi (10 + 4) * 2 / 4 = 7.',
      },
      {
        label: '14  (karena 2 / 4 menghasilkan 1)',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah hitung. Setelah 14 * 2 = 28, pembagian 28 / 4 bernilai 7.',
      },
    ],
  },
  {
    id: 'cpp2-mod-1',
    priorityTag: 'Modulo (%) & Perkalian (*)',
    expressionPrompt: 'int sisa = 20 % 3 * 2;',
    helperNote: 'Operator % (sisa bagi) memiliki tingkat prioritas yang SAMA dengan * dan /.',
    options: [
      {
        label: '4  (kiri-ke-kanan: 20 % 3 = 2, lalu 2 * 2 = 4)',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          'Mantap! Karena % dan * setingkat, evaluasi berjalan dari kiri ke kanan: sisa bagi 20 dibagi 3 adalah 2, lalu 2 * 2 = 4.',
      },
      {
        label: '2  (karena 3 * 2 dihitung duluan menjadi 6, lalu 20 % 6 = 2)',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Hati-hati! Hasil 2 hanya berlaku jika ada kurung 20 % (3 * 2). Tanpa kurung, % di kiri dikerjakan lebih dulu daripada *.',
      },
      {
        label: '12  (karena 20 / 3 = 6 lalu 6 * 2 = 12)',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah operator. % adalah modulo (sisa bagi, yaitu 2), bukan hasil bagi bulat (/).',
      },
    ],
  },
  {
    id: 'cpp2-mod-2',
    priorityTag: 'Modulo (%) dengan Kurung & int Division',
    expressionPrompt: 'int a = 20 % (3 * 2);\nint b = 7 / 2;',
    helperNote: 'Perhatikan tanda kurung pada a dan pemotongan desimal int pada b.',
    options: [
      {
        label: 'a bernilai 2 (20 % 6) dan b bernilai 3 (desimal .5 terpotong karena bertipe int)',
        isCorrect: true,
        delta: { compilerStability: 12, logicHp: 10 },
        explanation:
          'Sempurna! Pada a, kurung (3 * 2) = 6 sehingga 20 % 6 = 2. Pada b, pembagian dua int (7 / 2) membuang pecahan desimal menjadi 3.',
      },
      {
        label: 'a bernilai 4 dan b bernilai 3.5',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Keliru ganda: kurung pada 20 % (3 * 2) menghasilkan 2, dan variabel bertipe int tidak dapat menyimpan .5.',
      },
      {
        label: 'a bernilai 2 dan b bernilai 4 (dibulatkan ke atas)',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah. Pembagian int di C++ selalu memotong (truncate) ke bawah mendekati nol, bukan membulatkan ke atas.',
      },
    ],
  },
];

export const CPP_STAGE3_CHALLENGES: CppStage3Challenge[] = [
  {
    id: 'cpp3-rel-eq',
    gateTag: 'Operator Relasi == vs !=',
    scenario:
      'Diketahui int x = 15; dan int y = 15;. Bagaimana hasil evaluasi dua ekspresi relasi di bawah ketika dicetak dengan cout?',
    codeSnippet: `cout << (x == y) << " dan " << (x != y);`,
    options: [
      {
        label: '1 dan 0  (karena x sama dengan y bernilai true/1, sedangkan x != y bernilai false/0)',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          'Benar! 15 == 15 adalah benar (1), sedangkan 15 != 15 (tidak sama dengan) adalah salah (0).',
      },
      {
        label: 'true dan false sebagai angka 15 dan 0',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Kurang tepat. Operator relasi menghasilkan nilai kebenaran boolean/integer 1 atau 0, bukan nilai operand 15.',
      },
      {
        label: '0 dan 1',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Terbalik! Karena x dan y sama-sama 15, == bernilai 1 dan != bernilai 0.',
      },
    ],
  },
  {
    id: 'cpp3-and-gate',
    gateTag: 'Gerbang Logika && (AND)',
    scenario:
      'Syarat kelulusan Lab C++: nilai >= 75 DAN hadir >= 80. Saat ini nilai = 82 dan hadir = 70.',
    codeSnippet: `bool lulus = (nilai >= 75) && (hadir >= 80);
cout << lulus;`,
    options: [
      {
        label: '0  (karena syarat pertama 1, tetapi syarat kedua 0; operator && mewajibkan keduanya 1)',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          'Tepat! (82 >= 75) adalah 1, namun (70 >= 80) adalah 0. Karena 1 && 0 = 0, maka lulus bernilai 0 (false).',
      },
      {
        label: '1  (karena nilai sudah memenuhi batas 75 ke atas)',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Salah operator logika. Itu hanya bernilai 1 jika memakai || (OR). Operator && (AND) menuntut semua syarat benar.',
      },
      {
        label: '82  (nilai terbesar yang diambil)',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Keliru. Variabel bool hanya bernilai 1 (true) atau 0 (false).',
      },
    ],
  },
  {
    id: 'cpp3-or-gate',
    gateTag: 'Gerbang Logika || (OR)',
    scenario:
      'Gerbang darurat terbuka jika (kode == 99) ATAU (aksesAdmin == 1). Nilai saat ini kode = 10 dan aksesAdmin = 1.',
    codeSnippet: `int buka = (kode == 99) || (aksesAdmin == 1);`,
    options: [
      {
        label: '1  (karena kondisi kanan bernilai 1, dan operator || cukup salah satu benar)',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          'Benar! (10 == 99) = 0, tetapi (1 == 1) = 1. Operasi 0 || 1 menghasilkan 1 (true).',
      },
      {
        label: '0  (karena kode bukan 99)',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Keliru. Pada operator || (OR), meskipun sisi kiri 0, selama sisi kanan 1 maka hasil akhirnya tetap 1.',
      },
      {
        label: '99  (mengembalikan nilai pembanding sebelah kiri)',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah. Ekspresi relasi dan logika di C++ selalu menghasilkan 1 atau 0.',
      },
    ],
  },
  {
    id: 'cpp3-combined-priority',
    gateTag: 'Aritmatika + Relasi + Logika',
    scenario:
      'Diberikan int p = 4; int q = 6;. Evaluasi ekspresi gabungan aritmatika, relasi, dan logika berikut:',
    codeSnippet: `int hasil = (p * 2 < q + 3) && (q % 2 == 0);`,
    options: [
      {
        label: '1  (karena 8 < 9 adalah 1 DAN sisa bagi 6 % 2 == 0 juga 1)',
        isCorrect: true,
        delta: { compilerStability: 12, logicHp: 10 },
        explanation:
          'Brilian! p * 2 = 8 dan q + 3 = 9 sehingga (8 < 9) = 1. Lalu q % 2 = 0 sehingga (0 == 0) = 1. Akhirnya 1 && 1 = 1.',
      },
      {
        label: '0  (karena 6 % 2 bernilai 0)',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Perhatikan! Nilai 6 % 2 memang 0, tetapi kondisi yang diuji adalah (0 == 0) yang bernilai benar (1).',
      },
      {
        label: '0  (karena 8 tidak lebih kecil dari 9)',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah hitung: 8 memang lebih kecil dari 9, jadi sisi kiri bernilai 1.',
      },
    ],
  },
];

export const CPP_STAGE4_CHALLENGES: CppStage4Challenge[] = [
  {
    id: 'cpp4-right-to-left',
    assignTag: 'Assignment Kanan → Kiri & Negasi !',
    scenario:
      'Telusuri nilai variabel a, b, dan c setelah ketiga baris penugasan C++ berikut dijalankan secara berurutan:',
    codeSnippet: `int a = 2;
int b = (a + 8 < 12);
int c = !(b);`,
    options: [
      {
        label: 'a = 2, b = 1 (karena 2 + 8 = 10 < 12), dan c = 0 (negasi dari 1)',
        isCorrect: true,
        delta: { compilerStability: 12, logicHp: 10 },
        explanation:
          'Tepat! Evaluasi kanan ke kiri: a mendapat 2; b mendapat hasil (10 < 12) = 1; lalu c mendapat !(1) = 0.',
      },
      {
        label: 'a = 2, b = 10, dan c = -10',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Keliru. Pada b = (a + 8 < 12), operator < menghasilkan nilai logika 1 (true), bukan 10. Dan ! bukan tanda minus aritmatika.',
      },
      {
        label: 'a = 2, b = 0, dan c = 1',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Salah perbandingan: a + 8 = 10 memang lebih kecil dari 12, jadi b = 1 dan c = !(1) = 0.',
      },
    ],
  },
  {
    id: 'cpp4-assign-direction',
    assignTag: 'Arah Operator =',
    scenario:
      'Mengapa penulisan `a + 8 = 10;` atau `2 = a;` ditolak oleh kompilator C++, sedangkan `a = a + 8;` sah dijalankan?',
    codeSnippet: `int a = 2;
a = a + 8;   // Sah
// 2 = a;    // Compile Error!`,
    options: [
      {
        label: 'Operator = menyalin nilai dari sisi kanan ke variabel penampung di sisi kiri, bukan persamaan matematika dua arah',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          'Benar! Sisi kiri = wajib berupa variabel (lokasi memori) penerima nilai, sedangkan sisi kanan berisi nilai atau ekspresi yang dihitung dulu.',
      },
      {
        label: 'Karena C++ melarang angka 2 muncul sebelum tanda sama dengan di seluruh baris program',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Bukan itu alasannya; 2 < a boleh saja pada ekspresi relasi, yang dilarang adalah menjadikannya target penugasan (=).',
      },
      {
        label: 'Karena a = a + 8 selalu menghasilkan nilai bool 0',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah. a = a + 8 mengambil nilai lama a (2), menambahkannya dengan 8 menjadi 10, lalu menyimpannya kembali ke a.',
      },
    ],
  },
  {
    id: 'cpp4-bool-status',
    assignTag: 'Bool sebagai Penanda Proses',
    scenario:
      'Sebuah modul mesin memakai `bool selesai = false;` untuk menandai proses belum rampung. Baris mana yang mencetak `1` saat proses MASIH berjalan?',
    codeSnippet: `bool selesai = false;`,
    options: [
      {
        label: 'cout << !selesai;  (karena !false bernilai true atau 1)',
        isCorrect: true,
        delta: { compilerStability: 10, logicHp: 10 },
        explanation:
          'Akurat! Saat selesai bernilai false (0), ekspresi !selesai membaliknya menjadi true (1) sebagai tanda proses masih berjalan.',
      },
      {
        label: 'cout << selesai;  (karena bool selalu bernilai 1)',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Salah. Karena selesai bernilai false, cout << selesai akan mencetak 0, bukan 1.',
      },
      {
        label: 'cout << (selesai == true);',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Keliru. Membandingkan false == true menghasilkan 0.',
      },
    ],
  },
];

export const CPP_BOSS_CHALLENGES: CppBossChallenge[] = [
  {
    id: 'cpp-boss-1',
    focusTag: 'Prediksi Output cout Lengkap',
    scenario:
      'Seorang programmer pemula menjalankan cuplikan kode C++ berikut tanpa input eksternal.',
    codeSnippet: `int x = 10 + 4 * 2 / 4;
int y = 20 % 3 * 2;
bool cek = (x == 12) && !(y == 2);
cout << x << "-" << y << "-" << cek;`,
    question: 'Apa output tepat yang tampil pada layar konsol cout?',
    options: [
      {
        label: '12-4-1',
        isCorrect: true,
        delta: { compilerStability: 12, logicHp: 12 },
        explanation:
          'Sempurna! x = 10 + 2 = 12. y = 2 * 2 = 4. Lalu (12 == 12) = 1 dan !(4 == 2) = !(0) = 1, sehingga cek = 1 && 1 = 1.',
      },
      {
        label: '7-2-0',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Salah prioritas! Tanpa kurung, 10 + 4 * 2 / 4 adalah 12 (bukan 7), dan 20 % 3 * 2 adalah 4 (bukan 2).',
      },
      {
        label: '12-4-0',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Cek lagi !(y == 2): karena y = 4, (4 == 2) bernilai false (0), dan negasinya !(0) bernilai true (1)!',
      },
    ],
  },
  {
    id: 'cpp-boss-2',
    focusTag: 'Deteksi Bug Logika = vs ==',
    scenario:
      'Seorang siswa menulis syarat pengecekan status selesai, tetapi output layar selalu salah meskipun sudah selesai.',
    codeSnippet: `int status = 0;
if (status = 1) {
  cout << "Lanjut";
}`,
    question: 'Bug logika fatal apa yang terjadi pada baris `if (status = 1)`?',
    options: [
      {
        label: 'Memakai operator penugasan (=) alih-alih relasi (==), sehingga status ditimpa menjadi 1 dan kondisi selalu dianggap benar',
        isCorrect: true,
        delta: { compilerStability: 12, logicHp: 12 },
        explanation:
          'Tepat! status = 1 menugaskan angka 1 ke status dari kanan ke kiri, membuat kondisi if selalu bernilai 1 (true). Seharusnya if (status == 1).',
      },
      {
        label: 'Variabel int tidak boleh diperiksa di dalam blok percabangan if',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Salah. Variabel int boleh dibandingkan di if asalkan memakai operator relasi seperti ==, !=, <, atau >.',
      },
      {
        label: 'Perintah cout tidak boleh berada di dalam tanda kurung kurawal',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Keliru. Blok { ... } memang tempat standar menuliskan aksi cout di dalam percabangan if.',
      },
    ],
  },
  {
    id: 'cpp-boss-3',
    focusTag: 'Presisi float vs int & Array',
    scenario:
      'Program ingin menyimpan rata-rata dari 2 nilai ujian bulat (nilai1 = 85, nilai2 = 86) dan menampilkan angka desimal 85.5.',
    codeSnippet: `int nilai1 = 85, nilai2 = 86;
float rata = (nilai1 + nilai2) / 2;
cout << rata;`,
    question:
      'Mengapa hasil yang tampil tetap 85 (bukan 85.5), dan bagaimana perbaikannya?',
    options: [
      {
        label: 'Karena (nilai1 + nilai2) dan 2 sama-sama bertipe int sehingga pembagian membuang .5; ubah pembagi menjadi 2.0',
        isCorrect: true,
        delta: { compilerStability: 12, logicHp: 12 },
        explanation:
          'Brilian! Pembagian int / int di C++ dilakukan sebagai integer division sebelum disimpan ke float. Mengubah / 2 menjadi / 2.0 memicu pembagian float sehingga hasilnya 85.5.',
      },
      {
        label: 'Karena tipe float hanya mampu menyimpan maksimal 2 digit angka',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Salah. float mampu menampung angka pecahan jauh lebih besar; akar masalahnya adalah pembagian int / int di sisi kanan.',
      },
      {
        label: 'Karena tanda kurung (nilai1 + nilai2) harus dihapus menjadi nilai1 + nilai2 / 2.0',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Berbahaya! Menghapus tanda kurung membuat nilai2 / 2.0 dikerjakan lebih dulu, hasilnya 85 + 43 = 128.',
      },
    ],
  },
  {
    id: 'cpp-boss-4',
    focusTag: 'Trace Assignment & Ekspresi Gabungan',
    scenario:
      'Amati program singkat berikut saat dijalankan dengan nilai awal `a = 5`:',
    codeSnippet: `int a = 5;
int b = (a * 2 > 8) || (a % 2 == 0);
int c = !(b) + 10;
cout << b << ":" << c;`,
    question: 'Nilai apakah yang akan dicetak oleh `cout << b << ":" << c;`?',
    options: [
      {
        label: '1:10  (karena b = 1 || 0 = 1, sehingga !(b) = 0 dan c = 0 + 10 = 10)',
        isCorrect: true,
        delta: { compilerStability: 14, logicHp: 12 },
        explanation:
          'Luar biasa! (5 * 2 > 8) = (10 > 8) = 1; 1 || 0 = 1 sehingga b = 1. Lalu !(1) = 0, dan c = 0 + 10 = 10. Outputnya 1:10.',
      },
      {
        label: '0:11  (karena 5 % 2 bukan 0, sehingga b = 0 dan !(0) + 10 = 11)',
        isCorrect: false,
        delta: { compilerStability: -15, logicHp: -15 },
        explanation:
          'Perhatikan operator || (OR)! Walaupun 5 % 2 == 0 salah (0), sisi kiri 10 > 8 bernilai 1, sehingga 1 || 0 menghasilkan b = 1.',
      },
      {
        label: '1:9  (karena !b mengurangi nilai 10 sebesar 1)',
        isCorrect: false,
        delta: { compilerStability: -12, logicHp: -12 },
        explanation:
          'Keliru. ! adalah negasi logika yang mengubah 1 menjadi 0, bukan tanda negatif (-1). Jadi 0 + 10 = 10.',
      },
    ],
  },
];
