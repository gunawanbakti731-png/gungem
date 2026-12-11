import { StageMeta } from '../types/game';

export const SD_HERO_IMAGE = '/src/assets/images/ekspedisi_memori_hero_1796919773245.jpg';

export const SD_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Gudang Rak Bernomor',
    location: 'Sektor Array 1D & Perulangan',
    summary:
      'Bedakan struktur data statis vs dinamis, lengkapi deklarasi array 1 dimensi, dan telusuri indeks 0..n-1 dengan loop.',
    xpReward: 150,
    badgeTitle: 'Pengelola Rak Berindeks',
    badgeSubtitle: 'Menguasai struktur statis vs dinamis & array 1 dimensi',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_array_matriks_1796920836461.jpg',
      alt: 'Diagram visual Array 1 Dimensi, Matriks 2 Dimensi, dan Kubus Array 3 Dimensi',
      caption: 'Gambar: Ilustrasi loker berindeks Array 1D (0..n-1), Matriks 2D, dan Kubus 3D.',
    },
    diagramKey: 'SD_ARRAY_1D',
    studyNotes: [
      {
        heading: 'Struktur Data Statis vs Dinamis',
        points: [
          'Struktur Data Statis memiliki ukuran memori yang tetap sejak dideklarasikan (contoh: Array).',
          'Struktur Data Dinamis dapat bertambah atau berkurang ukurannya saat program berjalan sesuai kebutuhan (contoh: List / Linked List dan Stack).',
        ],
      },
      {
        heading: 'Array 1 Dimensi & Indeks',
        points: [
          'Array adalah sekumpulan nilai bertipe data sama dengan satu nama variabel yang diakses memakai indeks.',
          'Pada bahasa C++, indeks array selalu dimulai dari 0 sampai (jumlah elemen - 1). Ini jauh lebih ringkas daripada membuat variabel terpisah seperti x1, x2, ..., x1000.',
          'Pengisian dan pembacaan elemen array dilakukan secara efisien menggunakan perulangan (for).',
        ],
        codeSnippet:
          'int bilangan[10];\nint umursiswa[] = {18, 19, 20, 21, 22};\nfor (int i = 0; i < 5; i++) {\n  cout << umursiswa[i];\n}',
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Matriks & Kubus Data',
    location: 'Sektor Array 2D & 3D',
    summary:
      'Petakan koordinat [baris][kolom] pada matriks 2 dimensi serta pahami struktur array 3 dimensi.',
    xpReward: 200,
    badgeTitle: 'Navigator Ruang Matriks',
    badgeSubtitle: 'Menguasai pemetaan koordinat array 2D dan 3D',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_array_matriks_1796920836461.jpg',
      alt: 'Diagram koordinat baris-kolom pada Array 2D dan lapisan kubus pada Array 3D',
      caption: 'Gambar: Pemetaan [baris][kolom] pada Array 2D dan dimensi ke-3 [jumlah_char] pada Array 3D.',
    },
    diagramKey: 'SD_MATRIX_2D',
    studyNotes: [
      {
        heading: 'Array 2 Dimensi (Matriks)',
        points: [
          'Array 2 dimensi tersusun dalam bentuk tabel berisi baris dan kolom: tipe nama[baris][kolom].',
          'Contoh int matriks[3][4]; memiliki 3 baris (indeks 0..2) dan 4 kolom (indeks 0..3), total 12 elemen.',
        ],
        codeSnippet:
          'int matriks[2][4] = {\n  {10, 20, 30, 40},\n  {50, 60, 70, 80}\n};\n// matriks[1][2] bernilai 70',
      },
      {
        heading: 'Array 3 Dimensi',
        points: [
          'Array 3 dimensi menambahkan dimensi kedalaman/panjang karakter: tipe nama[baris][kolom][jumlah_char].',
          'Contoh char nama[2][2][10]; menyimpan 2 baris x 2 kolom string, masing-masing berkapasitas hingga 10 karakter.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Jembatan Rantai Node',
    location: 'Sektor Single Linked List',
    summary:
      'Susun node bernilai & pointer next, kendalikan head, bedakan Non-Circular vs Circular, dan jalankan simulasi rantai data.',
    xpReward: 250,
    badgeTitle: 'Perangkai Rantai Node',
    badgeSubtitle: 'Menguasai Single Linked List, pointer bantu, & Circular',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_linkedlist_stack_1796920835669.jpg',
      alt: 'Diagram rantai node Linked List dengan pointer next dan tumpukan Stack',
      caption: 'Gambar: Ilustrasi node berantai dengan pointer next pada Linked List dan tumpukan kotak Stack.',
    },
    diagramKey: 'SD_LINKED_LIST',
    studyNotes: [
      {
        heading: 'Single vs Double Linked List & Komponen Node',
        points: [
          'Linked List adalah struktur data linier dinamis berbasis node yang saling tertaut melalui pointer.',
          'Single Linked List hanya punya 1 pointer arah maju (*next), sedangkan Double Linked List punya 2 pointer (ke node berikutnya dan sebelumnya).',
          'Deklarasi node umum memakai struct TNode berisi medan data (nilai) dan pointer *next, diawali pointer head.',
        ],
        codeSnippet:
          'struct TNode {\n  int nilai;\n  TNode *next;\n};\nTNode *head = NULL; // fungsi init() / awal()',
      },
      {
        heading: 'Operasi Dasar & Non-Circular vs Circular',
        points: [
          'isEmpty() bernilai benar jika head == NULL.',
          'Saat menambah (tambahTNodeDepan / tambahDataBelakang) atau menghapus (hapusDepan / hapusBelakang), gunakan pointer bantu agar tautan rantai node lain tidak terputus.',
          'Non-Circular: pointer next pada node terakhir bernilai NULL. Circular: pointer next pada node terakhir kembali menunjuk ke head.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Menara Kotak Bertumpuk',
    location: 'Sektor Stack (LIFO)',
    summary:
      'Simulasikan operasi Push dan Pop pada tumpukan kotak untuk membuktikan prinsip Last-In, First-Out.',
    xpReward: 300,
    badgeTitle: 'Penjaga Menara LIFO',
    badgeSubtitle: 'Menguasai mekanisme Stack Push, Pop, & pengecekan kosong',
    studyVisual: {
      imageUrl: '/src/assets/images/materi_linkedlist_stack_1796920835669.jpg',
      alt: 'Diagram operasi Push pada Stack tumpukan kotak secara LIFO',
      caption: 'Gambar: Prinsip LIFO pada Stack—penambahan (Push) dan pengambilan (Pop) dilakukan dari ujung Top.',
    },
    diagramKey: 'SD_STACK_LIFO',
    studyNotes: [
      {
        heading: 'Prinsip Stack (Tumpukan - LIFO)',
        points: [
          'Stack adalah struktur data linier di mana penambahan dan pengambilan elemen hanya terjadi di satu ujung yang sama, yaitu bagian Atas (Top).',
          'Bersifat LIFO (Last-In, First-Out): kotak yang paling terakhir diletakkan di atas akan menjadi yang pertama kali diambil.',
        ],
      },
      {
        heading: 'Operasi Utama: Push & Pop',
        points: [
          'Push: menyisipkan elemen data baru ke posisi paling atas (Top) tumpukan.',
          'Pop: mengambil dan menghapus elemen teratas, namun wajib memeriksa kondisi !StackKosong terlebih dahulu agar tidak terjadi underflow.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Gerbang Uji Kompetensi',
    location: 'Balai Agung Struktur Data',
    summary:
      'Ujian sintesis cepat tentang struktur data statis vs dinamis, array 1D–3D, linked list, dan stack.',
    xpReward: 400,
    badgeTitle: 'Grandmaster Struktur Data',
    badgeSubtitle: 'Menuntaskan seluruh Ekspedisi Memori & Rantai Data',
    studyVisual: {
      imageUrl: '/src/assets/images/ekspedisi_memori_hero_1796919773245.jpg',
      alt: 'Ilustrasi ruang memori array, jembatan node, dan kubus stack',
      caption: 'Gambar: Peta ringkasan ruang memori Array statis, jembatan Linked List dinamis, dan menara Stack.',
    },
    diagramKey: 'SD_LINKED_LIST',
    studyNotes: [
      {
        heading: 'Ringkasan Cepat Bab 5',
        points: [
          'Array (Statis): indeks mulai dari 0, ukuran tetap, 1D [n], 2D [baris][kolom], 3D [baris][kolom][jumlah_char].',
          'Single Linked List (Dinamis): struct TNode (nilai + *next), init() set head = NULL, hapus pakai pointer bantu, Non-Circular berakhir NULL sedangkan Circular kembali ke head.',
          'Stack (Dinamis/Linier): LIFO pada satu ujung Top; Push menambah ke atas, Pop mengambil dari atas setelah cek !StackKosong.',
        ],
      },
    ],
  },
];

export interface StaticDynamicItem {
  id: string;
  statement: string;
  detail: string;
  answer: 'STATIS' | 'DINAMIS';
  explanation: string;
}

export const SD_STAGE1_CLASSIFY: StaticDynamicItem[] = [
  {
    id: 'sd-1',
    statement: 'int nilaiUjian[40];',
    detail: 'Kapasitas ruang memori dipesan tetap sebanyak 40 slot bertipe integer.',
    answer: 'STATIS',
    explanation:
      'Array termasuk struktur data STATIS karena ukurannya ditetapkan sejak awal dan tidak berubah otomatis saat program berjalan.',
  },
  {
    id: 'sd-2',
    statement: 'Single Linked List (TNode *head)',
    detail: 'Node baru dialokasikan kapan saja saat tambahDepan dipanggil dan dilepas saat hapusDepan.',
    answer: 'DINAMIS',
    explanation:
      'List / Linked List bersifat DINAMIS karena ukuran rantai node dapat bertambah dan berkurang fleksibel selama runtime.',
  },
  {
    id: 'sd-3',
    statement: 'Variabel terpisah x1, x2, x3, ..., x500',
    detail: 'Mengelola 500 nilai suhu tanpa array membutuhkan 500 nama variabel berbeda yang sulit di-loop.',
    answer: 'STATIS',
    explanation:
      'Untuk data bertipe sama berjumlah banyak, Array (statis berindeks 0..n-1) jauh lebih efisien karena cukup satu nama dan bisa ditelusuri dengan loop for.',
  },
  {
    id: 'sd-4',
    statement: 'Stack (Tumpukan Antrean Undo)',
    detail: 'Bertambah setiap kali pengguna melakukan aksi baru (Push) dan menyusut saat dibatalkan (Pop).',
    answer: 'DINAMIS',
    explanation:
      'Stack termasuk struktur data linier dinamis yang ukurannya dapat membesar saat Push dan mengecil saat Pop.',
  },
];

export const SD_STAGE1_ARRAY_VALUES = [18, 19, 20, 21, 22];

export const SD_STAGE2_MATRIX: number[][] = [
  [12, 24, 36, 48],
  [15, 30, 45, 60],
];

export const SD_STAGE2_CUBE: string[][] = [
  ['Raka', 'Dina'],
  ['Budi', 'Siti'],
];

export interface SdStage3ConceptQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SD_STAGE3_CONCEPTS: SdStage3ConceptQuestion[] = [
  {
    id: 'sll-1',
    prompt: 'Fungsi init() / awal() pada Single Linked List bertugas menyiapkan list kosong dengan mengatur...',
    options: ['head = NULL;', 'head->next = head;', 'nilai = 999;', 'tail = 0;'],
    correctIndex: 0,
    explanation: 'List dinyatakan kosong (isEmpty() == true) ketika pointer head menunjuk ke NULL.',
  },
  {
    id: 'sll-2',
    prompt: 'Apa perbedaan utama antara Single Linked List Non-Circular dan Circular?',
    options: [
      'Non-Circular tidak punya pointer head, sedangkan Circular punya dua head',
      'Pada Non-Circular pointer next node terakhir bernilai NULL, sedangkan pada Circular menunjuk kembali ke head',
      'Non-Circular hanya menyimpan angka bulat, Circular hanya huruf',
      'Circular memiliki indeks [0..n] seperti array statis',
    ],
    correctIndex: 1,
    explanation:
      'Pada Single Linked List Non-Circular, node ekor menunjuk NULL. Pada Circular, node ekor menghubungkan pointer next-nya kembali ke node head.',
  },
  {
    id: 'sll-3',
    prompt: 'Mengapa saat menjalankan hapusDepan() atau hapusBelakang() kita wajib memakai pointer bantu (misalnya *hapus / *bantu)?',
    options: [
      'Agar ukuran struct TNode berubah menjadi array 2D',
      'Agar alamat node yang akan dihapus atau node sebelumnya tetap terlacak sehingga rantai node tidak terputus',
      'Supaya pointer head langsung terhapus permanen dari RAM',
      'Karena C++ melarang penggunaan operator delete tanpa loop',
    ],
    correctIndex: 1,
    explanation:
      'Pointer bantu menjaga agar referensi ke rantai node berikutnya tidak hilang sebelum head digeser atau memori node dilepaskan.',
  },
];

export interface SdBossQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SD_STAGE5_BOSS_QUESTIONS: SdBossQuestion[] = [
  {
    id: 'sdboss-1',
    topic: 'Statis vs Dinamis',
    question:
      'Seorang pengembang gim membutuhkan struktur data yang ukurannya dapat membesar dan mengecil fleksibel saat pemain mengambil atau membuang item di ransel. Pilihan yang bersifat dinamis adalah...',
    options: [
      'Array statis int item[10]',
      'Linked List atau Stack',
      'Variabel tunggal item1, item2, item3',
      'Array 2 dimensi int papan[8][8]',
    ],
    correctIndex: 1,
    explanation:
      'Array memiliki ukuran tetap (statis), sedangkan List (Linked List) dan Stack dapat bertambah atau berkurang ukurannya secara dinamis.',
  },
  {
    id: 'sdboss-2',
    topic: 'Array 1 Dimensi',
    question:
      'Diketahui deklarasi `int umursiswa[] = {18, 19, 20, 21, 22};` pada C++. Nilai apakah yang dihasilkan oleh ekspresi `umursiswa[3]`?',
    options: ['19', '20', '21', '22'],
    correctIndex: 2,
    explanation:
      'Indeks array C++ dimulai dari 0: [0]=18, [1]=19, [2]=20, [3]=21, [4]=22. Jadi umursiswa[3] bernilai 21.',
  },
  {
    id: 'sdboss-3',
    topic: 'Array Multi-Dimensi',
    question:
      'Pada deklarasi `char nama[2][2][10];`, angka `10` pada dimensi ketiga merepresentasikan...',
    options: [
      'Jumlah baris matriks',
      'Jumlah kolom matriks',
      'Kapasitas maksimal jumlah karakter (char) tiap string nama',
      'Indeks awal elemen pertama',
    ],
    correctIndex: 2,
    explanation:
      'Format array 3D untuk string C++ adalah [baris][kolom][jumlah_char], sehingga [10] menyatakan panjang maksimal karakter tiap data nama.',
  },
  {
    id: 'sdboss-4',
    topic: 'Single Linked List',
    question:
      'Di dalam `struct TNode { int nilai; TNode *next; };`, apabila seluruh node pada Non-Circular Single Linked List ditelusuri hingga akhir, pointer `next` pada node paling ujung menunjuk ke...',
    options: ['head', 'Indeks 0', 'NULL', 'Double pointer prev'],
    correctIndex: 2,
    explanation:
      'Pada Non-Circular Linked List, node terakhir menandai akhir rantai dengan pointer next = NULL.',
  },
  {
    id: 'sdboss-5',
    topic: 'Operasi Linked List',
    question:
      'Sebuah Single Linked List kosong menerima urutan operasi: `tambahDepan(15)` -> `tambahBelakang(25)` -> `tambahDepan(5)` -> `hapusDepan()`. Urutan isi rantai dari `head` sekarang adalah...',
    options: ['5 -> 15 -> 25', '15 -> 25', '25 -> 15', '5 -> 25'],
    correctIndex: 1,
    explanation:
      'Setelah tambahDepan(15): [15]. tambahBelakang(25): [15, 25]. tambahDepan(5): [5, 15, 25]. Lalu hapusDepan() menghapus 5, menyisakan 15 -> 25.',
  },
  {
    id: 'sdboss-6',
    topic: 'Stack (Push & Pop)',
    question:
      'Kotak A, B, C, dan D dimasukkan berurutan ke dalam Stack menggunakan `Push`. Jika kemudian dilakukan `Pop()` dua kali berturut-turut, kotak mana yang masih tersisa dan mana yang berada di posisi Top?',
    options: [
      'Tersisa C dan D, posisi Top adalah D',
      'Tersisa A dan B, posisi Top adalah B',
      'Tersisa A dan D, posisi Top adalah A',
      'Seluruh kotak habis karena FIFO',
    ],
    correctIndex: 1,
    explanation:
      'Stack memakai prinsip LIFO (Last-In, First-Out). Push A, B, C, D menempatkan D di Top. Pop pertama mengambil D, Pop kedua mengambil C, sehingga tersisa A dan B dengan B di Top.',
  },
];
