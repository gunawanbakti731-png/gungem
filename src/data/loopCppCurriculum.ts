import { StageMeta } from '../types/game';

export const LOOP_HERO_IMAGE = '/src/assets/images/loop_cpp_hero_1796951983367.jpg';
export const LOOP_MATERI_IMAGE = '/src/assets/images/materi_perulangan_cpp_1796951982967.jpg';

export interface LoopStabilityMeters {
  loopStability: number;
  terminationHp: number;
}

export interface LoopChallengeOption {
  label: string;
  isCorrect: boolean;
  delta: LoopStabilityMeters;
  explanation: string;
}

export interface LoopStage1Challenge {
  id: string;
  focusTag: string;
  question: string;
  codeSnippet: string;
  options: LoopChallengeOption[];
}

export interface LoopStage2Challenge {
  id: string;
  trackTag: string;
  scenario: string;
  codeSnippet: string;
  options: LoopChallengeOption[];
}

export interface LoopStage3Challenge {
  id: string;
  evalTag: string;
  scenario: string;
  codeSnippet: string;
  options: LoopChallengeOption[];
}

export interface LoopStage4Challenge {
  id: string;
  matrixTag: string;
  scenario: string;
  codeSnippet: string;
  options: LoopChallengeOption[];
}

export interface LoopBossChallenge {
  id: string;
  focusTag: string;
  scenario: string;
  codeSnippet: string;
  question: string;
  options: LoopChallengeOption[];
}

