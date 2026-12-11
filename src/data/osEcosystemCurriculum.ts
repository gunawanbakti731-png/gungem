import { StageMeta } from '../types/game';

export const OS_HERO_IMAGE = '/src/assets/images/penjaga_kernel_hero_1796927365305.jpg';
export const OS_MATERI_IMAGE = '/src/assets/images/materi_ragam_os_1796927367037.jpg';

export interface OsSystemMeters {
  stability: number;
  security: number;
}

export type ExecutionRing = 'KERNEL' | 'USER';

export interface KernelPermissionItem {
  id: string;
  taskLabel: string;
  ring: ExecutionRing;
  explanation: string;
}

export interface OsCoreScenario {
  id: string;
  title: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: OsSystemMeters;
    explanation: string;
  }[];
}

export type DesktopOsId = 'WINDOWS' | 'UNIX' | 'LINUX' | 'MACOS' | 'CHROMEOS';

export interface DesktopOsChallenge {
  id: string;
  clueTitle: string;
  clueDetail: string;
  correctOs: DesktopOsId;
  options: {
    osId: DesktopOsId;
    label: string;
    delta: OsSystemMeters;
    explanation: string;
  }[];
}

export interface MobileOsChallenge {
  id: string;
  platformFocus: 'iOS' | 'Android' | 'OS Sejarah & Alternatif';
  scenarioPrompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: OsSystemMeters;
    explanation: string;
  }[];
}

export type AssetCategory = 'VISUAL_2D' | 'MODEL_3D_ANIM' | 'AUDIO' | 'VIDEO_MOTION';

export interface GameAssetToolChallenge {
  id: string;
  assetName: string;
  assetRole: string;
  correctCategory: AssetCategory;
  options: {
    toolLabel: string;
    isCorrect: boolean;
    delta: OsSystemMeters;
    explanation: string;
  }[];
}

export interface AssetGovernanceCase {
  id: string;
  problemTitle: string;
  situation: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: OsSystemMeters;
    explanation: string;
  }[];
}

export interface OsBossScenario {
  id: string;
  focusTag: string;
  caseBrief: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: OsSystemMeters;
    explanation: string;
  }[];
}

