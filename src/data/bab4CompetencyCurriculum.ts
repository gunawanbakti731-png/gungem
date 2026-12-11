import { StageMeta } from '../types/game';

export const BAB4_COMP_HERO_IMAGE = '/src/assets/images/bab4_competency_hero_1796991009094.jpg';
export const BAB4_COMP_MATERI_IMAGE =
  '/src/assets/images/materi_kompetensi_bab4_1796991010347.jpg';

export interface Bab4MasteryMeters {
  bab4Mastery: number;
  accuracyHp: number;
}

export interface Bab4CompOption {
  label: string;
  isCorrect: boolean;
  delta: Bab4MasteryMeters;
  explanation: string;
}

export interface Bab4CompChallenge {
  id: string;
  topicTag: string;
  scenario: string;
  question: string;
  options: Bab4CompOption[];
}

export interface Bab4CompBossChallenge {
  id: string;
  examNumber: number;
  topicTag: string;
  scenario: string;
  question: string;
  options: Bab4CompOption[];
}

export const BAB4_COMP_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Basis Data & Piranti CASE',
    location: 'Zona DBMS, SQL DDL, Keuntungan CASE & Sistem Operasi',
    summary:
      'Uji manfaat/tujuan DBMS, perintah SQL DDL untuk memodifikasi struktur tabel, keuntungan penggunaan CASE Tools, serta fungsi dan klasifikasi Sistem Operasi stand alone.',
    xpReward: 170,
    badgeTitle: 'Arsitek DBMS, CASE & OS',
    badgeSubtitle: 'Menguasai tujuan DBMS, DDL, keuntungan CASE, dan fungsi serta jenis OS',
    studyVisual: {
      imageUrl: BAB4_COMP_MATERI_IMAGE,
      alt: 'Diagram stasiun Basis Data, Piranti CASE, Sistem Operasi, Aset Gim, UI, dan Algoritma',
      caption:
        'DBMS memudahkan akses dan konsistensi data; DDL memodifikasi struktur tabel; CASE mempercepat produktivitas; OS menjembatani pengguna dan hardware.',
    },
    diagramKey: 'B4COMP_DBMS_CASE_OS',
    studyNotes: [
      {
        heading: 'Basis Data (DBMS & SQL DDL)',
        points: [
          'Manfaat/tujuan DBMS: akses data lebih mudah dan cepat, mampu menangani data dalam jumlah besar, mengurangi/menghilangkan duplikasi serta inkonsistensi data, dan meningkatkan keamanan data (bukan membuat pekerjaan menjadi kompleks).',
          'Perintah SQL untuk membuat atau memodifikasi struktur tabel (seperti CREATE, ALTER, DROP) termasuk dalam Data Definition Language (DDL), berbeda dari DML, DCL, atau NoSQL.',
        ],
      },
      {
        heading: 'Keuntungan CASE & Peran Sistem Operasi',
        points: [
          'Keuntungan CASE Tools: peningkatan produktivitas, menghemat biaya, peningkatan kualitas, peningkatan prosedur pengendalian, dan dokumentasi lebih sederhana (bukan membuat administrasi kompleks).',
          'Fungsi Sistem Operasi: mengatur kerja komputer, mengatur penyimpanan, menjembatani pengguna dengan aplikasi/perangkat keras, dan mengelola sumber daya (bukan bertindak sebagai CPU pusat pemrosesan seluruh perintah).',
          'OS stand alone / komputer personal meliputi Linux, Windows, dan Chrome OS (berbeda dengan Firefox OS atau MeeGo).',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Gudang Manajemen Aset Gim',
    location: 'Zona 3 Alasan Utama & Pemilahan Platform vs Alat Manual',
    summary:
      'Kuasai tiga alasan utama pemakaian perangkat lunak manajemen aset (Kecepatan, Kenyamanan, Pengorganisasian) serta pilah platform manajemen aset dari alat pembuat aset manual.',
    xpReward: 180,
    badgeTitle: 'Kurator Pipeline Aset Bab 4',
    badgeSubtitle: 'Tepat memilah platform manajemen aset gim dari alat pembuat aset manual',
    studyVisual: {
      imageUrl: BAB4_COMP_MATERI_IMAGE,
      alt: 'Rak pengorganisasian aset gim berbasis kecepatan, kenyamanan, dan pengorganisasian',
      caption:
        'Perangkat lunak manajemen aset hadir untuk Kecepatan, Kenyamanan, dan Pengorganisasian; berbeda dengan alat kreasi manual seperti Photoshop, Maya, 3DS Max, atau Audacity.',
    },
    diagramKey: 'B4COMP_ASSET_MGMT',
    studyNotes: [
      {
        heading: '3 Alasan Penggunaan Perangkat Lunak Manajemen Aset',
        points: [
          'Kecepatan: membantu studio mempercepat pembuatan aset baru atau pembaruan aset yang sudah ada.',
          'Kenyamanan: memudahkan akses tim ke seluruh aset dan fitur pengaturan aset kapan saja.',
          'Pengorganisasian: melacak lokasi penyimpanan, versi, serta riwayat penggunaan aset tanpa tumpang tindih.',
        ],
      },
      {
        heading: 'Platform Manajemen Aset vs Alat Pembuat Aset Manual',
        points: [
          'Platform / perangkat lunak manajemen aset: Unity Asset Store, Unreal Engine 4’s Marketplace, RPG Maker MV’s File System, ioMoVo, echo3D, dan GameMaker Studio.',
          'Alat pembuat aset manual: Adobe Photoshop (grafis/tekstur 2D), Maya & 3DS Max Design (model & animasi 3D), serta Audacity (pengolah suara/audio).',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Studio Antarmuka, Warna Additive & Legibility',
    location: 'Zona Jenis UI, Sistem Warna Layar & Tipografi',
    summary:
      'Bedakan jenis antarmuka pengguna (Touch, Natural Language, Menu-Driven, CLI) dari prinsip Direct Manipulation, kuasai warna Additive layar, serta faktor penentu legibility.',
    xpReward: 180,
    badgeTitle: 'Direktur UI & Tipografi Bab 4',
    badgeSubtitle: 'Akurat membedakan jenis UI, sistem warna Additive, dan faktor legibility',
    studyVisual: {
      imageUrl: BAB4_COMP_MATERI_IMAGE,
      alt: 'Lab antarmuka pengguna dengan spektrum warna Additive RGB dan papan uji legibility huruf',
      caption:
        'Direct Manipulation adalah prinsip interaksi, bukan jenis UI; tampilan layar memakai warna Additive (RGB); legibility dipengaruhi desain huruf, warna, dan frekuensi huruf.',
    },
    diagramKey: 'B4COMP_UI_RGB_LEGIBILITY',
    studyNotes: [
      {
        heading: 'Jenis Antarmuka Pengguna vs Prinsip Interaksi',
        points: [
          'Jenis User Interface (UI) meliputi: Touch User Interface, Natural Language User Interface, Menu-Driven User Interface, Command Line Interface (CLI), GUI, Form-Based, dan Voice User Interface (VUI).',
          'Direct Manipulation merupakan prinsip perancangan interaksi UI menurut Mayhew, bukan pengelompokan jenis antarmuka.',
        ],
      },
      {
        heading: 'Sistem Warna Additive & Kejelasan (Legibility)',
        points: [
          'Tampilan layar digital (monitor, gim, web, aplikasi) menggunakan sistem warna Additive (pencampuran cahaya RGB, berbeda dengan Subtractive/CMYK untuk cetak kertas).',
          'Kejelasan huruf (legibility) dipengaruhi oleh kerumitan desain huruf, penggunaan warna/kontras, dan frekuensi kemunculan huruf dalam kehidupan sehari-hari.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Menara Notasi, Struktur Dasar & Alur Logika',
    location: 'Zona Notasi Algoritma, Struktur Dasar & Analisis Langkah Kasus',
    summary:
      'Uji 3 notasi algoritma (Flowchart, Deskriptif, Pseudocode), 3 struktur dasar (Runtutan, Pemilihan, Pengulangan), klasifikasi langkah Proses pada alur ojol, dan Pemilihan pada alur pilah sampah.',
    xpReward: 190,
    badgeTitle: 'Arsitek Notasi & Logika Bab 4',
    badgeSubtitle: 'Tepat mengklasifikasikan notasi, struktur dasar, langkah Proses, & Pemilihan',
    studyVisual: {
      imageUrl: BAB4_COMP_MATERI_IMAGE,
      alt: 'Menara flowchart dan pseudocode dengan struktur runtutan, pemilihan, dan pengulangan',
      caption:
        'Tiga notasi: Flowchart, Deskriptif, Pseudocode. Tiga struktur dasar: Runtutan, Pemilihan, Pengulangan. Ojol menuju tujuan = Proses; pilah kategori sampah = Pemilihan.',
    },
    diagramKey: 'B4COMP_ALGO_LOGIC',
    studyNotes: [
      {
        heading: '3 Notasi & 3 Struktur Dasar Algoritma',
        points: [
          'Tiga notasi penyajian algoritma: (1) Flowchart (diagram alir bersimbol), (2) Deskriptif (kalimat naratif bahasa sehari-hari), dan (3) Pseudocode (kode semu menyerupai bahasa pemrograman).',
          'Tiga struktur dasar algoritma: (1) Runtutan (Sequence), (2) Pemilihan (Selection), dan (3) Pengulangan (Looping).',
        ],
      },
      {
        heading: 'Klasifikasi Langkah Proses & Struktur Pemilihan',
        points: [
          'Pada alur memesan ojek online, langkah "mengendarai ojol sampai ke tempat tujuan" tergolong tahap Proses (aksi pengubahan/pengerjaan utama, bukan Input, Output, Pemilihan, atau Inisialisasi).',
          'Pada alur memilah sampah (apakah organik, bisa digunakan lagi, bisa didaur ulang, atau dibuang ke TPA bila tidak masuk kategori tersebut), langkah pengecekan syarat kategori tersebut menggunakan struktur Pemilihan (Selection).',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Akhir Uji Kompetensi Bab 4',
    location: 'Evaluasi Paripurna 15 Butir Uji Kompetensi Bab 4',
    summary:
      'Taklukkan 15 soal komprehensif Uji Kompetensi Bab 4 meliputi DBMS, DDL, CASE, OS, Manajemen Aset Gim, UI/Warna/Legibility, Notasi & Struktur Algoritma, Kasus Ojol & Sampah, hingga C = A + B * 2 / 4.',
    xpReward: 320,
    badgeTitle: 'Komandan Utama Bab 4 PPLG',
    badgeSubtitle: 'Lulus paripurna 15 tantangan Uji Kompetensi Bab 4 Piranti & Logika PLG',
    studyVisual: {
      imageUrl: BAB4_COMP_MATERI_IMAGE,
      alt: 'Peta ringkasan 15 materi Uji Kompetensi Bab 4 Piranti dan Alat Bantu Pengembangan',
      caption:
        'Lima belas butir evaluasi menguji penguasaan menyeluruh Basis Data, CASE, OS, Aset Gim, UI/Additive/Legibility, serta Dasar Algoritma hingga hitungan C = A + B * 2 / 4.',
    },
    diagramKey: 'B4COMP_BOSS_15',
    studyNotes: [
      {
        heading: 'Ringkasan 15 Poin Kunci Uji Kompetensi Bab 4',
        points: [
          '1. Tujuan DBMS (akses mudah/cepat, data besar, minim duplikasi & inkonsistensi, keamanan — bukan pekerjaan kompleks) · 2. Modifikasi struktur tabel SQL = DDL · 3. Keuntungan CASE (produktivitas, hemat biaya, kualitas, pengendalian, dokumentasi sederhana — bukan administrasi kompleks).',
          '4. Fungsi OS (mengatur kerja komputer, penyimpanan, menjembatani user–aplikasi/hardware, kelola sumber daya — bukan CPU pusat seluruh perintah) · 5. OS stand alone = Linux, Windows, Chrome OS (bukan Firefox OS / MeeGo) · 6. Aset gim = Kecepatan, Kenyamanan, Pengorganisasian; platform store/manajemen vs alat manual (Photoshop, Maya, 3DS Max, Audacity).',
          '7. Jenis UI vs Direct Manipulation · 8. Warna layar = Additive · 9. Legibility (kerumitan huruf, warna, frekuensi huruf) · 10. Notasi (Flowchart, Deskriptif, Pseudocode) & Struktur (Runtutan, Pemilihan, Pengulangan) · 11. Ojol sampai tujuan = Proses · 12. Pilah sampah = Pemilihan · 13. C = A + B * 2 / 4 (A=6, B=8 → 8*2/4 = 4, C = 10).',
        ],
      },
    ],
  },
];

export const BAB4_STAGE1_CHALLENGES: Bab4CompChallenge[] = [
  {
    id: 'b4-s1-1',
    topicTag: 'Basis Data · Manfaat & Tujuan DBMS',
    scenario:
      'Sebuah sekolah ingin mengganti arsip spreadsheet terpisah dengan Database Management System (DBMS) untuk menampung data ribuan siswa dan nilai.',
    question:
      'Manakah pernyataan yang BUKAN merupakan manfaat maupun tujuan penggunaan DBMS?',
    options: [
      {
        label: 'Membuat pekerjaan pengelolaan data menjadi semakin kompleks dan rumit',
        isCorrect: true,
        delta: { bab4Mastery: 6, accuracyHp: 5 },
        explanation:
          'Tepat! Tujuan DBMS justru mempermudah dan mempercepat akses data, menangani volume data besar, mengurangi duplikasi/inkonsistensi, serta meningkatkan keamanan—bukan membuat pekerjaan menjadi kompleks.',
      },
      {
        label: 'Memudahkan serta mempercepat akses data dan menangani data berjumlah besar',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Kemudahan akses dan pengelolaan data berjumlah besar adalah manfaat inti DBMS.',
      },
      {
        label: 'Mengurangi duplikasi/inkonsistensi data serta meningkatkan keamanan data',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Pengurangan redudansi, pencegahan inkonsistensi, dan kontrol keamanan justru tujuan utama DBMS.',
      },
    ],
  },
  {
    id: 'b4-s1-2',
    topicTag: 'Basis Data · Kategori Perintah SQL',
    scenario:
      'Administrator basis data menuliskan perintah SQL untuk menambahkan kolom baru dan mengubah struktur tabel `TSiswa`.',
    question:
      'Perintah SQL yang berfungsi membuat atau memodifikasi struktur tabel termasuk kelompok...',
    options: [
      {
        label: 'Data Definition Language (DDL)',
        isCorrect: true,
        delta: { bab4Mastery: 6, accuracyHp: 5 },
        explanation:
          'Benar! Data Definition Language (DDL) seperti CREATE, ALTER, dan DROP digunakan untuk mendefinisikan serta memodifikasi struktur objek/tabel basis data.',
      },
      {
        label: 'Data Manipulation Language (DML)',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Keliru. DML (SELECT, INSERT, UPDATE, DELETE) berurusan dengan isi/rekaman data di dalam tabel, bukan struktur tabelnya.',
      },
      {
        label: 'Data Control Language (DCL)',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. DCL (GRANT, REVOKE) mengatur hak akses pengguna terhadap basis data.',
      },
    ],
  },
  {
    id: 'b4-s1-3',
    topicTag: 'Piranti Bantu · Keuntungan CASE Tools',
    scenario:
      'Studio PLG mengevaluasi penggunaan perangkat bantu Computer-Aided Software Engineering (CASE) seperti StarUML dan alat manajemen proyek.',
    question:
      'Berikut ini yang BUKAN termasuk keuntungan penerapan CASE Tools adalah...',
    options: [
      {
        label: 'Administrasi proyek yang semakin kompleks dan berbelit-belit',
        isCorrect: true,
        delta: { bab4Mastery: 6, accuracyHp: 5 },
        explanation:
          'Tepat! Keuntungan CASE meliputi peningkatan produktivitas, hemat biaya, peningkatan kualitas, peningkatan prosedur pengendalian, dan dokumentasi lebih sederhana.',
      },
      {
        label: 'Peningkatan produktivitas, kualitas perangkat lunak, dan penghematan biaya',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Produktivitas, kualitas, dan efisiensi biaya justru merupakan keuntungan utama CASE.',
      },
      {
        label: 'Peningkatan prosedur pengendalian serta penyederhanaan dokumentasi sistem',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Pengendalian prosedur dan dokumentasi yang sederhana memang hasil positif dari CASE Tools.',
      },
    ],
  },
  {
    id: 'b4-s1-4',
    topicTag: 'Sistem Operasi · Fungsi & OS Stand Alone',
    scenario:
      'Tim infrastruktur memeriksa peran inti Sistem Operasi (OS) serta memetakan OS desktop/komputer personal (stand alone) di laboratorium.',
    question:
      'Manakah pernyataan yang paling akurat mengenai fungsi OS dan contoh OS stand alone?',
    options: [
      {
        label:
          'OS mengatur kerja komputer, penyimpanan, menjembatani user–program/hardware & kelola sumber daya (bukan CPU pemroses seluruh perintah); contoh stand alone: Linux, Windows, Chrome OS (berbeda dari Firefox OS/MeeGo)',
        isCorrect: true,
        delta: { bab4Mastery: 7, accuracyHp: 5 },
        explanation:
          'Sempurna! CPU adalah perangkat keras pemroses instruksi, bukan fungsi OS. Sedangkan Linux, Windows, dan Chrome OS merupakan contoh OS komputer personal/stand alone (Firefox OS dan MeeGo masuk OS mobile/lainnya).',
      },
      {
        label: 'OS adalah chip CPU yang memproses seluruh perintah aritmatika secara fisik; contoh stand alone hanya Firefox OS',
        isCorrect: false,
        delta: { bab4Mastery: -6, accuracyHp: -12 },
        explanation:
          'Keliru! Pemrosesan seluruh perintah fisik dilakukan oleh prosesor (CPU), dan Firefox OS bukan OS desktop stand alone.',
      },
      {
        label: 'OS hanya bertugas menyalakan lampu monitor tanpa mengelola penyimpanan ataupun menjembatani aplikasi',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. OS justru mengelola memori/penyimpanan, sumber daya, dan menjembatani pengguna dengan perangkat keras.',
      },
    ],
  },
];

export const BAB4_STAGE2_CHALLENGES: Bab4CompChallenge[] = [
  {
    id: 'b4-s2-1',
    topicTag: 'Manajemen Aset Gim · 3 Alasan Utama',
    scenario:
      'Kepala produksi gim menjelaskan kepada anggota baru mengapa tim wajib memakai perangkat lunak manajemen aset alih-alih menaruh file sembarangan.',
    question:
      'Tiga alasan umum penggunaan perangkat lunak manajemen aset dalam pengembangan gim adalah...',
    options: [
      {
        label: 'Kecepatan, Kenyamanan, dan Pengorganisasian',
        isCorrect: true,
        delta: { bab4Mastery: 8, accuracyHp: 5 },
        explanation:
          'Benar! Menurut I/O Software Inc., tiga alasan utama manajemen aset adalah Kecepatan (mempercepat pembuatan/pembaruan), Kenyamanan (akses mudah), dan Pengorganisasian (pelacakan lokasi & versi).',
      },
      {
        label: 'Kerumitan, Duplikasi File, dan Pengabaian Versi',
        isCorrect: false,
        delta: { bab4Mastery: -6, accuracyHp: -10 },
        explanation:
          'Salah besar. Manajemen aset justru dibuat untuk mencegah file tumpang tindih dan kekacauan versi.',
      },
      {
        label: 'Pemasaran 4P, Penghapusan Audio, dan Penundaan Rilis',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Keliru. 4P termasuk strategi pemasaran (Bab 3), bukan tiga alasan perangkat lunak manajemen aset.',
      },
    ],
  },
  {
    id: 'b4-s2-2',
    topicTag: 'Manajemen Aset · Platform vs Alat Manual',
    scenario:
      'Gudang studio memiliki daftar perkakas: Adobe Photoshop, Maya, 3DS Max Design, Audacity, serta Unity Asset Store, Unreal Engine 4’s Marketplace, RPG Maker MV’s File System, ioMoVo, echo3D, dan GameMaker Studio.',
    question:
      'Manakah kelompok yang merupakan perangkat lunak / platform MANAJEMEN aset gim (bukan sekadar alat pembuat aset manual)?',
    options: [
      {
        label:
          'Unity Asset Store, Unreal Engine 4’s Marketplace, RPG Maker MV’s File System, ioMoVo, echo3D, dan GameMaker Studio',
        isCorrect: true,
        delta: { bab4Mastery: 8, accuracyHp: 6 },
        explanation:
          'Tepat! Keenam nama tersebut adalah platform/sistem manajemen aset gim untuk mengelola, mengimpor, dan melacak aset pakai ulang.',
      },
      {
        label: 'Adobe Photoshop, Maya, 3DS Max Design, dan Audacity',
        isCorrect: false,
        delta: { bab4Mastery: -6, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Photoshop, Maya, 3DS Max Design, dan Audacity adalah alat pembuat/kreasi aset secara manual (grafis 2D, model 3D, dan audio).',
      },
      {
        label: 'Hanya Audacity dan CorelDraw karena keduanya berfungsi mengedit gambar dan suara',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Keduanya merupakan aplikasi kreasi manual, bukan platform repositori manajemen aset gim.',
      },
    ],
  },
  {
    id: 'b4-s2-3',
    topicTag: 'Manajemen Aset · Alat Pembuat Manual',
    scenario:
      'Seorang game artist ingin menggambar tekstur 2D dan memahat karakter 3D dari nol sebelum diunggah ke sistem manajemen aset cloud studio.',
    question:
      'Pasangan manakah yang tergolong alat pembuat aset manual (bukan perangkat lunak manajemen aset)?',
    options: [
      {
        label: 'Adobe Photoshop (grafis 2D), Maya / 3DS Max Design (3D & animasi), dan Audacity (audio)',
        isCorrect: true,
        delta: { bab4Mastery: 8, accuracyHp: 5 },
        explanation:
          'Akurat! Alat-alat tersebut dipakai seniman/desainer untuk menciptakan aset mentah secara manual sebelum dikelola di platform seperti ioMoVo atau echo3D.',
      },
      {
        label: 'ioMoVo dan echo3D',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Keliru. ioMoVo dan echo3D adalah platform cloud untuk manajemen aset, bukan software melukis tekstur atau merekam suara manual.',
      },
      {
        label: 'Unity Asset Store dan Unreal Engine 4’s Marketplace',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Keduanya adalah platform penyedia dan pengelola aset untuk dipakai dalam game engine.',
      },
    ],
  },
];

export const BAB4_STAGE3_CHALLENGES: Bab4CompChallenge[] = [
  {
    id: 'b4-s3-1',
    topicTag: 'Antarmuka Pengguna · Jenis UI vs Prinsip',
    scenario:
      'Desainer UI mengklasifikasikan ragam antarmuka pengguna modern seperti Touch UI, Natural Language UI, Menu-Driven UI, dan Command Line Interface (CLI).',
    question:
      'Manakah opsi yang BUKAN merupakan jenis antarmuka pengguna (melainkan prinsip interaksi menurut Mayhew)?',
    options: [
      {
        label: 'Direct Manipulation (Manipulasi Langsung)',
        isCorrect: true,
        delta: { bab4Mastery: 8, accuracyHp: 5 },
        explanation:
          'Tepat sekali! Direct Manipulation adalah salah satu dari 16 prinsip UI Deborah J. Mayhew, sedangkan Touch UI, Natural Language UI, Menu-Driven UI, CLI, GUI, Form-Based, dan VUI adalah jenis-jenis antarmuka.',
      },
      {
        label: 'Touch User Interface dan Natural Language User Interface',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Touch UI dan Natural Language UI memang termasuk jenis-jenis antarmuka pengguna.',
      },
      {
        label: 'Menu-Driven User Interface dan Command Line Interface (CLI)',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Keliru. Menu-Driven UI dan CLI merupakan jenis antarmuka pengguna klasik yang masih dipakai luas.',
      },
    ],
  },
  {
    id: 'b4-s3-2',
    topicTag: 'Antarmuka Pengguna · Sistem Warna Layar',
    scenario:
      'Tim UI merancang tampilan dashboard aplikasi berbasis web dan layar monitor komputer yang memancarkan cahaya.',
    question:
      'Sistem warna apakah yang digunakan untuk keperluan tampilan layar digital (seperti monitor, gim, dan aplikasi)?',
    options: [
      {
        label: 'Additive (seperti model warna RGB)',
        isCorrect: true,
        delta: { bab4Mastery: 8, accuracyHp: 5 },
        explanation:
          'Benar! Layar digital memancarkan cahaya sehingga memakai sistem warna Additive (RGB/HLS/Lab), berbeda dari media cetak tinta yang memakai Subtractive (CMYK).',
      },
      {
        label: 'Subtractive (CMYK pantulan tinta cetak)',
        isCorrect: false,
        delta: { bab4Mastery: -6, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Subtractive (CMYK) digunakan untuk media cetak fisik berbasis pantulan tinta di kertas.',
      },
      {
        label: 'Monokrom Tanpa Kanal Cahaya',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Layar berwarna menggunakan pencampuran cahaya Additive.',
      },
    ],
  },
  {
    id: 'b4-s3-3',
    topicTag: 'Tipografi · Faktor Kejelasan (Legibility)',
    scenario:
      'Pengguna mengeluh sulit membedakan karakter huruf `I`, `l`, dan `1` serta huruf dekoratif pada formulir pendaftaran aplikasi.',
    question:
      'Faktor-faktor apakah yang memengaruhi kejelasan huruf (legibility) dalam perancangan antarmuka?',
    options: [
      {
        label: 'Kerumitan desain huruf, penggunaan warna, dan frekuensi kemunculan huruf dalam kehidupan sehari-hari',
        isCorrect: true,
        delta: { bab4Mastery: 8, accuracyHp: 6 },
        explanation:
          'Akurat! Legibility (pengenalan bentuk masing-masing huruf) dipengaruhi oleh kerumitan desain font, kontras/penggunaan warna, serta seberapa sering bentuk huruf tersebut dijumpai sehari-hari.',
      },
      {
        label: 'Hanya ukuran hardisk server tanpa pengaruh bentuk huruf maupun warna',
        isCorrect: false,
        delta: { bab4Mastery: -6, accuracyHp: -10 },
        explanation:
          'Salah. Kapasitas penyimpanan server tidak memengaruhi keterbacaan visual huruf pada layar.',
      },
      {
        label: 'Jumlah kabel jaringan LAN di belakang meja kasir',
        isCorrect: false,
        delta: { bab4Mastery: -6, accuracyHp: -10 },
        explanation:
          'Keliru. Legibility murni berkaitan dengan aspek visual tipografi, warna, dan keterbiasaan pembaca.',
      },
    ],
  },
];

export const BAB4_STAGE4_CHALLENGES: Bab4CompChallenge[] = [
  {
    id: 'b4-s4-1',
    topicTag: 'Algoritma · 3 Notasi Penyajian',
    scenario:
      'Sebelum menulis program, siswa PPLG menyajikan rancangan algoritma agar mudah dibaca tim maupun diterjemahkan ke bahasa pemrograman.',
    question:
      'Tiga notasi penyajian algoritma yang umum digunakan adalah...',
    options: [
      {
        label: 'Flowchart, Deskriptif, dan Pseudocode',
        isCorrect: true,
        delta: { bab4Mastery: 6, accuracyHp: 5 },
        explanation:
          'Tepat! Algoritma dapat ditulis dengan notasi Deskriptif (kalimat), Flowchart (diagram alir bersimbol), atau Pseudocode (kode semu).',
      },
      {
        label: 'Additive, Subtractive, dan CMYK',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Ketiganya adalah sistem warna desain visual, bukan notasi algoritma.',
      },
      {
        label: 'DDL, DML, dan DCL',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Keliru. DDL, DML, dan DCL adalah kategori perintah SQL basis data.',
      },
    ],
  },
  {
    id: 'b4-s4-2',
    topicTag: 'Algoritma · 3 Struktur Dasar',
    scenario:
      'Hampir seluruh program komputer dibangun dengan menggabungkan tiga struktur dasar pengendalian alur algoritma.',
    question:
      'Tiga struktur dasar algoritma tersebut adalah...',
    options: [
      {
        label: 'Runtutan (Sequence), Pemilihan (Selection), dan Pengulangan (Looping)',
        isCorrect: true,
        delta: { bab4Mastery: 6, accuracyHp: 5 },
        explanation:
          'Benar! Ketiga struktur dasar algoritma adalah Runtutan (berurutan satu per satu), Pemilihan (percabangan kondisi), dan Pengulangan (iterasi).',
      },
      {
        label: 'Kecepatan, Kenyamanan, dan Pengorganisasian',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Itu adalah tiga alasan penggunaan perangkat lunak manajemen aset gim.',
      },
      {
        label: 'Inisialisasi, Deklarasi, dan Kompilasi Saja',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Keliru. Struktur pengendali alur algoritma mencakup Sequence, Selection, dan Looping.',
      },
    ],
  },
  {
    id: 'b4-s4-3',
    topicTag: 'Algoritma · Klasifikasi Langkah Proses (Kasus Ojol)',
    scenario:
      'Perhatikan alur memesan ojek online: (1) Buka aplikasi & masukkan tujuan, (2) Pilih layanan & pesan, (3) Pengemudi menjemput & mengendarai ojol sampai ke tempat tujuan, (4) Pembayaran & selesai.',
    question:
      'Dalam tahapan algoritma (Input, Proses, Output, Pemilihan, Inisialisasi), langkah "mengendarai ojol sampai ke tempat tujuan" termasuk bagian...',
    options: [
      {
        label: 'Proses',
        isCorrect: true,
        delta: { bab4Mastery: 7, accuracyHp: 5 },
        explanation:
          'Akurat! Memasukkan tujuan adalah Input, sedangkan mengendarai ojol membawa penumpang sampai tujuan adalah aktivitas utama (Proses).',
      },
      {
        label: 'Input',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Input adalah saat pengguna memasukkan titik jemput dan alamat tujuan ke aplikasi.',
      },
      {
        label: 'Inisialisasi',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Keliru. Mengendarai ojol hingga tiba di tujuan merupakan langkah eksekusi Proses utama.',
      },
    ],
  },
  {
    id: 'b4-s4-4',
    topicTag: 'Algoritma · Struktur Pemilihan (Kasus Pilah Sampah)',
    scenario:
      'Alur algoritma memilah sampah: (1) Ambil satu sampah, (2) Cek jika organik masukkan tong hijau, (3) Jika bukan, cek apakah bisa digunakan lagi; (4) Jika bisa didaur ulang masukkan tong kuning; (5) Bila tidak masuk semua kategori, buang ke TPA.',
    question:
      'Struktur dasar algoritma apa yang dominan bekerja pada langkah pengecekan kategori sampah hingga keputusan ke TPA tersebut?',
    options: [
      {
        label: 'Pemilihan (Selection)',
        isCorrect: true,
        delta: { bab4Mastery: 7, accuracyHp: 5 },
        explanation:
          'Tepat! Pengujian syarat ("jika organik...", "jika bisa digunakan lagi...", "jika bisa didaur ulang...", "jika tidak masuk kategori...") adalah wujud nyata struktur Pemilihan (Selection).',
      },
      {
        label: 'Hanya Runtutan tanpa syarat kondisi',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Runtutan saja tidak mengevaluasi kondisi berbeda-beda untuk mengarahkan sampah ke tong atau TPA.',
      },
      {
        label: 'Deklarasi Tipe Data Char',
        isCorrect: false,
        delta: { bab4Mastery: -5, accuracyHp: -10 },
        explanation:
          'Salah. Pengecekan kondisi berjenjang termasuk struktur kontrol Pemilihan.',
      },
    ],
  },
];

export const BAB4_BOSS_CHALLENGES: Bab4CompBossChallenge[] = [
  {
    id: 'b4-boss-1',
    examNumber: 1,
    topicTag: 'Soal 1 · Manfaat/Tujuan DBMS',
    scenario:
      'Manajer data sekolah memaparkan tujuan penerapan Database Management System (DBMS) untuk arsip nilai dan kepegawaian.',
    question:
      'Manakah yang BUKAN termasuk manfaat maupun tujuan penerapan DBMS?',
    options: [
      {
        label: 'Membuat pekerjaan pengelolaan data menjadi semakin kompleks',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Tepat! DBMS bertujuan mempermudah & mempercepat akses data, menangani volume besar, mengurangi duplikasi/inkonsistensi, serta menjaga keamanan data.',
      },
      {
        label: 'Akses data lebih mudah dan cepat serta menangani data jumlah besar',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Ini adalah manfaat utama DBMS.',
      },
      {
        label: 'Mengurangi duplikasi/inkonsistensi serta meningkatkan keamanan data',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Ini merupakan tujuan pokok penggunaan DBMS.',
      },
    ],
  },
  {
    id: 'b4-boss-2',
    examNumber: 2,
    topicTag: 'Soal 2 · Perintah SQL Modifikasi Struktur Tabel',
    scenario:
      'Pengembang ingin mengubah tipe kolom `Judul_Buku` dan menambah indeks pada tabel di dalam basis data SQL.',
    question:
      'Perintah SQL untuk membuat atau memodifikasi struktur tabel termasuk kelompok...',
    options: [
      {
        label: 'Data Definition Language (DDL)',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Benar! DDL (CREATE, ALTER, DROP) berfungsi mendefinisikan dan memodifikasi struktur tabel.',
      },
      {
        label: 'Data Manipulation Language (DML)',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. DML memanipulasi isi baris data, bukan struktur tabel.',
      },
      {
        label: 'Data Control Language (DCL) / NoSQL',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. DCL mengatur hak akses, sedangkan modifikasi struktur tabel SQL dilakukan dengan DDL.',
      },
    ],
  },
  {
    id: 'b4-boss-3',
    examNumber: 3,
    topicTag: 'Soal 3 · Keuntungan CASE Tools',
    scenario:
      'Tim rekayasa perangkat lunak memanfaatkan CASE Tools selama perancangan hingga pemeliharaan sistem.',
    question:
      'Berikut ini yang BUKAN termasuk keuntungan CASE Tools adalah...',
    options: [
      {
        label: 'Administrasi yang kompleks dan berbelit-belit',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Akurat! Keuntungan CASE meliputi peningkatan produktivitas, hemat biaya, peningkatan kualitas, pengendalian prosedur, dan dokumentasi lebih sederhana.',
      },
      {
        label: 'Peningkatan produktivitas, hemat biaya, dan peningkatan kualitas',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Itu adalah keuntungan nyata penerapan CASE Tools.',
      },
      {
        label: 'Peningkatan prosedur pengendalian dan dokumentasi yang lebih sederhana',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Dokumentasi lebih sederhana dan kontrol yang baik memang manfaat CASE.',
      },
    ],
  },
  {
    id: 'b4-boss-4',
    examNumber: 4,
    topicTag: 'Soal 4 · Fungsi Sistem Operasi',
    scenario:
      'Teknisi menjelaskan fungsi Sistem Operasi (OS) kepada peserta didik kelas X PPLG.',
    question:
      'Pernyataan manakah yang BUKAN fungsi Sistem Operasi?',
    options: [
      {
        label: 'Menjadi pusat pemrosesan fisik seluruh perintah (tugas CPU/Prosesor)',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Benar! CPU adalah perangkat keras pemroses perintah; OS bertugas mengatur kerja komputer, penyimpanan, menjembatani user–program/hardware, serta mengelola sumber daya.',
      },
      {
        label: 'Mengatur sistem kerja komputer, penyimpanan, dan sumber daya',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Ini adalah fungsi inti Sistem Operasi.',
      },
      {
        label: 'Menjembatani pengguna dengan program aplikasi serta perangkat keras',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. OS berperan sebagai perantara antara pengguna, aplikasi, dan perangkat keras.',
      },
    ],
  },
  {
    id: 'b4-boss-5',
    examNumber: 5,
    topicTag: 'Soal 5 · Sistem Operasi Stand Alone',
    scenario:
      'Dalam daftar sistem operasi terdapat: Linux, Windows, Chrome OS, Firefox OS, dan MeeGo.',
    question:
      'Manakah yang termasuk kelompok Sistem Operasi stand alone (komputer personal/desktop) dari daftar tersebut?',
    options: [
      {
        label: 'Linux, Windows, dan Chrome OS (sedangkan Firefox OS dan MeeGo termasuk kategori OS lain)',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Tepat! Linux, Windows, dan Chrome OS adalah OS desktop/stand alone; Firefox OS dan MeeGo merupakan contoh OS alternatif/perangkat seluler.',
      },
      {
        label: 'Firefox OS dan MeeGo saja',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Keduanya bukan contoh utama OS desktop stand alone dalam materi.',
      },
      {
        label: 'Hanya Audacity dan Photoshop',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. Keduanya adalah aplikasi pembuat aset, bukan Sistem Operasi.',
      },
    ],
  },
  {
    id: 'b4-boss-6',
    examNumber: 6,
    topicTag: 'Soal 6 · 3 Alasan Manajemen Aset Gim',
    scenario:
      'Manajemen studio gim mengadopsi sistem pengelolaan aset terstruktur untuk seluruh tim seniman dan programmer.',
    question:
      'Tiga alasan umum digunakannya perangkat lunak manajemen aset gim adalah...',
    options: [
      {
        label: 'Kecepatan, Kenyamanan, dan Pengorganisasian',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Tepat! Kecepatan, Kenyamanan, dan Pengorganisasian adalah tiga alasan utama penggunaan software manajemen aset.',
      },
      {
        label: 'Duplikasi, Kompleksitas, dan Penghapusan',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Manajemen aset justru mencegah duplikasi dan kerumitan pencarian.',
      },
      {
        label: 'Input, Proses, dan Output',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. Itu merupakan tahapan eksekusi algoritma.',
      },
    ],
  },
  {
    id: 'b4-boss-7',
    examNumber: 7,
    topicTag: 'Soal 7 · Software Manajemen Aset vs Alat Manual',
    scenario:
      'Perhatikan daftar aplikasi: (1) Unity Asset Store, (2) UE4 Marketplace, (3) RPG Maker MV File System, (4) ioMoVo, (5) echo3D, (6) GameMaker Studio, (7) Adobe Photoshop, (8) Maya, (9) 3DS Max Design, (10) Audacity.',
    question:
      'Pernyataan pemilahan manakah yang paling tepat?',
    options: [
      {
        label: 'Nomor 1–6 adalah perangkat lunak/platform manajemen aset, sedangkan 7–10 adalah alat pembuat aset manual',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Sempurna! Unity Asset Store, UE4 Marketplace, RPG Maker MV File System, ioMoVo, echo3D, & GameMaker Studio mengelola aset; Photoshop, Maya, 3DS Max Design, & Audacity membuat aset manual.',
      },
      {
        label: 'Nomor 7–10 adalah platform manajemen aset cloud studio',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Photoshop, Maya, 3DS Max Design, dan Audacity adalah aplikasi pembuat aset manual.',
      },
      {
        label: 'Semua nomor 1–10 merupakan sistem operasi komputer',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. Tidak ada satu pun dari daftar tersebut yang berupa Sistem Operasi.',
      },
    ],
  },
  {
    id: 'b4-boss-8',
    examNumber: 8,
    topicTag: 'Soal 8 · Jenis Antarmuka Pengguna',
    scenario:
      'Dalam pengelompokan jenis antarmuka pengguna terdapat Touch UI, Natural Language UI, Menu-Driven UI, dan Command Line Interface.',
    question:
      'Istilah berikut yang BUKAN merupakan jenis antarmuka pengguna (melainkan prinsip UI) adalah...',
    options: [
      {
        label: 'Direct Manipulation',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Benar! Direct Manipulation adalah prinsip perancangan UI (Mayhew), bukan jenis UI seperti Touch, Natural Language, Menu-Driven, atau CLI.',
      },
      {
        label: 'Touch User Interface dan Command Line Interface',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Keduanya termasuk jenis-jenis antarmuka pengguna.',
      },
      {
        label: 'Natural Language User Interface dan Menu-Driven User Interface',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Keduanya juga termasuk jenis antarmuka pengguna.',
      },
    ],
  },
  {
    id: 'b4-boss-9',
    examNumber: 9,
    topicTag: 'Soal 9 · Sistem Warna Tampilan Layar',
    scenario:
      'Desainer UI memilih ruang warna untuk antarmuka gim dan situs web yang dilihat melalui layar monitor atau ponsel.',
    question:
      'Sistem warna yang dipakai untuk tampilan layar adalah...',
    options: [
      {
        label: 'Additive (berbasis pancaran cahaya seperti RGB)',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Tepat! Tampilan layar memakai sistem warna Additive, berbeda dengan media cetak tinta yang memakai Subtractive (CMYK).',
      },
      {
        label: 'Subtractive (CMYK)',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Subtractive (CMYK) dipakai untuk media cetak.',
      },
      {
        label: 'Pigmen Tinta Primer Cetak',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. Tampilan layar bekerja dengan cahaya Additive.',
      },
    ],
  },
  {
    id: 'b4-boss-10',
    examNumber: 10,
    topicTag: 'Soal 10 · Faktor Kejelasan (Legibility)',
    scenario:
      'Tim UX mengevaluasi kemudahan pengguna mengenali bentuk setiap huruf pada tombol dan label aplikasi.',
    question:
      'Faktor-faktor yang memengaruhi kejelasan huruf (legibility) antara lain...',
    options: [
      {
        label: 'Kerumitan desain huruf, penggunaan warna, dan frekuensi kemunculan huruf dalam kehidupan sehari-hari',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Akurat! Kerumitan desain huruf, penggunaan warna/kontras, dan frekuensi huruf sehari-hari sangat menentukan legibility.',
      },
      {
        label: 'Kecepatan kipas prosesor dan kapasitas RAM kartu grafis',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Itu faktor hardware komputer, bukan tipografi antarmuka.',
      },
      {
        label: 'Jumlah kolom pada tabel DDL basis data',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. Jumlah kolom tabel berkaitan dengan desain basis data, bukan legibility tipografi.',
      },
    ],
  },
  {
    id: 'b4-boss-11',
    examNumber: 11,
    topicTag: 'Soal 11 · 3 Notasi Algoritma',
    scenario:
      'Sebelum menyusun kode C++, pengembang menuliskan logika penyelesaian masalah dalam bentuk yang mudah dibaca.',
    question:
      'Tiga notasi penyajian algoritma yang baku adalah...',
    options: [
      {
        label: 'Flowchart, Deskriptif, dan Pseudocode',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Benar! Flowchart, Deskriptif, dan Pseudocode adalah tiga notasi utama penyajian algoritma.',
      },
      {
        label: 'DDL, DML, dan DCL',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Itu pembagian perintah SQL.',
      },
      {
        label: 'Linux, Windows, dan Chrome OS',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. Itu adalah contoh Sistem Operasi stand alone.',
      },
    ],
  },
  {
    id: 'b4-boss-12',
    examNumber: 12,
    topicTag: 'Soal 12 · 3 Struktur Dasar Algoritma',
    scenario:
      'Setiap algoritma pemrograman disusun dari kombinasi struktur pengendali alur dasar.',
    question:
      'Tiga struktur dasar algoritma adalah...',
    options: [
      {
        label: 'Runtutan (Sequence), Pemilihan (Selection), dan Pengulangan (Looping)',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Tepat! Tiga struktur dasar algoritma adalah Runtutan, Pemilihan, dan Pengulangan.',
      },
      {
        label: 'Kecepatan, Kenyamanan, dan Pengorganisasian',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Itu tiga alasan manajemen aset gim.',
      },
      {
        label: 'Additive, Subtractive, dan Legibility',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. Ketiganya adalah konsep warna dan tipografi UI.',
      },
    ],
  },
  {
    id: 'b4-boss-13',
    examNumber: 13,
    topicTag: 'Soal 13 · Klasifikasi Langkah Proses (Alur Ojol)',
    scenario:
      'Pada alur memesan ojek online: pengguna membuka aplikasi, memasukkan alamat tujuan, memesan pengemudi, lalu mengendarai ojol sampai ke tempat tujuan.',
    question:
      'Langkah "mengendarai ojol sampai ke tempat tujuan" termasuk tahapan algoritma...',
    options: [
      {
        label: 'Proses',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Benar! Mengendarai ojol sampai ke tujuan adalah langkah eksekusi/pengerjaan utama (Proses), bukan Input, Output, Pemilihan, atau Inisialisasi.',
      },
      {
        label: 'Input atau Inisialisasi',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Input terjadi saat memasukkan lokasi penjemputan/tujuan.',
      },
      {
        label: 'Output',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Kurang tepat. Mengendarai kendaraan menuju lokasi tujuan adalah tahapan Proses.',
      },
    ],
  },
  {
    id: 'b4-boss-14',
    examNumber: 14,
    topicTag: 'Soal 14 · Struktur Pemilihan (Alur Pilah Sampah)',
    scenario:
      'Dalam algoritma memilah sampah: periksa apakah sampah organik; jika tidak, cek bisa digunakan kembali; jika tidak, cek bisa didaur ulang; bila tidak masuk ketiganya, buang ke TPA.',
    question:
      'Langkah penentuan kategori atau membuang ke TPA berdasarkan syarat kondisi tersebut menerapkan struktur...',
    options: [
      {
        label: 'Pemilihan (Selection)',
        isCorrect: true,
        delta: { bab4Mastery: 2, accuracyHp: 2 },
        explanation:
          'Akurat! Pengecekan kondisi berjenjang (organik / guna ulang / daur ulang / TPA) adalah penerapan struktur Pemilihan (Selection).',
      },
      {
        label: 'Inisialisasi tanpa percabangan',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Salah. Penentuan kategori berdasarkan syarat kondisi adalah ciri struktur Pemilihan.',
      },
      {
        label: 'Kompilasi DDL Basis Data',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation: 'Keliru. Itu berkaitan dengan SQL, bukan logika pemilahan.',
      },
    ],
  },
  {
    id: 'b4-boss-15',
    examNumber: 15,
    topicTag: 'Soal 15 · Evaluasi Persamaan Aritmatika',
    scenario:
      'Diketahui persamaan algoritma aritmatika `C = A + B * 2 / 4` dengan nilai awal `A = 6` dan `B = 8`.',
    question:
      'Berapakah nilai akhir `C` setelah menghitung prioritas perkalian dan pembagian terlebih dahulu sebelum penjumlahan?',
    options: [
      {
        label: '10 (karena B * 2 / 4 = 8 * 2 / 4 = 4, lalu C = 6 + 4 = 10)',
        isCorrect: true,
        delta: { bab4Mastery: 3, accuracyHp: 3 },
        explanation:
          'Paripurna! Perkalian dan pembagian setara dari kiri ke kanan dihitung sebelum penjumlahan: 8 * 2 = 16, 16 / 4 = 4, lalu 6 + 4 = 10.',
      },
      {
        label: '7 (karena menjumlahkan 6 + 8 = 14 lalu dikali 2 dibagi 4)',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation:
          'Salah! Tanpa tanda kurung `(A + B)`, operasi `*` dan `/` wajib dikerjakan sebelum `+`.',
      },
      {
        label: '14 (karena hanya menjumlahkan A + B)',
        isCorrect: false,
        delta: { bab4Mastery: -3, accuracyHp: -6 },
        explanation:
          'Keliru. Suku `B * 2 / 4` bernilai 4 sehingga `6 + 4 = 10`.',
      },
    ],
  },
];
