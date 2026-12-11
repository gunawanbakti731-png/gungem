import { StageMeta } from '../types/game';

export const BRANCH_HERO_IMAGE = '/src/assets/images/branch_cpp_hero_1796950303666.jpg';
export const BRANCH_MATERI_IMAGE = '/src/assets/images/materi_percabangan_cpp_1796950305068.jpg';

export interface BranchLogicMeters {
  branchAccuracy: number;
  decisionHp: number;
}

export interface BranchChallengeOption {
  label: string;
  isCorrect: boolean;
  delta: BranchLogicMeters;
  explanation: string;
}

export interface BranchStage1Challenge {
  id: string;
  focusTag: string;
  question: string;
  codeSnippet: string;
  options: BranchChallengeOption[];
}

export interface BranchStage2Challenge {
  id: string;
  branchTag: string;
  scenario: string;
  codeSnippet: string;
  options: BranchChallengeOption[];
}

export interface BranchStage3Challenge {
  id: string;
  nestTag: string;
  scenario: string;
  codeSnippet: string;
  options: BranchChallengeOption[];
}

export interface BranchStage4Challenge {
  id: string;
  controlTag: string;
  scenario: string;
  codeSnippet: string;
  options: BranchChallengeOption[];
}

export interface BranchBossChallenge {
  id: string;
  focusTag: string;
  scenario: string;
  codeSnippet: string;
  question: string;
  options: BranchChallengeOption[];
}

