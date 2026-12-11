import { StageMeta } from '../types/game';

export const ALGO_HERO_IMAGE = '/src/assets/images/algo_logic_hero_1796944203923.jpg';
export const ALGO_MATERI_IMAGE = '/src/assets/images/materi_algoritma_dasar_1796944205611.jpg';

export interface AlgoStabilityMeters {
  logicAccuracy: number;
  executionStability: number;
}

export interface AlgoNotationChallenge {
  id: string;
  focusTag: string;
  question: string;
  codePreview?: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AlgoStabilityMeters;
    explanation: string;
  }[];
}

export interface AlgoDataTypeChallenge {
  id: string;
  categoryTag: string;
  expressionPrompt: string;
  helperNote: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AlgoStabilityMeters;
    explanation: string;
  }[];
}

export interface AlgoBranchChallenge {
  id: string;
  constructTag: string;
  scenario: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AlgoStabilityMeters;
    explanation: string;
  }[];
}

export interface AlgoLoopChallenge {
  id: string;
  loopTypeTag: string;
  scenario: string;
  pseudoSnippet: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AlgoStabilityMeters;
    explanation: string;
  }[];
}

export interface AlgoBossChallenge {
  id: string;
  focusTag: string;
  scenario: string;
  pseudoSnippet: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AlgoStabilityMeters;
    explanation: string;
  }[];
}

