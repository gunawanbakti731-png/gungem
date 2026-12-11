import { StageMeta } from '../types/game';

export const SEQ_HERO_IMAGE = '/src/assets/images/seq_cpp_hero_1796945345362.jpg';
export const SEQ_MATERI_IMAGE = '/src/assets/images/materi_sekuensial_cpp_1796945345665.jpg';

export interface SeqIntegrityMeters {
  sequenceIntegrity: number;
  executionHp: number;
}

export interface SeqChallengeOption {
  label: string;
  isCorrect: boolean;
  delta: SeqIntegrityMeters;
  explanation: string;
}

export interface SeqStage1Challenge {
  id: string;
  focusTag: string;
  question: string;
  codeSnippet: string;
  options: SeqChallengeOption[];
}

export interface SeqStage2Challenge {
  id: string;
  formulaTag: string;
  scenario: string;
  codeSnippet: string;
  options: SeqChallengeOption[];
}

export interface SeqStage3Challenge {
  id: string;
  traceTag: string;
  scenario: string;
  codeSnippet: string;
  options: SeqChallengeOption[];
}

export interface SeqStage4Challenge {
  id: string;
  orderTag: string;
  scenario: string;
  codeSnippet: string;
  options: SeqChallengeOption[];
}

export interface SeqBossChallenge {
  id: string;
  focusTag: string;
  scenario: string;
  codeSnippet: string;
  question: string;
  options: SeqChallengeOption[];
}