export const LOOP_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Anatomi Loop',
    location: 'Zona 4 Bagian Penyusun Perulangan & Pencegahan Infinite Loop',
    summary:
      'Kuasai alasan struktur kontrol perulangan serta 4 bagian penyusunnya: Inisialisasi, Proses, Iterasi (++/--), dan Terminasi agar terhindar dari infinite loop.',
    xpReward: 160,
    badgeTitle: 'Penjaga Anatomi Loop',
    badgeSubtitle: 'Tepat memetakan Inisialisasi, Proses, Iterasi, dan Terminasi bebas infinite loop',
    studyVisual: {
      imageUrl: LOOP_MATERI_IMAGE,
      alt: 'Diagram 4 bagian utama perulangan C++: Inisialisasi, Proses, Iterasi, dan Terminasi',
      caption:
        'Setiap perulangan sehat membutuhkan Inisialisasi awal, Proses badan loop, Iterasi pengubah pencacah, dan syarat Terminasi yang bisa tercapai.',
    },
    diagramKey: 'LOOP_ANATOMY_PARTS',
    studyNotes: [
      {
        heading: 'Mengapa Memakai Struktur Kontrol Perulangan?',
        points: [
          'Struktur kontrol perulangan mengeksekusi proses secara berulang (seperti mencetak deret matematika, mengolah data berulang, atau menampilkan menu berulang) tanpa menulis baris kode yang sama berkali-kali.',
        ],
      },
      {
        heading: '4 Bagian Utama Penyusun Perulangan',
        points: [
          '1. Inisialisasi: pemberian nilai atau kondisi awal variabel sebelum perulangan dimulai (misalnya int i = 1;).',
          '2. Proses: pernyataan atau aksi yang dijalankan berulang di dalam badan perulangan ({ ... }).',
          '3. Iterasi: perubahan nilai kondisi/pencacah (penambahan ++ atau pengurangan --) agar perulangan bergerak mendekati batas berhenti.',
          '4. Terminasi / Kondisi Perulangan: syarat berhenti yang sangat penting agar program tidak terjebak perulangan tanpa henti (infinite loop).',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Lintasan FOR Menaik & Menurun',
    location: 'Sirkuit Pencacah Terhitung (for Naik & for Turun)',
    summary:
      'Atur nilai awal, kondisi batas (<= vs <), dan arah iterasi (n++ vs n--) pada perintah FOR ketika jumlah perulangan sudah diketahui secara pasti.',
    xpReward: 180,
    badgeTitle: 'Navigator Sirkuit FOR',
    badgeSubtitle: 'Presisi mengatur FOR menaik, FOR menurun, dan batas <= vs <',
    studyVisual: {
      imageUrl: LOOP_MATERI_IMAGE,
      alt: 'Diagram struktur perulangan FOR menaik dan menurun di C++',
      caption:
        'Perintah FOR dipakai saat jumlah putaran pasti: header for (inisialisasi; kondisi; iterasi) merangkum kontrol loop dalam satu baris.',
    },
    diagramKey: 'LOOP_FOR_UP_DOWN',
    studyNotes: [
      {
        heading: 'Kapan Menggunakan Perintah FOR?',
        points: [
          'Perintah FOR ideal saat jumlah perulangan sudah diketahui secara pasti karena memiliki variabel indeks, nilai awal, kondisi batas, dan iterasi sekaligus.',
        ],
      },
      {
        heading: 'FOR Menaik vs FOR Menurun',
        points: [
          'FOR Menaik: for (n = 1; n <= 10; n++) mencetak angka 1 sampai 10 (10 putaran). Jika memakai < 10, angka 10 tidak ikut tercetak.',
          'FOR Menurun: for (variabel = nilai_akhir; kondisi; variabel--) misalnya for (n = 10; n >= 1; n--) untuk menghitung mundur dari 10 ke 1.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Ruang Evaluasi WHILE vs DO ... WHILE',
    location: 'Gerbang Uji Awal vs Uji Akhir & Pelacakan Akumulator T, N, X',
    summary:
      'Bedakan pemeriksaan kondisi di awal (while) dan di akhir (do...while), lacak akumulator T, N, X menuju T = 120, cetak "C++" 15x, serta rancang menu & login.',
    xpReward: 190,
    badgeTitle: 'Analis WHILE & DO-WHILE',
    badgeSubtitle: 'Cermat melacak uji awal/akhir, akumulator T-N-X, dan validasi login',
    studyVisual: {
      imageUrl: LOOP_MATERI_IMAGE,
      alt: 'Perbandingan diagram alir WHILE (uji awal) dan DO WHILE (uji akhir)',
      caption:
        'WHILE memeriksa kondisi di awal sebelum badan berjalan; DO...WHILE menjalankan badan minimal 1 kali lalu menguji kondisi di akhir.',
    },
    diagramKey: 'LOOP_WHILE_DOWHILE',
    studyNotes: [
      {
        heading: 'Perintah WHILE (Pemeriksaan Kondisi di Awal)',
        points: [
          'WHILE memeriksa kondisi di awal blok; pernyataan dijalankan selama kondisi bernilai TRUE (misal hitung mundur i = 10 selama i > 0 dengan i--).',
          'Pelacakan akumulator: pola T = T + N; N = N + X; X = X + 5; dijalankan berulang hingga kondisi terminasi T <= 100 bernilai FALSE (T > 100), misalnya mencapai T = 120.',
        ],
      },
      {
        heading: 'Perintah DO ... WHILE (Pemeriksaan Kondisi di Akhir)',
        points: [
          'DO ... WHILE memeriksa kondisi di akhir blok (do { ... } while (kondisi);), sehingga badan perulangan pasti dijalankan minimal satu kali.',
          'Contoh klasik: mencetak "C++" sebanyak 15 kali dari i = 0 hingga i < 15, struktur menu berulang, serta validasi login user dan password.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Matriks Perulangan Bersarang (Nested Loop)',
    location: 'Pabrik Pola Baris (x) & Kolom (y) · Matriks 1234 & Segitiga #',
    summary:
      'Konfigurasikan perulangan luar (baris x) dan perulangan dalam (kolom y) menggunakan Nested FOR, Nested WHILE, dan Nested DO WHILE untuk matriks 1234 serta segitiga #.',
    xpReward: 200,
    badgeTitle: 'Arsitek Nested Loop',
    badgeSubtitle: 'Mengendalikan koordinat baris dan kolom pada perulangan bersarang',
    studyVisual: {
      imageUrl: LOOP_MATERI_IMAGE,
      alt: 'Ilustrasi matriks nested loop 3 baris dan 4 kolom menghasilkan 1234 dan segitiga #',
      caption:
        'Setiap 1 kali perulangan luar (x) bergerak, perulangan dalam (y) menyelesaikan seluruh siklusnya dari awal hingga batas.',
    },
    diagramKey: 'LOOP_NESTED_MATRIX',
    studyNotes: [
      {
        heading: 'Cara Kerja Perulangan Bersarang (Nested Looping)',
        points: [
          'Nested Looping menempatkan satu blok perulangan di dalam blok perulangan lain—bisa memakai Nested FOR, Nested WHILE, maupun Nested DO WHILE.',
          'Setiap kali variabel luar (baris x) maju 1 langkah, variabel dalam (kolom y) direset ke nilai awal dan berputar penuh sebelum pindah baris (cout << endl;).',
        ],
      },
      {
        heading: 'Pola Matriks 1234 & Segitiga Simbol #',
        points: [
          'Jika perulangan luar x = 1..3 (3 baris) membungkus perulangan dalam y = 1..4 yang mencetak y, hasilnya adalah tiga baris bertuliskan 1234.',
          'Jika batas perulangan dalam bergantung pada baris luar (y <= x) dan mencetak "#", maka terbentuk pola segitiga "#" bertingkat: #, ##, ###, dan seterusnya.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5 (Boss)',
    title: 'Sidang Arsitek Iterasi C++',
    location: 'Arena Debugging Loop & Jembatan Menuju Struktur Data',
    summary:
      'Selesaikan studi kasus tracing output loop, debugging kode perulangan C++, serta pengantar pemisahan struktur data statis (array) vs dinamis (list & stack).',
    xpReward: 250,
    badgeTitle: 'Grandmaster Mesin Iterasi C++',
    badgeSubtitle: 'Menaklukkan struktur kontrol perulangan dan pengantar struktur data',
    studyVisual: {
      imageUrl: LOOP_MATERI_IMAGE,
      alt: 'Ringkasan struktur kontrol perulangan C++ menuju struktur data array, list, dan stack',
      caption:
        'Struktur kontrol perulangan menjadi mesin penggerak utama untuk mengisi, membaca, dan mengolah struktur data statis (array) maupun dinamis (list, stack).',
    },
    diagramKey: 'LOOP_BOSS_DATA_BRIDGE',
    studyNotes: [
      {
        heading: 'Checklist Debugging Kode Perulangan C++',
        points: [
          '1. Pastikan variabel pencacah diinisialisasi sebelum dipakai dan direset pada inner loop jika memakai nested loop.',
          '2. Periksa arah iterasi (++ vs --) agar searah menuju kondisi terminasi dan tidak menimbulkan infinite loop.',
          '3. Pilih WHILE jika ada peluang 0 eksekusi, DO...WHILE jika wajib minimal 1 eksekusi (menu/login), dan FOR jika jumlah putaran pasti.',
        ],
      },
      {
        heading: 'Jembatan Menuju Struktur Data (Statis vs Dinamis)',
        points: [
          'Struktur data statis (Array): ukuran tetap saat deklarasi, elemen berurutan diindeks 0..n-1, dan hampir selalu diproses dengan perulangan FOR.',
          'Struktur data dinamis (List dan Stack): ukuran dapat bertambah atau berkurang saat runtime menggunakan node/pointer dan ditelusuri dengan WHILE / DO...WHILE.',
        ],
      },
    ],
  },
];

export const LOOP_STAGE1_CHALLENGES: LoopStage1Challenge[] = [
  {
    id: 'lp1-empat-bagian',
    focusTag: '4 Bagian Utama Struktur Perulangan',
    question:
      'Perhatikan potongan kode perulangan di bawah. Baris manakah yang berfungsi sebagai bagian ITERASI dan TERMINASI secara berurutan?',
    codeSnippet: `int k = 1;           // Baris A
while (k <= 5) {     // Baris B
  cout << k << " ";  // Baris C
  k++;               // Baris D
}`,
    options: [
      {
        label: 'Baris D (k++) adalah Iterasi, sedangkan Baris B (k <= 5) adalah Terminasi / Kondisi Perulangan',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Tepat! Baris A (int k = 1) adalah Inisialisasi, Baris B (k <= 5) adalah Terminasi/Kondisi, Baris C (cout) adalah Proses, dan Baris D (k++) adalah Iterasi pengubah nilai pencacah.',
      },
      {
        label: 'Baris A (int k = 1) adalah Iterasi, sedangkan Baris C (cout) adalah Terminasi',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Keliru. Baris A adalah Inisialisasi nilai awal, sedangkan Baris C adalah Proses di dalam badan perulangan.',
      },
      {
        label: 'Baris C (cout) adalah Iterasi, sedangkan Baris D (k++) adalah Inisialisasi',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. k++ mengubah nilai k pada setiap putaran sehingga berperan sebagai Iterasi.',
      },
    ],
  },
  {
    id: 'lp1-infinite-loop',
    focusTag: 'Jebakan Infinite Loop',
    question:
      'Mengapa potongan kode di bawah terjebak dalam perulangan tanpa henti (infinite loop)?',
    codeSnippet: `int hitung = 1;
while (hitung <= 4) {
  cout << "Putaran " << hitung << endl;
}`,
    options: [
      {
        label: 'Karena tidak ada bagian Iterasi (seperti hitung++) sehingga nilai hitung tetap 1 dan syarat (1 <= 4) selalu TRUE',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Benar! Tanpa perubahan nilai pencacah (Iterasi), kondisi terminasi hitung <= 4 tidak pernah berubah menjadi FALSE sehingga loop berjalan tanpa henti.',
      },
      {
        label: 'Karena kondisi while (hitung <= 4) seharusnya ditulis dengan tanda kurung siku [ ]',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Salah. Sintaks kondisi while tetap memakai tanda kurung biasa ( ). Masalahnya ada pada hilangnya instruksi Iterasi.',
      },
      {
        label: 'Karena perintah cout tidak boleh digunakan di dalam struktur kontrol while',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Keliru. cout justru merupakan bagian Proses yang umum dijalankan di dalam badan perulangan.',
      },
    ],
  },
  {
    id: 'lp1-arah-iterasi',
    focusTag: 'Keselarasan Iterasi & Terminasi',
    question:
      'Seorang siswa menulis inisialisasi int mundur = 5; dengan syarat while (mundur >= 1). Perubahan iterasi mana yang mencegah infinite loop?',
    codeSnippet: `int mundur = 5;
while (mundur >= 1) {
  cout << mundur << " ";
  // <-- Pilihan Iterasi
}`,
    options: [
      {
        label: 'mundur--; karena nilai awal 5 harus diturunkan agar suatu saat < 1 dan loop berhenti',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Akurat! Dari nilai 5 menuju batas >= 1, pencacah harus berkurang (mundur--) hingga menyentuh 0 (0 >= 1 bernilai FALSE). Jika memakai mundur++, nilai membesar ke 6, 7, 8... tanpa henti!',
      },
      {
        label: 'mundur++; agar nilai pencacah terus bertambah besar di atas 5',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Bahaya infinite loop! Jika mundur menjadi 6, 7, 8, kondisi mundur >= 1 akan selalu TRUE selamanya.',
      },
      {
        label: 'mundur = 5; agar nilai pencacah tetap stabil di angka awal',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Keliru. Menetapkan mundur = 5 di setiap putaran membuat syarat >= 1 selalu TRUE.',
      },
    ],
  },
];

export const LOOP_STAGE2_CHALLENGES: LoopStage2Challenge[] = [
  {
    id: 'lp2-for-naik-batas',
    trackTag: 'FOR Menaik: <= vs <',
    scenario:
      'Bandingkan kedua header FOR berikut saat ingin mencetak deret angka mulai dari 1 hingga tepat berhenti di 10.',
    codeSnippet: `// Kode A:
for (int n = 1; n <= 10; n++) { cout << n << " "; }
// Kode B:
for (int n = 1; n < 10; n++)  { cout << n << " "; }`,
    options: [
      {
        label: 'Kode A mencetak 1..10 (10 angka) karena <= 10 menyertakan 10; Kode B hanya mencetak 1..9 (9 angka)',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Tepat! Operator <= berarti kurang dari atau sama dengan (10 <= 10 TRUE), sedangkan < berarti kurang dari (10 < 10 FALSE sehingga 10 tidak dicetak).',
      },
      {
        label: 'Kode A dan Kode B sama-sama mencetak 1..10 karena keduanya dimulai dari n = 1',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Salah. Saat n mencapai 10, syarat n < 10 bernilai FALSE sehingga iterasi ke-10 tidak dijalankan pada Kode B.',
      },
      {
        label: 'Kode B mencetak 1..11 sedangkan Kode A mencetak 1..10',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Keliru. Simbol < justru membatasi loop berhenti satu langkah lebih awal sebelum angka 10.',
      },
    ],
  },
  {
    id: 'lp2-for-menurun',
    trackTag: 'FOR Menurun (Decrement)',
    scenario:
      'Lintasan mundur harus mencetak "10 8 6 4 2" menggunakan struktur FOR menurun. Manakah header FOR yang tepat?',
    codeSnippet: `// Target output: 10 8 6 4 2
for ( /* ... */ ) {
  cout << n << " ";
}`,
    options: [
      {
        label: 'for (int n = 10; n >= 2; n -= 2)',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Sempurna! Dimulai dari nilai_akhir = 10, bertahan selama n >= 2, dan berkurang 2 setiap putaran (10, 8, 6, 4, 2; lalu 0 >= 2 FALSE dan berhenti).',
      },
      {
        label: 'for (int n = 10; n <= 2; n--)',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Salah! Saat n = 10, kondisi 10 <= 2 langsung bernilai FALSE sehingga loop tidak berjalan sama sekali.',
      },
      {
        label: 'for (int n = 10; n >= 2; n++)',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Bahaya infinite loop! Nilai awal 10 terus naik (11, 12, ...) dan tidak pernah < 2.',
      },
    ],
  },
  {
    id: 'lp2-for-nilai-akhir',
    trackTag: 'Nilai Variabel Indeks Setelah FOR Selesai',
    scenario:
      'Setelah perulangan for (n = 1; n <= 5; n++) selesai sepenuhnya, berapakah nilai terakhir yang tersimpan di dalam variabel n?',
    codeSnippet: `int n;
for (n = 1; n <= 5; n++) {
  cout << n << " ";
}
cout << "| Akhir n=" << n;`,
    options: [
      {
        label: '1 2 3 4 5 | Akhir n=6, karena n++ menaikkan 5 menjadi 6 sebelum syarat (6 <= 5) gagal',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Tepat sekali! Setelah mencetak 5, perintah iterasi n++ mengubah n menjadi 6. Kemudian kondisi 6 <= 5 dicek dan bernilai FALSE sehingga loop berhenti dengan n = 6.',
      },
      {
        label: '1 2 3 4 5 | Akhir n=5, karena iterasi berhenti tepat setelah mencetak angka 5',
        isCorrect: false,
        delta: { loopStability: -14, terminationHp: -14 },
        explanation:
          'Keliru. Di dalam FOR, iterasi (n++) tetap berjalan setelah proses badan selesai sebelum kondisi diuji lagi.',
      },
      {
        label: '1 2 3 4 | Akhir n=5, karena 5 <= 5 dianggap batas berhenti tanpa dicetak',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. Karena memakai <=, saat n = 5 syarat 5 <= 5 masih TRUE sehingga 5 ikut dicetak.',
      },
    ],
  },
];

export const LOOP_STAGE3_CHALLENGES: LoopStage3Challenge[] = [
  {
    id: 'lp3-while-akumulator',
    evalTag: 'Trace Akumulator WHILE (T, N, X)',
    scenario:
      'Lacak jejak nilai T, N, dan X pada loop WHILE berikut dengan nilai awal T = 0, N = 25, X = 0. Di putaran ke berapa loop berhenti dan berapa nilai T akhirnya?',
    codeSnippet: `int T = 0, N = 25, X = 0;
while (T <= 100) {
  T = T + N;
  N = N + X;
  X = X + 5;
}`,
    options: [
      {
        label: 'Berhenti setelah 4 putaran dengan nilai akhir T = 120 (urutan T: 25 -> 50 -> 80 -> 120 > 100)',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Akurat! Putaran 1: T=25, N=25, X=5. Putaran 2: T=50, N=30, X=10. Putaran 3: T=80, N=40, X=15. Putaran 4: T=120, N=55, X=20. Cek (120 <= 100) FALSE sehingga loop berhenti di T = 120!',
      },
      {
        label: 'Berhenti setelah 3 putaran dengan nilai akhir T = 80 karena mendekati 100',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Keliru. Saat T = 80, kondisi (80 <= 100) masih TRUE sehingga loop masuk ke putaran ke-4.',
      },
      {
        label: 'Berhenti tepat pada nilai T = 100 karena kondisi while hanya berjalan hingga 100',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. T melompat dari 80 ditambah N = 40 sehingga menjadi 120, lalu kondisi 120 <= 100 bernilai FALSE.',
      },
    ],
  },
  {
    id: 'lp3-while-vs-dowhile',
    evalTag: 'Perbandingan Uji Awal WHILE vs Uji Akhir DO...WHILE',
    scenario:
      'Bandingkan perilaku kedua kode di bawah ketika keduanya memiliki kondisi awal yang langsung bernilai FALSE (i = 0 dengan syarat i > 0).',
    codeSnippet: `int i = 0;
// Blok A (while):
while (i > 0) { cout << "A"; i--; }
// Blok B (do...while):
do { cout << "B"; i--; } while (i > 0);`,
    options: [
      {
        label: 'Blok A (while) tidak mencetak apa pun (0x), sedangkan Blok B (do...while) tetap mencetak "B" 1 kali sebelum cek syarat di akhir',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Benar! WHILE menguji i > 0 di awal (0 > 0 FALSE) sehingga badan dilewati. DO...WHILE menjalankan badan minimal satu kali ("B", i menjadi -1), barulah menguji (-1 > 0 FALSE).',
      },
      {
        label: 'Baik Blok A maupun Blok B sama-sama mencetak huruf masing-masing 1 kali',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Salah. Perbedaan utama WHILE dan DO...WHILE adalah waktu pemeriksaan kondisi (awal vs akhir).',
      },
      {
        label: 'Blok B mengalami infinite loop karena i menjadi -1',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Keliru. Saat i = -1, kondisi while (i > 0) bernilai FALSE sehingga loop DO...WHILE langsung berhenti.',
      },
    ],
  },
  {
    id: 'lp3-dowhile-cpp15-login',
    evalTag: 'Aplikasi DO...WHILE (15x "C++" & Login/Menu)',
    scenario:
      'Perulangan DO...WHILE sering dipakai untuk struktur menu maupun validasi login user & password. Berapa kali kode berikut mencetak "C++" dan mengapa DO...WHILE cocok untuk form login?',
    codeSnippet: `int i = 0;
do {
  cout << "C++" << endl;
  i++;
} while (i < 15);`,
    options: [
      {
        label: 'Mencetak "C++" tepat 15 kali (i = 0 s.d. 14); DO...WHILE cocok untuk login/menu karena input harus tampil minimal 1 kali sebelum divalidasi',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Tepat! Dari i = 0 hingga 14 terdapat 15 putaran; saat i mencapai 15, (15 < 15) bernilai FALSE dan berhenti. Pada login/menu, pengguna wajib diminta mengisi username/password atau melihat menu minimal 1 kali sebelum kondisi salah memicu ulang.',
      },
      {
        label: 'Mencetak "C++" 16 kali karena do...while selalu menambah 1 putaran ekstra di luar syarat',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Keliru. Dari 0 sampai 14 (saat i = 14 dicetak lalu i++ jadi 15 -> 15 < 15 FALSE), jumlah cetaknya tepat 15 kali, bukan 16.',
      },
      {
        label: 'Mencetak "C++" 14 kali dan DO...WHILE tidak boleh dipakai untuk validasi password',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. Indeks 0 hingga 14 berjumlah 15 elemen, dan DO...WHILE adalah pilihan baku untuk menu maupun retry login.',
      },
    ],
  },
];

export const LOOP_STAGE4_CHALLENGES: LoopStage4Challenge[] = [
  {
    id: 'lp4-nested-1234',
    matrixTag: 'Nested FOR Matriks 1234 (3 Baris × 4 Kolom)',
    scenario:
      'Perhatikan struktur Nested FOR berikut. Output apakah yang terbentuk di layar?',
    codeSnippet: `for (int x = 1; x <= 3; x++) {
  for (int y = 1; y <= 4; y++) {
    cout << y;
  }
  cout << endl;
}`,
    options: [
      {
        label: 'Tiga baris masing-masing bertuliskan 1234 (1234 / 1234 / 1234)',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Benar! Loop luar (x = 1..3) menentukan jumlah baris (3 baris). Untuk setiap baris, loop dalam (y = 1..4) mencetak nilai y berurutan "1234" lalu cout << endl memindah ke baris baru.',
      },
      {
        label: 'Empat baris masing-masing bertuliskan 123',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Keliru. Jumlah baris ditentukan oleh loop luar x (3 baris), sedangkan panjang angka tiap baris ditentukan loop dalam y (1..4).',
      },
      {
        label: 'Tiga baris bertuliskan 1111, 2222, 3333',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. Yang dicetak adalah variabel dalam << y, bukan variabel luar << x.',
      },
    ],
  },
  {
    id: 'lp4-nested-triangle',
    matrixTag: 'Pola Segitiga Simbol # Bertingkat',
    scenario:
      'Agar program Nested Loop menghasilkan pola segitiga simbol # (Baris 1: #, Baris 2: ##, Baris 3: ###, Baris 4: ####), syarat batas apakah yang harus ditulis pada loop dalam y?',
    codeSnippet: `for (int x = 1; x <= 4; x++) {
  for (int y = 1; /* syarat y */; y++) {
    cout << "#";
  }
  cout << endl;
}`,
    options: [
      {
        label: 'y <= x, sehingga jumlah kolom simbol # pada tiap baris mengikuti nomor baris x',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Tepat! Saat x = 1, y berjalan 1..1 (#). Saat x = 2, y berjalan 1..2 (##). Saat x = 3 (###) dan x = 4 (####), terbentuk pola segitiga siku-siku!',
      },
      {
        label: 'y <= 4, agar semua baris memiliki 4 simbol # yang seragam',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Salah. Memakai y <= 4 akan mencetak persegi 4×4 (#### di setiap baris), bukan segitiga bertingkat.',
      },
      {
        label: 'x <= 4, sehingga loop dalam mengulang kondisi loop luar',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Bahaya infinite loop! Variabel y bertambah (y++), sedangkan syarat x <= 4 tidak pernah berubah di loop dalam.',
      },
    ],
  },
  {
    id: 'lp4-nested-while-reset',
    matrixTag: 'Nested WHILE & Reset Variabel Kolom',
    scenario:
      'Mengapa pada Nested WHILE baris y = 1; wajib ditempatkan DI DALAM blok while (x <= 3) sebelum while (y <= 4)?',
    codeSnippet: `int x = 1;
while (x <= 3) {
  int y = 1; // <-- Mengapa di sini?
  while (y <= 4) {
    cout << y;
    y++;
  }
  cout << endl;
  x++;
}`,
    options: [
      {
        label: 'Agar setiap baris baru x dimulai ulang dari kolom y = 1; jika y = 1 di luar, setelah baris 1 nilai y tetap 5 dan baris 2–3 menjadi kosong',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Sangat tepat! Berbeda dengan FOR yang otomatis mereset y = 1 di header, pada Nested WHILE (maupun Nested DO WHILE) kita wajib mereset y = 1 secara manual sebelum inner loop dimulai pada setiap baris baru.',
      },
      {
        label: 'Karena C++ melarang mendeklarasikan dua variabel berbeda di luar perulangan',
        isCorrect: false,
        delta: { loopStability: -14, terminationHp: -14 },
        explanation:
          'Keliru. C++ mengizinkan banyak deklarasi variabel di luar loop; penempatan di dalam loop luar bertujuan untuk me-reset nilai awal y di tiap baris.',
      },
      {
        label: 'Agar nilai x ikut direset menjadi 1 setiap kali loop dalam selesai',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. Yang direset adalah y (kolom), sedangkan x (baris) harus terus naik x++ hingga > 3.',
      },
    ],
  },
];

export const LOOP_BOSS_CHALLENGES: LoopBossChallenge[] = [
  {
    id: 'lp-boss-1',
    focusTag: 'Tracing Output Nested DO...WHILE & Hitung Mundur WHILE',
    scenario:
      'Analisislah gabungan hitung mundur WHILE dan pencetakan karakter pada program di bawah ini.',
    codeSnippet: `int i = 4;
while (i > 1) {
  cout << i;
  i--;
}
cout << "-";
int k = 5;
do {
  cout << k;
  k++;
} while (k < 4);`,
    question: 'Apakah output persis yang dicetak di layar?',
    options: [
      {
        label: '432-5',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Tepat sekali! Loop WHILE mencetak 4, 3, 2 (saat i = 1, syarat 1 > 1 FALSE sehingga berhenti). Setelah "-", loop DO...WHILE tetap berjalan 1 kali mencetak 5 lalu k menjadi 6 dan berhenti karena (6 < 4) FALSE -> hasil "432-5".',
      },
      {
        label: '4321-5',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Keliru. Syarat while (i > 1) tidak memakai >=, sehingga angka 1 tidak ikut dicetak.',
      },
      {
        label: '432-',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. Loop kedua adalah DO...WHILE yang memeriksa kondisi di akhir, sehingga k = 5 tetap dicetak satu kali.',
      },
    ],
  },
  {
    id: 'lp-boss-2',
    focusTag: 'Debugging Kode Perulangan C++',
    scenario:
      'Program berikut seharusnya mencetak total jumlah deret 2 + 4 + 6 = 12, tetapi malah menghasilkan 0 atau macet. Bug apakah yang terjadi?',
    codeSnippet: `int total;
for (int i = 2; i <= 6; i + 2) {
  total = total + i;
}
cout << total;`,
    question: 'Manakah perbaikan ganda yang tepat agar kode bebas infinite loop dan bernilai akurat?',
    options: [
      {
        label: 'Inisialisasi int total = 0; dan ubah iterasi i + 2 menjadi i += 2 (atau i = i + 2)',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Sempurna! Ekspresi i + 2 tanpa penugasan (=) tidak mengubah nilai i sehingga menyebabkan infinite loop. Selain itu, int total wajib diinisialisasi = 0 agar tidak menampung nilai sampah memori.',
      },
      {
        label: 'Ubah i <= 6 menjadi i < 6 dan ganti for menjadi while tanpa inisialisasi total',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Keliru. Mengubah syarat batas tetap membuat loop macet selama i tidak pernah berubah (i + 2 tanpa =).',
      },
      {
        label: 'Pindahkan cout << total ke dalam badan for agar total otomatis menjadi 0',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. Itu tidak memperbaiki bug iterasi i + 2 maupun variabel total yang belum diinisialisasi.',
      },
    ],
  },
  {
    id: 'lp-boss-3',
    focusTag: 'Tracing Total Iterasi Nested Loop',
    scenario:
      'Sebuah mesin memproses sel tabel menggunakan Nested FOR dengan jumlah baris dan kolom berbeda.',
    codeSnippet: `int langkah = 0;
for (int x = 1; x <= 3; x++) {
  for (int y = 1; y <= 4; y++) {
    langkah++;
  }
}
cout << langkah;`,
    question: 'Berapakah nilai akhir langkah yang dicetak dan pola baris-kolom apakah yang terbentuk jika mencetak y?',
    options: [
      {
        label: 'langkah = 12 (3 baris × 4 kolom), dan jika mencetak y terbentuk 3 baris 1234',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Benar! Untuk setiap 1 putaran x (total 3), loop y berputar 4 kali sehingga badan loop terdalam dijalankan 3 × 4 = 12 kali.',
      },
      {
        label: 'langkah = 7 (3 + 4 putaran), karena x dan y dijalankan terpisah satu per satu',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Keliru. Pada perulangan bersarang, jumlah putaran total adalah hasil kali (outer × inner), bukan penjumlahan.',
      },
      {
        label: 'langkah = 4, karena loop dalam y menimpa hitungan loop luar x',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Salah. Variabel langkah berada di dalam inner loop dan terus bertambah 1 setiap kali kombinasi (x, y) dijalankan.',
      },
    ],
  },
  {
    id: 'lp-boss-4',
    focusTag: 'Peralihan Kontrol Perulangan ke Struktur Data',
    scenario:
      'Setelah menguasai perulangan (FOR, WHILE, DO...WHILE), pemrogram beralih ke pengelolaan kumpulan data menggunakan struktur data statis dan dinamis.',
    codeSnippet: `int skor[5] = {80, 85, 90, 95, 100}; // Statis (Array)
for (int i = 0; i < 5; i++) {
  cout << skor[i] << " ";
}
// Bandingkan dengan List / Stack dinamis memakai while (top != nullptr)`,
    question:
      'Bagaimanakah pembagian tepat antara struktur data statis dan struktur data dinamis pada pengantar Struktur Data?',
    options: [
      {
        label: 'Array termasuk struktur data statis (ukuran tetap), sedangkan List dan Stack termasuk struktur data dinamis (dapat tumbuh/menyusut)',
        isCorrect: true,
        delta: { loopStability: 10, terminationHp: 10 },
        explanation:
          'Tepat! Struktur data statis (Array) memiliki kapasitas tetap dan mudah ditelusuri dengan indeks FOR, sedangkan struktur data dinamis (List dan Stack) fleksibel ukuran dan ditelusuri dengan WHILE / DO...WHILE.',
      },
      {
        label: 'Array termasuk struktur data dinamis, sedangkan List dan Stack termasuk struktur data statis',
        isCorrect: false,
        delta: { loopStability: -15, terminationHp: -15 },
        explanation:
          'Terbalik. Array berkapasitas statis (tetap setelah dideklarasikan), sementara List dan Stack bersifat dinamis.',
      },
      {
        label: 'Semua tipe variabel tunggal (int, char) adalah struktur data dinamis dan tidak membutuhkan perulangan',
        isCorrect: false,
        delta: { loopStability: -12, terminationHp: -12 },
        explanation:
          'Keliru. Tipe dasar menyimpan nilai tunggal; kumpulan data dikelola melalui Array (statis) serta List dan Stack (dinamis).',
      },
    ],
  },
];