export const OS_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Benteng Kernel Mode vs User Mode & Antarmuka',
    location: 'Gerbang Proteksi Inti Sistem Operasi',
    summary:
      'Kuasai peran Sistem Operasi sebagai jembatan pengguna–perangkat lunak–perangkat keras, pemisahan Kernel Mode vs User Mode, dan evolusi CLI/shell menuju GUI.',
    xpReward: 150,
    badgeTitle: 'Penjaga Cincin Kernel',
    badgeSubtitle: 'Menguasai isolasi Kernel Mode vs User Mode, skala kode kernel, & evolusi CLI ke GUI',
    studyVisual: {
      imageUrl: OS_MATERI_IMAGE,
      alt: 'Diagram inti sistem operasi menjembatani hardware, kernel, antarmuka pengguna, dan aset gim',
      caption:
        'Sistem Operasi menyembunyikan kerumitan sinyal analog/digital perangkat keras dan memisahkan hak akses Kernel Mode serta User Mode.',
    },
    diagramKey: 'OS_KERNEL_USER_RINGS',
    studyNotes: [
      {
        heading: 'Peran Utama Sistem Operasi & Evolusi Antarmuka',
        points: [
          'Sistem operasi menghubungkan pengguna, perangkat lunak, dan perangkat keras, menggantikan kerumitan pengendalian sinyal analog/digital pada komputer generasi awal.',
          'OS menyediakan model komputer yang lebih sederhana dan bersih bagi pengembang serta mengelola seluruh sumber daya perangkat keras.',
          'Antarmuka OS berevolusi dari baris perintah/teks (shell / CLI) menuju antarmuka grafis (GUI) agar lebih mudah dioperasikan.',
        ],
      },
      {
        heading: 'Kernel Mode vs User Mode',
        points: [
          'Kernel Mode: sistem operasi inti yang esensial dengan akses penuh ke seluruh perangkat keras dan instruksi mesin, memiliki kompleksitas sangat tinggi (kernel Windows maupun Linux dapat mencapai 5 juta+ baris kode).',
          'User Mode: ruang eksekusi aplikasi pengguna yang dibatasi sehingga tidak boleh mengakses langsung perangkat keras maupun piranti I/O demi stabilitas dan keamanan.',
        ],
        codeSnippet:
          'User Mode (Aplikasi dibatasi I/O langsung) -> Syscall -> Kernel Mode (Akses penuh Hardware · 5jt+ baris kode)',
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Galeri OS Desktop, Server & Cloud',
    location: 'Aula Ekosistem Windows, Unix, Linux, MacOS & Chrome OS',
    summary:
      'Bedakan karakteristik Windows, Unix (AT&T Bell Labs), Linux (Kernel Monolitik & distro), MacOS (Klasik vs XNU), dan Chrome OS (Gentoo + Sandbox).',
    xpReward: 175,
    badgeTitle: 'Kurator Ekosistem Desktop & Cloud',
    badgeSubtitle: 'Menguasai arsitektur Windows, Unix, Linux, MacOS Klasik/X, dan Chrome OS',
    studyVisual: {
      imageUrl: OS_HERO_IMAGE,
      alt: 'Ruang kendali beragam terminal sistem operasi desktop, server, dan cloud',
      caption:
        'Setiap sistem operasi desktop, server, dan cloud memiliki sejarah, desain kernel, serta model keamanan yang khas.',
    },
    diagramKey: 'OS_DESKTOP_ECOSYSTEM',
    studyNotes: [
      {
        heading: 'Microsoft Windows & Unix',
        points: [
          'Microsoft Windows (1985): lahir sebagai antarmuka GUI penerus MS-DOS berbasis teks; berkembang menjadi Windows 95, 98, XP, Vista, 7, 8, 10 (2015), 11 (2021), Windows Server (kernel Windows NT), Windows Mobile, dan Windows Automotive.',
          'Unix: OS multiuser dan multitasking ciptaan Ken Thompson & Dennis Ritchie (AT&T Bell Labs), ditulis dengan bahasa C, berfokus pada workstation & server dengan keamanan ketat berbasis izin akses file, direktori, pengguna, dan grup dalam banyak varian.',
        ],
      },
      {
        heading: 'Linux, MacOS & Chrome OS',
        points: [
          'Linux: dirintis Linus Torvalds (kloningan MINIX/varian Unix + alat/library GNU), memakai Kernel Monolitik (proses, jaringan, periferal, sistem berkas), mendukung CLI & GUI (GNOME, KDE, Xfce), open source gratis dalam berbagai distro (Debian, Ubuntu, Fedora, Red Hat, SUSE, Slackware, Knoppix), ditulis dalam C & Assembly, dan tangguh terhadap virus (aplikasi/web server tetap perlu diamankan).',
          'MacOS: khusus perangkat Apple (tidak kompatibel IBM PC), pelopor GUI dan unggul di multimedia/UI; terbagi menjadi MacOS Klasik (tanpa CLI, cooperative multitasking) dan MacOS X (kernel XNU, fasilitas standar Unix/BSD, pre-emptive multitasking, stabil dan aman dari malware).',
          'Chrome OS: buatan Google (diperkenalkan 2009, rilis resmi 2011) berbasis Linux Gentoo & peramban Chrome untuk Chromebook; ringan, terintegrasi Google Workspace & Google Drive, mendukung aplikasi Android/Chrome Web Store, memakai firmware ringkas tanpa BIOS tradisional untuk boot cepat, serta keamanan sandbox dan verifikasi integritas saat boot.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Arena OS Seluler & Lini Masa OS Dunia',
    location: 'Laboratorium Perangkat Bergerak & Arsip OS',
    summary:
      'Kuasai iOS (direct manipulation, multitouch, App Store), Android (Android Inc. 2003, kode dessert, multi-perangkat), serta ragam OS klasik/alternatif.',
    xpReward: 200,
    badgeTitle: 'Navigator Ekosistem Seluler',
    badgeSubtitle: 'Menguasai evolusi iOS, Android, serta arsip OS legendaris dunia',
    studyVisual: {
      imageUrl: OS_HERO_IMAGE,
      alt: 'Terminal pengujian perangkat seluler dan arsip sistem operasi',
      caption:
        'Ekosistem mobile iOS dan Android berevolusi dengan pendekatan interaksi sentuh dan model distribusi aplikasi yang berbeda.',
    },
    diagramKey: 'OS_MOBILE_TIMELINE',
    studyNotes: [
      {
        heading: 'iOS (Apple) vs Android (Google)',
        points: [
          'iOS: OS seluler tertutup dari Apple berbasis MacOS X, diluncurkan 2007 untuk iPhone lalu meluas ke iPad & iPod Touch; mengutamakan prinsip direct manipulation, multitouch, aksesibilitas tinggi, dan distribusi aplikasi via Apple App Store.',
          'Android: OS berbasis Linux yang dirintis Android Inc. (2003) dan diakuisisi Google (2005); awalnya ditargetkan untuk kamera digital lalu meluas ke smartphone, tablet, smartwatch, TV, head unit mobil, hingga perangkat rumah tangga.',
          'Penamaan versi Android bertema makanan penutup (Cupcake, Donut, Éclair, Froyo, Gingerbread, Honeycomb, Ice Cream Sandwich, Jelly Bean, KitKat, Lollipop, Marshmallow, dst.) serta terhubung ke Google Play Store & Google Drive.',
        ],
      },
      {
        heading: 'Ragam OS Klasik & Alternatif Lainnya',
        points: [
          'OS komputer/mainframe terdahulu: MS-DOS (berbasis teks), IBM OS/360, IBM OS/2.',
          'OS seluler/perangkat pintar lainnya: Palm OS, BlackBerry OS, Symbian OS, Windows Phone, Firefox OS, MeeGo, webOS, dan Bada.',
        ],
        codeSnippet:
          'iOS (2007 · Tertutup · Multitouch) | Android (2003/2005 · Linux · Dessert) | Lainnya: MS-DOS, OS/360, OS/2, Palm, BlackBerry, Symbian, webOS, Bada',
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Studio Pengelolaan Aset Gim',
    location: 'Gudang Produksi & Tata Kelola Aset Studio PLG',
    summary:
      'Kelompokkan aset gim (karakter, objek, latar, suara, gerakan, animasi, tekstur, video), pilih perkakas manual yang tepat, dan cegah tumpang tindih aset.',
    xpReward: 225,
    badgeTitle: 'Kurator Aset Studio PLG',
    badgeSubtitle: 'Menguasai klasifikasi aset gim, alat produksi manual, dan tata kelola bebas tumpang tindih',
    studyVisual: {
      imageUrl: OS_MATERI_IMAGE,
      alt: 'Rak terstruktur aset 2D, 3D mesh, tekstur, dan gelombang audio di studio gim',
      caption:
        'Pengelolaan aset gim menjaga karakter, objek, latar, suara, gerakan, animasi, tekstur, dan video tetap rapi tanpa tumpang tindih.',
    },
    diagramKey: 'OS_GAME_ASSET_PIPELINE',
    studyNotes: [
      {
        heading: 'Jenis Aset Gim & Alat Produksi Manual',
        points: [
          'Aset gim mencakup karakter, objek, latar (background), suara, gerakan (motion), animasi, tekstur, hingga video.',
          'Alat pembuatan aset secara manual: CorelDraw & Photoshop (aset grafis 2D/vektor/tekstur), Maya, 3DS Max, Modo, & ZBrush (pemodelan/pahatan/animasi 3D), serta Audacity (perekaman dan penyuntingan suara/audio).',
        ],
      },
      {
        heading: 'Prinsip Tata Kelola Aset Bebas Tumpang Tindih',
        points: [
          'Aset harus dikelola dengan penamaan konsisten, struktur folder terpisah per kategori/versi, serta pencatatan sumber agar tidak tumpang tindih (overlap/duplikasi atau salah timpa) selama kolaborasi tim.',
          'Pemisahan aset mentah (working files) dan aset ekspor siap-engine memudahkan build lintas sistem operasi (Windows, Linux, MacOS, Android, iOS).',
        ],
        codeSnippet:
          '2D/Tekstur: CorelDraw, Photoshop | 3D/Animasi: Maya, 3DS Max, Modo, ZBrush | Audio: Audacity',
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Kepala Penjaga Kernel & Ekosistem OS',
    location: 'Dewan Arsitektur Sistem & Produksi PLG',
    summary:
      'Boss Stage: Selesaikan audit terpadu keamanan Kernel/User Mode, pemilihan OS desktop/cloud/mobile sesuai skenario, dan perbaikan pipeline aset gim.',
    xpReward: 300,
    badgeTitle: 'Penjaga Agung Kernel & OS',
    badgeSubtitle: 'Lulus sempurna sidang ragam sistem operasi, proteksi kernel, serta pengelolaan aset gim',
    studyVisual: {
      imageUrl: OS_HERO_IMAGE,
      alt: 'Dewan Penguji Arsitektur Sistem Operasi dan Studio Aset PLG',
      caption:
        'Penjaga andal mampu menimbang keamanan Kernel, kekuatan tiap keluarga OS, dan kerapian aset produksi.',
    },
    diagramKey: 'OS_ECOSYSTEM_SYNTHESIS',
    studyNotes: [
      {
        heading: 'Sintesis Proteksi Kernel, Pemilihan OS & Tata Aset',
        points: [
          'Selalu jaga batas User Mode agar aplikasi tidak menyentuh hardware I/O secara langsung; serahkan manajemen sumber daya ke Kernel Mode.',
          'Pilih OS sesuai kebutuhan: Unix/Linux untuk server & keamanan izin ketat atau distro open-source; Windows untuk kompatibilitas desktop/NT Server; MacOS X (XNU/BSD) untuk multimedia/stabilitas perangkat Apple; Chrome OS untuk Chromebook ringan berbasis sandbox & Google Workspace; iOS/Android untuk mobile sesuai ekosistem.',
          'Pastikan seluruh aset gim (karakter, objek, latar, suara, gerakan, animasi, tekstur, video) dikelola rapi tanpa tumpang tindih.',
        ],
        codeSnippet:
          'Keamanan: Kernel vs User Mode + Sandbox | Ekosistem: Windows · Unix · Linux · MacOS · Chrome OS · iOS · Android',
      },
    ],
  },
];

export const KERNEL_PERMISSION_ITEMS: KernelPermissionItem[] = [
  {
    id: 'perm-1',
    taskLabel: 'Mengatur alokasi register CPU dan instruksi mesin langsung ke perangkat keras',
    ring: 'KERNEL',
    explanation: 'Akses penuh ke perangkat keras dan instruksi mesin hanya boleh dijalankan pada Kernel Mode.',
  },
  {
    id: 'perm-2',
    taskLabel: 'Menjalankan editor teks dan peramban web milik siswa di ruang memori terpisah',
    ring: 'USER',
    explanation: 'Aplikasi pengguna berjalan di User Mode dan tidak memiliki akses langsung ke perangkat keras.',
  },
  {
    id: 'perm-3',
    taskLabel: 'Mengelola driver piranti I/O serta penjadwalan proses inti sistem operasi',
    ring: 'KERNEL',
    explanation: 'Pengendalian piranti I/O dan proses inti berada di Kernel Mode demi mencegah bentrokan antar aplikasi.',
  },
  {
    id: 'perm-4',
    taskLabel: 'Menjalankan pemutar musik lokal dengan meminta layanan berkas ke sistem operasi',
    ring: 'USER',
    explanation: 'Aplikasi di User Mode meminta akses berkas secara tidak langsung melalui antarmuka sistem operasi.',
  },
  {
    id: 'perm-5',
    taskLabel: 'Mengontrol blok sistem berkas utama di kernel monolitik Linux (5 juta+ baris kode)',
    ring: 'KERNEL',
    explanation: 'Kernel inti berisi jutaan baris kode kompleks untuk mengatur proses, periferal, jaringan, dan sistem berkas.',
  },
  {
    id: 'perm-6',
    taskLabel: 'Menjalankan gim edukasi tanpa izin menyentuh alamat memori perangkat lunak lain',
    ring: 'USER',
    explanation: 'User Mode menjaga isolasi sehingga aplikasi pengguna tidak dapat mengganggu sistem inti atau aplikasi lain.',
  },
];

export const OS_CORE_SCENARIOS: OsCoreScenario[] = [
  {
    id: 'core-1',
    title: 'Peran Sistem Operasi Terhadap Kompleksitas Hardware',
    prompt:
      'Sebelum ada sistem operasi modern, pengoperasian komputer menuntut penanganan sinyal analog/digital yang sangat rumit. Bagaimana sistem operasi menyelesaikannya?',
    options: [
      {
        label: 'Menghubungkan pengguna, software, dan hardware dengan model komputer yang lebih sederhana dan bersih serta mengelola seluruh sumber daya',
        isCorrect: true,
        delta: { stability: 6, security: 5 },
        explanation:
          'Tepat! OS menjadi jembatan pengguna–perangkat lunak–perangkat keras, menyembunyikan kerumitan sinyal, dan mengatur seluruh sumber daya.',
      },
      {
        label: 'Membiarkan setiap aplikasi pengguna mengirim pulsa tegangan analog langsung ke pin prosesor agar lebih cepat',
        isCorrect: false,
        delta: { stability: -8, security: -8 },
        explanation:
          'Keliru! Akses langsung tanpa OS membuat sumber daya berantakan dan melanggar batas keamanan User Mode.',
      },
      {
        label: 'Menghapus peran kernel sehingga semua program berjalan sebagai instruksi perangkat keras mentah',
        isCorrect: false,
        delta: { stability: -7, security: -6 },
        explanation:
          'Salah. Tanpa kernel, tidak ada pengelola proses, memori, dan piranti I/O yang terpadu.',
      },
    ],
  },
  {
    id: 'core-2',
    title: 'Evolusi Antarmuka & Ukuran Kernel Modern',
    prompt:
      'Tim pengembang ingin memahami hubungan antarmuka OS dan kompleksitas kernel Windows/Linux. Pernyataan manakah yang akurat?',
    options: [
      {
        label: 'Antarmuka berevolusi dari shell/CLI berbasis teks menuju GUI; kernel modern seperti Windows & Linux bisa mencapai lebih dari 5 juta baris kode',
        isCorrect: true,
        delta: { stability: 6, security: 5 },
        explanation:
          'Benar! Interaksi berkembang dari baris perintah (CLI) ke antarmuka grafis (GUI), sedangkan kode inti kernel dapat melampaui 5 juta baris.',
      },
      {
        label: 'Kernel mode hanya terdiri dari beberapa ratus baris teks karena seluruh kerja berat diserahkan ke User Mode',
        isCorrect: false,
        delta: { stability: -6, security: -6 },
        explanation:
          'Tidak tepat. Kompleksitas Kernel Mode sangat tinggi, bahkan mencapai 5 juta+ baris kode pada Windows maupun Linux.',
      },
      {
        label: 'Antarmuka GUI lahir lebih dulu daripada shell/CLI pada masa awal komputer pribadi',
        isCorrect: false,
        delta: { stability: -6, security: -5 },
        explanation:
          'Terbalik. Komputer awal memakai antarmuka berbasis teks (shell/CLI) sebelum berevolusi ke GUI.',
      },
    ],
  },
];

export const DESKTOP_OS_CHALLENGES: DesktopOsChallenge[] = [
  {
    id: 'desk-1',
    clueTitle: 'Keluarga OS GUI Penerus MS-DOS (Sejak 1985)',
    clueDetail:
      'Dikembangkan sejak 1985 sebagai antarmuka grafis penerus MS-DOS berbasis teks, mencakup versi 95, 98, XP, Vista, 7, 8, 10 (2015), 11 (2021), Windows Server berbasis kernel NT, hingga varian Mobile dan Automotive.',
    correctOs: 'WINDOWS',
    options: [
      {
        osId: 'WINDOWS',
        label: 'Microsoft Windows',
        delta: { stability: 5, security: 4 },
        explanation: 'Tepat! Microsoft Windows memulai lini GUI pada 1985 setelah MS-DOS hingga Windows 11 dan Windows Server (NT).',
      },
      {
        osId: 'UNIX',
        label: 'Unix (AT&T Bell Labs)',
        delta: { stability: -5, security: -4 },
        explanation: 'Kurang tepat. Unix dikembangkan oleh Ken Thompson & Dennis Ritchie di AT&T Bell Labs menggunakan bahasa C.',
      },
      {
        osId: 'CHROMEOS',
        label: 'Chrome OS',
        delta: { stability: -5, security: -4 },
        explanation: 'Kurang tepat. Chrome OS dirilis Google (2011) berbasis Gentoo Linux dan peramban Chrome.',
      },
    ],
  },
  {
    id: 'desk-2',
    clueTitle: 'Pelopor Multiuser & Multitasking di AT&T Bell Labs',
    clueDetail:
      'Diciptakan Ken Thompson dan Dennis Ritchie di AT&T Bell Labs dengan bahasa C, berfokus pada workstation & server, serta menerapkan keamanan ketat berbasis izin akses file, direktori, pengguna, dan grup.',
    correctOs: 'UNIX',
    options: [
      {
        osId: 'UNIX',
        label: 'Unix',
        delta: { stability: 5, security: 5 },
        explanation: 'Benar! Unix adalah fondasi OS multiuser-multitasking berbahasa C dengan izin akses file/direktori/user/grup yang ketat.',
      },
      {
        osId: 'MACOS',
        label: 'MacOS Klasik',
        delta: { stability: -5, security: -5 },
        explanation: 'Bukan. MacOS Klasik khusus perangkat Apple dan tidak menyediakan CLI serta memakai cooperative multitasking.',
      },
      {
        osId: 'WINDOWS',
        label: 'Microsoft Windows',
        delta: { stability: -5, security: -5 },
        explanation: 'Bukan. Windows lahir sebagai GUI di atas MS-DOS oleh Microsoft pada 1985.',
      },
    ],
  },
  {
    id: 'desk-3',
    clueTitle: 'Kernel Monolitik Open Source & Beragam Distro',
    clueDetail:
      'Dirintis Linus Torvalds dari kloningan MINIX dengan alat/library GNU, memakai Kernel Monolitik (C & Assembly), mendukung CLI maupun GUI (GNOME, KDE, Xfce), serta hadir gratis dalam distro Debian, Ubuntu, Fedora, Red Hat, SUSE, Slackware, hingga Knoppix.',
    correctOs: 'LINUX',
    options: [
      {
        osId: 'LINUX',
        label: 'Linux',
        delta: { stability: 5, security: 5 },
        explanation: 'Tepat! Linux memakai Kernel Monolitik open-source, tersedia dalam beragam distro, dan dikenal tangguh dari virus.',
      },
      {
        osId: 'UNIX',
        label: 'Unix Komersial',
        delta: { stability: -5, security: -4 },
        explanation: 'Kurang tepat. Meskipun terinspirasi Unix/MINIX, distro seperti Ubuntu, Fedora, dan Debian adalah keluarga Linux.',
      },
      {
        osId: 'CHROMEOS',
        label: 'Chrome OS',
        delta: { stability: -4, security: -4 },
        explanation: 'Kurang tepat. Chrome OS merupakan turunan Gentoo khusus Chromebook dengan fokus aplikasi web/Android.',
      },
    ],
  },
  {
    id: 'desk-4',
    clueTitle: 'Eksklusif Apple: Klasik Tanpa CLI ke MacOS X Berbasis XNU',
    clueDetail:
      'Dikembangkan Apple khusus perangkat Apple (tidak kompatibel IBM PC), pelopor GUI kuat di multimedia. Versi Klasiknya memakai cooperative multitasking tanpa CLI, lalu berevolusi ke MacOS X dengan kernel XNU, fasilitas Unix/BSD, dan pre-emptive multitasking.',
    correctOs: 'MACOS',
    options: [
      {
        osId: 'MACOS',
        label: 'MacOS (Klasik & MacOS X)',
        delta: { stability: 5, security: 5 },
        explanation: 'Benar! Transisi MacOS Klasik ke MacOS X berbasis kernel XNU/BSD membawa stabilitas, pre-emptive multitasking, dan ketahanan malware.',
      },
      {
        osId: 'LINUX',
        label: 'Linux',
        delta: { stability: -5, security: -4 },
        explanation: 'Bukan. Linux bersifat open source untuk banyak arsitektur PC dan memakai Kernel Monolitik Linux.',
      },
      {
        osId: 'WINDOWS',
        label: 'Microsoft Windows',
        delta: { stability: -5, security: -4 },
        explanation: 'Bukan. Windows berjalan luas pada PC kompatibel IBM dan memakai kernel Windows NT pada lini modern.',
      },
    ],
  },
  {
    id: 'desk-5',
    clueTitle: 'OS Ringan Chromebook: Gentoo + Sandbox + Verified Boot',
    clueDetail:
      'Diperkenalkan Google pada 2009 (rilis 2011) berbasis Linux Gentoo & peramban Chrome. Terintegrasi Google Workspace & Drive, mendukung aplikasi Android/Chrome Web Store, tanpa BIOS tradisional agar boot cepat, dan memakai sandbox + verifikasi integritas boot.',
    correctOs: 'CHROMEOS',
    options: [
      {
        osId: 'CHROMEOS',
        label: 'Chrome OS',
        delta: { stability: 5, security: 6 },
        explanation: 'Sempurna! Chrome OS menggabungkan firmware ringkas tanpa BIOS tradisional, integrasi Google Drive, sandbox, dan verified boot.',
      },
      {
        osId: 'LINUX',
        label: 'Ubuntu Desktop',
        delta: { stability: -4, security: -4 },
        explanation: 'Kurang tepat. Ubuntu memakai BIOS/UEFI standar PC, bukan sistem Chromebook dengan Chrome Web Store dan verified boot khusus Chrome OS.',
      },
      {
        osId: 'MACOS',
        label: 'MacOS X',
        delta: { stability: -5, security: -5 },
        explanation: 'Bukan. MacOS X khusus perangkat keras Apple dengan kernel XNU.',
      },
    ],
  },
];

export const MOBILE_OS_CHALLENGES: MobileOsChallenge[] = [
  {
    id: 'mob-1',
    platformFocus: 'iOS',
    scenarioPrompt:
      'Manakah karakteristik akurat dari sistem operasi seluler Apple iOS yang diluncurkan tahun 2007?',
    options: [
      {
        label: 'Bersifat tertutup, berbasis MacOS X untuk iPhone/iPad/iPod Touch, memakai prinsip direct manipulation, multitouch, aksesibilitas tinggi, dan Apple App Store',
        isCorrect: true,
        delta: { stability: 5, security: 5 },
        explanation:
          'Tepat! iOS lahir tahun 2007 berbasis MacOS X dengan interaksi sentuh multitouch/direct manipulation dan ekosistem App Store tertutup.',
      },
      {
        label: 'Dikembangkan oleh Android Inc. sebagai sistem operasi open-source berbasis Linux Gentoo untuk Chromebook dan kamera digital',
        isCorrect: false,
        delta: { stability: -6, security: -5 },
        explanation:
          'Keliru! Deskripsi tersebut mencampuradukkan asal-usul Android Inc. dan Chrome OS.',
      },
      {
        label: 'Menggunakan penamaan versi bertema makanan penutup seperti Cupcake hingga Marshmallow',
        isCorrect: false,
        delta: { stability: -5, security: -5 },
        explanation:
          'Bukan! Penamaan versi bertema makanan penutup adalah ciri khas sistem operasi Android.',
      },
    ],
  },
  {
    id: 'mob-2',
    platformFocus: 'Android',
    scenarioPrompt:
      'Bagaimana sejarah awal dan jangkauan perangkat ekosistem Android sebelum merajai pasar smartphone?',
    options: [
      {
        label: 'Dikembangkan Android Inc. (2003), diakuisisi Google (2005), berbasis Linux; awalnya ditujukan untuk kamera digital lalu meluas ke smartphone, tablet, smartwatch, TV, head unit mobil, dan peralatan rumah tangga',
        isCorrect: true,
        delta: { stability: 6, security: 4 },
        explanation:
          'Benar sekali! Android berbasis Linux dengan dukungan Google Play Store, Google Drive, dan rilis berjuluk makanan penutup (Cupcake–Marshmallow+).',
      },
      {
        label: 'Dirancang khusus hanya untuk laptop Chromebook dengan firmware tanpa BIOS tradisional',
        isCorrect: false,
        delta: { stability: -6, security: -5 },
        explanation:
          'Kurang tepat. Itu adalah ciri khas Chrome OS untuk Chromebook.',
      },
      {
        label: 'Bersifat tertutup sepenuhnya seperti iOS dan hanya berjalan pada perangkat keras buatan Apple',
        isCorrect: false,
        delta: { stability: -6, security: -5 },
        explanation:
          'Salah. Android berbasis Linux dan diadopsi oleh banyak produsen perangkat keras.',
      },
    ],
  },
  {
    id: 'mob-3',
    platformFocus: 'Android',
    scenarioPrompt:
      'Manakah deretan nama kode versi Android bertema makanan penutup (dessert) secara berurutan alfabetis yang benar?',
    options: [
      {
        label: 'Cupcake → Donut → Éclair → Froyo → Gingerbread → Honeycomb → Ice Cream Sandwich → Jelly Bean → KitKat → Lollipop → Marshmallow',
        isCorrect: true,
        delta: { stability: 5, security: 4 },
        explanation:
          'Tepat! Urutan C–D–E–F–G–H–I–J–K–L–M tersebut sesuai penamaan resmi versi Android klasik.',
      },
      {
        label: 'Windows 95 → Vista → Gingerbread → Debian → Knoppix → Marshmallow',
        isCorrect: false,
        delta: { stability: -5, security: -4 },
        explanation:
          'Keliru! Daftar itu mencampur versi Windows dan distro Linux dengan kode versi Android.',
      },
      {
        label: 'MacOS Klasik → XNU → Symbian → Bada → webOS → KitKat',
        isCorrect: false,
        delta: { stability: -5, security: -4 },
        explanation:
          'Salah. XNU adalah kernel MacOS X, sedangkan Symbian, Bada, dan webOS merupakan sistem operasi tersendiri.',
      },
    ],
  },
  {
    id: 'mob-4',
    platformFocus: 'OS Sejarah & Alternatif',
    scenarioPrompt:
      'Selain 7 OS utama (Windows, Unix, Linux, MacOS, Chrome OS, iOS, Android), terdapat OS klasik dan alternatif dalam sejarah komputasi & seluler. Manakah kelompok yang seluruhnya termasuk OS lain tersebut?',
    options: [
      {
        label: 'MS-DOS, IBM OS/360, IBM OS/2, Palm OS, BlackBerry OS, Symbian OS, Windows Phone, Firefox OS, MeeGo, webOS, dan Bada',
        isCorrect: true,
        delta: { stability: 5, security: 5 },
        explanation:
          'Sempurna! Semua nama tersebut merupakan ragam OS komputer dan seluler bersejarah maupun alternatif selain 7 OS utama.',
      },
      {
        label: 'CorelDraw, Photoshop, ZBrush, Audacity, StarUML, dan Doxygen',
        isCorrect: false,
        delta: { stability: -6, security: -5 },
        explanation:
          'Bukan! Itu adalah perangkat lunak aplikasi/CASE Tools dan pembuat aset gim, bukan sistem operasi.',
      },
      {
        label: 'GNOME, KDE, Xfce, Gentoo, dan Chrome Web Store',
        isCorrect: false,
        delta: { stability: -5, security: -5 },
        explanation:
          'Kurang tepat. GNOME/KDE/Xfce adalah lingkungan desktop (GUI) pada Linux, Gentoo adalah distro Linux, dan Chrome Web Store adalah toko aplikasi.',
      },
    ],
  },
];

export const GAME_ASSET_TOOL_CHALLENGES: GameAssetToolChallenge[] = [
  {
    id: 'asset-1',
    assetName: 'Ilustrasi Latar Vektor & Sprite Tekstur 2D Karakter',
    assetRole: 'Aset visual 2D (karakter, objek, latar, tekstur resolusi tajam)',
    correctCategory: 'VISUAL_2D',
    options: [
      {
        toolLabel: 'CorelDraw & Adobe Photoshop',
        isCorrect: true,
        delta: { stability: 5, security: 4 },
        explanation:
          'Tepat! CorelDraw unggul untuk gambar vektor/latar tajam, sedangkan Photoshop untuk tekstur, sprite, dan penyuntingan bitmap.',
      },
      {
        toolLabel: 'Audacity',
        isCorrect: false,
        delta: { stability: -5, security: -4 },
        explanation: 'Keliru. Audacity adalah perangkat lunak pengolah suara/audio, bukan pengolah grafis 2D.',
      },
      {
        toolLabel: 'Kernel Mode Driver',
        isCorrect: false,
        delta: { stability: -5, security: -4 },
        explanation: 'Salah. Kernel driver milik sistem operasi, bukan perkakas pembuatan aset visual studio gim.',
      },
    ],
  },
  {
    id: 'asset-2',
    assetName: 'Model Karakter 3D, Pahatan Detail & Gerakan Animasi',
    assetRole: 'Aset 3D (karakter, objek, gerakan/rigging, animasi)',
    correctCategory: 'MODEL_3D_ANIM',
    options: [
      {
        toolLabel: 'Maya, 3DS Max, Modo & ZBrush',
        isCorrect: true,
        delta: { stability: 5, security: 4 },
        explanation:
          'Benar! Maya, 3DS Max, Modo, dan ZBrush digunakan secara manual untuk pemodelan 3D, pahatan karakter, serta animasi gerakan.',
      },
      {
        toolLabel: 'MS-DOS & IBM OS/360',
        isCorrect: false,
        delta: { stability: -5, security: -4 },
        explanation: 'Keliru! MS-DOS dan IBM OS/360 adalah sistem operasi lawas, bukan alat pemodelan 3D.',
      },
      {
        toolLabel: 'Audacity & CorelDraw',
        isCorrect: false,
        delta: { stability: -4, security: -4 },
        explanation: 'Kurang tepat. Audacity khusus audio dan CorelDraw berfokus pada desain vektor 2D.',
      },
    ],
  },
  {
    id: 'asset-3',
    assetName: 'Efek Suara Langkah, Musik Latar & Dialog NPC',
    assetRole: 'Aset suara & audio gim bebas noise dan bertempo sinkron',
    correctCategory: 'AUDIO',
    options: [
      {
        toolLabel: 'Audacity',
        isCorrect: true,
        delta: { stability: 5, security: 4 },
        explanation:
          'Tepat! Audacity dipakai untuk merekam, memotong, membersihkan derau, dan mengekspor aset suara gim.',
      },
      {
        toolLabel: 'ZBrush',
        isCorrect: false,
        delta: { stability: -5, security: -4 },
        explanation: 'Salah. ZBrush digunakan untuk pemahatan (sculpting) objek dan karakter 3D.',
      },
      {
        toolLabel: 'Firefox OS',
        isCorrect: false,
        delta: { stability: -5, security: -4 },
        explanation: 'Keliru. Firefox OS adalah sistem operasi mobile, bukan editor audio.',
      },
    ],
  },
];

export const ASSET_GOVERNANCE_CASES: AssetGovernanceCase[] = [
  {
    id: 'gov-1',
    problemTitle: 'Krisis Aset Tumpang Tindih di Folder Bersama',
    situation:
      'Tim artis 2D (Photoshop/CorelDraw), artis 3D (Maya/ZBrush), dan penata suara (Audacity) menaruh seluruh file mentah karakter, objek, latar, tekstur, gerakan, animasi, suara, dan video dalam satu folder tanpa penamaan standar sehingga file baru sering menimpa file lama.',
    options: [
      {
        label: 'Pisahkan direktori berdasarkan jenis aset (karakter, objek, latar, tekstur, animasi, suara, video), terapkan konvensi penamaan + versi, serta pisahkan file mentah dan aset siap-engine agar tidak tumpang tindih',
        isCorrect: true,
        delta: { stability: 6, security: 6 },
        explanation:
          'Tepat! Tata kelola aset gim bertujuan mencegah tumpang tindih file, memudahkan pelacakan versi, dan menjaga pipeline lintas OS tetap rapi.',
      },
      {
        label: 'Biarkan semua aset bercampur dalam satu folder bernama Final_Fix agar tidak perlu membuat struktur folder',
        isCorrect: false,
        delta: { stability: -7, security: -7 },
        explanation:
          'Berbahaya! Tanpa klasifikasi dan penamaan baku, aset akan terus tumpang tindih dan rusak saat kompilasi.',
      },
      {
        label: 'Simpan aset karakter dan tekstur langsung di dalam folder Kernel Mode sistem operasi',
        isCorrect: false,
        delta: { stability: -7, security: -7 },
        explanation:
          'Salah total! Aset proyek aplikasi harus dikelola di repositori proyek User Mode, bukan di direktori Kernel OS.',
      },
    ],
  },
];

export const OS_BOSS_EVAL_CASES: OsBossScenario[] = [
  {
    id: 'boss-1',
    focusTag: 'Proteksi Kernel Mode vs User Mode',
    caseBrief:
      'Sebuah aplikasi kasir yang dibuat siswa mencoba menulis langsung sinyal port I/O tanpa meminta layanan sistem operasi, lalu membuat seluruh komputer hang.',
    question:
      'Mengapa sistem operasi modern melarang aplikasi User Mode mengakses perangkat keras secara langsung?',
    options: [
      {
        label: 'Karena akses penuh perangkat keras dan instruksi mesin khusus berada di Kernel Mode agar OS dapat mengelola seluruh sumber daya secara stabil, aman, dan bersih',
        isCorrect: true,
        delta: { stability: 5, security: 6 },
        explanation:
          'Benar! Isolasi User Mode melindungi Kernel Mode dari kerusakan atau konflik akses I/O langsung oleh aplikasi.',
      },
      {
        label: 'Karena perangkat keras hanya mengenali bahasa pemrograman CorelDraw dan Audacity',
        isCorrect: false,
        delta: { stability: -7, security: -7 },
        explanation:
          'Keliru! Perangkat keras dikelola oleh Kernel OS (sering ditulis dalam C & Assembly), bukan oleh aplikasi desain atau audio.',
      },
      {
        label: 'Karena aplikasi User Mode selalu berukuran di atas 5 juta baris kode sehingga tidak muat di memori',
        isCorrect: false,
        delta: { stability: -6, security: -6 },
        explanation:
          'Terbalik! Justru kernel sistem operasi modern seperti Windows dan Linux yang dapat mencapai 5 juta+ baris kode karena kompleksitas manajemen sumber dayanya.',
      },
    ],
  },
  {
    id: 'boss-2',
    focusTag: 'Arsitektur Unix, Linux & MacOS X',
    caseBrief:
      'Studio gim ingin menyiapkan server build otomatis yang stabil, mendukung multiuser, keamanan hak akses folder/grup yang ketat, serta bebas biaya lisensi distro.',
    question:
      'Pilihan serta alasan teknis manakah yang paling sesuai dengan modul ragam sistem operasi?',
    options: [
      {
        label: 'Distro Linux (seperti Ubuntu Server atau Debian) karena mewarisi konsep multiuser/izin akses ala Unix, memakai Kernel Monolitik C & Assembly, open source gratis, dan tangguh terhadap virus (tetap mengamankan layanan web/aplikasi)',
        isCorrect: true,
        delta: { stability: 5, security: 5 },
        explanation:
          'Sempurna! Linux menggabungkan kekuatan kernel monolitik, dukungan CLI/GUI, lisensi open-source gratis, dan keamanan tinggi.',
      },
      {
        label: 'MacOS Klasik karena memiliki Kernel Monolitik open-source gratis untuk semua PC rakitan IBM',
        isCorrect: false,
        delta: { stability: -6, security: -6 },
        explanation:
          'Tidak tepat. MacOS eksklusif perangkat Apple (tidak kompatibel IBM PC), dan MacOS Klasik tidak memiliki CLI serta hanya cooperative multitasking.',
      },
      {
        label: 'MS-DOS karena mendukung antarmuka grafis GNOME, KDE, dan pre-emptive multitasking multiuser',
        isCorrect: false,
        delta: { stability: -6, security: -6 },
        explanation:
          'Salah. MS-DOS berbasis teks dan bukan OS dengan desktop GNOME/KDE maupun arsitektur multiuser modern.',
      },
    ],
  },
  {
    id: 'boss-3',
    focusTag: 'Cloud OS (Chrome OS) & Mobile OS (iOS vs Android)',
    caseBrief:
      'Sebuah sekolah ingin membekali siswa dengan laptop yang booting sangat cepat tanpa BIOS tradisional, otomatis tersambung ke Google Workspace & Google Drive, serta aman lewat sandbox dan pemeriksaan integritas saat boot.',
    question:
      'Sistem operasi apakah yang memenuhi seluruh spesifikasi tersebut, dan bagaimana perbandingannya dengan OS mobile?',
    options: [
      {
        label: 'Chrome OS (berbasis Gentoo Linux & Chrome untuk Chromebook); sementara untuk mobile terdapat iOS (tertutup Apple, direct manipulation/multitouch, App Store) dan Android (Linux, Google Play Store, multi-perangkat hingga TV & mobil)',
        isCorrect: true,
        delta: { stability: 5, security: 6 },
        explanation:
          'Tepat sekali! Seluruh ciri Chromebook, sandbox, verified boot, serta perbedaan iOS dan Android tercakup akurat.',
      },
      {
        label: 'Windows Automotive karena berjalan di browser Chrome dengan kode nama versi KitKat dan Lollipop',
        isCorrect: false,
        delta: { stability: -6, security: -6 },
        explanation:
          'Keliru! KitKat dan Lollipop adalah kode versi Android, sedangkan Windows Automotive adalah varian Windows untuk kendaraan.',
      },
      {
        label: 'Symbian OS karena dikembangkan Google pada tahun 2009 khusus untuk Apple iPad',
        isCorrect: false,
        delta: { stability: -6, security: -6 },
        explanation:
          'Salah. iPad memakai ekosistem iOS/MacOS X dari Apple, sementara Chrome OS dirilis Google.',
      },
    ],
  },
  {
    id: 'boss-4',
    focusTag: 'Tata Kelola Aset Gim Lintas Pipeline',
    caseBrief:
      'Menjelang rilis gim multiplatform (Windows, Linux, Android, iOS), produser mendapati aset tekstur karakter dari Photoshop tertimpa versi lama, suara dari Audacity tanpa nama jelas, dan file 3D Maya/ZBrush bercampur dengan video.',
    question:
      'Langkah audit tata kelola aset manakah yang harus ditetapkan sebagai standar permanen studio?',
    options: [
      {
        label: 'Kelompokkan seluruh aset (karakter, objek, latar, suara, gerakan, animasi, tekstur, video) dalam struktur folder & penamaan berversi agar tidak tumpang tindih serta pisahkan file kerja manual (CorelDraw/Photoshop/Maya/3DS Max/Modo/ZBrush/Audacity) dari aset ekspor',
        isCorrect: true,
        delta: { stability: 6, security: 5 },
        explanation:
          'Brilian! Pengelolaan aset terstruktur mencegah tumpang tindih dan menjaga build lintas OS tetap bersih dan terverifikasi.',
      },
      {
        label: 'Ubah seluruh file audio Audacity dan video menjadi instruksi Kernel Mode agar lebih cepat dimuat',
        isCorrect: false,
        delta: { stability: -7, security: -7 },
        explanation:
          'Salah! Aset multimedia gim adalah data aplikasi di User Mode, bukan kode Kernel Mode.',
      },
      {
        label: 'Hapus seluruh aset suara dan animasi karena gim tidak memerlukan pengelolaan aset lintas tipe',
        isCorrect: false,
        delta: { stability: -6, security: -6 },
        explanation:
          'Keliru! Gim membutuhkan beragam aset (karakter, objek, latar, suara, gerakan, animasi, tekstur, video) yang dikelola rapi.',
      },
    ],
  },
];