export const ALGO_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Menara Prinsip & Notasi Algoritma',
    location: 'Galeri Fitur Knuth, Pseudocode & Simbol Flowchart',
    summary:
      'Uji ciri algoritma yang baik, 5 fitur Donald E. Knuth, struktur Kepala–Deklarasi–Deskripsi pada pseudocode, serta padankan simbol Flowchart.',
    xpReward: 160,
    badgeTitle: 'Penjaga Prinsip & Notasi Algoritma',
    badgeSubtitle: 'Menguasai fitur Knuth, struktur pseudocode, dan simbol bagan alir',
    studyVisual: {
      imageUrl: ALGO_MATERI_IMAGE,
      alt: 'Diagram perbandingan notasi bagan alir Flowchart dan blok struktur Pseudocode beserta kotak memori variabel',
      caption:
        'Algoritma bersifat independen terhadap bahasa pemrograman tertentu dan dapat ditulis dengan deskriptif, pseudocode, atau flowchart.',
    },
    diagramKey: 'ALGO_PRINCIPLES_NOTATIONS',
    studyNotes: [
      {
        heading: 'Pengertian, Ciri Algoritma Baik, & 5 Fitur Donald E. Knuth',
        points: [
          'Algoritma adalah runutan langkah-langkah sistematis dan logis untuk menyelesaikan masalah menjadi program komputer; sifatnya independen terhadap bahasa pemrograman tertentu.',
          'Ciri algoritma yang baik: metode/logika tepat, keluaran tepat dalam waktu singkat, terstruktur/sistematis & tidak bermakna ganda, mudah dipahami/diimplementasikan, operasi terdefinisi jelas, serta berhenti setelah sejumlah langkah.',
          '5 Fitur algoritma menurut Donald E. Knuth: (1) Finitness (keterbatasan/pasti berakhir), (2) Definiteness (kepastian/tidak ambigu), (3) Input (0 atau beberapa masukan), (4) Output (1 atau beberapa keluaran), (5) Effectiveness (sederhana, tepat, cepat).',
        ],
      },
      {
        heading: '3 Notasi Algoritma: Deskriptif, Pseudocode & Flowchart',
        points: [
          'Notasi Deskriptif: memakai kalimat bahasa sehari-hari yang jelas (misal langkah menentukan bilangan terbesar dari tiga bilangan).',
          'Pseudocode (Kode Semu): menyerupai bahasa tingkat tinggi tanpa sintaks bahasa tertentu; tersusun atas Kepala (Algoritma ...), Deklarasi (type, const, variabel, prosedur, fungsi), dan Deskripsi (read, assignment ← / := / =, write).',
          'Flowchart (Bagan Alir): grafis aliran logika dari atas ke bawah menggunakan simbol Terminal (mulai/selesai), Data (input/output), Proses, Decision (percabangan keluar ke bawah/samping), Predefined Process, Konektor, Off-Page Connector, dan Garis Aliran.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Gudang Tipe Data, Variabel & Operator',
    location: 'Rak Memori Nilai, Tipe Bentukan & Aritmatika/Logika',
    summary:
      'Hitung operasi div, mod, /, logika AND/OR/XOR/NOT, perbandingan char/string, sambung string vs tambah angka, validasi nama variabel, dan akses record.',
    xpReward: 180,
    badgeTitle: 'Kurator Memori & Operator Logika',
    badgeSubtitle: 'Menguasai variabel, konstanta, 5 tipe data dasar, operator, dan tipe record',
    studyVisual: {
      imageUrl: ALGO_MATERI_IMAGE,
      alt: 'Kotak memori variabel dan tipe data dalam eksekusi algoritma',
      caption:
        'Variabel menyimpan nilai yang dapat berubah selama eksekusi, sedangkan konstanta (const) menyimpan nilai tetap.',
    },
    diagramKey: 'ALGO_DATATYPES_OPERATORS',
    studyNotes: [
      {
        heading: 'Variabel, Konstanta, Aturan Penamaan & Tipe Bentukan',
        points: [
          'Variabel dideklarasikan pada bagian Deklarasi (nama: tipeData) dan nilainya dapat berubah. Aturan penamaan: diawali huruf alfabet, tanpa spasi/simbol kecuali garis bawah (_), bukan operator atau reserved word, jelas dan ringkas.',
          'Konstanta (const) menyimpan nilai tetap selama program berjalan, misalnya const pi = 3.14.',
          'Tipe data bentukan dibuat menggunakan kata kunci type—baik alias tipe dasar maupun tipe terstruktur record <field: tipe> yang diakses memakai sintaks peubah.field.',
        ],
      },
      {
        heading: '5 Tipe Data Dasar & Operator Penting',
        points: [
          'Integer (bilangan bulat): memakai operator *, div (hasil bagi bulat), mod (sisa bagi), +, -, serta pembanding =, ≠, <, ≤, >, ≥.',
          'Real / Float (bilangan pecahan dengan titik desimal): memakai operator pembagian / yang menghasilkan angka pecahan.',
          'Boolean (true/false): memakai operator logika AND, OR, XOR, dan NOT.',
          'Char (1 karakter diapit kutip tunggal seperti \'a\', peka huruf besar/kecil berdasar kode ASCII) vs String (untaian karakter kutip ganda "...", operator + menyambung teks sehingga "1" + "1" = "11").',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Laboratorium Runtutan & Percabangan',
    location: 'Ruang Alur Sekuensial & Gerbang Pemilihan Kondisi',
    summary:
      'Perbaiki bug urutan logika (termasuk tukar isi gelas A & B lewat gelas bantu C) serta pilih struktur if-then, if-then-else, if bertingkat, atau case.',
    xpReward: 180,
    badgeTitle: 'Arsitek Runtutan & Percabangan',
    badgeSubtitle: 'Menguasai urutan sekuensial bebas bug dan 4 bentuk konstruksi pemilihan',
    studyVisual: {
      imageUrl: ALGO_HERO_IMAGE,
      alt: 'Papan percabangan keputusan dan alur eksekusi di menara kendali logika',
      caption:
        'Runtutan mengeksekusi instruksi satu per satu, sedangkan Pemilihan mengarahkan alur sesuai kondisi bernilai benar atau salah.',
    },
    diagramKey: 'ALGO_SEQUENCE_SELECTION',
    studyNotes: [
      {
        heading: 'Konstruksi Runtutan (Sequence) & Analogi Pertukaran Nilai',
        points: [
          'Pada Runtutan (Sequence), setiap instruksi dijalankan berurutan satu per satu dari baris awal hingga akhir tanpa lompatan.',
          'Menukar nilai dua variabel (A dan B) secara langsung (`A ← B; B ← A`) salah karena nilai A tertimpa. Diperlukan variabel bantu C: `C ← A; A ← B; B ← C`.',
        ],
      },
      {
        heading: 'Konstruksi Pemilihan (Selection): 1 Kasus hingga Case',
        points: [
          'Satu kasus: `if kondisi then ... endif` (aksi hanya dijalankan jika kondisi benar).',
          'Dua kasus: `if kondisi then ... else ... endif` (misal cek ganjil/genap dengan `bil mod 2 = 0` atau mencari bilangan terbesar).',
          'Tiga kasus atau lebih: `if ... else if ... else ... endif` (misal menentukan positif/negatif/nol atau kuadran koordinat `(x,y)`).',
          'Case: `case (ekspresi) ... end case` melompat langsung ke cabang nilai yang cocok tanpa menguji syarat sebelumnya satu per satu (misal konversi angka 1–4 ke kata atau nilai mutu).',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Arena Pengulangan (For, While & Repeat-Until)',
    location: 'Sirkuit Iterasi, Pencacah & Akumulator',
    summary:
      'Pilih perulangan tepat, cegah infinite loop pada while, bedakan uji kondisi awal (while) vs akhir (repeat..until), dan lacak variabel i serta jml.',
    xpReward: 200,
    badgeTitle: 'Pengendali Sirkuit Pengulangan',
    badgeSubtitle: 'Menguasai For, While, dan Repeat-Until lengkap dengan pelacakan trace nilai',
    studyVisual: {
      imageUrl: ALGO_MATERI_IMAGE,
      alt: 'Diagram panah aliran loop pengulangan yang memperbarui variabel pencacah dan akumulator',
      caption:
        'Setiap pengulangan memiliki kondisi pengulangan dan badan pengulangan agar iterasi berhenti tepat waktu.',
    },
    diagramKey: 'ALGO_LOOPING_STRUCTURES',
    studyNotes: [
      {
        heading: 'Pengulangan Tanpa Kondisi (For) vs Dengan Kondisi (While & Repeat-Until)',
        points: [
          'Pengulangan For (`for pencacah ← awal to akhir do ... end for`): dipakai saat jumlah pengulangan sudah diketahui pasti (contoh mencetak 1..100 atau menghitung rata-rata `n` data).',
          'Pengulangan While (`while kondisi do ... end while`): memeriksa kondisi di AWAL sebelum badan loop dijalankan; wajib mengubah peubah penguji di dalam badan loop agar tidak terjadi infinite loop (hang).',
          'Pengulangan Repeat-Until (`repeat ... until kondisi`): memeriksa kondisi berhenti di AKHIR sehingga badan pengulangan pasti dijalankan MINIMAL SATU KALI (sangat cocok untuk tampilan menu berulang).',
        ],
      },
      {
        heading: 'Pelacakan Trace Pencacah (i) & Akumulator (jml)',
        points: [
          'Sebelum menghitung jumlah total dalam loop, inisialisasi akumulator seperti `jml ← 0`, lalu di dalam loop lakukan `jml ← jml + i` dan perbarui pencacah `i ← i + 1`.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Arsitek Sub-Program (Boss Stage)',
    location: 'Aula Evaluasi Procedure, Function, Global & Lokal',
    summary:
      'Bedakan Procedure (tanpa nilai balik) vs Function (return), lingkup variabel global vs lokal, serta pecahkan evaluasi algoritma terpadu.',
    xpReward: 230,
    badgeTitle: 'Arsitek Utama Logika & Algoritma',
    badgeSubtitle: 'Menguasai pemecahan masalah modular dengan Procedure, Function, dan Trace Logika',
    studyVisual: {
      imageUrl: ALGO_HERO_IMAGE,
      alt: 'Layar kode sub-program Function dan flowchart modular di menara kendali',
      caption:
        'Program kompleks dipecah menjadi Procedure dan Function yang terstruktur agar mudah diuji dan dipakai ulang.',
    },
    diagramKey: 'ALGO_SUBPROGRAMS_BOSS',
    studyNotes: [
      {
        heading: 'Procedure vs Function & Variabel Global vs Lokal',
        points: [
          'Sub-program memecah algoritma kompleks menjadi modul kecil yang dapat dipanggil berulang kali lewat argumen/parameter.',
          'Procedure: menjalankan serangkaian tugas tertentu TANPA mengembalikan nilai balik (void); dipanggil sebagai pernyataan langsung.',
          'Function: memiliki tipe keluaran dan WAJIB mengembalikan satu nilai hasil melalui kata kunci `return`.',
          'Variabel Global dideklarasikan di algoritma utama (dikenali seluruh blok), sedangkan Variabel Lokal dideklarasikan di dalam Procedure/Function (hanya berlaku di blok tersebut).',
        ],
      },
    ],
  },
];

export const ALGO_STAGE1_CHALLENGES: AlgoNotationChallenge[] = [
  {
    id: 'algo-s1-1',
    focusTag: '5 Fitur Algoritma Donald E. Knuth',
    question:
      'Sebuah pseudocode ditulis: "Jika data tersedia maka ulangi langkah A atau langkah B tergantung selera komputer", dan tidak memiliki perintah berhenti. Fitur Knuth manakah yang dilanggar?',
    options: [
      {
        label:
          'Melanggar Definiteness (ambigu/tidak pasti) dan Finitness (tidak dijamin berhenti setelah langkah terbatas)',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Tepat! Menurut Donald E. Knuth, Definiteness menuntut setiap langkah pasti dan tidak bermakna ganda, sedangkan Finitness mewajibkan algoritma berakhir setelah sejumlah langkah tertentu.',
      },
      {
        label: 'Hanya melanggar syarat Input karena algoritma wajib punya minimal 3 masukan',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Keliru. Menurut Knuth, fitur Input memperbolehkan 0 atau beberapa masukan, dan Output minimal 1 keluaran. Masalah utama di atas adalah ambiguitas (Definiteness) dan ketiadaan batas berhenti (Finitness).',
      },
    ],
  },
  {
    id: 'algo-s1-2',
    focusTag: 'Struktur Baku Pseudocode',
    question:
      'Dalam notasi pseudocode terstruktur, bagian manakah tempat mendefinisikan tipe data bentukan, konstanta, variabel, prosedur, dan fungsi?',
    codePreview: `Algoritma HitungLuasLingkaran
[Bagian X]:
  const pi = 3.14
  r, luas : real
[Bagian Y]:
  read(r)
  luas ← pi * r * r
  write(luas)`,
    options: [
      {
        label: 'Bagian X adalah Deklarasi, sedangkan Bagian Y adalah Deskripsi (di bawah Kepala Algoritma)',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Benar! Pseudocode tersusun dari tiga bagian berurutan: Kepala (`Algoritma ...`), Deklarasi (const, type, peubah, prosedur, fungsi), dan Deskripsi (read, assignment ←, write).',
      },
      {
        label: 'Bagian X adalah Deskripsi dan Bagian Y adalah Kepala Program',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Terbalik! Kepala berada di baris paling atas, Deklarasi mendefinisikan konstanta/variabel (Bagian X), dan Deskripsi berisi langkah baca-proses-tulis (Bagian Y).',
      },
    ],
  },
  {
    id: 'algo-s1-3',
    focusTag: 'Simbol Flowchart (Bagan Alir)',
    question:
      'Pada bagan alir Flowchart, simbol manakah yang tepat untuk menampilkan "Proses membaca masukan `read(n)` / menampilkan `write(hasil)`" dan "Percabangan kondisi `n > 0`"?',
    options: [
      {
        label:
          'Jajar genjang (Data) untuk input/output dan Belah Ketupat (Decision) dengan cabang aliran ke bawah/samping untuk kondisi',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Tepat! Simbol Data (jajar genjang) dipakai untuk input/output, Persegi Panjang untuk Proses, Oval/Kapsul untuk Terminal (Mulai/Selesai), dan Belah Ketupat untuk Decision.',
      },
      {
        label:
          'Oval Terminal untuk input/output dan Lingkaran Konektor untuk percabangan kondisi',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Kurang tepat. Terminal menandai awal/akhir diagram, sedangkan Lingkaran Konektor menghubungkan aliran di halaman yang sama (Off-page connector untuk halaman berbeda).',
      },
    ],
  },
  {
    id: 'algo-s1-4',
    focusTag: 'Simbol Lanjutan & Sifat Algoritma',
    question:
      'Kapan simbol Predefined Process dan Off-Page Connector digunakan dalam Flowchart, serta bagaimana ketergantungan algoritma terhadap bahasa pemrograman?',
    options: [
      {
        label:
          'Predefined Process memanggil sub-program (prosedur/fungsi), Off-Page Connector menyambung ke halaman lain, dan algoritma independen terhadap bahasa pemrograman tertentu',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Sempurna! Algoritma bersifat independen terhadap bahasa pemrograman, Predefined Process menandakan pemanggilan sub-rutin, dan Off-Page Connector menghubungkan bagan lintas halaman.',
      },
      {
        label:
          'Algoritma wajib terikat sintaks Python saja dan semua sub-program digambar memakai simbol Terminal',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Salah. Algoritma bebas dari bahasa pemrograman tertentu, dan pemanggilan sub-program memakai simbol Predefined Process (persegi panjang bergaris vertikal ganda).',
      },
    ],
  },
];

export const ALGO_STAGE2_CHALLENGES: AlgoDataTypeChallenge[] = [
  {
    id: 'algo-s2-1',
    categoryTag: 'Operator Integer (div vs mod) & Real (/)',
    expressionPrompt: 'Diketahui x : integer ← 17, y : integer ← 5. Berapakah hasil `x div y`, `x mod y`, dan `17 / 5` (real)?',
    helperNote: 'Ingat: div mengambil hasil bagi bulat, mod mengambil sisa bagi, dan / untuk pembagian riil.',
    options: [
      {
        label: 'x div y = 3, x mod y = 2, dan 17 / 5 = 3.4',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Tepat! 17 dibagi 5 menghasilkan 3 bulat (div) dengan sisa 2 (mod), sedangkan pembagian pecahan (/) menghasilkan 3.4.',
      },
      {
        label: 'x div y = 2, x mod y = 3, dan 17 / 5 = 3',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Terbalik! 5 × 3 = 15, jadi hasil bagi bulat (div) adalah 3 dan sisa pembagiannya (17 - 15 = 2) adalah 2 (mod).',
      },
    ],
  },
  {
    id: 'algo-s2-2',
    categoryTag: 'Logika Boolean & Penyambungan String',
    expressionPrompt:
      'Jika `p ← true`, `q ← false`, lalu dihitung `a ← (p AND q) OR (p XOR q)` dan teks `s ← "1" + "1"`. Apakah nilai `a` dan `s`?',
    helperNote: 'XOR bernilai true jika kedua operand berbeda; operator + pada string adalah concatenate.',
    options: [
      {
        label: 'a = true (karena true XOR false = true) dan s = "11" (string concatenation)',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Benar! (true AND false) = false, lalu (true XOR false) = true, sehingga false OR true = true. Pada string, "1" + "1" disambung menjadi "11", bukan 2.',
      },
      {
        label: 'a = false dan s = 2 karena tanda + selalu menjumlahkan angka',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Keliru. Karena diapit kutip ganda "...", "1" bertipe string sehingga + melakukan penyambungan (concatenate) menjadi "11", dan XOR pada nilai berbeda menghasilkan true.',
      },
    ],
  },
  {
    id: 'algo-s2-3',
    categoryTag: 'Aturan Penamaan Variabel, Char ASCII & Record',
    expressionPrompt:
      'Manakah deklarasi nama variabel yang SAH, sifat perbandingan `\'a\' = \'A\'`, dan cara mengakses field `nim` pada tipe bentukan `mhs : TMahasiswa` (record)?',
    helperNote: 'Variabel mulai huruf alfabet tanpa spasi/reserved word; char sensitif huruf besar/kecil sesuai ASCII.',
    options: [
      {
        label:
          'Nama sah: `nilai_ujian` (bukan `2nilai` atau `nilai ujian`); `\'a\' = \'A\'` bernilai false (ASCII beda); akses record memakai `mhs.nim`',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Tepat! Variabel tidak boleh diawali angka atau mengandung spasi, char membedakan huruf kecil dan kapital (ASCII), dan field record diakses menggunakan titik (`peubah.field`).',
      },
      {
        label:
          'Nama sah: `nilai ujian` (boleh spasi); `\'a\' = \'A\'` bernilai true; akses record memakai `nim->mhs`',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Salah. Penamaan variabel melarang spasi, char peka huruf kapital/kecil berdasarkan kode ASCII, dan field record diakses dengan `mhs.nim`.',
      },
    ],
  },
];

export const ALGO_STAGE3_CHALLENGES: AlgoBranchChallenge[] = [
  {
    id: 'algo-s3-1',
    constructTag: 'Runtutan (Sequence) & Pertukaran Nilai',
    scenario:
      'Program ingin menukar isi variabel `A ← 10` dan `B ← 25`. Programmer menulis urutan `A ← B; B ← A;`. Mengapa hasil akhirnya salah (`A=25, B=25`) dan bagaimana memperbaikinya?',
    options: [
      {
        label:
          'Instruksi runtutan dijalankan berurutan sehingga A tertimpa B; tambahkan variabel bantu C: `C ← A; A ← B; B ← C`',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Tepat! Seperti menukar isi gelas A dan B memakai gelas kosong C, nilai awal A disimpan dahulu di C sebelum A diisi nilai B.',
      },
      {
        label:
          'Cukup balik menjadi `B ← A; A ← B;` tanpa variabel bantu agar nilainya bertukar otomatis',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Tetap salah! `B ← A` akan langsung menimpa nilai 25 di B dengan 10 sehingga keduanya menjadi 10.',
      },
    ],
  },
  {
    id: 'algo-s3-2',
    constructTag: 'Pemilihan 2 Kasus vs 3+ Kasus (Kuadran Titik)',
    scenario:
      'Diberikan koordinat titik `(x, y)` dengan kemungkinan Kuadran I (`x>0 dan y>0`), Kuadran II (`x<0 dan y>0`), Kuadran III (`x<0 dan y<0`), Kuadran IV (`x>0 dan y<0`), atau pada sumbu. Struktur pemilihan apakah yang tepat?',
    options: [
      {
        label:
          'Pemilihan tiga kasus atau lebih (`if ... else if ... else ... endif`) dengan syarat kondisi gabungan `AND`',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Benar! Karena memiliki lebih dari dua kemungkinan cabang kondisi rentang/perbandingan majemuk `(x,y)`, struktur `if ... else if ... else ... endif` adalah yang paling tepat.',
      },
      {
        label: 'Pemilihan satu kasus (`if kondisi then ... endif`) saja tanpa `else`',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Tidak cukup. Satu kasus hanya menangani satu cabang kondisi benar dan tidak mengelompokkan kuadran lainnya.',
      },
    ],
  },
  {
    id: 'algo-s3-3',
    constructTag: 'Keunggulan Konstruksi Case',
    scenario:
      'Aplikasi mengonversi nomor menu `pilihan` (1, 2, 3, 4) langsung ke aksinya atau angka 1..7 ke nama hari. Mengapa konstruksi `case (pilihan) ... end case` lebih efisien dibanding `if-else if` panjang?',
    options: [
      {
        label:
          '`case` melompat langsung ke kasus nilai ekspresi yang cocok tanpa menunggu pengujian kondisi sebelumnya gagal satu per satu',
        isCorrect: true,
        delta: { logicAccuracy: 8, executionStability: 8 },
        explanation:
          'Tepat! Konstruksi `case (ekspresi) ... end case` memeriksa kecocokan nilai diskrit dan langsung melompat ke cabang yang sesuai sehingga alur lebih ringkas dan cepat dibaca.',
      },
      {
        label: '`case` otomatis mengulang aksi berkali-kali seperti loop sampai program dimatikan',
        isCorrect: false,
        delta: { logicAccuracy: -8, executionStability: -8 },
        explanation:
          'Keliru. `case` adalah konstruksi Pemilihan (Selection), bukan Pengulangan (Looping).',
      },
    ],
  },
];

export const ALGO_STAGE4_CHALLENGES: AlgoLoopChallenge[] = [
  {
    id: 'algo-s4-1',
    loopTypeTag: 'Mencegah Infinite Loop pada While',
    scenario:
      'Sebuah perulangan `while` mencetak angka 1 sampai 5, tetapi komputer mengalami hang (infinite loop). Apa penyebab utamanya?',
    pseudoSnippet: `i ← 1
while (i <= 5) do
  write(i)
end while`,
    options: [
      {
        label:
          'Di dalam badan pengulangan tidak ada perintah pembaruan pencacah `i ← i + 1` sehingga syarat `i <= 5` selalu bernilai true',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 8 },
        explanation:
          'Tepat sekali! Pada pengulangan dengan kondisi (`while`), wajib ada instruksi di dalam badan loop yang mengubah nilai penguji kondisi agar loop bisa berhenti.',
      },
      {
        label:
          'Karena `while` hanya boleh dipakai untuk tipe data string, bukan bilangan integer',
        isCorrect: false,
        delta: { logicAccuracy: -8, executionStability: -8 },
        explanation:
          'Salah. `while` bebas menggunakan kondisi boolean dari perbandingan integer, real, maupun boolean selama variabel pengujinya diperbarui agar tidak infinite loop.',
      },
    ],
  },
  {
    id: 'algo-s4-2',
    loopTypeTag: 'While vs Repeat-Until (Menu Aplikasi)',
    scenario:
      'Aplikasi kasir harus menampilkan daftar menu setidaknya 1 kali terlebih dahulu kepada pengguna, baru memeriksa apakah pengguna memilih angka 0 (keluar). Perulangan mana yang tepat?',
    pseudoSnippet: `repeat
  tampilkanMenu()
  read(pilih)
until (pilih = 0)`,
    options: [
      {
        label:
          '`repeat ... until` karena memeriksa kondisi berhenti di AKHIR sehingga badan pengulangan pasti dijalankan minimal 1 kali',
        isCorrect: true,
        delta: { logicAccuracy: 7, executionStability: 7 },
        explanation:
          'Benar! `repeat ... until` menguji kondisi di akhir iterasi (minimal 1x eksekusi), berbeda dengan `while` yang menguji di awal (bisa 0x eksekusi jika kondisi awal false).',
      },
      {
        label:
          '`for i ← 1 to 100` karena tampilan menu wajib selalu berulang tepat 100 kali',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Kurang tepat. Jumlah pilihan menu pengguna sebelum keluar belum diketahui pasti, sehingga lebih cocok pengulangan dengan kondisi di akhir (`repeat ... until`).',
      },
    ],
  },
  {
    id: 'algo-s4-3',
    loopTypeTag: 'Pelacakan Akumulator (jml) & Pencacah (i)',
    scenario:
      'Lacak nilai akhir variabel `jml` dan `i` setelah pengulangan `for` berikut selesai dieksekusi!',
    pseudoSnippet: `jml ← 0
for i ← 1 to 4 do
  jml ← jml + i
end for
write(jml)`,
    options: [
      {
        label: 'Hasil akhir jml = 10 (0+1+2+3+4) dan loop berjalan tepat 4 kali (i = 1, 2, 3, 4)',
        isCorrect: true,
        delta: { logicAccuracy: 8, executionStability: 7 },
        explanation:
          'Tepat! Iterasi 1: jml=1; Iterasi 2: jml=1+2=3; Iterasi 3: jml=3+3=6; Iterasi 4: jml=6+4=10. Nilai akhir yang dicetak adalah 10.',
      },
      {
        label: 'Hasil akhir jml = 4 karena nilai jml selalu menimpa hasil sebelumnya dengan nilai i',
        isCorrect: false,
        delta: { logicAccuracy: -7, executionStability: -7 },
        explanation:
          'Kurang teliti. Perintah `jml ← jml + i` menjumlahkan isi lama `jml` dengan `i` (akumulator), bukan `jml ← i`. Hasilnya 1+2+3+4 = 10.',
      },
    ],
  },
];

export const ALGO_BOSS_CHALLENGES: AlgoBossChallenge[] = [
  {
    id: 'algo-boss-1',
    focusTag: 'Sidang 1 · Procedure vs Function',
    scenario:
      'Tim ingin membuat dua sub-program: (A) menghitung luas segitiga untuk dipakai di rumus volume prisma, dan (B) hanya mencetak garis pembatas laporan ke layar.',
    pseudoSnippet: `function LuasSegitiga(alas, tinggi : real) : real
begin
  return 0.5 * alas * tinggi
end`,
    question: 'Manakah pembagian sub-program yang tepat antara Function dan Procedure?',
    options: [
      {
        label:
          '(A) menggunakan Function bertipe real dengan kata kunci `return`, sedangkan (B) menggunakan Procedure karena tidak mengembalikan nilai balik',
        isCorrect: true,
        delta: { logicAccuracy: 9, executionStability: 9 },
        explanation:
          'Tepat! Function mengembalikan satu nilai keluaran lewat `return` untuk diproses lagi, sedangkan Procedure menjalankan aksi tugas tertentu tanpa nilai balik (void).',
      },
      {
        label:
          'Keduanya wajib memakai Procedure dan menggunakan `return` di dalam Procedure untuk mencetak garis',
        isCorrect: false,
        delta: { logicAccuracy: -9, executionStability: -9 },
        explanation:
          'Salah! Procedure tidak memiliki tipe nilai balik dan tidak mengembalikan nilai menggunakan `return` untuk dipakai dalam ekspresi perhitungan.',
      },
    ],
  },
  {
    id: 'algo-boss-2',
    focusTag: 'Sidang 2 · Variabel Global vs Variabel Lokal',
    scenario:
      'Dalam algoritma utama terdapat variabel global `skor ← 100`. Di dalam `procedure ResetLokal()`, terdapat deklarasi variabel lokal `skor : integer` yang diisi `skor ← 0`.',
    pseudoSnippet: `Algoritma CekSkor
Deklarasi: skor : integer
procedure ResetLokal()
  Deklarasi: skor : integer
  Deskripsi: skor ← 0
Deskripsi:
  skor ← 100
  ResetLokal()
  write(skor)`,
    question: 'Berapakah nilai yang dicetak oleh perintah `write(skor)` di algoritma utama?',
    options: [
      {
        label:
          '100 — karena `skor` di dalam `ResetLokal()` adalah variabel lokal yang hanya berlaku di dalam prosedur tersebut dan tidak mengubah `skor` global',
        isCorrect: true,
        delta: { logicAccuracy: 9, executionStability: 9 },
        explanation:
          'Brilian! Variabel lokal yang dideklarasikan di dalam sub-program terisolasi lingkupnya, sehingga variabel global `skor` tetap bernilai 100.',
      },
      {
        label:
          '0 — karena setiap variabel lokal otomatis menghapus dan menimpa seluruh variabel global di luar prosedur',
        isCorrect: false,
        delta: { logicAccuracy: -9, executionStability: -9 },
        explanation:
          'Keliru. Karena `skor` dideklarasikan ulang di Deklarasi prosedur, ia menjadi variabel lokal tersendiri, sehingga `skor` global tetap 100.',
      },
    ],
  },
  {
    id: 'algo-boss-3',
    focusTag: 'Sidang 3 · Evaluasi Terpadu (Selection + Loop + Function)',
    scenario:
      'Sebuah function `JumlahGenap(n)` menjumlahkan semua bilangan genap dari 1 sampai `n` (dengan `n = 6`).',
    pseudoSnippet: `function JumlahGenap(n : integer) : integer
  i, total : integer
begin
  total ← 0
  for i ← 1 to n do
    if (i mod 2 = 0) then
      total ← total + i
    endif
  end for
  return total
end`,
    question: 'Berapakah nilai balik yang dihasilkan saat memanggil `JumlahGenap(6)`?',
    options: [
      {
        label: '12 — karena bilangan genap (i mod 2 = 0) dari 1..6 adalah 2, 4, dan 6 (2 + 4 + 6 = 12)',
        isCorrect: true,
        delta: { logicAccuracy: 10, executionStability: 10 },
        explanation:
          'Sempurna! Percabangan `i mod 2 = 0` menyaring bilangan genap 2, 4, dan 6 di dalam loop `for 1..6`, lalu `return total` mengembalikan 12.',
      },
      {
        label: '21 — karena loop menjumlahkan seluruh angka 1+2+3+4+5+6 tanpa melihat syarat `if`',
        isCorrect: false,
        delta: { logicAccuracy: -10, executionStability: -10 },
        explanation:
          'Kurang teliti. Di dalam loop terdapat seleksi `if (i mod 2 = 0)`, sehingga hanya angka genap (2, 4, 6) yang ditambahkan ke `total`.',
      },
    ],
  },
];
