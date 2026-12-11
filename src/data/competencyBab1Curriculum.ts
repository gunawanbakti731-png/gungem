import { StageMeta } from '../types/game';

export const COMP_BAB1_HERO_IMAGE = '/src/assets/images/competency_bab1_hero_1796958001805.jpg';
export const COMP_BAB1_MATERI_IMAGE = '/src/assets/images/materi_kompetensi_bab1_1796958004657.jpg';

export interface CompetencyBab1Meters {
  competencyMeter: number;
  accuracyHp: number;
}

export interface CompBab1Option {
  label: string;
  isCorrect: boolean;
  delta: CompetencyBab1Meters;
  explanation: string;
}

export interface CompBab1Challenge {
  id: string;
  topicTag: string;
  scenario: string;
  question: string;
  options: CompBab1Option[];
}

export interface CompBab1BossChallenge {
  id: string;
  examNumber: number;
  topicTag: string;
  scenario: string;
  question: string;
  options: CompBab1Option[];
}

export const COMP_BAB1_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Kompas Passion & Visi',
    location: 'Zona Jati Diri, Visi Realistis & Personal Branding Karier PLG',
    summary:
      'Bedakan dorongan Passion dengan rancangan Vision jangka pendek/panjang yang realistis, kenali tanda menemukan passion, serta bangun strategi Personal Branding.',
    xpReward: 160,
    badgeTitle: 'Navigator Passion & Visi',
    badgeSubtitle: 'Selaras memadukan Passion, Vision realistis, dan strategi Personal Branding',
    studyVisual: {
      imageUrl: COMP_BAB1_MATERI_IMAGE,
      alt: 'Peta konsep Passion, Vision, Tren Teknologi, dan Profesi Industri PLG Bab 1',
      caption:
        'Passion adalah energi dan kebahagiaan dalam berkarya, Vision adalah peta realistis untuk mewujudkannya, dan Personal Branding adalah citra profesional di industri.',
    },
    diagramKey: 'COMP1_PASSION_VISION',
    studyNotes: [
      {
        heading: 'Passion vs Vision (Visi) dalam Berkarier',
        points: [
          'Passion adalah semangat atau dorongan kuat dari dalam diri yang membuat seseorang merasa bahagia, bersemangat, senang membicarakannya, serta selaras dengan kekuatan diri dan cita-cita.',
          'Vision (Visi) adalah gambaran tujuan atau cara mencapai dan mewujudkan impian dalam jangka pendek maupun jangka panjang yang dapat divisualisasikan secara jelas dan bersifat realistis.',
        ],
      },
      {
        heading: 'Personal Branding di Dunia Kerja PLG',
        points: [
          'Personal Branding adalah strategi membangun citra diri profesional—mulai dari portofolio proyek kode/gim, konsistensi karya, sikap kerja, hingga keunikan keahlian—agar dipercaya industri.',
        ],
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Radar IoT, Big Data 5V & Industri 4.0',
    location: 'Menara Ekosistem Teknologi Masa Kini & Mendatang',
    summary:
      'Petakan 5 komponen ekosistem IoT (termasuk Cloud penyimpan data), 5 ciri Big Data (5V), tren AI/Metaverse/VR, serta inti Revolusi Industri 4.0.',
    xpReward: 180,
    badgeTitle: 'Analis Ekosistem 4.0',
    badgeSubtitle: 'Menguasai arsitektur IoT Cloud, Big Data 5V, dan Revolusi Industri 4.0',
    studyVisual: {
      imageUrl: COMP_BAB1_MATERI_IMAGE,
      alt: 'Ilustrasi arsitektur IoT, Big Data 5V, dan Revolusi Industri 4.0',
      caption:
        'Revolusi Industri 4.0 memadukan teknologi siber dan otomatisasi, ditopang sensor IoT, penyimpanan Cloud, analitik Big Data 5V, AI, VR, dan Metaverse.',
    },
    diagramKey: 'COMP1_IOT_BIGDATA_IND4',
    studyNotes: [
      {
        heading: 'Komponen IoT & Tren Teknologi Modern',
        points: [
          'Lima komponen penting IoT: Sensor (pengumpul data fisik), Microcontroller (pengendali perangkat), Internet (jalur konektivitas), Cloud (penyimpanan & pengelolaan data berbasis awan), serta Artificial Intelligence (pengolah cerdas).',
          'Tren teknologi masa kini dan mendatang meliputi Artificial Intelligence (AI), Metaverse, Virtual Reality (VR), IoT, Big Data, dan Cloud Computing.',
        ],
      },
      {
        heading: 'Big Data 5V & Revolusi Industri 4.0',
        points: [
          'Ciri Big Data 5V: Volume (kapasitas data sangat besar), Velocity (kecepatan aliran & pemrosesan data), Variety (ragam jenis/format data), Veracity (keakuratan/kevalidan data), dan Value (nilai guna/manfaat keputusan).',
          'Revolusi Industri 4.0 ditandai oleh penggabungan teknologi siber (cyber) dan teknologi otomatisasi di berbagai sektor produksi maupun layanan.',
        ],
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Studio Genre & Dampak Positif Gim',
    location: 'Paviliun Klasifikasi Gim & Nilai Edukatif Bermain',
    summary:
      'Klasifikasikan lima genre utama gim (Action, Strategy, Simulation, Adventure, RPG) serta buktikan lima dampak positif gim bagi perkembangan kognitif dan sosial.',
    xpReward: 180,
    badgeTitle: 'Kurator Studio Gim',
    badgeSubtitle: 'Tepat memilah genre gim dan menanamkan 5 dampak positif gim',
    studyVisual: {
      imageUrl: COMP_BAB1_MATERI_IMAGE,
      alt: 'Infografis lima genre utama gim dan dampak positif bermain gim secara seimbang',
      caption:
        'Dari Action hingga RPG, gim yang dirancang dan dimainkan secara bijak mengasah otak, sportivitas, wawasan, pemecahan masalah, dan kreativitas.',
    },
    diagramKey: 'COMP1_GENRE_IMPACT',
    studyNotes: [
      {
        heading: 'Lima Genre Utama dalam Industri Gim',
        points: [
          'Action (menuntut refleks & koordinasi cepat), Strategy (perencanaan taktik & pengelolaan sumber daya), Simulation (meniru proses dunia nyata), Adventure (eksplorasi cerita & teka-teki), serta RPG / Role-Playing Game (pengembangan karakter & alur peran).',
        ],
      },
      {
        heading: 'Lima Dampak Positif Gim',
        points: [
          '1. Memicu aktivitas asah otak · 2. Melatih sportivitas · 3. Menambah pengetahuan baru · 4. Melatih kemampuan menyelesaikan masalah (problem solving) · 5. Meningkatkan kreativitas.',
        ],
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Balai Hak Cipta, Profesi & Malware',
    location: 'Zona Perlindungan Karya, Peta Profesi PLG & Keamanan Lunak',
    summary:
      'Pahami mekanisme otomatis Hak Cipta setelah karya terwujud & dipublikasikan, kenali profesi inti PLG (System Analyst hingga Front End Developer), dan waspadai Malware.',
    xpReward: 190,
    badgeTitle: 'Penjaga HAKI & Profesi PLG',
    badgeSubtitle: 'Memahami prinsip deklaratif Hak Cipta, peran profesi PLG, dan proteksi Malware',
    studyVisual: {
      imageUrl: COMP_BAB1_MATERI_IMAGE,
      alt: 'Diagram alur Hak Cipta otomatis, profesi bidang PLG, dan identifikasi Malware',
      caption:
        'Hak Cipta lahir otomatis begitu karya terwujud nyata dan dipublikasikan; tim PLG memadukan System Analyst, Game Artist, Data Analyst, Front End Developer, dan peran manajerial sambil menjaga sistem dari Malware.',
    },
    diagramKey: 'COMP1_HAKI_PROF_MALWARE',
    studyNotes: [
      {
        heading: 'Hak Cipta & Prinsip Otomatis',
        points: [
          'Hak Cipta adalah hak eksklusif pencipta yang timbul secara otomatis berdasarkan prinsip deklaratif setelah suatu ciptaan diwujudkan dalam bentuk nyata dan dipublikasikan.',
        ],
      },
      {
        heading: 'Profesi Bidang PLG & Ancaman Malware',
        points: [
          'Profesi kunci bidang PLG antara lain System Analyst, Game Artist, Data Analyst, Front End Developer, serta peran kepemimpinan/manajerial proyek.',
          'Malware adalah perangkat lunak yang dikenal bersifat merusak sistem, mengganggu operasi, atau mencuri data pengguna.',
        ],
      },
    ],
  },
  {
    id: 5,
    code: 'Pos 5',
    title: 'Sidang Agung Uji Kompetensi Bab 1',
    location: 'Evaluasi Akhir (10 Soal Uji Kompetensi Bab 1 Kelas X)',
    summary:
      'Tuntaskan 10 soal Uji Kompetensi Bab 1 mencakup Passion, Vision, Personal Branding, IoT Cloud, Big Data 5V, Industri 4.0, Genre & Dampak Gim, Hak Cipta, Profesi PLG, dan Malware.',
    xpReward: 290,
    badgeTitle: 'Juara Kompetensi Bab 1 PLG',
    badgeSubtitle: 'Lulus paripurna seluruh 10 tantangan Uji Kompetensi Bab 1 PPLG Kelas X',
    studyVisual: {
      imageUrl: COMP_BAB1_MATERI_IMAGE,
      alt: 'Peta rangkuman 10 pilar Uji Kompetensi Bab 1 Perkembangan Dunia Kerja PLG',
      caption:
        'Sepuluh tantangan Uji Kompetensi Bab 1 menguji kesiapanmu memahami jati diri karier, tren teknologi, ekosistem gim, regulasi HAKI, dan keamanan perangkat lunak.',
    },
    diagramKey: 'COMP1_BOSS_SYNTHESIS',
    studyNotes: [
      {
        heading: 'Ringkasan 10 Pilar Uji Kompetensi Bab 1',
        points: [
          '1. Passion (kebahagiaan & dorongan batin) vs Vision (tujuan realistis tervisualisasi jangka pendek/panjang) · 2. Personal Branding (strategi citra diri profesional).',
          '3. Komponen IoT Cloud (penyimpanan & pengelolaan data) · 4. Tren AI, Metaverse, VR, IoT, Big Data, Cloud · 5. Big Data 5V · 6. Industri 4.0 (siber + otomatisasi).',
          '7. 5 Genre Gim & 5 Dampak Positif Gim · 8. Hak Cipta otomatis saat terwujud & dipublikasikan · 9. Profesi PLG (System Analyst, Game Artist, Data Analyst, Front End Developer, manajerial) · 10. Malware sebagai software perusak.',
        ],
      },
    ],
  },
];

export const COMP_BAB1_STAGE1_CHALLENGES: CompBab1Challenge[] = [
  {
    id: 'c1-s1-1',
    topicTag: 'Passion vs Vision',
    scenario:
      'Raka merasa sangat bersemangat setiap kali merancang mekanik gim edukasi, tidak pernah bosan membahasnya bersama teman, dan merasa keahlian logikanya hidup saat mengembangkannya.',
    question:
      'Dorongan batin yang membuat Raka merasa bahagia, bersemangat, senang membicarakannya, dan selaras dengan kekuatan diri serta impiannya disebut...',
    options: [
      {
        label: 'Passion (gairah dan semangat berkarya dari dalam diri)',
        isCorrect: true,
        delta: { competencyMeter: 8, accuracyHp: 5 },
        explanation:
          'Tepat! Passion adalah semangat atau dorongan yang membuat seseorang merasa bahagia, bersemangat, senang membicarakannya, serta cocok dengan kekuatan diri dan cita-citanya.',
      },
      {
        label: 'Personal Branding (citra promosi di media sosial)',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Personal Branding adalah strategi membangun citra diri ke pihak luar/industri, bukan dorongan bahagia dari dalam diri.',
      },
      {
        label: 'Hardware Specification (kebutuhan perangkat keras)',
        isCorrect: false,
        delta: { competencyMeter: -6, accuracyHp: -10 },
        explanation:
          'Salah. Spesifikasi perangkat keras berkaitan dengan komponen fisik komputer, bukan psikologi karier dan semangat diri.',
      },
    ],
  },
  {
    id: 'c1-s1-2',
    topicTag: 'Visi Jangka Pendek & Panjang',
    scenario:
      'Setelah mengetahui minatnya, Nisa menyusun rencana realistis: 1 tahun menguasai dasar C++ dan antarmuka UI, lalu dalam 3 tahun merilis portofolio aplikasi lokal bersama tim kecilnya.',
    question:
      'Gambaran tujuan dan cara mewujudkan impian dalam jangka pendek maupun panjang yang dapat divisualisasikan serta bersifat realistis merupakan pengertian dari...',
    options: [
      {
        label: 'Vision (Visi)',
        isCorrect: true,
        delta: { competencyMeter: 8, accuracyHp: 5 },
        explanation:
          'Benar! Vision adalah gambaran tujuan atau cara mencapai dan mewujudkan impian dalam jangka pendek maupun jangka panjang yang bisa divisualisasikan secara realistis.',
      },
      {
        label: 'Malware',
        isCorrect: false,
        delta: { competencyMeter: -6, accuracyHp: -12 },
        explanation:
          'Keliru. Malware adalah perangkat lunak berbahaya yang bersifat merusak, sama sekali tidak berhubungan dengan rencana karier.',
      },
      {
        label: 'Passion tanpa rencana tindakan',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -8 },
        explanation:
          'Belum tepat. Passion adalah energi/semangat dasarnya, sedangkan peta tujuan realistis yang divisualisasikan jangka pendek-panjang disebut Vision.',
      },
    ],
  },
  {
    id: 'c1-s1-3',
    topicTag: 'Strategi Citra Diri',
    scenario:
      'Sebelum melamar magang sebagai Front End Developer, Bagas merapikan repositori kode, menulis studi kasus desain UI yang jujur, dan menampilkan karya terbaiknya secara konsisten.',
    question:
      'Strategi Bagas dalam membangun citra diri profesional agar keahliannya dikenal dan dipercaya di dunia kerja industri disebut...',
    options: [
      {
        label: 'Personal Branding',
        isCorrect: true,
        delta: { competencyMeter: 9, accuracyHp: 5 },
        explanation:
          'Sempurna! Personal Branding adalah strategi membangun citra diri di dunia kerja/industri melalui karya, kompetensi, dan rekam jejak profesional.',
      },
      {
        label: 'Revolusi Industri 4.0',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Industri 4.0 adalah transformasi teknologi siber dan otomatisasi, bukan strategi membangun citra diri individu.',
      },
      {
        label: 'Big Data Veracity',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Tidak tepat. Veracity merupakan salah satu karakteristik 5V pada Big Data terkait kevalidan data.',
      },
    ],
  },
];

export const COMP_BAB1_STAGE2_CHALLENGES: CompBab1Challenge[] = [
  {
    id: 'c1-s2-1',
    topicTag: 'Komponen IoT',
    scenario:
      'Sebuah kebun pintar memakai sensor kelembapan tanah, mikrokontroler, koneksi internet, dan modul kecerdasan buatan. Seluruh data pembacaan sensor dari ribuan titik perlu disimpan dan dikelola terpusat secara daring.',
    question:
      'Komponen IoT manakah yang berperan menangani penyimpanan dan pengelolaan data berbasis awan tersebut?',
    options: [
      {
        label: 'Cloud',
        isCorrect: true,
        delta: { competencyMeter: 8, accuracyHp: 5 },
        explanation:
          'Tepat! Dalam arsitektur IoT (Internet, Cloud, Sensor, Microcontroller, AI), Cloud bertugas menyimpan, mengelola, dan memproses data secara terpusat berbasis awan.',
      },
      {
        label: 'Sensor suhu fisik',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Sensor bertugas mendeteksi besaran fisik lingkungan, bukan menyimpan dan mengelola data skala awan.',
      },
      {
        label: 'Microcontroller lokal saja',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Salah. Microcontroller mengendalikan perangkat keras di titik ujung dengan memori terbatas, bukan pusat penyimpanan data awan.',
      },
    ],
  },
  {
    id: 'c1-s2-2',
    topicTag: 'Ciri Big Data 5V',
    scenario:
      'Tim Data Analyst memeriksa kelima ciri Big Data sebelum membangun dasbor analitik nasional: ukuran data raksasa, kecepatan aliran data real-time, keragaman format teks/video, keakuratan sumber, dan manfaat bisnisnya.',
    question:
      'Kombinasi manakah yang merupakan 5 ciri utama Big Data (5V) secara lengkap dan akurat?',
    options: [
      {
        label: 'Volume, Velocity, Variety, Veracity, Value',
        isCorrect: true,
        delta: { competencyMeter: 9, accuracyHp: 6 },
        explanation:
          'Benar! 5V Big Data terdiri atas Volume (jumlah besar), Velocity (kecepatan), Variety (ragam format), Veracity (kevalidan), dan Value (nilai manfaat).',
      },
      {
        label: 'Vision, Virtual, Video, Vector, Variable',
        isCorrect: false,
        delta: { competencyMeter: -6, accuracyHp: -12 },
        explanation:
          'Keliru. Istilah Vision, Vector, atau Variable bukan bagian dari standar karakteristik 5V Big Data.',
      },
      {
        label: 'Volume, Voltage, Version, Vendor, Virus',
        isCorrect: false,
        delta: { competencyMeter: -6, accuracyHp: -12 },
        explanation:
          'Salah besar. Voltage atau Virus tidak termasuk karakteristik Big Data 5V.',
      },
    ],
  },
  {
    id: 'c1-s2-3',
    topicTag: 'Revolusi Industri 4.0 & Tren Teknologi',
    scenario:
      'Sebuah pabrik otomotif modern menghubungkan robot perakitan otomatis ke sistem komputasi cerdas, analitik Big Data, dan simulasi Virtual Reality/Metaverse untuk pemantauan jarak jauh.',
    question:
      'Penggabungan teknologi siber dan teknologi otomatisasi dalam lini produksi tersebut merupakan ciri utama dari...',
    options: [
      {
        label: 'Revolusi Industri 4.0',
        isCorrect: true,
        delta: { competencyMeter: 8, accuracyHp: 5 },
        explanation:
          'Akurat! Revolusi Industri 4.0 didefinisikan oleh penggabungan teknologi siber (cyber) dan teknologi otomatisasi (automation) beserta tren AI, IoT, Big Data, Cloud, VR, dan Metaverse.',
      },
      {
        label: 'Revolusi Industri 1.0 (mesin uap mekanis)',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Salah. Industri 1.0 bertumpu pada mekanisasi tenaga uap dan air, belum mengenal sistem siber dan jaringan komputasi.',
      },
      {
        label: 'Pemrosesan dokumen manual luring',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Tidak tepat. Pengolahan manual luring justru berlawanan dengan integrasi siber-otomatisasi Industri 4.0.',
      },
    ],
  },
];

export const COMP_BAB1_STAGE3_CHALLENGES: CompBab1Challenge[] = [
  {
    id: 'c1-s3-1',
    topicTag: 'Genre Gim',
    scenario:
      'Sebuah tim siswa PPLG ingin merancang gim di mana pemain memerankan tokoh utama, menaikkan level pengalaman, memilih dialog bercabang, dan mengatur perlengkapan misi.',
    question:
      'Berdasarkan daftar genre utama gim (Action, Strategy, Simulation, Adventure, RPG), proyek tersebut paling dominan termasuk genre...',
    options: [
      {
        label: 'RPG (Role-Playing Game)',
        isCorrect: true,
        delta: { competencyMeter: 8, accuracyHp: 5 },
        explanation:
          'Tepat! RPG berfokus pada peran tokoh, perkembangan statistik/level karakter, perlengkapan, dan pengambilan keputusan cerita.',
      },
      {
        label: 'Malware Utility',
        isCorrect: false,
        delta: { competencyMeter: -6, accuracyHp: -12 },
        explanation:
          'Keliru. Malware bukanlah genre gim melainkan perangkat lunak berbahaya yang merusak.',
      },
      {
        label: 'Cloud Microcontroller',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Salah. Cloud dan Microcontroller adalah komponen ekosistem IoT, bukan kategori genre gim.',
      },
    ],
  },
  {
    id: 'c1-s3-2',
    topicTag: 'Genre Simulation & Strategy',
    scenario:
      'Studio lokal merilis gim manajemen kota yang menirukan sistem lalu lintas, anggaran pajak, dan tata ruang kota secara realistis agar pemain berlatih berpikir terstruktur.',
    question:
      'Dua genre yang paling menggambarkan mekanika menirukan proses nyata sekaligus perencanaan sumber daya terstruktur adalah...',
    options: [
      {
        label: 'Simulation dan Strategy',
        isCorrect: true,
        delta: { competencyMeter: 8, accuracyHp: 5 },
        explanation:
          'Benar! Simulation menirukan proses nyata, sementara Strategy menuntut perencanaan taktik dan pengelolaan sumber daya.',
      },
      {
        label: 'Action dan Malware',
        isCorrect: false,
        delta: { competencyMeter: -6, accuracyHp: -10 },
        explanation:
          'Tidak tepat. Malware bukan genre gim, dan mekanika tata kota tidak bertumpu pada refleks tembak-menembak cepat.',
      },
      {
        label: 'Big Data dan HAKI',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Big Data dan HAKI merupakan topik teknologi dan hukum, bukan genre gim.',
      },
    ],
  },
  {
    id: 'c1-s3-3',
    topicTag: 'Dampak Positif Gim',
    scenario:
      'Orang tua dan guru mendiskusikan manfaat bermain gim edukatif serta gim kompetitif secara terukur waktu bagi siswa kelas X PPLG.',
    question:
      'Manakah paket manfaat yang seluruhnya merupakan dampak positif bermain gim menurut modul Bab 1?',
    options: [
      {
        label: 'Asah otak, sportivitas, pengetahuan baru, pemecahan masalah, dan kreativitas',
        isCorrect: true,
        delta: { competencyMeter: 9, accuracyHp: 6 },
        explanation:
          'Sempurna! Kelima dampak positif gim adalah memicu aktivitas asah otak, melatih sportivitas, menambah pengetahuan baru, melatih kemampuan menyelesaikan masalah, dan meningkatkan kreativitas.',
      },
      {
        label: 'Kecanduan tanpa henti, meniru kekerasan, dan mengabaikan istirahat',
        isCorrect: false,
        delta: { competencyMeter: -7, accuracyHp: -12 },
        explanation:
          'Salah! Kecanduan dan mengabaikan istirahat justru dampak negatif bermain gim berlebihan.',
      },
      {
        label: 'Menghapus kebutuhan belajar pemrograman dan menurunkan interaksi sosial',
        isCorrect: false,
        delta: { competencyMeter: -6, accuracyHp: -10 },
        explanation:
          'Keliru. Gim edukatif justru melengkapi pembelajaran dan melatih sportivitas dalam kerja tim.',
      },
    ],
  },
];

export const COMP_BAB1_STAGE4_CHALLENGES: CompBab1Challenge[] = [
  {
    id: 'c1-s4-1',
    topicTag: 'Hak Cipta Otomatis',
    scenario:
      'Sinta selesai menulis kode program serta ilustrasi gim orisinalnya, lalu mengunggah dan mempublikasikan rilis perdananya secara resmi sebagai karya nyata.',
    question:
      'Kapan Hak Cipta atas karya perangkat lunak dan gim milik Sinta timbul menurut prinsip hukum Hak Cipta?',
    options: [
      {
        label: 'Timbul secara otomatis setelah karya terwujud dalam bentuk nyata dan dipublikasikan',
        isCorrect: true,
        delta: { competencyMeter: 9, accuracyHp: 6 },
        explanation:
          'Tepat sekali! Hak Cipta menganut prinsip deklaratif: hak eksklusif pencipta timbul secara otomatis begitu karya diwujudkan nyata dan dipublikasikan.',
      },
      {
        label: 'Hanya setelah karya terjual lebih dari 10.000 salinan komersial',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Salah. Hak Cipta tidak bergantung pada jumlah penjualan komersial karya.',
      },
      {
        label: 'Baru timbul 5 tahun setelah pencipta pensiun dari industri',
        isCorrect: false,
        delta: { competencyMeter: -6, accuracyHp: -12 },
        explanation:
          'Keliru. Hak Cipta berlaku otomatis sejak karya berwujud nyata dan dipublikasikan.',
      },
    ],
  },
  {
    id: 'c1-s4-2',
    topicTag: 'Profesi di Bidang PLG',
    scenario:
      'Sebuah proyek gim edukasi membutuhkan profesional untuk menganalisis alur sistem, merancang visual karakter, mengolah metrik pemain, membangun tampilan antarmuka web, dan memimpin tim.',
    question:
      'Manakah daftar profesi yang seluruhnya merupakan bagian sah dari ekosistem profesi bidang PLG?',
    options: [
      {
        label: 'System Analyst, Game Artist, Data Analyst, Front End Developer, & peran manajerial',
        isCorrect: true,
        delta: { competencyMeter: 8, accuracyHp: 5 },
        explanation:
          'Benar! System Analyst, Game Artist, Data Analyst, Front End Developer, serta peran kepemimpinan/manajerial proyek adalah profesi penting di bidang PLG.',
      },
      {
        label: 'Peretas Malware, Pembajak Lisensi, dan Plagiator Aset',
        isCorrect: false,
        delta: { competencyMeter: -7, accuracyHp: -12 },
        explanation:
          'Salah besar! Aktivitas merusak dan membajak justru melanggar hukum dan merugikan industri PLG.',
      },
      {
        label: 'Operator Mesin Uap dan Juru Ketik Manual Non-Digital',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Tidak tepat. Peran tersebut bukan profesi pengembangan perangkat lunak dan gim modern.',
      },
    ],
  },
  {
    id: 'c1-s4-3',
    topicTag: 'Keamanan Perangkat Lunak (Malware)',
    scenario:
      'Komputer laboratorium tiba-tiba mengenkripsi dokumen proyek siswa, memperlambat sistem secara ekstrem, dan menyebarkan skrip perusak melalui berkas eksekusi tak dikenal.',
    question:
      'Jenis perangkat lunak apakah yang dikenal bersifat merusak sistem komputer seperti kasus di atas?',
    options: [
      {
        label: 'Malware (Malicious Software)',
        isCorrect: true,
        delta: { competencyMeter: 8, accuracyHp: 5 },
        explanation:
          'Akurat! Malware adalah perangkat lunak yang dirancang untuk merusak, menyusupi, atau melumpuhkan sistem komputer.',
      },
      {
        label: 'Front End Framework',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Kurang tepat. Front End Framework adalah alat bantu membangun antarmuka aplikasi web, bukan software perusak.',
      },
      {
        label: 'Personal Branding Toolkit',
        isCorrect: false,
        delta: { competencyMeter: -5, accuracyHp: -10 },
        explanation:
          'Salah. Personal Branding adalah strategi membangun citra diri karier, bukan perangkat lunak perusak.',
      },
    ],
  },
];

export const COMP_BAB1_BOSS_CHALLENGES: CompBab1BossChallenge[] = [
  {
    id: 'c1-boss-1',
    examNumber: 1,
    topicTag: 'Soal 1 · Passion',
    scenario:
      'Saat mengikuti kelas PPLG, Dito selalu merasa senang, bersemangat membahas logika pemrograman berjam-jam, dan merasa tugas merancang aplikasi selaras dengan kekuatan dirinya.',
    question:
      'Ciri perasaan bahagia, bersemangat, senang membicarakan bidang tertentu, dan keselarasan dengan kekuatan diri serta cita-cita tersebut menunjukkan adanya...',
    options: [
      {
        label: 'Passion',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Benar! Passion adalah dorongan semangat yang menghadirkan rasa bahagia, antusiasme membicarakan bidangnya, serta selaras dengan kekuatan diri dan impian.',
      },
      {
        label: 'Malware',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Malware adalah perangkat lunak bersifat merusak, bukan dorongan karier.',
      },
      {
        label: 'Veracity',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Veracity adalah aspek keakuratan data dalam Big Data 5V.',
      },
    ],
  },
  {
    id: 'c1-boss-2',
    examNumber: 2,
    topicTag: 'Soal 2 · Vision (Visi)',
    scenario:
      'Agar cita-cita menjadi Game Artist tidak sekadar angan-angan, Maya memvisualisasikan target belajar 6 bulan (menguasai pixel art) dan target 3 tahun (bekerja di studio gim indie) secara terukur.',
    question:
      'Gambaran tujuan dan cara mewujudkan impian dalam jangka pendek maupun jangka panjang yang dapat divisualisasikan dan bersifat realistis adalah definisi dari...',
    options: [
      {
        label: 'Vision (Visi)',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Tepat! Vision adalah gambaran tujuan jangka pendek maupun panjang yang realistis dan dapat divisualisasikan untuk mewujudkan impian.',
      },
      {
        label: 'Personal Branding',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Kurang tepat. Personal Branding lebih merujuk pada strategi membangun citra diri profesional di mata publik/industri.',
      },
      {
        label: 'Genre Simulation',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Simulation adalah salah satu kategori genre gim.',
      },
    ],
  },
  {
    id: 'c1-boss-3',
    examNumber: 3,
    topicTag: 'Soal 3 · Personal Branding',
    scenario:
      'Di era persaingan industri kreatif digital, lulusan SMK PPLG membangun portofolio daring, membagikan tulisan teknis yang rapi, dan menjaga etika profesional di komunitas.',
    question:
      'Upaya strategis membentuk citra diri dan reputasi profesional di dunia kerja disebut...',
    options: [
      {
        label: 'Personal Branding',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Benar! Personal Branding adalah strategi membangun citra diri yang kuat dan kredibel di dunia kerja/industri.',
      },
      {
        label: 'Hak Cipta Otomatis',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Kurang tepat. Hak Cipta melindungi karya secara hukum, bukan strategi membangun citra diri.',
      },
      {
        label: 'Velocity Big Data',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Velocity adalah kecepatan aliran dan pemrosesan data pada Big Data.',
      },
    ],
  },
  {
    id: 'c1-boss-4',
    examNumber: 4,
    topicTag: 'Soal 4 · Komponen IoT Cloud',
    scenario:
      'Arsitektur IoT memadukan Sensor, Microcontroller, Internet, Artificial Intelligence, serta satu komponen khusus untuk menampung dan mengelola jutaan catatan sensor secara daring.',
    question:
      'Manakah komponen IoT yang bertugas melakukan penyimpanan dan pengelolaan data berbasis awan?',
    options: [
      {
        label: 'Cloud',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Tepat! Cloud menyimpan dan mengelola data IoT secara terpusat agar dapat diakses serta dianalisis kapan saja.',
      },
      {
        label: 'Sensor gerak',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Sensor hanya menangkap sinyal/kondisi fisik dari lingkungan.',
      },
      {
        label: 'RPG Engine',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. RPG adalah genre gim, bukan komponen infrastruktur IoT.',
      },
    ],
  },
  {
    id: 'c1-boss-5',
    examNumber: 5,
    topicTag: 'Soal 5 · Tren Teknologi',
    scenario:
      'Dalam peta jalan teknologi masa kini dan mendatang, pengembang perangkat lunak banyak mengeksplorasi kecerdasan buatan, ruang virtual imersif, dan infrastruktur komputasi berskala masif.',
    question:
      'Kelompok teknologi berikut ini yang seluruhnya merupakan tren teknologi masa kini dan mendatang di bidang PLG adalah...',
    options: [
      {
        label: 'Artificial Intelligence, Metaverse, Virtual Reality, IoT, Big Data, dan Cloud Computing',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Benar! AI, Metaverse, VR, IoT, Big Data, dan Cloud Computing merupakan pilar utama tren teknologi masa kini dan mendatang.',
      },
      {
        label: 'Mesin ketik mekanik, disket 1,44 MB, dan telegram kertas',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Perangkat tersebut adalah teknologi usang masa lampau.',
      },
      {
        label: 'Malware, Ransomware, dan Spyware',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Keliru. Itu adalah jenis ancaman perangkat lunak perusak, bukan tren inovasi positif.',
      },
    ],
  },
  {
    id: 'c1-boss-6',
    examNumber: 6,
    topicTag: 'Soal 6 · Big Data 5V',
    scenario:
      'Perusahaan gim daring memproses miliaran log pertandingan tiap hari dalam format teks, audio, dan telemetri sehingga butuh validasi kebenaran sebelum diubah menjadi wawasan bisnis.',
    question:
      'Lima karakteristik utama Big Data yang dikenal dengan istilah 5V adalah...',
    options: [
      {
        label: 'Volume, Velocity, Variety, Veracity, Value',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Sempurna! Volume (ukuran), Velocity (kecepatan), Variety (ragam), Veracity (keakuratan), dan Value (nilai manfaat) membentuk 5V Big Data.',
      },
      {
        label: 'Vision, Velocity, Value, Virtual, Void',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Tidak tepat. Vision, Virtual, dan Void bukan bagian dari 5V Big Data.',
      },
      {
        label: 'Volume, Variety, Vendor, Viral, Valid',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Vendor dan Viral tidak termasuk 5V Big Data.',
      },
    ],
  },
  {
    id: 'c1-boss-7',
    examNumber: 7,
    topicTag: 'Soal 7 · Revolusi Industri 4.0',
    scenario:
      'Era transformasi industri modern menghubungkan jaringan komputasi digital dengan mesin-mesin yang bekerja mandiri secara presisi tinggi.',
    question:
      'Penggabungan antara teknologi siber dan teknologi otomatisasi merupakan ciri khas dari era...',
    options: [
      {
        label: 'Revolusi Industri 4.0',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Tepat! Revolusi Industri 4.0 memadukan teknologi siber dan teknologi otomatisasi dalam sistem produksi dan layanan.',
      },
      {
        label: 'Revolusi Industri 2.0 (lini produksi listrik awal)',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Industri 2.0 menekankan elektrifikasi dan ban berjalan awal tanpa teknologi siber.',
      },
      {
        label: 'Era pra-komputasi analog',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Teknologi siber dan otomatisasi digital adalah penanda Industri 4.0.',
      },
    ],
  },
  {
    id: 'c1-boss-8',
    examNumber: 8,
    topicTag: 'Soal 8 · Genre & Dampak Positif Gim',
    scenario:
      'Selain memilih genre Action, Strategy, Simulation, Adventure, atau RPG, pengembang gim edukasi perlu merumuskan nilai manfaat bermain gim secara sehat bagi siswa.',
    question:
      'Manakah kombinasi yang tepat menggambarkan 5 dampak positif gim?',
    options: [
      {
        label: 'Mengasah otak, melatih sportivitas, menambah pengetahuan baru, melatih problem solving, & meningkatkan kreativitas',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Benar! Kelima dampak positif gim tersebut mencakup aspek kognitif, etika bermain (sportivitas), wawasan, penyelesaian masalah, dan kreativitas.',
      },
      {
        label: 'Menimbulkan kecanduan, menunda tidur, dan menurunkan konsentrasi belajar',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Itu adalah contoh dampak negatif bila bermain tanpa kontrol.',
      },
      {
        label: 'Menghilangkan kebutuhan algoritma dan mengganti semua fungsi sistem operasi',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Tidak tepat. Gim tetap dibangun di atas algoritma dan berjalan di atas sistem operasi.',
      },
    ],
  },
  {
    id: 'c1-boss-9',
    examNumber: 9,
    topicTag: 'Soal 9 · Hak Cipta & Malware',
    scenario:
      'Dua topik krusial di akhir Bab 1 membahas kapan perlindungan hukum karya kreatif muncul serta bagaimana mengenali perangkat lunak yang membahayakan komputer.',
    question:
      'Pernyataan manakah yang paling tepat mengenai Hak Cipta dan Malware?',
    options: [
      {
        label: 'Hak Cipta timbul otomatis setelah karya terwujud nyata & dipublikasikan; Malware adalah software bersifat merusak',
        isCorrect: true,
        delta: { competencyMeter: 3, accuracyHp: 2 },
        explanation:
          'Tepat sekali! Hak Cipta lahir otomatis setelah karya berwujud nyata dan dipublikasikan, sedangkan Malware dikenal sebagai perangkat lunak bersifat merusak.',
      },
      {
        label: 'Hak Cipta baru ada setelah dibajak; Malware adalah alat bantu mempercepat CPU',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah besar! Baik definisi Hak Cipta maupun Malware pada opsi ini terbalik.',
      },
      {
        label: 'Malware dilindungi otomatis sebagai hak eksklusif pencipta untuk merusak server publik',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Keliru. Perbuatan merusak sistem komputer dengan Malware melanggar hukum.',
      },
    ],
  },
  {
    id: 'c1-boss-10',
    examNumber: 10,
    topicTag: 'Soal 10 · Profesi Bidang PLG',
    scenario:
      'Setelah lulus dari kompetensi keahlian PPLG, siswa dapat memilih beragam jalur karier teknis maupun manajerial sesuai Passion, Vision, dan Personal Branding mereka.',
    question:
      'Kelompok profesi manakah yang mencerminkan peluang karier nyata di bidang Pengembangan Perangkat Lunak dan Gim?',
    options: [
      {
        label: 'System Analyst, Game Artist, Data Analyst, Front End Developer, serta peran kepemimpinan/manajerial',
        isCorrect: true,
        delta: { competencyMeter: 4, accuracyHp: 3 },
        explanation:
          'Paripurna! System Analyst, Game Artist, Data Analyst, Front End Developer, serta posisi manajerial/kepemimpinan merupakan profesi inti di industri PLG.',
      },
      {
        label: 'Hanya teknisi listrik tegangan tinggi tanpa keterlibatan perangkat lunak',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Kurang tepat. Profesi bidang PLG berfokus pada analisis sistem, antarmuka, data, seni gim, dan manajemen proyek digital.',
      },
      {
        label: 'Penjual perangkat lunak bajakan tanpa lisensi resmi',
        isCorrect: false,
        delta: { competencyMeter: -4, accuracyHp: -7 },
        explanation:
          'Salah. Pembajakan melanggar HAKI dan bukan profesi yang sah di industri PLG.',
      },
    ],
  },
];
