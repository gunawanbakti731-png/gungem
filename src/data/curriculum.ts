import { BookRecord, CategoryRecord, StageMeta } from '../types/game';

export const ASSETS = {
  heroCity: '/src/assets/images/kota_pustaka_hero_1796918742687.jpg',
  avatar: '/src/assets/images/arsiparis_avatar_1796918741374.jpg',
  vaultGate: '/src/assets/images/gerbang_relasi_vault_1796918740520.jpg',
  noteDbmsArch: '/src/assets/images/materi_arsitektur_dbms_1796920835093.jpg',
  noteDbmsModels: '/src/assets/images/materi_model_dbms_1796920835752.jpg',
} as const;

export const STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Ruang Memori & Lemari Arsip',
    location: 'Sektor Penyelamatan Data Awal',
    summary:
      'Bedakan data sementara (volatile) dengan basis data permanen, lalu identifikasi elemen Field, Record, dan Tabel.',
    xpReward: 150,
    badgeTitle: 'Penjaga Memori Abadi',
    badgeSubtitle: 'Menguasai konsep persistensi data & struktur tabel',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_arsitektur_dbms_1796920835093.jpg',
      alt: 'Ilustrasi transformasi kartu arsip perpustakaan ke basis data modern',
      caption: 'Gambar: Transformasi lemari arsip fisik menjadi sistem basis data digital permanen.',
    },
    diagramKey: 'DB_TABLE_ANATOMY',
    studyNotes: [
      {
        heading: 'Memori Sementara vs Basis Data Permanen',
        points: [
          'Memori sementara (RAM / buffer variabel program) bersifat volatile: data langsung hilang ketika aplikasi ditutup atau listrik padam.',
          'Basis data (Database) menyimpan data secara permanen pada media penyimpanan sekunder (SSD/HDD), bagaikan lemari arsip modern yang rapi, terindeks, dan mudah dicari ulang.',
        ],
      },
      {
        heading: 'Elemen Dasar Pembentuk Tabel',
        points: [
          'Field (Kolom / Atribut): unit terkecil yang mewakili satu jenis ciri data, misalnya Kode_Buku atau Judul_Buku.',
          'Record (Baris / Tupel): satu kesatuan data lengkap milik satu objek atau entitas (gabungan beberapa field dalam satu baris).',
          'Tabel / File: kumpulan record sejenis yang tersusun rapi dalam baris dan kolom (contoh: tabel TBuku).',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Menara Arsitektur & Peran Sistem',
    location: 'Pusat Kendali Sistem Basis Data',
    summary:
      'Susun 6 komponen sistem basis data, kenali tugas tiap pengguna, dan aktifkan manfaat utama DBMS.',
    xpReward: 200,
    badgeTitle: 'Arsitek Sistem Inti',
    badgeSubtitle: 'Memahami komponen sistem, aktor pengguna, & fungsi DBMS',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_arsitektur_dbms_1796920835093.jpg',
      alt: 'Diagram ekosistem sistem basis data: hardware, OS, DBMS, dan keamanan akses',
      caption: 'Gambar: 6 komponen utama sistem basis data yang saling terhubung menjaga keamanan dan konsistensi.',
    },
    diagramKey: 'DB_USERS',
    studyNotes: [
      {
        heading: '4 Elemen Basis Data & 6 Komponen Sistem',
        points: [
          'Elemen internal basis data: Data Items (nilai data), Relationships (hubungan antartabel), Constraints (batasan aturan), dan Schema (rancangan struktur).',
          '6 Komponen Sistem Basis Data: 1) Hardware (perangkat keras), 2) Operating System (OS), 3) Database (kumpulan data), 4) DBMS (perangkat lunak pengelola), 5) User (pengguna), dan 6) Perangkat Lunak Lain (aplikasi/program pendukung).',
        ],
      },
      {
        heading: 'Klasifikasi Pengguna (User)',
        points: [
          'Database Administrator (DBA): mengelola hak akses, keamanan, pemeliharaan, dan backup sistem basis data.',
          'Pemrogram Aplikasi (Application Programmer): menulis kode program & kueri agar aplikasi terhubung dengan basis data.',
          'Pengguna Langsung / Mahir (Casual User): mengakses data langsung menggunakan bahasa kueri SQL.',
          'Pengguna Akhir / Naif (End User): memakai aplikasi jadi melalui form/menu tanpa menulis SQL.',
        ],
      },
      {
        heading: 'Manfaat Utama DBMS',
        points: [
          'Mengurangi redundansi (duplikasi data yang boros ruang).',
          'Menjaga konsistensi & integritas data agar selalu akurat dan selaras.',
          'Keamanan akses bertingkat serta kemudahan Backup & Restore saat terjadi kegagalan sistem.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Labirin Model & Mantra SQL',
    location: 'Koridor Pengelompokan Kueri',
    summary:
      'Pilih model data DBMS yang sesuai kebutuhan arsip serta kelompokkan perintah SQL ke dalam DDL, DML, atau DCL.',
    xpReward: 250,
    badgeTitle: 'Ahli Kueri & Model',
    badgeSubtitle: 'Menguasai RDBMS, Hierarchical, Network, & perintah SQL',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_model_dbms_1796920835752.jpg',
      alt: 'Perbandingan model basis data Relasional, Hierarchical pohon, dan Network graf',
      caption: 'Gambar: Perbandingan model RDBMS (tabel relasional), Hierarchical (pohon parent-child), dan Network (graf).',
    },
    diagramKey: 'DB_SQL_GROUPS',
    studyNotes: [
      {
        heading: 'Tiga Model DBMS Klasik & Modern',
        points: [
          'Relational DBMS (RDBMS): menyimpan data dalam tabel dua dimensi yang saling terhubung melalui kunci (Primary & Foreign Key) dan dikelola dengan SQL.',
          'Hierarchical DBMS: menyusun data seperti pohon terbalik (parent-child); satu anak hanya boleh memiliki tepat satu induk.',
          'Network DBMS: berbentuk graf/jaringan fleksibel di mana satu anak (member) dapat terhubung ke lebih dari satu induk (owner).',
        ],
      },
      {
        heading: 'Kelompok Perintah SQL',
        points: [
          'DDL (Data Definition Language): mendefinisikan atau mengubah struktur tabel/basis data — CREATE, ALTER, DROP.',
          'DML (Data Manipulation Language): mengolah isi baris data di dalam tabel — INSERT, SELECT, UPDATE, DELETE.',
          'DCL (Data Control Language): mengatur hak akses dan izin pengguna — GRANT, REVOKE.',
        ],
        codeSnippet: 'CREATE TABLE TKategori (...);\nINSERT INTO TKategori VALUES (\'APL\', \'Aplikasi\');\nGRANT SELECT ON TBuku TO arsiparis;',
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Gerbang Relasi Kota Pustaka',
    location: 'Ruang Inti Integritas Referensial',
    summary:
      'Tetapkan Primary Key & relasi One-to-Many TKategori ke TBuku, lalu buktikan aturan integritas pengisian data.',
    xpReward: 300,
    badgeTitle: 'Penjaga Gerbang Relasi',
    badgeSubtitle: 'Menguasai Primary Key, Foreign Key, & Referential Integrity',
    studyVisual: {
      imageUrl: '/src/assets/images/gerbang_relasi_vault_1796918740520.jpg',
      alt: 'Ilustrasi jembatan relasi data antarlemari arsip digital Kota Pustaka',
      caption: 'Gambar: Jembatan relasi One-to-Many menghubungkan tabel induk TKategori ke tabel anak TBuku.',
    },
    diagramKey: 'DB_RELATION_SCHEMA',
    studyNotes: [
      {
        heading: 'Struktur Tabel Studi Kasus Pustaka',
        points: [
          'Tabel Induk (TKategori): memiliki ID_Kategori sebagai Primary Key (PK) dan Nm_Kategori.',
          'Tabel Anak (TBuku): memiliki Kode_Buku sebagai Primary Key (PK), Judul_Buku, Nm_Pengarang, Penerbit, ID_Kategori sebagai Foreign Key (FK), dan No_Urut.',
        ],
      },
      {
        heading: 'Relasi One-to-Many (1:N) & Referential Integrity',
        points: [
          'Satu kategori di TKategori dapat menaungi banyak buku di TBuku, tetapi setiap baris buku merujuk pada kategori yang valid.',
          'Aturan Referential Integrity: data kategori (misal APL, WEB, PRG, NET, COM, OOP) HARUS ada di TKategori terlebih dahulu sebelum buku dengan ID_Kategori tersebut boleh dimasukkan ke TBuku!',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Tantangan Kepala Arsiparis',
    location: 'Balai Agung Dewan Arsip',
    summary:
      'Ujian cepat beruntun menghadapi kasus nyata arsip digital Kota Pustaka untuk meraih gelar Kepala Arsiparis.',
    xpReward: 400,
    badgeTitle: 'Kepala Arsiparis Agung',
    badgeSubtitle: 'Menyelesaikan seluruh misi Basis Data Kota Pustaka',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_model_dbms_1796920835752.jpg',
      alt: 'Ringkasan arsitektur relasional dan model basis data',
      caption: 'Gambar: Rangkuman visual model basis data dan relasi kunci Primary & Foreign Key.',
    },
    diagramKey: 'DB_RELATION_SCHEMA',
    studyNotes: [
      {
        heading: 'Rangkuman Siap Tempur',
        points: [
          'Selalu bedakan mana struktur (DDL: CREATE/ALTER/DROP), isi data (DML: SELECT/INSERT/UPDATE/DELETE), dan izin akses (DCL: GRANT/REVOKE).',
          'Pastikan integritas referensial terjaga: tabel induk (Parent / PK) selalu diisi sebelum tabel anak (Child / FK).',
          'Kenali peran tiap pengguna: DBA menjaga keamanan & backup, Pemrogram merangkai kode aplikasi, End User mengoperasikan form aplikasi.',
        ],
      },
    ],
  },
];

// Initial tidy dummy data for Stage 1 table inspector & Stage 4 library schema
export const SAMPLE_ARCHIVE_TABLE = [
  {
    Kode_Buku: 'APL.0001',
    Judul_Buku: 'Panduan Perkantoran Digital',
    Nm_Pengarang: 'Raka Pratama',
    Penerbit: 'Pustaka Nusantara',
    ID_Kategori: 'APL',
  },
  {
    Kode_Buku: 'NET.0001',
    Judul_Buku: 'Arsitektur Jaringan Kampus',
    Nm_Pengarang: 'Siti Rahmawati',
    Penerbit: 'Informatika Press',
    ID_Kategori: 'NET',
  },
  {
    Kode_Buku: 'COM.0001',
    Judul_Buku: 'Pengantar Sistem Komputer',
    Nm_Pengarang: 'Budi Santoso',
    Penerbit: 'Cahaya Ilmu',
    ID_Kategori: 'COM',
  },
];

// Stage 1: Volatile vs Persistent cards
export interface MemoryCardItem {
  id: string;
  label: string;
  detail: string;
  target: 'VOLATILE' | 'DATABASE';
  explanation: string;
}

export const STAGE1_MEMORY_CARDS: MemoryCardItem[] = [
  {
    id: 'mem-1',
    label: 'Variabel Keranjang Sementara di RAM',
    detail: 'Hilang seketika saat tab peramban ditutup atau daya listrik terputus.',
    target: 'VOLATILE',
    explanation: 'Data pada memori utama (RAM) bersifat volatile sehingga tidak bertahan saat program berhenti.',
  },
  {
    id: 'mem-2',
    label: 'Tabel Katalog TBuku di Penyimpanan SSD',
    detail: 'Tetap tersimpan aman meski server dimatikan dan dapat dicari kembali kapan saja.',
    target: 'DATABASE',
    explanation: 'Basis data menyimpan catatan secara permanen pada media penyimpanan sekunder.',
  },
  {
    id: 'mem-3',
    label: 'Buffer Ketikan Formulir Belum Disimpan',
    detail: 'Berada di memori aplikasi sementara sebelum tombol Simpan ditekan.',
    target: 'VOLATILE',
    explanation: 'Buffer memori sementara akan lenyap jika terjadi gangguan daya sebelum ditulis ke basis data.',
  },
  {
    id: 'mem-4',
    label: 'Arsip Peminjaman Anggota Kota Pustaka',
    detail: 'Tersusun terindeks dalam berkas basis data jangka panjang dan memiliki cadangan.',
    target: 'DATABASE',
    explanation: 'Arsip jangka panjang yang terstruktur dan persisten merupakan fungsi utama basis data.',
  },
];

// Stage 2: System Components, User Roles, DBMS Benefits
export interface SystemSlotItem {
  id: string;
  name: string;
  category: 'HARDWARE_OS' | 'CORE_DATA' | 'SOFTWARE_USER';
  hint: string;
}

export const STAGE2_SYSTEM_COMPONENTS = [
  { id: 'hw', name: 'Hardware', description: 'Komputer server, SSD penyimpanan, dan perangkat jaringan fisik.' },
  { id: 'os', name: 'Operating System', description: 'Sistem operasi (Linux/Windows Server) yang mengatur sumber daya perangkat.' },
  { id: 'db', name: 'Database', description: 'Kumpulan data terstruktur (tabel, relasi, skema, batasan) yang disimpan.' },
  { id: 'dbms', name: 'DBMS', description: 'Perangkat lunak pengelola basis data (misal PostgreSQL/MySQL).' },
  { id: 'user', name: 'User (Pengguna)', description: 'Manusia yang mengelola, memprogram, atau mengakses data.' },
  { id: 'app', name: 'Perangkat Lunak Lain', description: 'Aplikasi perpustakaan atau program antarmuka yang memakai data.' },
];

export interface RoleMatchChallenge {
  id: string;
  scenario: string;
  correctRole: 'DBA' | 'PEMROGRAM' | 'PENGGUNA_LANGSUNG' | 'PENGGUNA_AKHIR';
  explanation: string;
}

export const STAGE2_ROLE_CHALLENGES: RoleMatchChallenge[] = [
  {
    id: 'role-1',
    scenario: 'Mengatur hak akses pengguna, jadwal backup harian, serta memulihkan sistem saat terjadi kerusakan disk.',
    correctRole: 'DBA',
    explanation: 'Database Administrator (DBA) bertanggung jawab atas keamanan, otorisasi, pemeliharaan, dan backup/restore.',
  },
  {
    id: 'role-2',
    scenario: 'Menulis kode aplikasi web katalog buku dan menyambungkan kueri ke basis data.',
    correctRole: 'PEMROGRAM',
    explanation: 'Pemrogram Aplikasi membangun perangkat lunak yang berinteraksi dengan DBMS.',
  },
  {
    id: 'role-3',
    scenario: 'Pustakawan mengetikkan langsung perintah SQL SELECT di konsol untuk menyaring buku terbitan 2025.',
    correctRole: 'PENGGUNA_LANGSUNG',
    explanation: 'Pengguna Langsung (Mahir/Casual User) berinteraksi langsung memakai bahasa kueri tanpa lewat form aplikasi.',
  },
  {
    id: 'role-4',
    scenario: 'Pengunjung mengetik judul buku di kotak pencarian layar sentuh lobi perpustakaan.',
    correctRole: 'PENGGUNA_AKHIR',
    explanation: 'Pengguna Akhir (Naif/End User) memakai antarmuka aplikasi jadi tanpa perlu mengetahui SQL atau struktur tabel.',
  },
];

export interface DbmsFeatureCard {
  id: string;
  title: string;
  problemSolved: string;
  isCoreBenefit: boolean;
  reason: string;
}

export const STAGE2_DBMS_FEATURES: DbmsFeatureCard[] = [
  {
    id: 'feat-redundancy',
    title: 'Mengurangi Redundansi Data',
    problemSolved: 'Mencegah penumpukan data nama kategori yang berulang di ribuan baris buku.',
    isCoreBenefit: true,
    reason: 'Pemisahan tabel berelasi mencegah duplikasi data yang boros memori.',
  },
  {
    id: 'feat-consistency',
    title: 'Konsistensi & Integritas Data',
    problemSolved: 'Memastikan pembaruan nama kategori langsung seragam dan aturan kunci valid.',
    isCoreBenefit: true,
    reason: 'DBMS menjaga agar tidak ada data yatim atau ketidaksinkronan antar berkas.',
  },
  {
    id: 'feat-security',
    title: 'Keamanan & Backup-Restore',
    problemSolved: 'Membatasi akses berdasarkan peran dan menyediakan pemulihan saat bencana.',
    isCoreBenefit: true,
    reason: 'Otorisasi hak akses dan cadangan terpusat melindungi aset informasi.',
  },
  {
    id: 'feat-wallpaper',
    title: 'Mengganti Tema Warna Monitor Otomatis',
    problemSolved: 'Mengubah tampilan fisik layar proyektor kelas secara acak.',
    isCoreBenefit: false,
    reason: 'Pengaturan tampilan monitor bukan merupakan fungsi utama DBMS.',
  },
];

// Stage 3: DBMS Models & SQL Classifier
export interface ModelQuestion {
  id: string;
  prompt: string;
  correctModel: 'RDBMS' | 'HIERARCHICAL' | 'NETWORK';
  explanation: string;
}

export const STAGE3_MODEL_QUESTIONS: ModelQuestion[] = [
  {
    id: 'mod-1',
    prompt: 'Kota Pustaka ingin menyimpan tabel TKategori dan TBuku dalam bentuk baris-kolom yang saling terhubung lewat Primary Key & SQL.',
    correctModel: 'RDBMS',
    explanation: 'RDBMS (Relational DBMS) menyimpan data dalam tabel relasional dengan kunci penghubung dan dikelola memakai SQL.',
  },
  {
    id: 'mod-2',
    prompt: 'Struktur organisasi arsip kuno berbentuk pohon terbalik: 1 Gedung Induk menaungi beberapa Rak, dan setiap Rak hanya boleh punya 1 Gedung Induk.',
    correctModel: 'HIERARCHICAL',
    explanation: 'Hierarchical DBMS menggunakan struktur pohon parent-child ketat di mana satu child hanya punya satu parent.',
  },
  {
    id: 'mod-3',
    prompt: 'Sebuah manuskrip langka perlu dihubungkan ke banyak Koleksi Sejarah sekaligus oleh beberapa Kurator dalam struktur graf bercabang.',
    correctModel: 'NETWORK',
    explanation: 'Network DBMS memakai struktur graf/jaringan yang memungkinkan satu entitas memiliki banyak parent (multi-parent).',
  },
];

export interface SqlCommandCard {
  id: string;
  keyword: string;
  example: string;
  group: 'DDL' | 'DML' | 'DCL';
  explanation: string;
}

export const STAGE3_SQL_CARDS: SqlCommandCard[] = [
  {
    id: 'sql-create',
    keyword: 'CREATE',
    example: 'CREATE TABLE TKategori (ID_Kategori VARCHAR(3) PRIMARY KEY);',
    group: 'DDL',
    explanation: 'CREATE termasuk DDL (Data Definition Language) karena mendefinisikan struktur objek tabel baru.',
  },
  {
    id: 'sql-alter',
    keyword: 'ALTER',
    example: 'ALTER TABLE TBuku ADD COLUMN Tahun_Terbit INT;',
    group: 'DDL',
    explanation: 'ALTER termasuk DDL karena mengubah struktur kolom/definisi tabel yang sudah ada.',
  },
  {
    id: 'sql-drop',
    keyword: 'DROP',
    example: 'DROP TABLE Arsip_Sementara;',
    group: 'DDL',
    explanation: 'DROP termasuk DDL karena menghapus definisi dan struktur tabel secara keseluruhan.',
  },
  {
    id: 'sql-insert',
    keyword: 'INSERT',
    example: "INSERT INTO TKategori VALUES ('WEB', 'Pemrograman Web');",
    group: 'DML',
    explanation: 'INSERT termasuk DML (Data Manipulation Language) karena menambahkan baris record baru ke tabel.',
  },
  {
    id: 'sql-select',
    keyword: 'SELECT',
    example: "SELECT Kode_Buku, Judul_Buku FROM TBuku WHERE ID_Kategori = 'APL';",
    group: 'DML',
    explanation: 'SELECT termasuk DML karena mengambil dan menampilkan isi data dari tabel.',
  },
  {
    id: 'sql-update',
    keyword: 'UPDATE',
    example: "UPDATE TBuku SET Penerbit = 'Pustaka Jaya' WHERE Kode_Buku = 'APL.0001';",
    group: 'DML',
    explanation: 'UPDATE termasuk DML karena memodifikasi isi nilai data pada baris record yang ada.',
  },
  {
    id: 'sql-delete',
    keyword: 'DELETE',
    example: "DELETE FROM TBuku WHERE Kode_Buku = 'COM.0001';",
    group: 'DML',
    explanation: 'DELETE termasuk DML karena menghapus baris data (record) dari dalam tabel.',
  },
  {
    id: 'sql-grant',
    keyword: 'GRANT',
    example: 'GRANT SELECT, INSERT ON TBuku TO petugas_arsip;',
    group: 'DCL',
    explanation: 'GRANT termasuk DCL (Data Control Language) karena memberikan hak akses kepada pengguna.',
  },
  {
    id: 'sql-revoke',
    keyword: 'REVOKE',
    example: 'REVOKE DELETE ON TBuku FROM tamu_magang;',
    group: 'DCL',
    explanation: 'REVOKE termasuk DCL (Data Control Language) karena mencabut hak akses pengguna.',
  },
];

// Stage 4: Library Case Study Initial Data & Missions
export const INITIAL_KATEGORI_DATA: CategoryRecord[] = [
  { ID_Kategori: 'APL', Nm_Kategori: 'Aplikasi Perkantoran' },
  { ID_Kategori: 'NET', Nm_Kategori: 'Jaringan Komputer' },
  { ID_Kategori: 'COM', Nm_Kategori: 'Komputer Umum' },
];

export const AVAILABLE_KATEGORI_CANDIDATES: CategoryRecord[] = [
  { ID_Kategori: 'WEB', Nm_Kategori: 'Pemrograman Web' },
  { ID_Kategori: 'PRG', Nm_Kategori: 'Pemrograman Dasar' },
  { ID_Kategori: 'OOP', Nm_Kategori: 'Pemrograman Berorientasi Objek' },
];

export const INITIAL_BUKU_DATA: BookRecord[] = [
  {
    Kode_Buku: 'APL.0001',
    Judul_Buku: 'Mahir Pengolah Kata & Angka',
    Nm_Pengarang: 'Raka Pratama',
    Penerbit: 'Pustaka Nusantara',
    ID_Kategori: 'APL',
    No_Urut: 1,
  },
  {
    Kode_Buku: 'NET.0001',
    Judul_Buku: 'Konfigurasi Routing & Switching',
    Nm_Pengarang: 'Siti Rahmawati',
    Penerbit: 'Informatika Press',
    ID_Kategori: 'NET',
    No_Urut: 1,
  },
  {
    Kode_Buku: 'COM.0001',
    Judul_Buku: 'Arsitektur Perangkat Keras Modern',
    Nm_Pengarang: 'Budi Santoso',
    Penerbit: 'Cahaya Ilmu',
    ID_Kategori: 'COM',
    No_Urut: 1,
  },
];

export interface PendingBookMission {
  id: string;
  book: BookRecord;
  hint: string;
}

export const STAGE4_PENDING_BOOKS: PendingBookMission[] = [
  {
    id: 'pending-1',
    book: {
      Kode_Buku: 'WEB.0001',
      Judul_Buku: 'Rekayasa Antarmuka Web Modern',
      Nm_Pengarang: 'Dina Larasati',
      Penerbit: 'Media Koding',
      ID_Kategori: 'WEB',
      No_Urut: 1,
    },
    hint: 'Membutuhkan ID_Kategori "WEB" di tabel induk TKategori.',
  },
  {
    id: 'pending-2',
    book: {
      Kode_Buku: 'PRG.0001',
      Judul_Buku: 'Logika Algoritma & Struktur Data',
      Nm_Pengarang: 'Hendra Wijaya',
      Penerbit: 'Pustaka Nusantara',
      ID_Kategori: 'PRG',
      No_Urut: 1,
    },
    hint: 'Membutuhkan ID_Kategori "PRG" di tabel induk TKategori.',
  },
  {
    id: 'pending-3',
    book: {
      Kode_Buku: 'OOP.0001',
      Judul_Buku: 'Desain Kelas & Polimorfisme',
      Nm_Pengarang: 'Nadia Kusuma',
      Penerbit: 'Informatika Press',
      ID_Kategori: 'OOP',
      No_Urut: 1,
    },
    hint: 'Membutuhkan ID_Kategori "OOP" di tabel induk TKategori.',
  },
];

// Stage 5: Boss Stage Rapid Scenarios
export interface BossQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const STAGE5_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'boss-1',
    category: 'Memori vs Basis Data',
    question:
      'Seorang asisten mengetik 30 data buku baru ke variabel memori aplikasi tanpa menyimpannya ke DBMS. Ketika listrik padam mendadak, seluruh ketikan hilang. Mengapa hal ini terjadi?',
    options: [
      'Memori utama (RAM) bersifat volatile sehingga datanya hilang saat daya mati',
      'Tabel TBuku tidak memiliki kolom No_Urut yang unik',
      'Perintah GRANT belum dijalankan oleh DBA sebelum mengetik',
      'DBMS otomatis menghapus data baru setiap 5 menit',
    ],
    correctIndex: 0,
    explanation:
      'Memori utama/buffer program bersifat sementara (volatile). Agar data bertahan jangka panjang, data harus disimpan ke basis data di penyimpanan sekunder.',
  },
  {
    id: 'boss-2',
    category: 'Peran Sistem Basis Data',
    question:
      'Kota Pustaka mengalami kebocoran akses karena petugas magang dapat menjalankan perintah DROP TABLE. Siapa peran yang wajib mencabut hak akses dan menata ulang izin tersebut?',
    options: [
      'Pengguna Akhir (End User)',
      'Database Administrator (DBA)',
      'Desainer Grafis Antarmuka',
      'Pengunjung Perpustakaan',
    ],
    correctIndex: 1,
    explanation:
      'Database Administrator (DBA) bertanggung jawab atas otorisasi keamanan, pengaturan hak akses (DCL), pemeliharaan, serta backup/restore basis data.',
  },
  {
    id: 'boss-3',
    category: 'Klasifikasi Perintah SQL',
    question:
      'Untuk menambahkan kolom baru `Tahun_Terbit` ke struktur tabel `TBuku` yang sudah ada, kelompok dan perintah SQL manakah yang tepat?',
    options: [
      'DML menggunakan perintah INSERT INTO TBuku',
      'DCL menggunakan perintah GRANT ALTER ON TBuku',
      'DDL menggunakan perintah ALTER TABLE TBuku',
      'DML menggunakan perintah UPDATE TBuku SET',
    ],
    correctIndex: 2,
    explanation:
      'Mengubah struktur tabel merupakan tugas DDL (Data Definition Language) dengan perintah ALTER TABLE, bukan memanipulasi isi baris (DML).',
  },
  {
    id: 'boss-4',
    category: 'Model DBMS',
    question:
      'Sebuah sistem arsip lama memaksa setiap berkas cabang hanya boleh memiliki tepat satu induk (parent) dalam bentuk pohon terbalik. Model DBMS apakah yang digunakan sistem lama tersebut?',
    options: [
      'Relational DBMS (RDBMS)',
      'Hierarchical DBMS',
      'Network DBMS',
      'Object-Document Cache',
    ],
    correctIndex: 1,
    explanation:
      'Model Hierarchical DBMS menyusun data dalam struktur pohon parent-child ketat di mana setiap child hanya boleh memiliki satu parent.',
  },
  {
    id: 'boss-5',
    category: 'Integritas Referensial Pustaka',
    question:
      'Saat menginput buku baru berkode `WEB.0001` ke tabel `TBuku`, sistem menolak transaksi dengan galat Foreign Key. Langkah perbaikan yang benar adalah...',
    options: [
      'Mengubah Primary Key tabel TKategori menjadi Judul_Buku',
      'Menghapus seluruh baris di tabel TBuku terlebih dahulu',
      'Memasukkan record kategori `WEB` ke tabel induk TKategori terlebih dahulu',
      'Menjalankan perintah REVOKE SELECT pada tabel TBuku',
    ],
    correctIndex: 2,
    explanation:
      'Aturan Referential Integrity mewajibkan nilai Foreign Key (`ID_Kategori = WEB`) pada tabel anak (`TBuku`) sudah tersedia lebih dulu pada Primary Key tabel induk (`TKategori`).',
  },
  {
    id: 'boss-6',
    category: 'Elemen & Manfaat DBMS',
    question:
      'Dengan memisahkan `Nm_Kategori` ke tabel `TKategori` dan hanya menyimpan `ID_Kategori` di `TBuku`, manfaat utama DBMS yang langsung tercapai adalah...',
    options: [
      'Menghilangkan seluruh Primary Key dari sistem',
      'Mengurangi redundansi (pengulangan) data dan menjaga konsistensi nama kategori',
      'Membuat data hanya tersimpan di memori sementara RAM',
      'Mengubah relasi One-to-Many menjadi tabel tanpa baris',
    ],
    correctIndex: 1,
    explanation:
      'Normalisasi dengan memisahkan tabel kategori mengurangi pengulangan teks nama kategori di ratusan baris buku sekaligus menjaga konsistensi jika nama kategori diperbarui.',
  },
];