export const BRANCH_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Gerbang Satu & Dua Kondisi (if / if-else)',
    location: 'Zona Keputusan Tunggal, Blok Majemuk & Kasus Batas',
    summary:
      'Kuasai alasan percabangan (syarat true/false), blok majemuk { ... } diskon & bonus Payung, serta kasus batas nilai > 70 pada input 70 dan diskon >= 100000.',
    xpReward: 160,
    badgeTitle: 'Penjaga Gerbang IF-ELSE',
    badgeSubtitle: 'Menguasai percabangan satu kondisi, blok majemuk, dan dua kondisi if-else',
    studyVisual: {
      imageUrl: BRANCH_MATERI_IMAGE,
      alt: 'Diagram percabangan satu kondisi if dan dua kondisi if-else C++',
      caption:
        'Jika kondisi bernilai benar (true), blok if dijalankan; jika salah (false), alur melewati blok if atau masuk ke blok else.',
    },
    diagramKey: 'BRANCH_IF_ELSE_BASICS',
    studyNotes: [
      {
        heading: 'Mengapa Program Membutuhkan Percabangan?',
        points: [
          'Struktur kontrol percabangan dipakai saat program harus memilih langkah berdasarkan syarat tertentu—misalnya memberi diskon bila pembelian melewati batas nominal.',
          'Jika kondisi bernilai true, pernyataan di dalam blok if dijalankan; jika false, blok if dilewati ke blok else atau instruksi berikutnya.',
        ],
      },
      {
        heading: 'Percabangan Satu Kondisi (if) & Dua Kondisi (if ... else)',
        points: [
          'Gunakan kurung kurawal { ... } untuk pernyataan majemuk, misalnya saat nilai_beli > 10000 menghasilkan diskon 10% sekaligus bonus "Payung".',
          'Pada if (nilai > 70) cout << "Lulus"; else cout << "Tidak Lulus";, input batas 70 bernilai false (70 > 70 salah) sehingga mencetak "Tidak Lulus".',
          'Untuk diskon belanja >= 100000 (atau skenario nominal 1.000.000 dan 2.000.000), cabang else memastikan pembeli di bawah batas tetap memiliki perhitungan total bayar.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Persimpangan Banyak Kondisi (else if)',
    location: 'Menara Klasifikasi Bilangan & Rantai Syarat Beruntun',
    summary:
      'Telusuri alur keputusan banyak kondisi (if ... else if ... else) untuk mengklasifikasikan bilangan x menjadi Positif, Negatif, atau Nol.',
    xpReward: 180,
    badgeTitle: 'Navigator Rantai ELSE IF',
    badgeSubtitle: 'Tepat menyusun rantai multi-kondisi tanpa tumpang tindih',
    studyVisual: {
      imageUrl: BRANCH_MATERI_IMAGE,
      alt: 'Diagram percabangan banyak kondisi if else if else untuk klasifikasi bilangan x',
      caption:
        'Rantai if ... else if ... else memeriksa kondisi dari atas ke bawah dan berhenti begitu satu syarat terpenuhi.',
    },
    diagramKey: 'BRANCH_ELSE_IF_CHAIN',
    studyNotes: [
      {
        heading: 'Struktur Banyak Kondisi (if ... else if ... else)',
        points: [
          'Digunakan ketika terdapat tiga atau lebih cabang saling eksklusif dalam satu alur keputusan.',
          'Contoh klasik: if (x > 0) -> "Bilangan Positif", else if (x < 0) -> "Bilangan Negatif", else -> "Bilangan Nol".',
        ],
      },
      {
        heading: 'Mengapa else if Lebih Tepat Dibanding Beberapa if Tunggal?',
        points: [
          'Dengan else if, begitu satu kondisi bernilai true, kondisi di bawahnya tidak ikut diuji ulang sehingga program lebih efisien dan aman dari eksekusi ganda.',
          'Jika memakai banyak if terpisah tanpa else, semua syarat tetap diperiksa satu per satu dan rentan memicu hasil bertabrakan bila rentang syarat beririsan.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Labirin Percabangan Bersarang (Nested IF)',
    location: 'Ruang Validasi Pendapatan & Kalkulasi Komisi Salesman',
    summary:
      'Lacak struktur if di dalam if untuk memvalidasi pendapatan tidak negatif serta menghitung uang jasa, komisi, dan total = komisi + jasa.',
    xpReward: 190,
    badgeTitle: 'Arsitek Nested IF C++',
    badgeSubtitle: 'Cermat menelusuri cabang bertingkat validasi dan komisi salesman',
    studyVisual: {
      imageUrl: BRANCH_MATERI_IMAGE,
      alt: 'Diagram percabangan bersarang Nested IF untuk komisi dan uang jasa salesman',
      caption:
        'Nested IF memastikan kondisi luar (seperti pendapatan >= 0) lolos terlebih dahulu sebelum mengevaluasi rentang komisi di dalamnya.',
    },
    diagramKey: 'BRANCH_NESTED_IF',
    studyNotes: [
      {
        heading: 'Konsep Percabangan Bersarang (Nested IF)',
        points: [
          'Percabangan bersarang menempatkan blok if/else di dalam blok if atau else lain untuk keputusan bertahap.',
          'Cabang dalam hanya dievaluasi apabila kondisi cabang luar yang membungkusnya terpenuhi.',
        ],
      },
      {
        heading: 'Studi Kasus Uang Jasa & Komisi Salesman',
        points: [
          'Langkah 1 (if luar): validasi apakah pendapatan >= 0. Jika < 0, tampilkan pesan pendapatan tidak valid.',
          'Langkah 2 (if dalam): jika pendapatan <= 200000 -> jasa 10.000 + komisi 10%; else if pendapatan <= 500000 -> jasa 20.000 + komisi 15%; else (> 500000) -> jasa 30.000 + komisi 20%.',
          'Langkah 3: hitung total = komisi + jasa dan cetak rincian ke layar.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Panel Kendali switch-case & Operator Kritis',
    location: 'Stasiun Selektor Integer/Char/Boolean & Detektor == vs =',
    summary:
      'Kuasai syarat tipe switch (Integer, Char, Boolean), peran break & default, serta hindari kesalahan && vs || dan == vs =.',
    xpReward: 200,
    badgeTitle: 'Pengendali Switch & Operator Logika',
    badgeSubtitle: 'Mahir menggunakan switch-case, break, default, &&/||, dan ==',
    studyVisual: {
      imageUrl: BRANCH_MATERI_IMAGE,
      alt: 'Diagram selector switch-case dengan break, default, dan gerbang == vs =',
      caption:
        'switch mengevaluasi nilai diskret (int, char, bool) langsung ke case yang cocok, lalu keluar saat bertemu break.',
    },
    diagramKey: 'BRANCH_SWITCH_OPERATORS',
    studyNotes: [
      {
        heading: 'Aturan switch ... case pada C++',
        points: [
          'Ekspresi pada switch hanya menerima tipe data diskret: Integer (int), Karakter (char), atau Boolean (bool) — bukan float/double atau string.',
          'Perintah break wajib mengakhiri setiap blok case agar eksekusi tidak lanjut (fall-through) ke case di bawahnya.',
          'Blok default berfungsi sebagai cadangan bila nilai ekspresi tidak cocok dengan satupun label case.',
        ],
      },
      {
        heading: 'Hal Kritis Operator Logika & Kesamaan',
        points: [
          'AND (&&) bernilai true hanya jika semua syarat terpenuhi; OR (||) bernilai true cukup bila minimal satu syarat terpenuhi.',
          'Selalu gunakan == untuk membandingkan kesamaan dalam if (mis. if (kode == 1)), bukan = karena = adalah operator penugasan yang mengubah nilai variabel!',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5 (Boss)',
    title: 'Sidang Arsitek Keputusan C++',
    location: 'Arena Simulasi Keputusan Terpadu & Prediksi Output Program',
    summary:
      'Uji ketangguhan logika pada studi kasus percabangan gabungan: kasus batas, nested IF, switch tanpa break, operator &&/||, dan jebakan =.',
    xpReward: 250,
    badgeTitle: 'Arsitek Agung Percabangan C++',
    badgeSubtitle: 'Menaklukkan seluruh bentuk struktur kontrol percabangan C++',
    studyVisual: {
      imageUrl: BRANCH_MATERI_IMAGE,
      alt: 'Diagram audit keputusan percabangan lengkap C++ dari if tunggal hingga switch-case',
      caption:
        'Audit percabangan C++ menguji batas nilai, alur else if vs nested if, fungsi break, dan akurasi operator == serta && / ||.',
    },
    diagramKey: 'BRANCH_BOSS_AUDIT',
    studyNotes: [
      {
        heading: 'Checklist Audit Program Percabangan C++',
        points: [
          '1. Cek tanda kurung kurawal { ... }: jika ada >1 pernyataan dalam satu cabang, kurung kurawal wajib dipasang.',
          '2. Cek batas perbandingan (> vs >=) dan tipe ekspresi switch (int, char, bool) serta keberadaan break & default.',
          '3. Cek kondisi gabungan && vs || dan pastikan perbandingan kesamaan memakai == bukan =.',
        ],
      },
    ],
  },
];

export const BRANCH_STAGE1_CHALLENGES: BranchStage1Challenge[] = [
  {
    id: 'br1-batas70',
    focusTag: 'Kasus Batas if ... else',
    question:
      'Jika pengguna memasukkan nilai = 70 ke dalam potongan kode di bawah, apa output yang tampil di layar?',
    codeSnippet: `int nilai;
cin >> nilai;
if (nilai > 70) {
  cout << "Lulus";
} else {
  cout << "Tidak Lulus";
}`,
    options: [
      {
        label: '"Tidak Lulus", karena syarat (70 > 70) bernilai false sehingga masuk ke blok else',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Tepat! Operator > berarti lebih besar dari (tidak termasuk 70). Karena 70 > 70 bernilai false, program menjalankan blok else dan mencetak "Tidak Lulus".',
      },
      {
        label: '"Lulus", karena 70 adalah nilai batas kelulusan standar',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Agar 70 menghasilkan "Lulus", kondisinya harus memakai >= 70, bukan > 70.',
      },
      {
        label: 'Mencetak "Lulus" sekaligus "Tidak Lulus" secara berurutan',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Pada struktur if ... else, hanya salah satu blok (if atau else) yang dijalankan.',
      },
    ],
  },
  {
    id: 'br1-majemuk-payung',
    focusTag: 'Blok Majemuk { ... } pada if',
    question:
      'Perhatikan kode diskon di bawah ketika nilai_beli = 8500. Bagaimana nilai diskon dan bonus setelah blok if selesai dilewati?',
    codeSnippet: `float nilai_beli = 8500;
float diskon = 0;
string bonus = "Tidak Ada";

if (nilai_beli > 10000) {
  diskon = nilai_beli * 0.10;
  bonus = "Payung";
}
float bayar = nilai_beli - diskon;`,
    options: [
      {
        label: 'diskon tetap 0, bonus tetap "Tidak Ada", dan bayar = 8500 karena kondisi if bernilai false',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Benar! Karena 8500 > 10000 bernilai false, seluruh blok majemuk { ... } dilewati dan eksekusi langsung berlanjut ke perhitungan bayar.',
      },
      {
        label: 'diskon tetap 0, tetapi bonus berubah menjadi "Payung" karena berada di baris kedua',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Salah. Kedua pernyataan diapit { ... } sehingga keduanya terikat pada syarat if yang sama.',
      },
      {
        label: 'Program berhenti total dan variabel bayar tidak pernah dihitung',
        isCorrect: false,
        delta: { branchAccuracy: -10, decisionHp: -12 },
        explanation:
          'Keliru. Jika kondisi if tunggal bernilai false, program tetap melanjutkan instruksi berikutnya di luar blok if.',
      },
    ],
  },
  {
    id: 'br1-diskon-juta',
    focusTag: 'Perhitungan Diskon if ... else',
    question:
      'Dalam program diskon belanja berikut, jika total_belanja = 2000000 (2 juta), berapakah total_bayar akhirnya?',
    codeSnippet: `long total_belanja = 2000000;
long diskon = 0;
if (total_belanja >= 1000000) {
  diskon = total_belanja * 0.20;
} else {
  diskon = total_belanja * 0.05;
}
long total_bayar = total_belanja - diskon;`,
    options: [
      {
        label: 'total_bayar = 1.600.000 (diskon 20% = 400.000 karena >= 1.000.000 bernilai true)',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Tepat sekali! Syarat 2.000.000 >= 1.000.000 bernilai true, sehingga diskon = 400.000 dan total_bayar = 2.000.000 - 400.000 = 1.600.000.',
      },
      {
        label: 'total_bayar = 1.900.000 (diskon 5% = 100.000 dari blok else)',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Blok else hanya dijalankan bila kondisi >= 1.000.000 bernilai false.',
      },
      {
        label: 'total_bayar = 1.500.000 karena kedua diskon 20% dan 5% digabungkan',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Struktur if ... else memilih tepat satu jalur: cabang if atau cabang else.',
      },
    ],
  },
];

export const BRANCH_STAGE2_CHALLENGES: BranchStage2Challenge[] = [
  {
    id: 'br2-klasifikasi-x',
    branchTag: 'Rantai if ... else if ... else',
    scenario:
      'Seorang siswa menginputkan nilai x = 0 pada program klasifikasi bilangan. Cabang manakah yang dieksekusi?',
    codeSnippet: `int x;
cin >> x;
if (x > 0) {
  cout << "Bilangan Positif";
} else if (x < 0) {
  cout << "Bilangan Negatif";
} else {
  cout << "Bilangan Nol";
}`,
    options: [
      {
        label: 'Cabang else ("Bilangan Nol"), karena (0 > 0) false dan (0 < 0) juga false',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Tepat! Karena kedua kondisi di atas gagal (0 tidak > 0 dan tidak < 0), alur jatuh ke blok penutup else dan mencetak "Bilangan Nol".',
      },
      {
        label: 'Cabang if pertama ("Bilangan Positif"), karena 0 termasuk bilangan non-negatif',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Salah. Ekspresi (x > 0) bernilai false saat x = 0 karena 0 tidak lebih besar dari 0.',
      },
      {
        label: 'Tidak mencetak apa pun karena 0 tidak memenuhi syarat > 0 maupun < 0',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Keliru. Blok else menjadi jalur cadangan saat semua kondisi if dan else if di atasnya salah.',
      },
    ],
  },
  {
    id: 'br2-elseif-vs-if',
    branchTag: 'Efisiensi else if vs if Terpisah',
    scenario:
      'Mengapa pada penentuan grade nilai (A >= 85, B >= 75, C >= 60) penggunaan if ... else if ... else lebih tepat dibanding 3 buah if terpisah?',
    codeSnippet: `// Jika memakai 3 if terpisah pada nilai = 90:
if (nilai >= 85) grade = 'A';
if (nilai >= 75) grade = 'B';
if (nilai >= 60) grade = 'C';`,
    options: [
      {
        label: 'Dengan else if, saat nilai 90 cocok di >= 85 (\'A\'), syarat di bawah dilewati sehingga tidak tertimpa menjadi \'C\'',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Benar! Jika memakai 3 if terpisah, nilai 90 memenuhi ketiganya sehingga grade tertimpa terus sampai menjadi \'C\'. Rantai else if menghentikan pengecekan setelah cabang pertama terpenuhi.',
      },
      {
        label: 'Karena else if membuat program selalu menjalankan ketiga blok secara paralel',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Salah. Justru else if bersifat saling eksklusif—hanya satu cabang yang dijalankan.',
      },
      {
        label: 'Karena C++ melarang penulisan lebih dari satu perintah if di dalam fungsi main()',
        isCorrect: false,
        delta: { branchAccuracy: -10, decisionHp: -12 },
        explanation:
          'Keliru. C++ mengizinkan banyak if, namun untuk pilihan berjenjang yang saling eksklusif, else if adalah struktur yang tepat.',
      },
    ],
  },
  {
    id: 'br2-urutan-rentang',
    branchTag: 'Urutan Syarat Rantai Banyak Kondisi',
    scenario:
      'Jika x = -14 masuk ke program klasifikasi bilangan, berapakah jumlah kondisi yang diperiksa sebelum output "Bilangan Negatif" dicetak?',
    codeSnippet: `int x = -14;
if (x > 0) {
  cout << "Bilangan Positif";
} else if (x < 0) {
  cout << "Bilangan Negatif";
} else {
  cout << "Bilangan Nol";
}`,
    options: [
      {
        label: '2 kondisi: cek (x > 0) -> false, lalu cek (x < 0) -> true dan blok else dilewati',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Akurat! Program mengecek kondisi pertama (-14 > 0 = false), lanjut mengecek kondisi kedua (-14 < 0 = true), mencetak "Bilangan Negatif", lalu keluar dari rantai.',
      },
      {
        label: 'Hanya 1 kondisi karena komputer langsung melompat ke tengah tanpa membaca baris if pertama',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Keliru. Evaluasi rantai if ... else if selalu dimulai secara berurutan dari kondisi teratas.',
      },
      {
        label: '3 kondisi karena blok else juga diuji dengan syarat khusus',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Saat else if sudah bernilai true, blok else dilewati tanpa pengujian.',
      },
    ],
  },
];

export const BRANCH_STAGE3_CHALLENGES: BranchStage3Challenge[] = [
  {
    id: 'br3-sales-350k',
    nestTag: 'Nested IF Komisi Salesman (Menengah)',
    scenario:
      'Salesman memperoleh pendapatan = 350000. Lacak jalur Nested IF untuk menentukan uang jasa, komisi, dan total yang diterima!',
    codeSnippet: `double pendapatan = 350000, jasa = 0, komisi = 0, total = 0;
if (pendapatan >= 0) {
  if (pendapatan <= 200000) {
    jasa = 10000; komisi = 0.10 * pendapatan;
  } else if (pendapatan <= 500000) {
    jasa = 20000; komisi = 0.15 * pendapatan;
  } else {
    jasa = 30000; komisi = 0.20 * pendapatan;
  }
  total = komisi + jasa;
}`,
    options: [
      {
        label: 'jasa = 20.000, komisi = 52.500 (15% × 350.000), sehingga total = 72.500',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Tepat! 350.000 >= 0 lolos if luar, tidak <= 200.000, lalu cocok di <= 500.000 -> jasa 20.000 + komisi 52.500 = 72.500.',
      },
      {
        label: 'jasa = 30.000, komisi = 70.000 (20% × 350.000), sehingga total = 100.000',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Tarif jasa 30.000 + komisi 20% baru berlaku jika pendapatan > 500.000.',
      },
      {
        label: 'jasa = 10.000, komisi = 35.000 (10% × 350.000), sehingga total = 45.000',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Syarat 350.000 <= 200.000 bernilai false sehingga cabang pertama dilewati.',
      },
    ],
  },
  {
    id: 'br3-sales-negatif',
    nestTag: 'Validasi Cabang Luar Nested IF',
    scenario:
      'Apa yang terjadi jika input pendapatan = -50000 pada struktur percabangan bersarang lengkap dengan else penolak input negatif?',
    codeSnippet: `if (pendapatan >= 0) {
  if (pendapatan <= 200000) {
    jasa = 10000; komisi = 0.10 * pendapatan;
  } else {
    jasa = 20000; komisi = 0.15 * pendapatan;
  }
  total = komisi + jasa;
  cout << total;
} else {
  cout << "Pendapatan tidak boleh negatif";
}`,
    options: [
      {
        label: 'Cabang if dalam tidak pernah disentuh; program langsung ke else luar dan mencetak "Pendapatan tidak boleh negatif"',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Benar! Itulah guna percabangan luar: mencegah perhitungan komisi berjalan apabila data input awal tidak valid (negatif).',
      },
      {
        label: 'Program tetap masuk ke (pendapatan <= 200000) dan menghitung jasa = 10.000',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Karena -50000 >= 0 bernilai false, seluruh blok if luar—termasuk cabang di dalamnya—dilewati.',
      },
      {
        label: 'Variabel total dihitung menjadi -50000 lalu error',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Baris total = komisi + jasa berada di dalam blok if luar yang bernilai false.',
      },
    ],
  },
  {
    id: 'br3-sales-600k',
    nestTag: 'Nested IF Pendapatan > 500.000',
    scenario:
      'Jika pendapatan salesman mencapai 600000, berapakah nilai total akhir yang tersimpan pada baris total = komisi + jasa?',
    codeSnippet: `double pendapatan = 600000, jasa = 0, komisi = 0, total = 0;
if (pendapatan >= 0) {
  if (pendapatan <= 200000) {
    jasa = 10000; komisi = 0.10 * pendapatan;
  } else if (pendapatan <= 500000) {
    jasa = 20000; komisi = 0.15 * pendapatan;
  } else {
    jasa = 30000; komisi = 0.20 * pendapatan;
  }
  total = komisi + jasa;
}`,
    options: [
      {
        label: 'total = 150.000 (jasa = 30.000 ditambah komisi 20% × 600.000 = 120.000)',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Sempurna! Pendapatan 600.000 > 500.000 masuk ke else dalam: jasa 30.000 + komisi 120.000 = 150.000.',
      },
      {
        label: 'total = 120.000 karena jasa tidak ikut dijumlahkan pada cabang else',
        isCorrect: false,
        delta: { branchAccuracy: -14, decisionHp: -14 },
        explanation:
          'Keliru. Baris total = komisi + jasa berada setelah rantai if-else dalam dan tetap menjumlahkan keduanya.',
      },
      {
        label: 'total = 110.000 (jasa 20.000 + komisi 15%)',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Karena 600.000 > 500.000, syarat <= 500.000 bernilai false dan masuk ke else.',
      },
    ],
  },
];

export const BRANCH_STAGE4_CHALLENGES: BranchStage4Challenge[] = [
  {
    id: 'br4-switch-types',
    controlTag: 'Tipe Data Ekspresi switch',
    scenario:
      'Di bahasa C++, tipe data variabel apa saja yang valid digunakan sebagai ekspresi kondisi di dalam switch (ekspresi)?',
    codeSnippet: `switch (pilihan) {
  case 1: cout << "Simpan"; break;
  case 2: cout << "Muat"; break;
  default: cout << "Keluar";
}`,
    options: [
      {
        label: 'Tipe data diskret: Integer (int), Karakter (char), atau Boolean (bool)',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Benar! Pada C++, switch hanya mendukung ekspresi bertipe bilangan bulat (int), karakter (char), atau boolean (bool), tidak mendukung float/string.',
      },
      {
        label: 'Semua tipe data termasuk float, double, dan string kalimat panjang',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. C++ menolak float/double maupun string di dalam header switch(...).',
      },
      {
        label: 'Hanya tipe char; tipe int wajib memakai if ... else',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Tipe int justru paling sering dipakai bersama char dan bool pada switch ... case.',
      },
    ],
  },
  {
    id: 'br4-no-break',
    controlTag: 'Peran break & default pada switch',
    scenario:
      'Apa yang dicetak ke layar jika kode = \'B\' namun pemrogram lupa menulis break pada case \'B\'?',
    codeSnippet: `char kode = 'B';
switch (kode) {
  case 'A': cout << "Sangat Baik "; break;
  case 'B': cout << "Baik ";
  case 'C': cout << "Cukup "; break;
  default: cout << "Mengulang";
}`,
    options: [
      {
        label: '"Baik Cukup ", karena tanpa break eksekusi jatuh (fall-through) ke case \'C\' hingga bertemu break',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Tepat! Tanpa break di akhir case \'B\', program langsung mengeksekusi case \'C\' lalu berhenti saat menemui break milik case \'C\'.',
      },
      {
        label: '"Baik ", karena switch otomatis berhenti setelah satu case selesai',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Di C++, switch tidak berhenti otomatis tanpa kata kunci break.',
      },
      {
        label: '"Mengulang", karena case \'B\' dianggap rusak dan lari ke default',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. default hanya dijalankan jika tidak ada label case yang cocok, atau jika semua case di atasnya tanpa break.',
      },
    ],
  },
  {
    id: 'br4-eq-and-or',
    controlTag: 'Jebakan == vs = serta && vs ||',
    scenario:
      'Bandingkan kedua kondisi berikut saat status = 0 dan poin = 90. Manakah pernyataan yang benar?',
    codeSnippet: `int status = 0, poin = 90;
// Kondisi A: if (status == 1 && poin >= 80)
// Kondisi B: if (status == 1 || poin >= 80)
// Jebakan C: if (status = 1)`,
    options: [
      {
        label: 'Kondisi A false (syarat && butuh keduanya true), Kondisi B true (|| cukup satu true), dan = pada C adalah assignment yang mengubah status menjadi 1!',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Sangat tepat! Operator == membandingkan nilai, sedangkan = menimpa nilai variabel (status = 1 sekaligus dianggap true karena bukan 0). && menuntut kedua syarat benar, sementara || cukup salah satu benar.',
      },
      {
        label: 'Kondisi A dan Kondisi B sama-sama bernilai true, dan status = 1 aman untuk membandingkan kesamaan',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Pada AND (&&), 0 == 1 bernilai false sehingga keseluruhan Kondisi A bernilai false. Memakai = untuk perbandingan adalah bug klasik C++.',
      },
      {
        label: 'Kondisi B bernilai false karena status == 1 bernilai false',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Operator OR (||) bernilai true apabila salah satu kondisi (poin >= 80) bernilai true.',
      },
    ],
  },
];

export const BRANCH_BOSS_CHALLENGES: BranchBossChallenge[] = [
  {
    id: 'br-boss-1',
    focusTag: 'Audit Blok Majemuk & Syarat &&',
    scenario:
      'Program kasir gim memeriksa apakah pemain mendapat bonus item menggunakan syarat && dan batas nominal.',
    codeSnippet: `int koin = 12000;
bool vip = false;
int diskon = 0;
string hadiah = "Kunci";

if (koin > 10000 && vip == true) {
  diskon = 2000;
  hadiah = "Perisai";
}
cout << koin - diskon << "-" << hadiah;`,
    question: 'Apa output persis yang tercetak di layar?',
    options: [
      {
        label: '12000-Kunci',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Benar! Meskipun koin > 10000 bernilai true, vip == true bernilai false. Karena memakai && (AND), seluruh kondisi if menjadi false sehingga diskon tetap 0 dan hadiah tetap "Kunci".',
      },
      {
        label: '10000-Perisai',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Itu baru terjadi jika operatornya OR (||), bukan AND (&&).',
      },
      {
        label: '12000-Perisai',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Hadiah "Perisai" berada di dalam blok majemuk { ... } sehingga ikut dilewati.',
      },
    ],
  },
  {
    id: 'br-boss-2',
    focusTag: 'Audit Nested IF & Penjumlahan Total',
    scenario:
      'Periksa hasil eksekusi percabangan bersarang untuk pendapatan = 200000 tepat di angka batas <= 200000.',
    codeSnippet: `int p = 200000, jasa = 0, komisi = 0;
if (p >= 0) {
  if (p <= 200000) {
    jasa = 10000;
    komisi = p * 10 / 100;
  } else if (p <= 500000) {
    jasa = 20000;
    komisi = p * 15 / 100;
  }
}
cout << jasa + komisi;`,
    question: 'Berapakah angka yang dicetak oleh cout << jasa + komisi?',
    options: [
      {
        label: '30000',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Tepat! Nilai p = 200000 memenuhi (p <= 200000) karena memakai <=, sehingga jasa = 10000 dan komisi = 20000 -> total 30000.',
      },
      {
        label: '50000',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Angka 50000 terjadi bila masuk ke cabang else if (<= 500000), padahal cabang pertama (<= 200000) sudah bernilai true.',
      },
      {
        label: '20000',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Jangan lupa menjumlahkan uang jasa 10000 dengan komisi 20000.',
      },
    ],
  },
  {
    id: 'br-boss-3',
    focusTag: 'Audit switch-case Tanpa break & default',
    scenario:
      'Lacak keluaran switch-case bertipe int saat menu = 4 (tidak ada di case) dan saat menu = 2 (memiliki break).',
    codeSnippet: `int menu = 4;
switch (menu) {
  case 1: cout << "Mulai"; break;
  case 2: cout << "Skor"; break;
  default: cout << "Menu Salah";
}`,
    question: 'Apa output saat menu = 4, dan mengapa perintah default diperlukan?',
    options: [
      {
        label: 'Mencetak "Menu Salah"; default menangani nilai yang tidak cocok dengan satupun case',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Tepat sekali! Nilai 4 tidak cocok dengan case 1 maupun case 2, sehingga blok default dijalankan untuk memberi respons aman.',
      },
      {
        label: 'Mencetak "Skor"; karena nilai > 2 otomatis masuk ke case terbesar',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Salah. switch mencocokkan kesamaan nilai persis, bukan pembulatan ke case terbesar.',
      },
      {
        label: 'Terjadi error kompilasi karena tipe int tidak boleh dipakai di switch',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Keliru. Integer (int), char, dan bool adalah tipe ekspresi yang sah untuk switch di C++.',
      },
    ],
  },
  {
    id: 'br-boss-4',
    focusTag: 'Jebakan Assignment (=) vs Kesamaan (==) & ||',
    scenario:
      'Seorang junior menulis if (level = 3 || bonus == true) padahal ingin mengecek apakah level sama dengan 3 atau bonus bernilai true.',
    codeSnippet: `int level = 1;
bool bonus = false;
// Kode bermasalah:
if (level = 3) { ... }
// Kode perbaikan:
if (level == 3 || bonus == true) { cout << "Buka Pintu"; }
else { cout << "Terkunci"; }`,
    question:
      'Pada kode perbaikan di atas dengan level = 1 dan bonus = false, apakah outputnya dan apa perbaikan utamanya?',
    options: [
      {
        label: 'Output "Terkunci"; perbaikan utama memakai == untuk membandingkan level tanpa menimpa nilainya',
        isCorrect: true,
        delta: { branchAccuracy: 10, decisionHp: 10 },
        explanation:
          'Sempurna! Dengan ==, (1 == 3) bernilai false dan (false == true) bernilai false, sehingga OR (||) bernilai false dan mencetak "Terkunci". Memakai = sebelumnya menimpa level menjadi 3!',
      },
      {
        label: 'Output "Buka Pintu"; karena level = 1 dianggap bernilai true pada operator ||',
        isCorrect: false,
        delta: { branchAccuracy: -15, decisionHp: -15 },
        explanation:
          'Keliru. Pada kode perbaikan ditulis level == 3 (1 == 3 -> false) dan bonus == true (false), sehingga keduanya false.',
      },
      {
        label: 'Output "Buka Pintu"; karena operator || otomatis bernilai true jika variabel ada nilainya',
        isCorrect: false,
        delta: { branchAccuracy: -12, decisionHp: -12 },
        explanation:
          'Salah. Operator || hanya bernilai true jika minimal satu ekspresi di kiri atau kanannya bernilai true.',
      },
    ],
  },
];
