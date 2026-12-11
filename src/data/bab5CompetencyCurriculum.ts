import { StageMeta } from '../types/game';

export const BAB5_COMP_HERO_IMAGE = '/src/assets/images/bab5_competency_hero_1796991775311.jpg';
export const BAB5_COMP_MATERI_IMAGE =
  '/src/assets/images/materi_kompetensi_bab5_1796991775135.jpg';

export interface Bab5MasteryMeters {
  bab5Mastery: number;
  compilerHp: number;
}

export interface Bab5CompOption {
  label: string;
  isCorrect: boolean;
  delta: Bab5MasteryMeters;
  explanation: string;
}

export interface Bab5CompChallenge {
  id: string;
  topicTag: string;
  scenario: string;
  codeSnippet?: string;
  question: string;
  options: Bab5CompOption[];
}

export interface Bab5CompBossChallenge {
  id: string;
  examNumber: number;
  topicTag: string;
  scenario: string;
  codeSnippet?: string;
  question: string;
  options: Bab5CompOption[];
}

export const BAB5_COMP_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Tipe Data, Variabel & Array',
    location: 'Zona Tipe Data C++, Variabel, Sintaks Array 1D & Multidimensi',
    summary:
      'Kuasai identifikasi tipe data C++ (int, float, char, double), makna variabel sebagai penyimpan nilai yang dapat berubah, sintaks deklarasi array, serta pemilahan array 1D vs multidimensi.',
    xpReward: 170,
    badgeTitle: 'Arsitek Tipe & Array C++',
    badgeSubtitle: 'Tepat membedakan tipe data, variabel, deklarasi array 1D, dan multidimensi',
    studyVisual: {
      imageUrl: BAB5_COMP_MATERI_IMAGE,
      alt: 'Diagram tipe data C++, variabel, array 1 dimensi, dan array 2 dimensi',
      caption:
        'Tipe data C++ (int, float, char, double) berbeda dari kata kunci const/main/void/define; array 1D memakai satu pasangan kurung siku [].',
    },
    diagramKey: 'B5COMP_TYPE_ARRAY',
    studyNotes: [
      {
        heading: 'Tipe Data C++ & Konsep Variabel',
        points: [
          'Tipe data dasar dalam C++ meliputi int (bilangan bulat), float & double (bilangan pecahan/riil), serta char (karakter tunggal); sedangkan const, main, void, dan define bukan tipe data primitif variabel nilai.',
          'Variabel adalah nama tempat menampung nilai atau data di memori yang nilainya dapat berubah-ubah selama program berjalan (berbeda dengan konstanta yang tetap, operator, maupun fungsi main).',
        ],
      },
      {
        heading: 'Sintaks Array 1 Dimensi vs Multidimensi',
        points: [
          'Deklarasi array 1 dimensi yang benar di C++: int umursiswa[] = {18, 19, 20, 21, 22}; (memakai kurung siku [] untuk indeks dan kurung kurawal {...}; untuk daftar elemen).',
          'Array 1 dimensi memiliki satu indeks (seperti int daftarNilai[] = {...}; atau int umur[] = {...};), sedangkan array multidimensi memiliki dua indeks atau lebih (seperti int matriks[2][4];, int tabel[3][5];, dan char nama[100][100];).',
        ],
        codeSnippet: `int umursiswa[] = {18, 19, 20, 21, 22}; // Array 1D
int matriks[2][4];                      // Array 2D (Multidimensi)
char nama[100][100];                    // Array 2D karakter`,
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Persimpangan if-else if & Nested IF',
    location: 'Zona Klasifikasi Suhu, Nilai Terbesar x/y/z & Trace Nilai N',
    summary:
      'Latih percabangan banyak kondisi untuk menentukan wujud zat dari suhu (gas, cair, padat), Nested IF mencari nilai terbesar x, y, z (7, 3, 5), serta pelacakan variabel N = 75 menjadi 60.',
    xpReward: 185,
    badgeTitle: 'Navigator Percabangan C++',
    badgeSubtitle: 'Akurat menelusuri cabang if-else if-else dan Nested IF di C++',
    studyVisual: {
      imageUrl: BAB5_COMP_MATERI_IMAGE,
      alt: 'Diagram alur percabangan if-else if-else suhu wujud zat dan Nested IF',
      caption:
        'suhu > 100 -> "gas", else if (suhu > 0) -> "cair", else -> "padat". Pelacakan Nested IF menguji cabang dalam cabang.',
    },
    diagramKey: 'B5COMP_BRANCH_NESTED',
    studyNotes: [
      {
        heading: 'Percabangan Banyak Kondisi (if - else if - else)',
        points: [
          'Pada klasifikasi wujud zat berdasarkan suhu: jika suhu > 100 dicetak "gas"; else if (suhu > 0) dicetak "cair"; selain itu (<= 0) dicetak "padat".',
          'Kondisi diperiksa dari atas ke bawah; begitu satu kondisi bernilai benar, blok tersebut dieksekusi dan cabang else if/else di bawahnya dilewati.',
        ],
        codeSnippet: `if (suhu > 100) {
  cout << "gas";
} else if (suhu > 0) {
  cout << "cair";
} else {
  cout << "padat";
}`,
      },
      {
        heading: 'Nested IF & Manipulasi Nilai Variabel N',
        points: [
          'Percabangan bersarang (Nested IF) dapat membandingkan tiga nilai x = 7, y = 3, z = 5: x > y (7 > 3 benar), lalu x > z (7 > 5 benar) sehingga nilai terbesar adalah 7.',
          'Pada pelacakan variabel N dengan input N = 75: kondisi if (N > 50) benar sehingga blok if dijalankan (N = N + 10 -> 85), lalu instruksi di luar blok if tetap dijalankan berurutan (N = N - 25 -> 60).',
        ],
        codeSnippet: `int N = 75;
if (N > 50) {
  N = N + 10; // N menjadi 85
}
N = N - 25;   // N menjadi 60
cout << N;    // Output: 60`,
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Mesin Perulangan FOR, DO WHILE & WHILE',
    location: 'Zona Counter FOR, Deret 1..512 DO WHILE & Trace T, N, X',
    summary:
      'Bedakan peran counter pada FOR, tentukan syarat berhenti while (a <= 512); pada DO WHILE deret pangkat dua, serta lacak nilai T, N, X hingga T = 120.',
    xpReward: 195,
    badgeTitle: 'Inspektur Mesin Iterasi Bab 5',
    badgeSubtitle: 'Presisi melacak FOR, kondisi akhir DO WHILE, dan trace variabel WHILE',
    studyVisual: {
      imageUrl: BAB5_COMP_MATERI_IMAGE,
      alt: 'Diagram perulangan FOR, DO WHILE deret pangkat dua, dan trace WHILE T N X',
      caption:
        'WHILE (T <= 100) dengan N=10, X=10 berhenti saat T mencapai 120 pada iterasi keempat.',
    },
    diagramKey: 'B5COMP_LOOP_TRACE',
    studyNotes: [
      {
        heading: 'Perulangan FOR vs DO WHILE',
        points: [
          'Perulangan FOR digunakan ketika jumlah pengulangan sudah diketahui sejak awal dengan bantuan variabel penghitung (counter).',
          'Perulangan DO WHILE menjalankan blok terlebih dahulu baru mengecek kondisi di akhir (do { ... } while (kondisi);). Untuk mencetak deret 1, 2, 4, 8, ..., 512 dengan a = a * 2, syarat yang tepat adalah while (a <= 512);.',
        ],
        codeSnippet: `int a = 1;
do {
  cout << a << " ";
  a = a * 2;
} while (a <= 512);`,
      },
      {
        heading: 'Pelacakan Variabel WHILE (T, N, X → 120)',
        points: [
          'Diberikan T = 0, N = 10, X = 10 dan while (T <= 100) { T = T + N; N = N + X; X = X + 5; }:',
          'Iterasi 1: T=10, N=20, X=15 · Iterasi 2: T=30, N=35, X=20 · Iterasi 3: T=65, N=55, X=25 · Iterasi 4: T=120, N=80, X=30. Loop berhenti karena 120 <= 100 bernilai salah.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Menara Push & Pop Stack',
    location: 'Zona Struktur Data Tumpukan (LIFO)',
    summary:
      'Kuasai prinsip Last-In First-Out (LIFO) serta operasi dasar Stack: Push untuk menambahkan elemen baru di puncak dan Pop untuk menghapus/mengambil elemen teratas.',
    xpReward: 185,
    badgeTitle: 'Komandan Menara Stack C++',
    badgeSubtitle: 'Menguasai operasi Push dan Pop pada struktur data tumpukan LIFO',
    studyVisual: {
      imageUrl: BAB5_COMP_MATERI_IMAGE,
      alt: 'Diagram struktur Stack vertikal dengan operasi Push dan Pop di puncak Top',
      caption:
        'Stack bekerja dengan prinsip LIFO: Push menyisipkan elemen ke puncak (Top) dan Pop mengambil/menghapus elemen teratas.',
    },
    diagramKey: 'B5COMP_STACK_OPS',
    studyNotes: [
      {
        heading: 'Operasi Dasar Stack (Push & Pop)',
        points: [
          'Push adalah operasi menambahkan/memasukkan elemen baru ke posisi paling atas (puncak/Top) pada tumpukan (Stack).',
          'Pop adalah operasi mengambil atau menghapus elemen yang berada di puncak (Top) Stack karena Stack menganut prinsip Last-In First-Out (LIFO).',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Akhir Uji Kompetensi Bab 5',
    location: 'Evaluasi Paripurna 10 Butir Uji Kompetensi Bab 5',
    summary:
      'Taklukkan 10 tantangan Uji Kompetensi Bab 5 meliputi tipe data C++, variabel, deklarasi array 1D vs multidimensi, percabangan suhu & Nested IF (x,y,z / N=75→60), FOR, DO WHILE, trace WHILE (T=120), dan Stack Push/Pop.',
    xpReward: 300,
    badgeTitle: 'Komandan Utama Bab 5 C++',
    badgeSubtitle: 'Lulus paripurna 10 butir Uji Kompetensi Bab 5 Pemrograman Terstruktur',
    studyVisual: {
      imageUrl: BAB5_COMP_MATERI_IMAGE,
      alt: 'Ringkasan 10 topik Uji Kompetensi Bab 5 Pemrograman Terstruktur C++',
      caption:
        'Sepuluh soal mengevaluasi tipe data, variabel, array 1D/2D, if-else if/Nested IF, FOR, DO WHILE, WHILE trace T=120, dan Stack Push/Pop.',
    },
    diagramKey: 'B5COMP_BOSS_10',
    studyNotes: [
      {
        heading: 'Ringkasan 10 Poin Uji Kompetensi Bab 5',
        points: [
          '1. Tipe data C++ = int, float, char, double (bukan const/main/void/define) · 2. Variabel = penyimpan nilai yang dapat berubah · 3. Deklarasi array = int umursiswa[] = {18, 19, 20, 21, 22}; · 4. Array 1D vs Multidimensi (matriks[2][4], tabel[3][5], nama[100][100]).',
          '5. Suhu > 100 "gas", > 0 "cair", else "padat" · 6. Nested IF terbesar dari 7, 3, 5 = 7 & trace N=75 → 60 · 7. FOR memakai counter · 8. DO WHILE deret 1..512 memakai while (a <= 512); · 9. WHILE (T <= 100) dengan N=10, X=10 → T = 120 · 10. Stack Push (tambah di puncak) & Pop (hapus dari puncak).',
        ],
      },
    ],
  },
];

export const BAB5_STAGE1_CHALLENGES: Bab5CompChallenge[] = [
  {
    id: 'b5-s1-1',
    topicTag: 'C++ Dasar · Identifikasi Tipe Data',
    scenario:
      'Pada penulisan program C++, kita perlu membedakan kata kunci tipe data primitif dari kata kunci fungsi, konstanta, atau direktif praprosesor.',
    question:
      'Manakah kelompok kata kunci yang semuanya merupakan TIPE DATA dalam bahasa C++?',
    options: [
      {
        label: 'int, float, char, dan double',
        isCorrect: true,
        delta: { bab5Mastery: 6, compilerHp: 5 },
        explanation:
          'Tepat! int, float, char, dan double adalah tipe data C++ untuk bilangan bulat, desimal, karakter, dan presisi ganda; sedangkan const, main, void, dan define bukan tipe data variabel.',
      },
      {
        label: 'const, main, void, dan define',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Keliru. const adalah pengubah konstanta, main nama fungsi utama, void penanda tanpa nilai balik, dan #define direktif makro praprosesor.',
      },
      {
        label: 'cout, cin, return, dan include',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Salah. cout dan cin adalah objek aliran I/O, return pernyataan pengembali nilai, dan #include pengarah pustaka.',
      },
    ],
  },
  {
    id: 'b5-s1-2',
    topicTag: 'C++ Dasar · Konsep Variabel',
    scenario:
      'Dalam program penghitung skor dan nilai rata-rata siswa, terdapat wadah bernama `skor` yang isinya terus diperbarui saat permainan berlangsung.',
    question:
      'Apakah pengertian yang paling tepat untuk istilah VARIABEL dalam pemrograman terstruktur C++?',
    options: [
      {
        label: 'Tempat menampung nilai atau data di memori yang nilainya dapat berubah-ubah selama program dijalankan',
        isCorrect: true,
        delta: { bab5Mastery: 6, compilerHp: 5 },
        explanation:
          'Benar! Variabel menampung nilai/data yang dapat berubah-ubah selama eksekusi, berbeda dengan konstanta yang nilainya tetap atau fungsi main().',
      },
      {
        label: 'Nilai tetap yang tidak boleh diubah sama sekali setelah dideklarasikan (seperti const PHI)',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Kurang tepat. Penampung nilai tetap yang tidak dapat diubah disebut konstanta, bukan variabel.',
      },
      {
        label: 'Simbol operator aritmatika seperti +, -, *, /, dan %',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Salah. Itu adalah operator, bukan variabel.',
      },
    ],
  },
  {
    id: 'b5-s1-3',
    topicTag: 'Array C++ · Sintaks Deklarasi Array 1D',
    scenario:
      'Seorang siswa ingin menyimpan lima data umur mahasiswa (18, 19, 20, 21, 22) ke dalam satu array bertipe bilangan bulat bernama `umursiswa`.',
    question:
      'Penulisan deklarasi dan inisialisasi array 1 dimensi yang tepat di C++ adalah...',
    options: [
      {
        label: 'int umursiswa[] = {18, 19, 20, 21, 22};',
        isCorrect: true,
        delta: { bab5Mastery: 7, compilerHp: 5 },
        explanation:
          'Akurat! Deklarasi array C++ wajib memakai kurung siku `[]` setelah nama variabel, tanda `=`, dan daftar elemen di dalam kurung kurawal `{...};`.',
      },
      {
        label: 'int umursiswa() = [18, 19, 20, 21, 22];',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Salah sintaks! Tanda kurung biasa `()` digunakan untuk fungsi, bukan array; elemen awal juga harus diapit `{...}`.',
      },
      {
        label: 'array umursiswa = (18, 19, 20, 21, 22);',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Keliru. C++ mendahului nama array dengan tipe datanya (seperti `int`) dan tanda `[]`.',
      },
    ],
  },
  {
    id: 'b5-s1-4',
    topicTag: 'Array C++ · Array 1 Dimensi vs Multidimensi',
    scenario:
      'Perhatikan lima deklarasi berikut: (1) `int daftarNilai[] = {80, 90, 85};`, (2) `int umur[] = {16, 17, 15};`, (3) `int matriks[2][4];`, (4) `int tabel[3][5];`, (5) `char nama[100][100];`.',
    question:
      'Manakah pemilahan antara array 1 dimensi dan array multidimensi yang paling tepat?',
    options: [
      {
        label: 'Nomor 1 dan 2 adalah array 1 dimensi, sedangkan nomor 3, 4, dan 5 adalah array multidimensi (2D)',
        isCorrect: true,
        delta: { bab5Mastery: 7, compilerHp: 5 },
        explanation:
          'Sempurna! `daftarNilai[]` dan `umur[]` hanya memiliki satu dimensi indeks, sedangkan `matriks[2][4]`, `tabel[3][5]`, dan `nama[100][100]` memiliki dua pasang kurung siku (array 2 dimensi / multidimensi).',
      },
      {
        label: 'Nomor 3, 4, dan 5 adalah array 1 dimensi karena bertipe int dan char',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Salah. Jumlah dimensi ditentukan oleh banyaknya indeks kurung siku `[baris][kolom]`, bukan oleh tipe datanya.',
      },
      {
        label: 'Hanya `char nama[100][100]` yang termasuk array 1 dimensi',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Keliru. `char nama[100][100]` punya dua indeks `[100][100]` sehingga termasuk array multidimensi (2D).',
      },
    ],
  },
];

export const BAB5_STAGE2_CHALLENGES: Bab5CompChallenge[] = [
  {
    id: 'b5-s2-1',
    topicTag: 'Percabangan · Klasifikasi Suhu Wujud Zat',
    scenario:
      'Program laboratorium fisika mengklasifikasikan wujud air berdasarkan variabel `suhu` (dalam °C) memakai struktur `if - else if - else`.',
    codeSnippet: `if (suhu > 100) {
  cout << "gas";
} else if (suhu > 0) {
  cout << "cair";
} else {
  cout << "padat";
}`,
    question:
      'Jika dimasukkan `suhu = 28`, lalu berikutnya dicoba `suhu = -4`, apakah keluaran program secara berurutan?',
    options: [
      {
        label: '"cair" untuk suhu 28, dan "padat" untuk suhu -4',
        isCorrect: true,
        delta: { bab5Mastery: 8, compilerHp: 5 },
        explanation:
          'Benar! Untuk suhu = 28: (28 > 100) salah, (28 > 0) benar sehingga mencetak "cair". Untuk suhu = -4: keduanya salah sehingga masuk blok else dan mencetak "padat".',
      },
      {
        label: '"gas" untuk suhu 28, dan "cair" untuk suhu -4',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Keliru. "gas" hanya dicetak jika suhu lebih dari 100.',
      },
      {
        label: '"padat" untuk kedua nilai suhu tersebut',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Salah. Karena 28 > 0 bernilai benar pada `else if (suhu > 0)`, outputnya adalah "cair".',
      },
    ],
  },
  {
    id: 'b5-s2-2',
    topicTag: 'Nested IF · Nilai Terbesar dari Tiga Variabel',
    scenario:
      'Fungsi mencari nilai terbesar menggunakan percabangan bersarang (Nested IF) untuk tiga variabel bilangan bulat `x`, `y`, dan `z`.',
    codeSnippet: `int x = 7, y = 3, z = 5;
if (x > y) {
  if (x > z) {
    cout << x;
  } else {
    cout << z;
  }
} else {
  if (y > z) cout << y; else cout << z;
}`,
    question:
      'Jalur cabang manakah yang ditempuh dan berapakah output yang tampil saat `x = 7, y = 3, z = 5`?',
    options: [
      {
        label: 'Masuk cabang (x > y) benar, lalu (x > z) benar, sehingga menampilkan 7',
        isCorrect: true,
        delta: { bab5Mastery: 8, compilerHp: 5 },
        explanation:
          'Tepat! Karena 7 > 3 benar, program masuk ke blok if luar. Lalu di dalam diuji 7 > 5 yang juga benar, sehingga mencetak nilai x = 7.',
      },
      {
        label: 'Masuk cabang else luar karena y lebih kecil dari z, lalu mencetak 3',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Salah. Cabang pertama mengecek `x > y` (7 > 3), yang langsung bernilai benar.',
      },
      {
        label: 'Mencetak z = 5 karena berada di tengah antara 7 dan 3',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Keliru. Nested IF membandingkan nilai terbesarnya, yakni 7.',
      },
    ],
  },
  {
    id: 'b5-s2-3',
    topicTag: 'Percabangan · Pelacakan Perubahan Nilai N',
    scenario:
      'Telusuri perubahan nilai variabel `N` secara berurutan mulai dari input awal `N = 75` hingga pernyataan `cout << N;` dijalankan.',
    codeSnippet: `int N = 75;
if (N > 50) {
  N = N + 10;
}
N = N - 25;
cout << N;`,
    question:
      'Berapakah nilai akhir `N` yang tercetak sebagai output program?',
    options: [
      {
        label: '60 (karena 75 > 50 benar → N = 75 + 10 = 85, lalu N = 85 - 25 = 60)',
        isCorrect: true,
        delta: { bab5Mastery: 9, compilerHp: 6 },
        explanation:
          'Akurat! Pernyataan di dalam `if` dijalankan karena 75 > 50 bernilai benar (N jadi 85), lalu instruksi di luar blok `if` tetap dieksekusi: 85 - 25 = 60.',
      },
      {
        label: '85 (karena perintah setelah kurung kurawal if tidak dijalankan)',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Kurang teliti! Baris `N = N - 25;` berada di luar `if` dan bukan bagian dari `else`, sehingga tetap dijalankan setelah blok `if` selesai.',
      },
      {
        label: '50 (karena 75 langsung dikurangi 25 tanpa masuk blok if)',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Salah. Kondisi `75 > 50` bernilai benar sehingga `N = N + 10;` wajib dijalankan terlebih dahulu.',
      },
    ],
  },
];

export const BAB5_STAGE3_CHALLENGES: Bab5CompChallenge[] = [
  {
    id: 'b5-s3-1',
    topicTag: 'Perulangan · Karakteristik Struktur FOR',
    scenario:
      'Programmer harus memilih struktur perulangan paling sesuai ketika jumlah pengulangan sudah diketahui pasti sejak awal (misalnya mengulang 10 kali).',
    question:
      'Struktur perulangan manakah yang menggunakan variabel penghitung (counter) saat jumlah perulangan sudah diketahui sejak awal?',
    options: [
      {
        label: 'Perulangan FOR',
        isCorrect: true,
        delta: { bab5Mastery: 7, compilerHp: 5 },
        explanation:
          'Benar! `for (int i = 1; i <= 10; i++)` menggabungkan inisialisasi counter, kondisi batas, dan iterasi counter dalam satu baris saat jumlah pengulangan sudah diketahui.',
      },
      {
        label: 'Percabangan SWITCH...CASE',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Salah. SWITCH...CASE adalah struktur kontrol percabangan, bukan perulangan.',
      },
      {
        label: 'Tipe Data double tanpa loop',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Keliru. `double` hanyalah tipe data bilangan pecahan.',
      },
    ],
  },
  {
    id: 'b5-s3-2',
    topicTag: 'Perulangan · Kondisi Akhir DO WHILE (Deret 1..512)',
    scenario:
      'Program memakai perulangan `do ... while` untuk mencetak deret kelipatan dua: `1, 2, 4, 8, 16, 32, 64, 128, 256, 512`.',
    codeSnippet: `int a = 1;
do {
  cout << a << " ";
  a = a * 2;
} while ( /* kondisi */ );`,
    question:
      'Kondisi penutup `DO WHILE` manakah yang tepat agar angka terakhir yang tercetak adalah `512` (lengkap dengan tanda titik koma)?',
    options: [
      {
        label: 'while (a <= 512);',
        isCorrect: true,
        delta: { bab5Mastery: 8, compilerHp: 5 },
        explanation:
          'Tepat sekali! Saat a = 512, angka 512 dicetak lalu a menjadi 1024; kondisi `a <= 512` bernilai salah sehingga loop berhenti tepat setelah 512, dan sintaks DO WHILE wajib ditutup `;`.',
      },
      {
        label: 'while (a < 512);',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Kurang tepat! Jika `a < 512`, saat a=256 dicetak lalu a menjadi 512, syarat `512 < 512` bernilai salah sehingga 512 tidak sempat tercetak.',
      },
      {
        label: 'while (a <= 512) tanpa titik koma (;)',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Salah sintaks C++! Pernyataan `do { ... } while (...);` wajib diakhiri titik koma `;`.',
      },
    ],
  },
  {
    id: 'b5-s3-3',
    topicTag: 'Perulangan · Trace Variabel T, N, X pada WHILE',
    scenario:
      'Perhatikan blok perulangan `while (T <= 100)` dengan nilai awal `T = 0`, `N = 10`, dan `X = 10`:',
    codeSnippet: `int T = 0, N = 10, X = 10;
while (T <= 100) {
  T = T + N;
  N = N + X;
  X = X + 5;
}
cout << T;`,
    question:
      'Berapakah nilai akhir `T` yang tercetak saat perulangan berhenti?',
    options: [
      {
        label: '120 (melalui 4 iterasi: T=10 → 30 → 65 → 120, lalu 120 <= 100 salah)',
        isCorrect: true,
        delta: { bab5Mastery: 10, compilerHp: 6 },
        explanation:
          'Sempurna! Iterasi 1: T=10, N=20, X=15; Iterasi 2: T=30, N=35, X=20; Iterasi 3: T=65, N=55, X=25; Iterasi 4: T=65+55=120. Kondisi 120 <= 100 bernilai salah sehingga berhenti dan mencetak 120.',
      },
      {
        label: '65 (berhenti di iterasi ke-3 sebelum menyentuh 100)',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Salah! Karena pada akhir iterasi ke-3 nilai T masih 65 (65 <= 100 bernilai benar), maka iterasi ke-4 wajib tetap dijalankan hingga T menjadi 120.',
      },
      {
        label: '100 (loop otomatis memotong angka agar tepat 100)',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Keliru. Penambahan T mengikuti `T = T + N` (65 + 55 = 120) sebelum kondisi dicek ulang.',
      },
    ],
  },
];

export const BAB5_STAGE4_CHALLENGES: Bab5CompChallenge[] = [
  {
    id: 'b5-s4-1',
    topicTag: 'Struktur Data Stack · Operasi Push',
    scenario:
      'Menara penyimpan memori bekerja menggunakan struktur tumpukan (Stack) dengan elemen saat ini dari bawah ke atas: `[10, 20]`.',
    question:
      'Operasi apakah yang berfungsi MENAMBAHKAN elemen baru (misalnya `30`) ke posisi paling atas (puncak/Top) Stack?',
    options: [
      {
        label: 'Push',
        isCorrect: true,
        delta: { bab5Mastery: 8, compilerHp: 5 },
        explanation:
          'Benar! Operasi `Push` menyisipkan elemen baru ke puncak (Top) tumpukan Stack sehingga isi Stack menjadi `[10, 20, 30]`.',
      },
      {
        label: 'Pop',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Keliru. `Pop` berfungsi menghapus atau mengambil elemen dari puncak Stack, bukan menambahkan.',
      },
      {
        label: 'else if',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Salah. `else if` adalah percabangan kontrol, bukan operasi Stack.',
      },
    ],
  },
  {
    id: 'b5-s4-2',
    topicTag: 'Struktur Data Stack · Operasi Pop & Prinsip LIFO',
    scenario:
      'Setelah menjalankan operasi berurutan: `Push(15)`, `Push(25)`, `Push(40)`, lalu memanggil satu kali operasi `Pop()`.',
    question:
      'Fungsi dari operasi `Pop` serta elemen manakah yang terhapus dari Stack?',
    options: [
      {
        label: 'Pop menghapus/mengambil elemen teratas (Top), sehingga elemen `40` yang terakhir masuk keluar pertama (LIFO)',
        isCorrect: true,
        delta: { bab5Mastery: 9, compilerHp: 6 },
        explanation:
          'Tepat! Stack berprinsip LIFO (Last-In First-Out). Karena `40` masuk terakhir (di puncak), `Pop` menghapus/mengambil `40` terlebih dahulu.',
      },
      {
        label: 'Pop menghapus elemen paling bawah (15) terlebih dahulu',
        isCorrect: false,
        delta: { bab5Mastery: -6, compilerHp: -10 },
        explanation:
          'Salah. Menghapus elemen terdepan yang pertama masuk adalah ciri Queue (FIFO), sedangkan Stack (LIFO) selalu melepas elemen teratas (Top).',
      },
      {
        label: 'Pop menggandakan seluruh isi array Stack menjadi dua kali lipat',
        isCorrect: false,
        delta: { bab5Mastery: -5, compilerHp: -10 },
        explanation:
          'Keliru. `Pop` mengeluarkan satu elemen dari posisi puncak Stack.',
      },
    ],
  },
];

export const BAB5_BOSS_CHALLENGES: Bab5CompBossChallenge[] = [
  {
    id: 'b5-boss-1',
    examNumber: 1,
    topicTag: 'Soal 1 · Tipe Data dalam C++',
    scenario:
      'Pada penulisan deklarasi variabel C++, pemrogram harus memilih kata kunci tipe data yang sah.',
    question:
      'Manakah kata kunci berikut yang BUKAN termasuk tipe data C++ (berbeda dengan int, float, char, double)?',
    options: [
      {
        label: 'const / main / void / define',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Tepat! int, float, char, dan double adalah tipe data nilai C++, sedangkan const, main, void, dan define bukan tipe data primitif penampung nilai.',
      },
      {
        label: 'int dan float',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. int dan float adalah tipe data dasar bilangan bulat dan pecahan di C++.',
      },
      {
        label: 'char dan double',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. char dan double juga merupakan tipe data standar di C++.',
      },
    ],
  },
  {
    id: 'b5-boss-2',
    examNumber: 2,
    topicTag: 'Soal 2 · Pengertian Variabel',
    scenario:
      'Dalam program C++, terdapat pengenal yang nilainya dapat diperbarui selama program dieksekusi.',
    question:
      'Tempat menampung nilai atau data yang nilainya dapat berubah-ubah disebut...',
    options: [
      {
        label: 'Variabel',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Benar! Variabel menampung nilai atau data yang dapat berubah-ubah, berbeda dengan konstanta yang nilainya tetap.',
      },
      {
        label: 'Konstanta',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. Konstanta menyimpan nilai tetap yang tidak dapat diubah.',
      },
      {
        label: 'Operator',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Keliru. Operator adalah simbol pemroses nilai (+, -, ==, &&, dll.).',
      },
    ],
  },
  {
    id: 'b5-boss-3',
    examNumber: 3,
    topicTag: 'Soal 3 · Sintaks Deklarasi Array C++',
    scenario:
      'Programmer ingin menyimpan daftar umur 5 siswa: 18, 19, 20, 21, 22.',
    question:
      'Penulisan deklarasi array C++ yang benar adalah...',
    options: [
      {
        label: 'int umursiswa[] = {18, 19, 20, 21, 22};',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Akurat! Format deklarasi array C++ menggunakan tipe data, nama array diikuti `[]`, tanda `=`, serta nilai di dalam `{...};`.',
      },
      {
        label: 'int umursiswa() = {18, 19, 20, 21, 22};',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah sintaks! Array menggunakan kurung siku `[]`, bukan kurung biasa `()`.',
      },
      {
        label: 'int umursiswa[] = [18, 19, 20, 21, 22];',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Keliru. Daftar nilai inisialisasi array C++ diapit kurung kurawal `{...}`, bukan `[...]`.',
      },
    ],
  },
  {
    id: 'b5-boss-4',
    examNumber: 4,
    topicTag: 'Soal 4 · Array 1 Dimensi vs Multidimensi',
    scenario:
      'Tersedia daftar deklarasi array: `int daftarNilai[] = {80, 85, 90};`, `int umur[] = {17, 18};`, `int matriks[2][4];`, `int tabel[3][5];`, dan `char nama[100][100];`.',
    question:
      'Manakah pasangan pernyataan klasifikasi dimensi array yang benar?',
    options: [
      {
        label: 'daftarNilai[] & umur[] adalah array 1 dimensi; matriks[2][4], tabel[3][5], & nama[100][100] adalah array multidimensi',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Tepat! Satu pasangan kurung siku menandakan array 1 dimensi, sedangkan dua pasangan kurung siku (`[baris][kolom]`) menandakan array multidimensi (2D).',
      },
      {
        label: 'matriks[2][4] dan tabel[3][5] adalah array 1 dimensi',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. Keduanya memiliki dua indeks sehingga tergolong array multidimensi.',
      },
      {
        label: 'char nama[100][100] merupakan array 1 dimensi karena bertipe char',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Keliru. `nama[100][100]` berindeks ganda sehingga termasuk array 2 dimensi (multidimensi).',
      },
    ],
  },
  {
    id: 'b5-boss-5',
    examNumber: 5,
    topicTag: 'Soal 5 · Percabangan if - else if - else Suhu Zat',
    scenario:
      'Perhatikan struktur percabangan penguji suhu air: `if (suhu > 100)` → `"gas"`, `else if (suhu > 0)` → `"cair"`, `else` → `"padat"`.',
    question:
      'Jika `suhu = 0`, hasil klasifikasi yang tampil adalah...',
    options: [
      {
        label: '"padat" (karena 0 > 100 salah dan 0 > 0 juga salah, sehingga masuk blok else)',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Tepat! Operator `>` bersifat lebih besar murni, sehingga pada `suhu = 0`, kondisi `0 > 0` bernilai salah dan eksekusi jatuh ke blok `else` ("padat").',
      },
      {
        label: '"cair"',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. Untuk menghasilkan "cair", `suhu > 0` harus bernilai benar (minimal > 0).',
      },
      {
        label: '"gas"',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Keliru. "gas" hanya muncul jika suhu > 100.',
      },
    ],
  },
  {
    id: 'b5-boss-6',
    examNumber: 6,
    topicTag: 'Soal 6 · Nested IF Nilai Terbesar & Perubahan N',
    scenario:
      'Pada program Nested IF pencari nilai terbesar dari `x = 7, y = 3, z = 5`, serta kode percabangan `N`: `int N = 75; if (N > 50) { N = N + 10; } N = N - 25; cout << N;`.',
    question:
      'Berapakah nilai terbesar dari `x, y, z` dan output akhir variabel `N` secara berurutan?',
    options: [
      {
        label: 'Nilai terbesar = 7, dan output akhir N = 60',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Sempurna! Nilai terbesar dari (7, 3, 5) adalah 7; sedangkan N = 75 (> 50) bertambah 10 menjadi 85 lalu dikurangi 25 menjadi 60.',
      },
      {
        label: 'Nilai terbesar = 5, dan output akhir N = 85',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. Nilai terbesar antara 7, 3, 5 adalah 7, dan 85 masih dikurangi 25 di luar blok if menjadi 60.',
      },
      {
        label: 'Nilai terbesar = 7, dan output akhir N = 50',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Kurang tepat. Karena 75 > 50 benar, N ditambah 10 dulu jadi 85 sebelum dikurangi 25 menjadi 60.',
      },
    ],
  },
  {
    id: 'b5-boss-7',
    examNumber: 7,
    topicTag: 'Soal 7 · Perulangan FOR dengan Counter',
    scenario:
      'Sebuah modul membutuhkan pengulangan sebanyak tepat 12 kali menggunakan variabel pencacah `i`.',
    question:
      'Struktur perulangan manakah yang memakai variabel penghitung (counter) saat jumlah perulangan sudah diketahui sejak awal?',
    options: [
      {
        label: 'FOR',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Benar! Struktur `for` dirancang dengan counter untuk perulangan yang jumlah iterasinya sudah diketahui di awal.',
      },
      {
        label: 'IF...ELSE IF',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. IF...ELSE IF adalah struktur percabangan.',
      },
      {
        label: 'Push & Pop',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Keliru. Push & Pop adalah operasi struktur data Stack.',
      },
    ],
  },
  {
    id: 'b5-boss-8',
    examNumber: 8,
    topicTag: 'Soal 8 · Perulangan DO WHILE (Deret 1..512)',
    scenario:
      'Deret kelipatan dua `1, 2, 4, 8, 16, 32, 64, 128, 256, 512` dicetak menggunakan `do { cout << a << " "; a = a * 2; }` dengan nilai awal `a = 1`.',
    question:
      'Penulisan kondisi akhir `DO WHILE` yang benar adalah...',
    options: [
      {
        label: 'while (a <= 512);',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Tepat! Kondisi `while (a <= 512);` memeriksa batas di akhir blok dan diakhiri titik koma sehingga tepat mencetak hingga 512.',
      },
      {
        label: 'while (a < 512);',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. Bila `a < 512`, angka 512 tidak akan tercetak.',
      },
      {
        label: 'while (a >= 512);',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Keliru. Nilai awal a = 1 tidak memenuhi `1 >= 512`.',
      },
    ],
  },
  {
    id: 'b5-boss-9',
    examNumber: 9,
    topicTag: 'Soal 9 · Pelacakan Variabel WHILE (T, N, X)',
    scenario:
      'Diketahui `T = 0, N = 10, X = 10` sebelum masuk `while (T <= 100) { T = T + N; N = N + X; X = X + 5; }`.',
    question:
      'Berapakah nilai `T` saat perulangan `while` berakhir?',
    options: [
      {
        label: '120',
        isCorrect: true,
        delta: { bab5Mastery: 2, compilerHp: 2 },
        explanation:
          'Akurat! Iterasi 1: T=10, N=20, X=15; Iterasi 2: T=30, N=35, X=20; Iterasi 3: T=65, N=55, X=25; Iterasi 4: T=120 → berhenti karena 120 <= 100 bernilai salah.',
      },
      {
        label: '65',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. Pada T=65 syarat 65 <= 100 masih benar sehingga iterasi ke-4 dijalankan menghasilkan T=120.',
      },
      {
        label: '150',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Keliru. Jumlah 65 + 55 pada iterasi keempat adalah 120.',
      },
    ],
  },
  {
    id: 'b5-boss-10',
    examNumber: 10,
    topicTag: 'Soal 10 · Operasi Dasar Stack (Push & Pop)',
    scenario:
      'Struktur data tumpukan (Stack) digunakan untuk menyimpan riwayat halaman dan ekspresi aritmatika dengan aturan LIFO.',
    question:
      'Pasangan fungsi operasi dasar `Push` dan `Pop` pada Stack yang paling tepat adalah...',
    options: [
      {
        label: 'Push menambahkan elemen baru ke puncak (Top) Stack, sedangkan Pop menghapus/mengambil elemen teratas dari Stack',
        isCorrect: true,
        delta: { bab5Mastery: 3, compilerHp: 3 },
        explanation:
          'Paripurna! Push menambah data ke puncak Stack, sedangkan Pop mengambil atau menghapus elemen paling atas sesuai prinsip Last-In First-Out (LIFO).',
      },
      {
        label: 'Push menghapus elemen terbawah, sedangkan Pop menyisipkan elemen ke bagian tengah array',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Salah. Kedua operasi Stack bekerja pada puncak (Top): Push menambah, Pop menghapus/mengambil.',
      },
      {
        label: 'Push dan Pop hanya dapat dipakai pada array 2 dimensi',
        isCorrect: false,
        delta: { bab5Mastery: -3, compilerHp: -6 },
        explanation: 'Keliru. Stack adalah struktur data LIFO yang beroperasi lewat puncak (Top).',
      },
    ],
  },
];