export const SEQ_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Gerbang Eksekusi Satu-per-Satu',
    location: 'Koridor Alur Sekuensial (Input → Proses → Output)',
    summary:
      'Pahami ciri utama struktur sekuensial: diproses berurutan dari baris pertama hingga terakhir, tiap instruksi tepat sekali, tanpa pengulangan.',
    xpReward: 160,
    badgeTitle: 'Penjaga Gerbang Sekuensial',
    badgeSubtitle: 'Menguasai prinsip eksekusi satu-per-satu dalam program terstruktur',
    studyVisual: {
      imageUrl: SEQ_MATERI_IMAGE,
      alt: 'Diagram eksekusi program C++ sekuensial dari input cin hingga output cout',
      caption:
        'Program sekuensial mengeksekusi setiap baris instruksi tepat satu kali secara berurutan dari atas hingga instruksi penutup.',
    },
    diagramKey: 'SEQ_EXECUTION_BASICS',
    studyNotes: [
      {
        heading: 'Pengertian & 3 Ciri Struktur Sekuensial',
        points: [
          'Struktur program sekuensial adalah rangkaian instruksi yang diproses secara berurutan, satu per satu, mulai dari instruksi pertama sampai instruksi terakhir.',
          'Setiap instruksi dikerjakan tepat sekali — tidak ada instruksi yang dilakukan berulang-ulang.',
          'Instruksi terakhir yang dieksekusi sekaligus menjadi akhir berhentinya program.',
        ],
      },
      {
        heading: 'Alur Baku Input → Proses → Output pada C++',
        points: [
          'Deklarasi menyiapkan wadah memori variabel (mis. int alas, tinggi; float luas;).',
          'Input (cin >>) membaca data dari pengguna, Proses menghitung rumus, lalu Output (cout <<) menampilkan hasilnya ke layar.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Rumus Segitiga & Balok',
    location: 'Meja Rakit Input–Proses–Output Geometri C++',
    summary:
      'Susun urutan instruksi Luas Segitiga (alas * tinggi * 0.5) serta Luas Permukaan & Volume Balok dalam program sekuensial C++.',
    xpReward: 180,
    badgeTitle: 'Arsitek Rumus Geometri C++',
    badgeSubtitle: 'Mahir menyusun program sekuensial Luas Segitiga dan Balok',
    studyVisual: {
      imageUrl: SEQ_MATERI_IMAGE,
      alt: 'Diagram alur perhitungan Luas Segitiga dan Balok di C++',
      caption:
        'Nilai input (alas, tinggi atau p, l, t) wajib dibaca lebih dahulu sebelum rumus diproses dan ditampilkan oleh cout.',
    },
    diagramKey: 'SEQ_TRIANGLE_PRISM',
    studyNotes: [
      {
        heading: 'Implementasi Sekuensial Luas Segitiga',
        points: [
          'Deklarasi: int alas, tinggi; float luas; (luas bertipe float karena dikali 0.5 agar pecahan desimal tetap akurat).',
          'Input: cin >> alas; cin >> tinggi; → Proses: luas = alas * tinggi * 0.5; → Output: cout << "Luas Segitiga : " << luas << endl;.',
          'Contoh uji: jika alas = 6 dan tinggi = 8, maka luas = 6 * 8 * 0.5 = 24.',
        ],
      },
      {
        heading: 'Implementasi Sekuensial Luas Permukaan & Volume Balok',
        points: [
          'Setelah panjang (p), lebar (l), dan tinggi (t) dibaca via cin, program menghitung luas permukaan: (2 * p * l) + (2 * p * t) + (2 * l * t).',
          'Volume balok dihitung dengan p * l * t, lalu kedua hasil dicetak berurutan.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Mesin Konversi Waktu (3728 Detik)',
    location: 'Unit Pembagian Bulat & Modulo Konversi Jam–Menit–Detik',
    summary:
      'Lacak perubahan nilai jam, menit, dan detik langkah demi langkah saat mengonversi 3728 detik secara sekuensial.',
    xpReward: 190,
    badgeTitle: 'Navigator Konversi Waktu C++',
    badgeSubtitle: 'Presisi melacak perubahan jam, menit, dan detik berurutan',
    studyVisual: {
      imageUrl: SEQ_MATERI_IMAGE,
      alt: 'Diagram konversi 3728 detik menjadi 1 jam 2 menit 8 detik',
      caption:
        'Setiap baris perhitungan memanfaatkan nilai variabel dari baris sebelumnya sehingga urutannya sangat menentukan.',
    },
    diagramKey: 'SEQ_TIME_CONVERSION',
    studyNotes: [
      {
        heading: 'Langkah Sekuensial Konversi Detik ke Jam, Menit, Detik',
        points: [
          'Deklarasi & Input: int jam, menit, detik; lalu cin >> detik; (misal 3728).',
          '1. jam = detik / 3600; → 3728 / 3600 = 1 (pembagian bulat int).',
          '2. menit = (detik % (jam * 3600)) / 60; → (3728 % 3600) / 60 = 128 / 60 = 2.',
          '3. detik = detik - (3600 * jam) - (60 * menit); → 3728 - 3600 - 120 = 8.',
        ],
      },
      {
        heading: 'Mengapa Urutan Tidak Boleh Terbalik?',
        points: [
          'Variabel detik ditimpa pada langkah ke-3 untuk menyimpan sisa detik akhir (8). Jika langkah ke-3 ditaruh sebelum menghitung jam atau menit, nilai awal 3728 hilang dan hasil menjadi salah.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Laboratorium Geser Baris Kode',
    location: 'Zona Uji Sensitivitas Urutan vs Instruksi Independen',
    summary:
      'Bedakan instruksi yang mengubah output jika dipindah letaknya melawan instruksi independen yang aman digeser tanpa mengubah output.',
    xpReward: 200,
    badgeTitle: 'Analis Sensitivitas Urutan',
    badgeSubtitle: 'Menguasai baris dependen vs independen pada struktur sekuensial',
    studyVisual: {
      imageUrl: SEQ_MATERI_IMAGE,
      alt: 'Diagram perbandingan baris sensitif urutan dan baris independen pada C++',
      caption:
        'Instruksi yang saling bergantung pada variabel tidak boleh ditukar, sedangkan dua perhitungan atau output bebas dapat digeser.',
    },
    diagramKey: 'SEQ_LINE_SENSITIVITY',
    studyNotes: [
      {
        heading: 'Baris Sensitif Urutan (Mengubah Output Jika Dipindah)',
        points: [
          'Membaca input (cin >>) wajib mendahului proses perhitungan rumus; jika dibalik, rumus memakai nilai sampah/belum terisi.',
          'Menimpa nilai variabel (mis. detik = detik - 3600*jam - 60*menit;) sebelum nilainya dipakai oleh rumus lain (menit = ...) akan merusak hasil.',
        ],
      },
      {
        heading: 'Baris Independen (Output Tetap Sama Jika Dipindah)',
        points: [
          'Menghitung dua rumus bebas yang memakai input sama tanpa saling menimpa variabel, misal menghitung volume = p*l*t dan luasPermukaan = ... setelah p, l, t sudah diinput.',
          'Dua deklarasi variabel yang berbeda (int alas, tinggi; dan float luas;) dapat ditukar urutannya tanpa mengubah output program.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5 (Boss)',
    title: 'Sidang Arsitek Program Sekuensial',
    location: 'Konsol Debugging Urutan Sekuensial & Prediksi Output C++',
    summary:
      'Perbaiki bug urutan baris pada program sekuensial nyata dan prediksi output layar dari studi kasus Luas Segitiga, Balok, & Konversi Waktu.',
    xpReward: 250,
    badgeTitle: 'Arsitek Agung Program Sekuensial',
    badgeSubtitle: 'Menaklukkan eksekusi sekuensial, konversi data, & debugging C++',
    studyVisual: {
      imageUrl: SEQ_MATERI_IMAGE,
      alt: 'Diagram alur audit program sekuensial C++ dari atas ke bawah',
      caption:
        'Audit sekuensial memastikan setiap variabel sudah diinisialisasi/diinput sebelum dibaca rumus dan tidak ditimpa terlalu dini.',
    },
    diagramKey: 'SEQ_ARCHITECT_BOSS',
    studyNotes: [
      {
        heading: 'Panduan Debugging Program Sekuensial C++',
        points: [
          '1. Periksa apakah semua variabel input (alas, tinggi, p, l, t, detik) sudah diisi nilai sebelum masuk rumus.',
          '2. Periksa ketergantungan antar-variabel: pastikan variabel penampung tidak ditimpa sebelum baris berikutnya selesai memakainya.',
          '3. Pastikan tipe data keluaran sesuai (float untuk luas segitiga agar pecahan 0.5 tidak terpotong jika alas*tinggi ganjil).',
        ],
      },
    ],
  },
];

export const SEQ_STAGE1_CHALLENGES: SeqStage1Challenge[] = [
  {
    id: 'seq1-ciri',
    focusTag: 'Karakteristik Struktur Sekuensial',
    question:
      'Manakah pernyataan yang paling akurat menjelaskan cara kerja struktur program sekuensial?',
    codeSnippet: `// Alur Sekuensial C++
Baris 1: int x = 5;
Baris 2: int y = x + 3;
Baris 3: cout << y;`,
    options: [
      {
        label: 'Instruksi diproses berurutan satu per satu dari pertama hingga terakhir, tiap instruksi tepat sekali tanpa pengulangan',
        isCorrect: true,
        delta: { sequenceIntegrity: 10, executionHp: 10 },
        explanation:
          'Tepat! Struktur sekuensial menjalankan setiap instruksi secara berurutan dari atas ke bawah tepat satu kali dan berakhir di instruksi terakhir.',
      },
      {
        label: 'Komputer menjalankan semua baris secara acak lalu mengulangi baris terakhir 3 kali',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Keliru. Eksekusi sekuensial tidak melompat acak dan tidak memiliki pengulangan (loop).',
      },
      {
        label: 'Instruksi terakhir dijalankan lebih dahulu sebelum instruksi deklarasi di atas',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Salah. Eksekusi selalu dimulai dari instruksi pertama hingga instruksi terakhir.',
      },
    ],
  },
  {
    id: 'seq1-count',
    focusTag: 'Jumlah Eksekusi Instruksi',
    question:
      'Dalam program sekuensial murni yang memiliki 6 baris perintah dari input hingga cout, berapa kali baris ke-4 dikerjakan saat program dijalankan satu kali?',
    codeSnippet: `1. int a, b;
2. cin >> a >> b;
3. int jumlah = a + b;
4. int selisih = a - b;
5. cout << jumlah << endl;
6. cout << selisih << endl;`,
    options: [
      {
        label: 'Tepat 1 kali, tepat setelah baris ke-3 selesai dan sebelum baris ke-5',
        isCorrect: true,
        delta: { sequenceIntegrity: 10, executionHp: 8 },
        explanation:
          'Benar! Ciri struktur sekuensial adalah setiap instruksi dijalankan tepat sekali sesuai urutan barisnya.',
      },
      {
        label: '2 kali apabila nilai a lebih besar dari b',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -12 },
        explanation:
          'Salah. Program ini tidak memiliki cabang kondisi (if) maupun perulangan, sehingga tetap berjalan 1 kali.',
      },
      {
        label: '0 kali karena cout hanya mencetak baris ke-5',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Keliru. Baris ke-4 tetap dieksekusi untuk menghitung selisih sebelum baris ke-6 mencetaknya.',
      },
    ],
  },
  {
    id: 'seq1-end',
    focusTag: 'Akhir Program Sekuensial',
    question:
      'Kapan sebuah program berstruktur sekuensial berhenti dieksekusi secara normal?',
    codeSnippet: `cout << "Mulai\\n";
int skor = 10 + 20;
cout << "Akhir: " << skor;`,
    options: [
      {
        label: 'Saat instruksi terakhir dalam rangkaian sekuensial selesai dikerjakan',
        isCorrect: true,
        delta: { sequenceIntegrity: 10, executionHp: 10 },
        explanation:
          'Akurat! Pada struktur sekuensial, instruksi terakhir yang dikerjakan menjadi titik berakhirnya program.',
      },
      {
        label: 'Setelah kembali ke baris pertama untuk mengulang proses input',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Salah. Kembali ke baris pertama merupakan ciri perulangan (looping), bukan struktur sekuensial.',
      },
      {
        label: 'Segera setelah deklarasi variabel selesai tanpa menjalankan cout',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -12 },
        explanation:
          'Keliru. Komputer mengeksekusi seluruh rangkaian hingga instruksi terakhir.',
      },
    ],
  },
];

export const SEQ_STAGE2_CHALLENGES: SeqStage2Challenge[] = [
  {
    id: 'seq2-triangle-order',
    formulaTag: 'Luas Segitiga (alas=6, tinggi=8)',
    scenario:
      'Lengkapi urutan proses yang benar untuk menghitung Luas Segitiga dari `alas = 6` dan `tinggi = 8`:',
    codeSnippet: `int alas, tinggi;
float luas;
cin >> alas >> tinggi;
// Baris proses & output:`,
    options: [
      {
        label: 'luas = alas * tinggi * 0.5; lalu cout << "Luas Segitiga : " << luas << endl; (Output: 24)',
        isCorrect: true,
        delta: { sequenceIntegrity: 10, executionHp: 10 },
        explanation:
          'Benar! 6 * 8 * 0.5 menghasilkan 24, disimpan ke variabel float luas, lalu dicetak dengan cout.',
      },
      {
        label: 'cout << luas; lalu luas = alas * tinggi * 0.5;',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Terbalik! Jika cout dijalankan sebelum menghitung luas, layar mencetak nilai sampah/belum terisi.',
      },
      {
        label: 'luas = alas + tinggi * 0.5; lalu cout << luas; (Output: 10)',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Rumus salah! Luas segitiga adalah alas * tinggi * 0.5, bukan penjumlahan alas + tinggi * 0.5.',
      },
    ],
  },
  {
    id: 'seq2-balok-lp',
    formulaTag: 'Luas Permukaan Balok',
    scenario:
      'Sebuah balok memiliki panjang p = 5, lebar l = 3, dan tinggi t = 2. Berapakah hasil rumus Luas Permukaan Balok pada baris proses berikut?',
    codeSnippet: `int p = 5, l = 3, t = 2;
int lp = (2 * p * l) + (2 * p * t) + (2 * l * t);
cout << lp;`,
    options: [
      {
        label: '62  (karena (2*5*3) + (2*5*2) + (2*3*2) = 30 + 20 + 12 = 62)',
        isCorrect: true,
        delta: { sequenceIntegrity: 10, executionHp: 10 },
        explanation:
          'Tepat! 2*5*3 = 30, 2*5*2 = 20, dan 2*3*2 = 12, dijumlahkan secara berurutan menjadi 62.',
      },
      {
        label: '30  (hanya menghitung p * l * t)',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -12 },
        explanation:
          'Hati-hati! p * l * t adalah rumus Volume Balok (30), sedangkan soal menanyakan Luas Permukaan Balok (62).',
      },
      {
        label: '31  (lupa mengalikan dengan 2 di tiap sisi)',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Kurang tepat; tiap pasangan sisi balok berjumlah 2 buah sehingga masing-masing dikali 2.',
      },
    ],
  },
  {
    id: 'seq2-balok-vol',
    formulaTag: 'Volume & Luas Permukaan Balok Sekuensial',
    scenario:
      'Manakah urutan lengkap Input → Proses → Output yang sah untuk menghitung Volume dan Luas Permukaan Balok?',
    codeSnippet: `int p, l, t, lp, vol;`,
    options: [
      {
        label: 'cin >> p >> l >> t; → lp = (2*p*l)+(2*p*t)+(2*l*t); → vol = p*l*t; → cout << lp << " " << vol;',
        isCorrect: true,
        delta: { sequenceIntegrity: 12, executionHp: 10 },
        explanation:
          'Sempurna! Semua dimensi p, l, t dibaca lebih dulu, kemudian kedua rumus diproses, lalu hasil ditampilkan lewat cout.',
      },
      {
        label: 'vol = p*l*t; → cin >> p >> l >> t; → lp = (2*p*l)+(2*p*t)+(2*l*t); → cout << lp;',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Salah urutan! Menghitung vol = p*l*t sebelum cin >> p >> l >> t membuat volume dihitung dari nilai kosong/sampah.',
      },
      {
        label: 'cin >> vol >> lp; → p*l*t; → cout << p;',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Keliru. Yang diinput pengguna adalah panjang, lebar, dan tinggi (p, l, t), bukan hasil volume dan luas permukaan.',
      },
    ],
  },
];

export const SEQ_STAGE3_CHALLENGES: SeqStage3Challenge[] = [
  {
    id: 'seq3-3728-step',
    traceTag: 'Trace Konversi 3728 Detik',
    scenario:
      'Diberikan input `detik = 3728;`. Hitung nilai berturut-turut variabel `jam`, `menit`, dan sisa `detik` setelah ketiga rumus dieksekusi:',
    codeSnippet: `int jam, menit, detik;
detik = 3728;
jam = detik / 3600;
menit = (detik % (jam * 3600)) / 60;
detik = detik - (3600 * jam) - (60 * menit);`,
    options: [
      {
        label: 'jam = 1, menit = 2, dan detik = 8  (1 jam 2 menit 8 detik)',
        isCorrect: true,
        delta: { sequenceIntegrity: 12, executionHp: 10 },
        explanation:
          'Brilian! 3728 / 3600 = 1 jam; sisa modulo 3728 % 3600 = 128 detik dibagi 60 = 2 menit; lalu 3728 - 3600 - 120 = 8 detik.',
      },
      {
        label: 'jam = 1, menit = 62, dan detik = 8',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Salah! Modulo (3728 % 3600) mengambil sisa 128 detik sebelum dibagi 60, sehingga menit = 2 (bukan total 62 menit).',
      },
      {
        label: 'jam = 1, menit = 2, dan detik = 128',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Belum selesai! Pada baris terakhir, 128 dikurangi (60 * 2 = 120) sehingga sisa detik akhir adalah 8.',
      },
    ],
  },
  {
    id: 'seq3-order-time',
    traceTag: 'Urutan Eksekusi Konversi Waktu',
    scenario:
      'Mengapa baris `detik = detik - (3600 * jam) - (60 * menit);` HARUS diletakkan setelah menghitung `jam` dan `menit`?',
    codeSnippet: `jam = detik / 3600;
menit = (detik % (jam * 3600)) / 60;
detik = detik - (3600 * jam) - (60 * menit);`,
    options: [
      {
        label: 'Karena baris tersebut menimpa nilai awal detik; jika ditaruh di atas, jam dan menit gagal memakai total detik awal',
        isCorrect: true,
        delta: { sequenceIntegrity: 10, executionHp: 10 },
        explanation:
          'Tepat sekali! Operator = menimpa isi lama variabel detik. Karena jam dan menit butuh total detik awal (3728), pembaruan detik wajib paling akhir.',
      },
      {
        label: 'Karena operator perkalian (*) hanya boleh ditulis pada baris ketiga di C++',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Salah. Perkalian boleh muncul di baris mana pun; penyebabnya murni ketergantungan nilai variabel detik.',
      },
      {
        label: 'Sebenarnya boleh dipindah ke paling atas dan hasilnya tetap 1 jam 2 menit 8 detik',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Keliru fatal! Jika ditaruh di atas, jam dan menit bahkan memakai nilai yang belum dihitung dan menimpa total 3728.',
      },
    ],
  },
  {
    id: 'seq3-7325-trace',
    traceTag: 'Uji Kasus Baru: 7325 Detik',
    scenario:
      'Sekarang uji mesin konversi dengan input baru `detik = 7325;`. Output apakah yang tercetak?',
    codeSnippet: `detik = 7325;
jam = detik / 3600;
menit = (detik % (jam * 3600)) / 60;
detik = detik - (3600 * jam) - (60 * menit);`,
    options: [
      {
        label: '2 jam, 2 menit, 5 detik  (7325 = 7200 + 120 + 5)',
        isCorrect: true,
        delta: { sequenceIntegrity: 10, executionHp: 10 },
        explanation:
          'Mantap! 7325 / 3600 = 2 jam (7200 detik). Sisa 125 / 60 = 2 menit (120 detik). Sisa akhir 7325 - 7200 - 120 = 5 detik.',
      },
      {
        label: '2 jam, 1 menit, 65 detik',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Salah bagi! 125 / 60 menghasilkan 2 (bukan 1), sehingga sisa akhirnya 5 detik.',
      },
      {
        label: '1 jam, 62 menit, 5 detik',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Keliru. 7325 >= 7200 sehingga nilai jam = 2.',
      },
    ],
  },
];

export const SEQ_STAGE4_CHALLENGES: SeqStage4Challenge[] = [
  {
    id: 'seq4-sensitive',
    orderTag: 'Sensitif Urutan (Mengubah Output)',
    scenario:
      'Perhatikan cuplikan program sekuensial berikut. Pertukaran pasangan baris manakah yang AKAN MENGUBAH output (merusak logika)?',
    codeSnippet: `1. int alas, tinggi;
2. float luas;
3. cin >> alas >> tinggi;
4. luas = alas * tinggi * 0.5;
5. cout << "Luas : " << luas;`,
    options: [
      {
        label: 'Menukar Baris 3 (cin) dengan Baris 4 (luas = alas * tinggi * 0.5), karena rumus menghitung sebelum data diinput',
        isCorrect: true,
        delta: { sequenceIntegrity: 12, executionHp: 10 },
        explanation:
          'Benar! Baris 4 bergantung pada nilai alas dan tinggi dari Baris 3. Jika ditukar, luas dihitung sebelum input masuk sehingga output rusak.',
      },
      {
        label: 'Menukar Baris 1 (int alas, tinggi;) dengan Baris 2 (float luas;)',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -12 },
        explanation:
          'Salah. Kedua deklarasi itu independen satu sama lain sehingga ditukar urutannya tidak memengaruhi output.',
      },
      {
        label: 'Keduanya sama-sama mengubah output meskipun variabelnya tidak saling bergantung',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Kurang tepat. Baris independen (tidak memakai variabel hasil baris lain) aman ditukar.',
      },
    ],
  },
  {
    id: 'seq4-independent',
    orderTag: 'Instruksi Independen (Output Tetap Sama)',
    scenario:
      'Manakah pasangan baris perhitungan berikut yang JIKA DITUKAR LETAKNYA tetap menghasilkan output program yang sama persis?',
    codeSnippet: `1. cin >> p >> l >> t;
2. lp = (2 * p * l) + (2 * p * t) + (2 * l * t);
3. vol = p * l * t;
4. cout << "LP=" << lp << " Vol=" << vol;`,
    options: [
      {
        label: 'Menukar Baris 2 (hitung lp) dan Baris 3 (hitung vol), karena keduanya hanya membaca p, l, t tanpa saling menimpa',
        isCorrect: true,
        delta: { sequenceIntegrity: 12, executionHp: 10 },
        explanation:
          'Akurat! Baris 2 dan Baris 3 sama-sama berada setelah input p, l, t serta menulis ke variabel berbeda (lp vs vol), sehingga urutannya bebas ditukar.',
      },
      {
        label: 'Menukar Baris 3 (hitung vol) dengan Baris 4 (cout)',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Salah! Jika cout dicetak sebelum vol dihitung, hasil Volume yang tercetak adalah nilai acak/sampah.',
      },
      {
        label: 'Menukar Baris 1 (cin) dengan Baris 2 (hitung lp)',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -12 },
        explanation:
          'Berbahaya! lp membutuhkan nilai p, l, t dari Baris 1; jika dibalik, hasilnya tidak valid.',
      },
    ],
  },
  {
    id: 'seq4-cout-swap',
    orderTag: 'Dampak Geser Baris Output',
    scenario:
      'Bagaimana efeknya jika baris `cout << "Nama: Budi\\n";` ditukar posisinya dengan `cout << "Kelas: X PPLG\\n";`?',
    codeSnippet: `A: cout << "Nama: Budi\\n";
B: cout << "Kelas: X PPLG\\n";`,
    options: [
      {
        label: 'Urutan tampilan di layar terbalik (Kelas muncul di atas Nama), meski kedua baris independen tidak error',
        isCorrect: true,
        delta: { sequenceIntegrity: 10, executionHp: 10 },
        explanation:
          'Tepat! Karena kedua cout langsung mencetak ke layar secara berurutan, menukarnya memang mengubah urutan tampil pada layar.',
      },
      {
        label: 'Program mengalami compile error karena Kelas wajib dicetak di bawah Nama',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Keliru. Kompilator tidak membatasi urutan dua perintah cout; layar hanya mengikuti urutan baris dari atas ke bawah.',
      },
      {
        label: 'Layar tetap mencetak Nama di atas Kelas secara otomatis',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -12 },
        explanation:
          'Salah. Eksekusi sekuensial mencetak baris yang lebih atas terlebih dahulu.',
      },
    ],
  },
];

export const SEQ_BOSS_CHALLENGES: SeqBossChallenge[] = [
  {
    id: 'seq-boss-1',
    focusTag: 'Debugging Urutan Konversi Detik',
    scenario:
      'Seorang siswa menulis program konversi 3728 detik, tetapi hasilnya ngawur.',
    codeSnippet: `int jam, menit, detik = 3728;
detik = detik - (3600 * jam) - (60 * menit);
jam = detik / 3600;
menit = (detik % (jam * 3600)) / 60;
cout << jam << ":" << menit << ":" << detik;`,
    question: 'Di mana kesalahan urutan sekuensial pada kode tersebut?',
    options: [
      {
        label: 'Baris pengurangan detik ditaruh paling awal padahal jam dan menit belum dihitung (nilainya masih acak/sampah)',
        isCorrect: true,
        delta: { sequenceIntegrity: 12, executionHp: 12 },
        explanation:
          'Tepat! Baris detik = detik - (3600*jam) - (60*menit) harus diletakkan SETELAH jam dan menit selesai dihitung.',
      },
      {
        label: 'Karena angka 3728 tidak boleh diinisialisasi langsung di baris deklarasi',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Salah. Inisialisasi int detik = 3728; sah di C++. Masalahnya murni pada urutan baris kedua.',
      },
      {
        label: 'Karena cout tidak boleh mencetak tanda titik dua ":"',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Keliru. Mencetak string ":" dengan cout sepenuhnya valid.',
      },
    ],
  },
  {
    id: 'seq-boss-2',
    focusTag: 'Prediksi Output Sekuensial Penimpaan Nilai',
    scenario:
      'Telusuri nilai variabel baris demi baris pada cuplikan kode sekuensial berikut:',
    codeSnippet: `int p = 4, l = 2, t = 3;
int vol = p * l * t;
p = p + 1;
int lp = (2 * p * l) + (2 * p * t) + (2 * l * t);
cout << vol << "-" << lp;`,
    question: 'Apa output tepat yang tampil pada layar konsol `cout`?',
    options: [
      {
        label: '24-62  (vol dihitung saat p=4 → 24; lalu p berubah jadi 5 sehingga lp = 20+30+12 = 62)',
        isCorrect: true,
        delta: { sequenceIntegrity: 12, executionHp: 12 },
        explanation:
          'Sempurna! Karena eksekusi berjalan sekuensial: vol = 4*2*3 = 24 terlebih dulu. Baru setelah itu p naik menjadi 5, sehingga lp memakai p=5 menjadi 62.',
      },
      {
        label: '30-62  (vol ikut terhitung ulang memakai p = 5)',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Ingat ciri sekuensial: baris vol = p*l*t sudah lewat dan hanya dikerjakan sekali saat p masih 4; ia tidak otomatis dihitung ulang.',
      },
      {
        label: '24-52  (lp tetap memakai p = 4)',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Cek baris 3: p = p + 1 dijalankan sebelum lp, sehingga saat lp dieksekusi nilai p sudah 5.',
      },
    ],
  },
  {
    id: 'seq-boss-3',
    focusTag: 'Tipe Data & Urutan Luas Segitiga',
    scenario:
      'Program ingin menghitung Luas Segitiga untuk input ganjil `alas = 5`, `tinggi = 3` (seharusnya `7.5`).',
    codeSnippet: `int alas = 5, tinggi = 3;
float luas;
luas = alas * tinggi * 0.5;
cout << "Luas Segitiga : " << luas;`,
    question: 'Apakah program sekuensial ini sudah benar, dan apa outputnya?',
    options: [
      {
        label: 'Sudah benar berurutan; outputnya "Luas Segitiga : 7.5" karena perkalian dengan 0.5 dan penampung float menjaga desimal',
        isCorrect: true,
        delta: { sequenceIntegrity: 12, executionHp: 12 },
        explanation:
          'Benar! alas * tinggi = 15 (int), lalu dikali 0.5 (double/float) menghasilkan 7.5 yang disimpan utuh di variabel float luas.',
      },
      {
        label: 'Salah, outputnya terpotong menjadi 7 karena alas bertipe int',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -12 },
        explanation:
          'Perhatikan pengalinya: 0.5 adalah bilangan floating-point, sehingga 15 * 0.5 menjadi 7.5 (berbeda jika ditulis / 2).',
      },
      {
        label: 'Salah urutan karena float luas harus dideklarasikan setelah alas * tinggi * 0.5',
        isCorrect: false,
        delta: { sequenceIntegrity: -12, executionHp: -12 },
        explanation:
          'Keliru. Variabel wajib dideklarasikan sebelum atau tepat saat pertama kali diberi nilai.',
      },
    ],
  },
  {
    id: 'seq-boss-4',
    focusTag: 'Analisis Geser Baris di Program Kompleks',
    scenario:
      'Pada program sekuensial berikut, dua baris manakah yang AMAN ditukar urutannya tanpa mengubah nilai akhir `totalBayar` maupun output layar?',
    codeSnippet: `1. int harga = 10000, qty = 3;
2. int subtotal = harga * qty;
3. int pajak = 3000;
4. int totalBayar = subtotal + pajak;
5. cout << totalBayar;`,
    question: 'Pilihan pertukaran baris manakah yang aman (independen)?',
    options: [
      {
        label: 'Menukar Baris 2 (subtotal) dan Baris 3 (pajak = 3000), karena keduanya independen sebelum Baris 4',
        isCorrect: true,
        delta: { sequenceIntegrity: 14, executionHp: 12 },
        explanation:
          'Brilian! Baris 2 dan Baris 3 tidak saling memengaruhi dan keduanya selesai sebelum Baris 4 (totalBayar = subtotal + pajak).',
      },
      {
        label: 'Menukar Baris 3 (pajak = 3000) dan Baris 4 (totalBayar = subtotal + pajak)',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -15 },
        explanation:
          'Berbahaya! Baris 4 butuh nilai pajak dari Baris 3; jika ditukar, totalBayar memakai nilai pajak yang belum diset.',
      },
      {
        label: 'Menukar Baris 4 (totalBayar) dan Baris 5 (cout << totalBayar)',
        isCorrect: false,
        delta: { sequenceIntegrity: -15, executionHp: -12 },
        explanation:
          'Salah. Mencetak totalBayar sebelum dihitung merusak hasil output.',
      },
    ],
  },
];
