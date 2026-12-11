import { StageMeta } from '../types/game';

export const HAKI_HERO_IMAGE = '/src/assets/images/benteng_haki_hero_1796921873753.jpg';
export const HAKI_MATERI_IMAGE = '/src/assets/images/materi_haki_lisensi_1796921872239.jpg';

export const HAKI_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Balai Kekayaan Intelektual',
    location: 'Zona Konsep & Manfaat HAKI',
    summary:
      'Bedakan copyright, kekayaan intelektual, dan HAKI serta kelompokkan manfaatnya bagi dunia usaha, individu, dan pemerintah (WTO & devisa).',
    xpReward: 200,
    badgeTitle: 'Duta Konsep HAKI',
    badgeSubtitle: 'Menguasai pengertian copyright, kekayaan intelektual, & manfaat HAKI',
    studyVisual: {
      imageUrl: HAKI_HERO_IMAGE,
      alt: 'Ilustrasi Balai Kekayaan Intelektual pada Benteng Hak Cipta & Lisensi',
      caption: 'Gambar: HAKI menjamin kepastian hukum bagi pencipta, dunia usaha, dan citra negara.',
    },
    diagramKey: 'HAKI_CONCEPT_BENEFITS',
    studyNotes: [
      {
        heading: 'Pengertian Copyright, Kekayaan Intelektual, & HAKI',
        points: [
          'Copyright (Hak Cipta): hak eksklusif pencipta untuk melindungi dan mengatur penggunaan karya ciptanya.',
          'Kekayaan Intelektual (KI): hasil olah pikir manusia berupa produk atau proses yang berguna dan dapat dimanfaatkan secara ekonomis.',
          'HAKI (Hak Atas Kekayaan Intelektual): hak atas kekayaan yang timbul dari kemampuan intelektual manusia dan dilindungi hukum.',
        ],
      },
      {
        heading: 'Manfaat HAKI bagi Berbagai Pihak',
        points: [
          'Dunia Usaha: perlindungan dari pemalsuan atau penyalahgunaan karya pesaing serta membangun citra bisnis yang baik.',
          'Individu / Kelompok: memberikan penjaminan hukum atas karya orisinal pencipta.',
          'Pemerintah: meningkatkan citra baik Indonesia di WTO (World Trade Organization) serta menambah penerimaan devisa dari biaya pendaftaran.',
          'Kepastian Hukum: memberikan kepastian perlindungan hukum bagi pemegang hak.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Ruang Regulasi & Empat Pilar KI',
    location: 'Zona Jenis Kekayaan Intelektual & UU',
    summary:
      'Klasifikasikan karya ke dalam Hak Cipta, Merek, Desain Industri, dan Paten beserta dasar hukum Undang-Undang yang berlaku.',
    xpReward: 250,
    badgeTitle: 'Penjaga Empat Pilar KI',
    badgeSubtitle: 'Menguasai Hak Cipta, Merek, Desain Industri, Paten & nomor UU-nya',
    studyVisual: {
      imageUrl: HAKI_MATERI_IMAGE,
      alt: 'Diagram Empat Pilar Kekayaan Intelektual: Hak Cipta, Merek, Desain Industri, Paten',
      caption: 'Gambar: Empat pilar Kekayaan Intelektual beserta undang-undang pelindungnya di Indonesia.',
    },
    diagramKey: 'HAKI_FOUR_PILLARS',
    studyNotes: [
      {
        heading: 'Empat Jenis Kekayaan Intelektual & Undang-Undangnya',
        points: [
          'Hak Cipta (UU No. 28 Tahun 2014): timbul otomatis saat karya terwujud dan dipublikasikan; contoh: buku/karya tulis, musik/lagu, dan program komputer.',
          'Merek (UU No. 20 Tahun 2016): tanda pembeda produk/jasa berupa logo, kata, suara, bentuk 3D, atau hologram.',
          'Desain Industri (UU No. 31 Tahun 2000): kreasi bentuk, konfigurasi, atau komposisi garis dan warna yang estetis dalam bentuk 2D maupun 3D.',
          'Paten (UU No. 13 Tahun 2016): hak eksklusif bagi penemu (inventor) atas invensi di bidang teknologi; contoh: vaksin Covid-19, sedotan fleksibel, dan konstruksi cakar ayam.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Gudang Lisensi Perangkat Lunak',
    location: 'Zona 7 Kategori Lisensi & Keamanan Software',
    summary:
      'Pilah software Berbayar, Freeware, Free Software, Shareware, Open Source (GPL), Firmware, dan waspadai ancaman Malware.',
    xpReward: 300,
    badgeTitle: 'Inspektur Lisensi Software',
    badgeSubtitle: 'Menguasai seluruh jenis lisensi perangkat lunak dan keamanan legal',
    studyVisual: {
      imageUrl: HAKI_HERO_IMAGE,
      alt: 'Gudang Lisensi Perangkat Lunak dan brankas kode sumber legal',
      caption: 'Gambar: Setiap perangkat lunak memiliki aturan lisensi yang menentukan hak pakai, salin, dan modifikasi.',
    },
    diagramKey: 'HAKI_LICENSES',
    studyNotes: [
      {
        heading: '7 Kategori Lisensi & Perangkat Lunak',
        points: [
          'Perangkat Lunak Berbayar: berbiaya, dilarang menyebarluaskan secara ilegal meski sudah membeli (contoh: Adobe Photoshop, Microsoft Office, Microsoft Windows).',
          'Freeware: gratis tanpa batas waktu, tetapi hak cipta tetap dipegang pengembang untuk pembaruan (contoh: Google Chrome, Mozilla Firefox).',
          'Free Software: boleh digandakan, dimodifikasi, dan didistribusikan sesuai ketentuan (contoh: Linux, Ubuntu, LibreOffice).',
          'Shareware: gratis untuk uji coba dengan fitur atau waktu terbatas, misalnya 15–30 hari sebelum membeli versi penuh (contoh: IDM, WinRAR).',
          'Open Source Software: kode sumber terbuka untuk dipelajari, dimodifikasi, ditingkatkan, dan disebarluaskan, misalnya di bawah lisensi GPL (contoh: Linux).',
          'Firmware: perangkat lunak yang menyatu dengan perangkat keras dan bersifat paten sehingga tidak dimodifikasi sembarangan.',
          'Malware: perangkat lunak perusak/berbahaya seperti spyware, adware, dan virus komputer (sering menyamar di crack ilegal).',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Patroli Anti-Plagiasi & Pembajakan',
    location: 'Zona Penanganan Pelanggaran KI',
    summary:
      'Tangani kasus jiplakan karya tulis, jiplakan konten internet, pembajakan software, dan pelanggaran hak cipta lagu secara legal & etis.',
    xpReward: 350,
    badgeTitle: 'Komandan Anti-Pembajakan',
    badgeSubtitle: 'Mampu menyelesaikan pelanggaran karya tulis, internet, software, & lagu',
    studyVisual: {
      imageUrl: HAKI_MATERI_IMAGE,
      alt: 'Perisai hukum terhadap plagiasi dan pembajakan karya digital',
      caption: 'Gambar: Menghindari plagiasi tulisan, konten web, pembajakan software, dan pelanggaran hak cipta lagu.',
    },
    diagramKey: 'HAKI_VIOLATIONS',
    studyNotes: [
      {
        heading: 'Contoh Pelanggaran KI & Solusi Etis/Legal',
        points: [
          'Menjiplak Karya Tulis: lakukan parafrase, sitasi resmi, dan cantumkan daftar pustaka.',
          'Menjiplak Konten Internet: minta izin pembuat atau gunakan konten berlisensi bebas dengan atribusi sumber yang jelas.',
          'Pembajakan Software: beli lisensi resmi atau beralih ke alternatif Freeware / Open Source / Free Software.',
          'Pelanggaran Hak Cipta Lagu: gunakan musik berlisensi resmi, bebas royalti, atau ciptakan komposisi sendiri.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Menara Technopreneur',
    location: 'Zona Inovasi Usaha Digital Legal (Boss Stage)',
    summary:
      'Rancang strategi Technopreneurship modern yang inovatif mengubah cara kerja tradisional sekaligus patuh penuh pada aturan HAKI dan lisensi.',
    xpReward: 400,
    badgeTitle: 'Technopreneur Penjaga HAKI',
    badgeSubtitle: 'Menyelesaikan seluruh tantangan HAKI, lisensi software, & technopreneurship',
    studyVisual: {
      imageUrl: HAKI_HERO_IMAGE,
      alt: 'Menara Technopreneur sebagai puncak Benteng Hak Cipta & Lisensi',
      caption: 'Gambar: Technopreneur menggabungkan inovasi teknologi, perubahan cara kerja tradisional, dan kepatuhan HAKI.',
    },
    diagramKey: 'HAKI_TECHNOPRENEUR',
    studyNotes: [
      {
        heading: 'Pengantar Technopreneurship Beretika HAKI',
        points: [
          'Technopreneurship: wirausahawan modern yang memanfaatkan teknologi untuk menciptakan produk, karya, solusi, dan inovasi yang mengubah cara kerja tradisional.',
          'Bisnis teknologi yang berkelanjutan wajib melindungi merek, desain produk, paten invensi, dan hak cipta perangkat lunaknya serta memakai lisensi software yang sah.',
        ],
      },
    ],
  },
];

export interface HakiConceptQuestion {
  id: string;
  prompt: string;
  options: { label: string; isCorrect: boolean; explanation: string }[];
}

export const HAKI_POS1_QUESTIONS: HakiConceptQuestion[] = [
  {
    id: 'p1-1',
    prompt:
      'Manakah definisi yang paling akurat mengenai Kekayaan Intelektual (KI) dan HAKI?',
    options: [
      {
        label: 'KI adalah hasil olah pikir berupa produk/proses untuk dimanfaatkan secara ekonomis, sedangkan HAKI adalah hak hukum atas kekayaan dari kemampuan intelektual manusia',
        isCorrect: true,
        explanation:
          'Tepat! Kekayaan intelektual lahir dari olah pikir kreatif bernilai ekonomis, dan HAKI memberikan perlindungan hukum atas kekayaan tersebut.',
      },
      {
        label: 'KI hanya mencakup bangunan fisik kantor, sedangkan HAKI adalah izin mendirikan bangunan',
        isCorrect: false,
        explanation: 'Keliru. KI berkaitan dengan hasil olah pikir/kreativitas intelektual manusia, bukan properti fisik bangunan.',
      },
    ],
  },
  {
    id: 'p1-2',
    prompt:
      'Apa manfaat utama pendaftaran HAKI bagi Pemerintah Indonesia?',
    options: [
      {
        label: 'Meningkatkan citra baik negara di organisasi WTO dan menambah penerimaan devisa dari pendaftaran HAKI',
        isCorrect: true,
        explanation:
          'Benar! Perlindungan HAKI menjaga reputasi Indonesia di kancah WTO (World Trade Organization) dan menghasilkan devisa negara.',
      },
      {
        label: 'Menghapus kewajiban perusahaan membayar pajak penghasilan',
        isCorrect: false,
        explanation: 'Kurang tepat. Manfaat bagi pemerintah secara langsung adalah citra baik di WTO dan penerimaan devisa pendaftaran.',
      },
    ],
  },
  {
    id: 'p1-3',
    prompt:
      'Apa manfaat HAKI bagi dunia usaha dan individu/kelompok pencipta?',
    options: [
      {
        label: 'Dunia usaha terlindungi dari pemalsuan/penyalahgunaan & memiliki citra baik, sementara individu mendapat penjaminan & kepastian hukum',
        isCorrect: true,
        explanation:
          'Sempurna! HAKI melindungi bisnis dari pembajakan pesaing sekaligus menjamin kepastian hukum bagi individu maupun kelompok pencipta.',
      },
      {
        label: 'Memperbolehkan semua pesaing menyalin produk usaha agar cepat terkenal',
        isCorrect: false,
        explanation: 'Salah. HAKI justru melindungi pemegang hak dari pemalsuan dan penyalahgunaan tanpa izin.',
      },
    ],
  },
];

export interface KiPillarCase {
  id: string;
  item: string;
  correctType: 'Hak Cipta' | 'Merek' | 'Desain Industri' | 'Paten';
  law: 'UU No. 28 Tahun 2014' | 'UU No. 20 Tahun 2016' | 'UU No. 31 Tahun 2000' | 'UU No. 13 Tahun 2016';
  explanation: string;
}

export const HAKI_POS2_PILLARS: KiPillarCase[] = [
  {
    id: 'ki-1',
    item: 'Buku panduan pemrograman, lagu tema gim, & kode program komputer yang otomatis dilindungi sejak terwujud & dipublikasikan',
    correctType: 'Hak Cipta',
    law: 'UU No. 28 Tahun 2014',
    explanation:
      'Hak Cipta (UU No. 28 Tahun 2014) melindungi buku, musik/lagu, dan program komputer secara otomatis setelah diwujudkan dan dipublikasikan.',
  },
  {
    id: 'ki-2',
    item: 'Logo perusahaan, nama kata khas, jingle suara, bentuk 3D kemasan, atau hologram pembeda produk/jasa di pasar',
    correctType: 'Merek',
    law: 'UU No. 20 Tahun 2016',
    explanation:
      'Merek (UU No. 20 Tahun 2016) berfungsi sebagai tanda pembeda barang/jasa berupa logo, kata, suara, bentuk 3D, hingga hologram.',
  },
  {
    id: 'ki-3',
    item: 'Kreasi bentuk bodi laptop ergonomis dan komposisi garis serta warna estetis 2D/3D pada produk komersial',
    correctType: 'Desain Industri',
    law: 'UU No. 31 Tahun 2000',
    explanation:
      'Desain Industri (UU No. 31 Tahun 2000) melindungi aspek estetika tampilan bentuk, garis, dan warna dalam 2D/3D.',
  },
  {
    id: 'ki-4',
    item: 'Invensi teknologi seperti vaksin Covid-19, mekanisme sedotan fleksibel, dan konstruksi fondasi cakar ayam',
    correctType: 'Paten',
    law: 'UU No. 13 Tahun 2016',
    explanation:
      'Paten (UU No. 13 Tahun 2016) memberikan hak eksklusif kepada penemu (inventor) atas invensi baru di bidang teknologi.',
  },
];

export interface SoftwareLicenseCase {
  id: string;
  softwareExample: string;
  clue: string;
  correctCategory:
    | 'Berbayar'
    | 'Freeware'
    | 'Free Software'
    | 'Shareware'
    | 'Malware'
    | 'Open Source (GPL)'
    | 'Firmware';
  explanation: string;
}

export const HAKI_POS3_LICENSES: SoftwareLicenseCase[] = [
  {
    id: 'lic-1',
    softwareExample: 'Adobe Photoshop, Microsoft Office, Microsoft Windows',
    clue: 'Harus dibeli berbiaya dan dilarang disebarluaskan secara ilegal walaupun sudah membeli lisensinya.',
    correctCategory: 'Berbayar',
    explanation: 'Perangkat Lunak Berbayar mewajibkan pembayaran lisensi dan melarang distribusi ilegal.',
  },
  {
    id: 'lic-2',
    softwareExample: 'Google Chrome, Mozilla Firefox',
    clue: 'Gratis digunakan tanpa batas waktu, tetapi hak cipta tetap dipegang pengembang untuk pembaruan.',
    correctCategory: 'Freeware',
    explanation: 'Freeware dapat dipakai gratis selamanya tanpa akses modifikasi kode, hak cipta tetap di pengembang.',
  },
  {
    id: 'lic-3',
    softwareExample: 'Linux, Ubuntu, LibreOffice',
    clue: 'Boleh digandakan, dimodifikasi, dan didistribusikan kembali sesuai ketentuan kebebasan pengguna.',
    correctCategory: 'Free Software',
    explanation: 'Free Software memberikan kebebasan menyalin, memodifikasi, dan mendistribusikan ulang.',
  },
  {
    id: 'lic-4',
    softwareExample: 'IDM (Internet Download Manager), WinRAR',
    clue: 'Gratis untuk masa uji coba terbatas (misalnya 15–30 hari) atau fitur terbatas sebelum membeli versi penuh.',
    correctCategory: 'Shareware',
    explanation: 'Shareware memberi uji coba sementara sebelum pengguna membeli lisensi penuh.',
  },
  {
    id: 'lic-5',
    softwareExample: 'Kernel Linux dengan Lisensi GPL',
    clue: 'Kode sumber terbuka untuk dipelajari, dimodifikasi, ditingkatkan kualitasnya, dan disebarluaskan.',
    correctCategory: 'Open Source (GPL)',
    explanation: 'Open Source Software (seperti berlisensi GPL) membuka kode sumber agar komunitas dapat mempelajari dan memperbaikinya.',
  },
  {
    id: 'lic-6',
    softwareExample: 'Perangkat lunak tertanam pada BIOS/router/printer',
    clue: 'Menyatu langsung dengan perangkat keras dan bersifat paten sehingga tidak boleh dimodifikasi sembarangan.',
    correctCategory: 'Firmware',
    explanation: 'Firmware tertanam di hardware dan dilindungi paten pabrikannya.',
  },
  {
    id: 'lic-7',
    softwareExample: 'Spyware, Adware, Virus Komputer',
    clue: 'Perangkat lunak berbahaya yang merusak sistem atau mencuri data (sering menyamar dalam aplikasi bajakan/crack).',
    correctCategory: 'Malware',
    explanation: 'Malware adalah perangkat lunak perusak seperti spyware, adware, dan virus.',
  },
];

export interface ViolationCase {
  id: string;
  violationType: string;
  scenario: string;
  options: { label: string; isLegal: boolean; explanation: string }[];
}

export const HAKI_POS4_VIOLATIONS: ViolationCase[] = [
  {
    id: 'viol-1',
    violationType: 'Menjiplak Karya Tulis',
    scenario:
      'Seorang pelajar menyalin seluruh bab laporan penelitian milik seniornya lalu mengganti nama penulisnya saja.',
    options: [
      {
        label: 'Tolak plagiasi: tulis ulang gagasan dengan bahasa sendiri (parafrase), gunakan kutipan sah, dan cantumkan sumber referensi',
        isLegal: true,
        explanation: 'Tepat! Menghargai karya tulis orang lain wajib melalui parafrase dan sitasi yang jujur.',
      },
      {
        label: 'Ubah huruf judulnya menjadi miring agar terlihat berbeda',
        isLegal: false,
        explanation: 'Mengubah format tampilan tidak menghapus tindakan menjiplak karya tulis.',
      },
    ],
  },
  {
    id: 'viol-2',
    violationType: 'Menjiplak Konten Internet',
    scenario:
      'Tim pembuat gim mengunduh artikel tutorial dan foto berhak cipta dari situs web orang lain tanpa izin lalu menayangkannya seolah karya studio.',
    options: [
      {
        label: 'Minta izin tertulis pemilik konten atau gunakan materi berlisensi bebas dengan atribusi sumber yang benar',
        isLegal: true,
        explanation: 'Benar! Konten di internet tetap dilindungi hukum hak cipta dan tidak boleh dijiplak sembarangan.',
      },
      {
        label: 'Ambil bebas karena semua yang ada di internet otomatis tidak punya pemilik',
        isLegal: false,
        explanation: 'Salah besar. Karya di internet tetap memiliki pemegang hak cipta.',
      },
    ],
  },
  {
    id: 'viol-3',
    violationType: 'Pembajakan Software',
    scenario:
      'Agar hemat anggaran, panitia acara membagikan installer bajakan (crack) Microsoft Office dan Adobe Photoshop ke seluruh peserta.',
    options: [
      {
        label: 'Hentikan pembajakan: beli lisensi resmi atau gunakan alternatif legal Free Software / Freeware seperti LibreOffice & GIMP',
        isLegal: true,
        explanation: 'Tepat! Pembajakan software melanggar hukum dan membuka celah masuknya malware berbahaya.',
      },
      {
        label: 'Lanjutkan pembagian crack selama tidak dijual lagi',
        isLegal: false,
        explanation: 'Software berbayar dilarang keras disebarluaskan secara ilegal walaupun tidak dijual.',
      },
    ],
  },
  {
    id: 'viol-4',
    violationType: 'Pelanggaran Hak Cipta Lagu',
    scenario:
      'Pengembang gim memasukkan lagu komersial populer ke dalam trailer promosi gim berbayar tanpa izin maupun royalti kepada musisi.',
    options: [
      {
        label: 'Ganti dengan musik berlisensi resmi, karya komposer lokal dengan kontrak izin, atau audio bebas royalti sesuai ketentuan',
        isLegal: true,
        explanation: 'Benar! Lagu dan musik dilindungi Hak Cipta UU No. 28 Tahun 2014.',
      },
      {
        label: 'Potong lagunya menjadi 30 detik saja tanpa izin musisi',
        isLegal: false,
        explanation: 'Menggunakan lagu berhak cipta untuk promosi komersial tetap memerlukan izin pemegang hak.',
      },
    ],
  },
];

export interface TechnopreneurCase {
  id: string;
  challengeTitle: string;
  scenario: string;
  options: { label: string; isCorrect: boolean; explanation: string }[];
}

export const HAKI_POS5_BOSS: TechnopreneurCase[] = [
  {
    id: 'tp-1',
    challengeTitle: 'Esensi Technopreneurship',
    scenario:
      'Sebuah tim lulusan PPLG ingin mengubah cara kerja pencatatan pesanan katering tradisional berbasis kertas menjadi aplikasi pemesanan daring otomatis. Apa hakikat Technopreneurship dalam langkah ini?',
    options: [
      {
        label: 'Wirausahawan modern yang memanfaatkan teknologi untuk menciptakan produk, solusi, dan inovasi yang mengubah cara kerja tradisional',
        isCorrect: true,
        explanation:
          'Tepat! Itulah inti Technopreneurship: memadukan jiwa wirausaha dengan teknologi untuk menciptakan solusi inovatif.',
      },
      {
        label: 'Menolak seluruh teknologi baru dan mempertahankan catatan kertas manual',
        isCorrect: false,
        explanation: 'Tidak sesuai. Technopreneurship justru memanfaatkan teknologi untuk mentransformasi cara kerja lama.',
      },
    ],
  },
  {
    id: 'tp-2',
    challengeTitle: 'Pemilihan Stack Software Legal Startup',
    scenario:
      'Startup baru memiliki modal awal terbatas untuk server dan perkantoran digital, namun ingin beroperasi 100% legal tanpa pembajakan software. Kombinasi mana yang paling aman secara hukum?',
    options: [
      {
        label: 'Server Linux/Ubuntu (Open Source/Free Software), browser Google Chrome (Freeware), LibreOffice (Free Software), & beli lisensi resmi saat membutuhkan tool berbayar',
        isCorrect: true,
        explanation:
          'Cerdas dan legal! Memanfaatkan ekosistem Open Source, Free Software, dan Freeware menekan biaya secara sah tanpa melanggar hak cipta.',
      },
      {
        label: 'Mengunduh software berbayar versi bajakan dan mengganti logo pesaing menjadi logo startup sendiri',
        isCorrect: false,
        explanation: 'Melanggar lisensi perangkat lunak berbayar sekaligus melanggar Merek dagang.',
      },
    ],
  },
  {
    id: 'tp-3',
    challengeTitle: 'Perlindungan Menyeluruh Produk Inovasi',
    scenario:
      'Startup berhasil merilis perangkat kasir pintar: punya nama & logo unik, bodi casing ergonomis 3D, mesin pemindai teknologi baru, serta kode aplikasi kasir. Pasangan perlindungan KI yang tepat adalah?',
    options: [
      {
        label: 'Merek (logo & nama), Desain Industri (bentuk casing 3D), Paten (invensi teknologi pemindai), dan Hak Cipta (kode aplikasi)',
        isCorrect: true,
        explanation:
          'Sempurna! Keempat pilar Kekayaan Intelektual bekerja bersama melindungi seluruh aset inovasi bisnis technopreneur.',
      },
      {
        label: 'Cukup memakai satu jenis perlindungan untuk seluruhnya tanpa mendaftarkan Merek atau Paten',
        isCorrect: false,
        explanation: 'Setiap aspek (nama/logo, desain fisik, invensi teknologi, dan kode program) memiliki jenis perlindungan KI masing-masing.',
      },
    ],
  },
];
