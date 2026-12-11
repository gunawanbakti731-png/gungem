import { StageMeta } from '../types/game';

export const ASSET_CURATOR_HERO_IMAGE = '/src/assets/images/kurator_aset_hero_1796927798595.jpg';
export const ASSET_CURATOR_MATERI_IMAGE = '/src/assets/images/materi_aset_pipeline_1796927798105.jpg';

export interface AssetPipelineMeters {
  accuracy: number;
  speed: number;
}

export interface WarehouseAssetCard {
  id: string;
  assetName: string;
  assetType: 'Karakter' | 'Objek' | 'Latar' | 'Suara' | 'Gerakan' | 'Animasi' | 'Tekstur' | 'Video';
  currentPath: string;
  targetFolder: string;
  versionTag: string;
  canReuseInScene: boolean;
  reusedSceneNote: string;
}

export interface AssetDefinitionScenario {
  id: string;
  title: string;
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AssetPipelineMeters;
    explanation: string;
  }[];
}

export interface ManualToolPairChallenge {
  id: string;
  assetNeed: string;
  discipline: 'Desain Grafis 2D' | 'Pemodelan 3D' | 'Pengolah Suara' | 'Pembuat Animasi & Pipeline';
  options: {
    label: string;
    isCorrect: boolean;
    delta: AssetPipelineMeters;
    explanation: string;
  }[];
}

export interface AssetPlatformChallenge {
  id: string;
  studioSituation: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AssetPipelineMeters;
    explanation: string;
  }[];
}

export type ReasonPillar = 'KECEPATAN' | 'KENYAMANAN' | 'PENGORGANISASIAN';

export interface ReasonPillarChallenge {
  id: string;
  studioCase: string;
  correctPillar: ReasonPillar;
  options: {
    pillar: ReasonPillar;
    label: string;
    delta: AssetPipelineMeters;
    explanation: string;
  }[];
}

export interface ConsiderationFeatureConfig {
  id: string;
  featureName: string;
  problemPrompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AssetPipelineMeters;
    explanation: string;
  }[];
}

export interface AssetBossCase {
  id: string;
  focusTag: string;
  caseBrief: string;
  question: string;
  options: {
    label: string;
    isCorrect: boolean;
    delta: AssetPipelineMeters;
    explanation: string;
  }[];
}

export const ASSET_CURATOR_STAGES: StageMeta[] = [
  {
    id: 1,
    code: 'Pos 1',
    title: 'Gudang Aset & Reuse Karakter',
    location: 'Rak Katalog Aset Produksi Gim',
    summary:
      'Kenali jenis aset gim (karakter, objek, latar, suara, gerakan, animasi, tekstur, video), beri label lokasi & versi, cadangkan, lalu pakai ulang aset tanpa tumpang tindih.',
    xpReward: 160,
    badgeTitle: 'Kurator Gudang Aset',
    badgeSubtitle: 'Menguasai pengertian aset gim, prinsip reuse, dan manajemen aset bebas tumpang tindih',
    studyVisual: {
      imageUrl: ASSET_CURATOR_HERO_IMAGE,
      alt: 'Gudang aset gim dengan rak sprite karakter, model 3D, ubin tekstur, dan gelombang audio',
      caption:
        'Aset gim dapat dipakai ulang di banyak adegan sehingga tim tidak perlu membuat ulang setiap kali muncul.',
    },
    diagramKey: 'ASSET_WAREHOUSE_REUSE',
    studyNotes: [
      {
        heading: 'Pengertian Aset Gim & Prinsip Pakai Ulang (Reuse)',
        points: [
          'Aset gim adalah segala sesuatu yang digunakan dalam gim—termasuk objek, karakter, latar, suara, gerakan, animasi, tekstur, video, dan elemen penyerta lainnya.',
          'Aset dirancang agar dapat dipakai ulang (reusable) sehingga kreator tidak perlu membuat aset dari nol setiap kali elemen tersebut muncul di level atau adegan berbeda.',
        ],
      },
      {
        heading: 'Pentingnya Manajemen Aset Gim',
        points: [
          'Manajemen aset memastikan setiap aset digunakan secara tepat dan tidak saling tumpang tindih antaranggota tim.',
          'Merampingkan alur kerja: menyiapkan, membuat, mengimpor, melacak, mengubah, memperbarui, dan mengelola file dengan lebih sedikit kesalahan serta akurasi lebih tinggi.',
        ],
        codeSnippet:
          'Aset = Objek · Karakter · Latar · Suara · Gerakan · Animasi · Tekstur · Video -> Dikelola Rapi + Pakai Ulang',
      },
    ],
  },
  {
    id: 2,
    code: 'Pos 2',
    title: 'Bengkel Kreator Manual vs Studio Aset',
    location: 'Zona Pembuatan Manual & Asset Store',
    summary:
      'Bandingkan pembuatan manual (CorelDraw, Photoshop, Maya, 3DS Max Design, Modo, ZBrush, Audacity) dengan percepatan purwa-rupa platform manajemen aset.',
    xpReward: 185,
    badgeTitle: 'Arsitek Perkakas Aset',
    badgeSubtitle: 'Memadukan alat kreasi manual dengan platform manajemen aset untuk purwa-rupa cepat',
    studyVisual: {
      imageUrl: ASSET_CURATOR_MATERI_IMAGE,
      alt: 'Perbandingan stasiun kreasi manual 2D/3D/audio menuju brankas manajemen aset gim',
      caption:
        'Alat manual memberi kebebasan penuh namun lebih rumit dan lama; platform manajemen aset mempercepat purwa-rupa.',
    },
    diagramKey: 'ASSET_MANUAL_VS_PLATFORMS',
    studyNotes: [
      {
        heading: 'Pembuatan Aset Secara Manual',
        points: [
          'Desain grafis: CorelDraw, Adobe Photoshop.',
          'Pemodelan 3D: Maya, 3DS Max Design, Modo, ZBrush.',
          'Pengolah suara: Audacity, ditambah perangkat lunak pembuat animasi.',
          'Pembuatan manual cenderung lebih rumit, lama, dan memakan waktu dibandingkan memakai perangkat lunak manajemen aset saat mengejar purwa-rupa cepat.',
        ],
      },
      {
        heading: 'Platform & Perangkat Lunak Manajemen Aset Gim',
        points: [
          'Platform manajemen aset & toko aset siap pakai: ioMoVo, echo3D, GameMaker Studio / GameMaker Studio 2’s Asset Store, Unity / Unity Asset Store, Unreal Engine 4 / Unreal Engine 4’s Marketplace, serta RPG Maker MV’s File System.',
        ],
        codeSnippet:
          'Manual: CorelDraw, Photoshop, Maya, 3DS Max Design, Modo, ZBrush, Audacity | Platform: ioMoVo, echo3D, Unity, UE4, GameMaker, RPG Maker MV',
      },
    ],
  },
  {
    id: 3,
    code: 'Pos 3',
    title: 'Ruang Pilar Kecepatan, Kenyamanan & Pengorganisasian',
    location: 'Pusat Kendali 3 Alasan & Fitur Pertimbangan',
    summary:
      'Terapkan 3 alasan utama (I/O Software Inc., 2022): Kecepatan, Kenyamanan, & Pengorganisasian, serta konfigurasi penyimpanan, backup/restore, version control, & impor/ekspor.',
    xpReward: 205,
    badgeTitle: 'Kepala Pipeline Aset',
    badgeSubtitle: 'Menguasai 3 alasan utama I/O Software Inc. (2022) dan 4 fitur penting manajemen aset',
    studyVisual: {
      imageUrl: ASSET_CURATOR_MATERI_IMAGE,
      alt: 'Tiga pilar Kecepatan, Kenyamanan, dan Pengorganisasian dengan cloud backup dan version control',
      caption:
        'Kecepatan, Kenyamanan, dan Pengorganisasian berpadu dengan penyimpanan fleksibel, backup/restore otomatis, version control, dan impor/ekspor.',
    },
    diagramKey: 'ASSET_THREE_PILLARS_FEATURES',
    studyNotes: [
      {
        heading: '3 Alasan Utama Memakai Perangkat Lunak Manajemen Aset (I/O Software Inc., 2022)',
        points: [
          '1. Kecepatan: membantu membuat aset baru atau memperbarui aset yang sudah ada dengan cepat.',
          '2. Kenyamanan: mempermudah pembuatan dan pengelolaan melalui akses mudah ke seluruh aset serta fitur pengaturan aset.',
          '3. Pengorganisasian: memudahkan pengorganisasian, pelacakan aset maupun lokasi penyimpanan dan penggunaannya, serta membantu saat membuat aset baru.',
        ],
      },
      {
        heading: 'Fitur Umum Bahan Pertimbangan Memilih Perangkat Lunak Manajemen Aset',
        points: [
          'Opsi penyimpanan aset: dapat disimpan secara lokal maupun online (cloud).',
          'Pencadangan dan pemulihan otomatis (backup & restore) untuk melindungi aset dari kehilangan.',
          'Alat kontrol versi (version control) untuk melacak riwayat perubahan tiap revisi aset.',
          'Dukungan impor dan ekspor file agar aset lintas format/engine mudah dipindahkan.',
        ],
        codeSnippet:
          '3 Alasan: Kecepatan · Kenyamanan · Pengorganisasian | 4 Fitur: Lokal/Online · Backup/Restore · Version Control · Impor/Ekspor',
      },
    ],
  },
  {
    id: 4,
    code: 'Pos 4',
    title: 'Sidang Kurator Aset Gim (Boss Stage)',
    location: 'Aula Evaluasi Proyek Gim Petualangan',
    summary:
      'Boss Stage: Pecahkan studi kasus produksi gim petualangan—mulai dari strategi reuse karakter, kombinasi manual vs Asset Store, hingga audit fitur manajemen aset.',
    xpReward: 280,
    badgeTitle: 'Grand Curator Aset Gim',
    badgeSubtitle: 'Lulus sempurna sidang strategi gudang aset & pipeline produksi gim PLG',
    studyVisual: {
      imageUrl: ASSET_CURATOR_HERO_IMAGE,
      alt: 'Ruang sidang evaluasi pipeline aset gim petualangan di studio PLG',
      caption:
        'Kurator aset yang unggul memadukan reuse cerdas, alat manual & platform aset tepat guna, serta kontrol versi dan backup disiplin.',
    },
    diagramKey: 'ASSET_BOSS_PIPELINE',
    studyNotes: [
      {
        heading: 'Audit Produksi Gim Petualangan & Sederhana',
        points: [
          'Pada proyek gim petualangan dengan banyak level, karakter utama, tekstur ubin, suara langkah, dan animasi idle/jalan wajib dikatalogkan agar dapat dipakai ulang tanpa tumpang tindih.',
          'Gunakan platform aset (misalnya Unity Asset Store, Unreal Engine 4 Marketplace, GameMaker Studio Asset Store, RPG Maker MV File System, ioMoVo, echo3D) untuk purwa-rupa cepat, lalu poles aset khas lewat alat manual.',
          'Pastikan pipeline memiliki penyimpanan lokal/online, backup & restore otomatis, version control, dan impor/ekspor mulus.',
        ],
        codeSnippet:
          'Reuse Terstruktur + Manual/Store Seimbang + Backup/Version Control = Kesalahan Rendah & Akurasi Tinggi',
      },
    ],
  },
];

export const WAREHOUSE_CATALOG_ASSETS: WarehouseAssetCard[] = [
  {
    id: 'asset-char',
    assetName: 'Ksatria_Arsip_Hero.png',
    assetType: 'Karakter',
    currentPath: '/Unsorted/NewFolder/',
    targetFolder: '/Assets/Characters/Hero/',
    versionTag: 'v1.2',
    canReuseInScene: true,
    reusedSceneNote: 'Karakter utama siap dipakai ulang di Adegan Desa & Gua tanpa menggambar ulang.',
  },
  {
    id: 'asset-bg',
    assetName: 'Latar_Hutan_Pustaka.png',
    assetType: 'Latar',
    currentPath: '/Desktop/Temp/',
    targetFolder: '/Assets/Backgrounds/Forest/',
    versionTag: 'v1.0',
    canReuseInScene: true,
    reusedSceneNote: 'Latar hutan dipakai ulang sebagai latar berlapis di Pos 1 dan Pos 2.',
  },
  {
    id: 'asset-sfx',
    assetName: 'Langkah_Batu_Loop.wav',
    assetType: 'Suara',
    currentPath: '/Downloads/AudioMix/',
    targetFolder: '/Assets/Audio/SFX/',
    versionTag: 'v1.1',
    canReuseInScene: true,
    reusedSceneNote: 'Efek suara langkah dipanggil ulang untuk semua permukaan batu di gim.',
  },
  {
    id: 'asset-tex',
    assetName: 'Tekstur_Dinding_Lab.png',
    assetType: 'Tekstur',
    currentPath: '/Shared/Final_Fix2/',
    targetFolder: '/Assets/Textures/Environment/',
    versionTag: 'v2.0',
    canReuseInScene: true,
    reusedSceneNote: 'Tekstur dinding dipakai ulang di beberapa ruangan tanpa duplikasi file.',
  },
];

export const ASSET_DEFINITION_SCENARIOS: AssetDefinitionScenario[] = [
  {
    id: 'def-1',
    title: 'Hakikat Aset Gim & Efisiensi Produksi',
    prompt:
      'Dalam gim petualangan 2D dengan 8 level, pohon ek dan efek suara koin muncul berulang kali. Manakah pemahaman aset gim yang paling tepat?',
    options: [
      {
        label: 'Aset gim (objek, karakter, latar, suara, gerakan, animasi, tekstur, video) dirancang agar dapat dipakai ulang sehingga tidak perlu dibuat ulang setiap kali muncul',
        isCorrect: true,
        delta: { accuracy: 6, speed: 6 },
        explanation:
          'Tepat! Kekuatan aset gim terletak pada kemampuan pakai ulang (reusable) sehingga menghemat waktu dan menjaga konsistensi tampilan.',
      },
      {
        label: 'Setiap kemunculan pohon atau suara koin di level baru wajib digambar dan direkam ulang dari nol agar filenya berbeda',
        isCorrect: false,
        delta: { accuracy: -6, speed: -8 },
        explanation:
          'Keliru! Membuat ulang aset yang sama setiap kali muncul hanya memboroskan waktu dan memicu duplikasi tumpang tindih.',
      },
      {
        label: 'Aset gim hanya terbatas pada gambar karakter utama dan tidak mencakup suara, gerakan, tekstur, ataupun video',
        isCorrect: false,
        delta: { accuracy: -7, speed: -5 },
        explanation:
          'Salah. Aset gim mencakup segala sesuatu dalam gim: objek, karakter, latar, suara, gerakan, animasi, tekstur, video, dan elemen penyerta lainnya.',
      },
    ],
  },
  {
    id: 'def-2',
    title: 'Dampak Manajemen Aset Terstruktur',
    prompt:
      'Mengapa studio gim wajib menerapkan sistem manajemen aset saat menyiapkan hingga memperbarui ratusan file produksi?',
    options: [
      {
        label: 'Agar aset digunakan tepat guna tanpa tumpang tindih serta merampingkan proses menyiapkan, membuat, mengimpor, melacak, mengubah, memperbarui, dan mengelola file dengan lebih sedikit kesalahan dan akurasi lebih tinggi',
        isCorrect: true,
        delta: { accuracy: 7, speed: 5 },
        explanation:
          'Benar! Manajemen aset yang baik mencegah file tumpang tindih sekaligus menekan kesalahan dan meningkatkan akurasi.',
      },
      {
        label: 'Untuk menghapus hak akses seluruh tim animasi sehingga hanya programmer yang memegang semua file mentah',
        isCorrect: false,
        delta: { accuracy: -6, speed: -6 },
        explanation:
          'Kurang tepat. Manajemen aset justru memudahkan kolaborasi lintas peran dengan pelacakan dan pembagian folder yang jelas.',
      },
      {
        label: 'Agar setiap anggota tim boleh menaruh file bernama sama di satu folder bersama tanpa pelacakan versi',
        isCorrect: false,
        delta: { accuracy: -7, speed: -7 },
        explanation:
          'Berbahaya! Itu justru menyebabkan file saling menimpa dan tumpang tindih.',
      },
    ],
  },
];

export const MANUAL_TOOL_PAIR_CHALLENGES: ManualToolPairChallenge[] = [
  {
    id: 'man-1',
    assetNeed: 'Membuat ilustrasi latar vektor tajam serta mengolah sprite & tekstur 2D secara manual.',
    discipline: 'Desain Grafis 2D',
    options: [
      {
        label: 'CorelDraw & Adobe Photoshop',
        isCorrect: true,
        delta: { accuracy: 5, speed: 4 },
        explanation:
          'Tepat! CorelDraw dan Adobe Photoshop merupakan alat pembuatan aset desain grafis 2D secara manual.',
      },
      {
        label: 'Audacity & RPG Maker MV File System',
        isCorrect: false,
        delta: { accuracy: -5, speed: -4 },
        explanation: 'Keliru. Audacity adalah pengolah suara, sedangkan RPG Maker MV File System adalah pengelola file/aset engine.',
      },
      {
        label: 'ZBrush & echo3D',
        isCorrect: false,
        delta: { accuracy: -5, speed: -4 },
        explanation: 'Kurang tepat. ZBrush berfokus pada pemodelan/sculpting 3D, sedangkan echo3D adalah platform manajemen aset 3D.',
      },
    ],
  },
  {
    id: 'man-2',
    assetNeed: 'Membuat model karakter 3D, pahatan detail monster, serta objek lingkungan 3D dari nol.',
    discipline: 'Pemodelan 3D',
    options: [
      {
        label: 'Maya, 3DS Max Design, Modo & ZBrush',
        isCorrect: true,
        delta: { accuracy: 5, speed: 4 },
        explanation:
          'Benar! Maya, 3DS Max Design, Modo, dan ZBrush adalah perangkat lunak pemodelan 3D manual utama.',
      },
      {
        label: 'CorelDraw & Audacity',
        isCorrect: false,
        delta: { accuracy: -5, speed: -4 },
        explanation: 'Salah. CorelDraw untuk grafis 2D dan Audacity untuk suara.',
      },
      {
        label: 'Unity Asset Store & ioMoVo',
        isCorrect: false,
        delta: { accuracy: -4, speed: -4 },
        explanation: 'Kurang tepat. Keduanya merupakan platform/toko manajemen aset untuk mempercepat pipeline, bukan alat sculpting 3D manual.',
      },
    ],
  },
  {
    id: 'man-3',
    assetNeed: 'Merekam, memotong, membersihkan noise efek suara, dan mengekspor audio latar secara manual.',
    discipline: 'Pengolah Suara',
    options: [
      {
        label: 'Audacity',
        isCorrect: true,
        delta: { accuracy: 5, speed: 4 },
        explanation:
          'Tepat! Audacity dipakai untuk mengolah dan menyunting aset suara gim secara manual.',
      },
      {
        label: '3DS Max Design & Modo',
        isCorrect: false,
        delta: { accuracy: -5, speed: -4 },
        explanation: 'Keliru! 3DS Max Design dan Modo adalah perangkat lunak pemodelan 3D.',
      },
      {
        label: 'Unreal Engine 4 Marketplace',
        isCorrect: false,
        delta: { accuracy: -4, speed: -4 },
        explanation: 'Kurang tepat. UE4 Marketplace adalah toko/platform distribusi aset siap pakai.',
      },
    ],
  },
];

export const ASSET_PLATFORM_CHALLENGES: AssetPlatformChallenge[] = [
  {
    id: 'plat-1',
    studioSituation:
      'Tim hanya punya waktu 1 minggu untuk membuat purwa-rupa (prototype) cepat gim petualangan 2D/3D, sementara membuat semua aset secara manual dari nol dinilai terlalu rumit, lama, dan memakan waktu.',
    options: [
      {
        label: 'Gunakan platform/perangkat lunak manajemen aset seperti ioMoVo, echo3D, Unity Asset Store, Unreal Engine 4 Marketplace, GameMaker Studio 2 Asset Store, atau RPG Maker MV File System untuk purwa-rupa cepat',
        isCorrect: true,
        delta: { accuracy: 6, speed: 7 },
        explanation:
          'Tepat! Menggunakan platform manajemen atau toko aset mempercepat pembuatan purwa-rupa dibanding membuat seluruh aset secara manual dari awal.',
      },
      {
        label: 'Paksa seluruh tim menggambar semua ubin, karakter, dan model 3D secara manual di Photoshop dan ZBrush sebelum uji gameplay',
        isCorrect: false,
        delta: { accuracy: -5, speed: -8 },
        explanation:
          'Tidak efisien! Pembuatan manual murni cenderung lebih rumit dan memakan waktu untuk tahap purwa-rupa cepat.',
      },
      {
        label: 'Hapus seluruh aset visual dan suara dari prototipe agar tidak perlu mengelola file',
        isCorrect: false,
        delta: { accuracy: -7, speed: -5 },
        explanation:
          'Keliru. Purwa-rupa tetap membutuhkan aset uji yang terkelola agar alur permainan dapat dievaluasi.',
      },
    ],
  },
  {
    id: 'plat-2',
    studioSituation:
      'Studio membutuhkan platform cloud DAM/3D khusus untuk mengelola aset lintas media dan model 3D interaktif sekaligus mendukung toko aset bawaan engine 2D/3D.',
    options: [
      {
        label: 'Padukan ioMoVo / echo3D dengan ekosistem engine seperti Unity Asset Store, Unreal Engine 4 Marketplace, GameMaker Studio Asset Store, & RPG Maker MV File System sesuai engine target',
        isCorrect: true,
        delta: { accuracy: 6, speed: 6 },
        explanation:
          'Brilian! Mengenali platform seperti ioMoVo, echo3D, dan sistem aset bawaan Unity/UE4/GameMaker/RPG Maker MV membuat pipeline sangat gesit.',
      },
      {
        label: 'Gunakan hanya aplikasi notepad untuk menyimpan nama file aset 3D dan audio',
        isCorrect: false,
        delta: { accuracy: -6, speed: -7 },
        explanation:
          'Salah. Notepad tidak memiliki fungsi manajemen aset, pratinjau media, maupun integrasi engine.',
      },
      {
        label: 'Gunakan Audacity untuk mengonversi file model 3D Maya menjadi sprite 2D',
        isCorrect: false,
        delta: { accuracy: -6, speed: -6 },
        explanation:
          'Keliru! Audacity hanya mengolah file suara/audio.',
      },
    ],
  },
];

export const REASON_PILLAR_CHALLENGES: ReasonPillarChallenge[] = [
  {
    id: 'pillar-1',
    studioCase:
      'Desainer harus segera memperbarui warna armor pada 20 sprite karakter dan membuat varian aset musuh baru sebelum tenggat sore ini.',
    correctPillar: 'KECEPATAN',
    options: [
      {
        pillar: 'KECEPATAN',
        label: '1. Kecepatan — Membuat aset baru atau memperbarui aset yang sudah ada dengan cepat',
        delta: { accuracy: 5, speed: 7 },
        explanation:
          'Tepat! Menurut I/O Software Inc. (2022), alasan Kecepatan berfokus pada kemampuan membuat aset baru maupun memperbarui aset eksisting secara cepat.',
      },
      {
        pillar: 'KENYAMANAN',
        label: '2. Kenyamanan — Mengakses seluruh aset melalui fitur pengaturan yang mudah',
        delta: { accuracy: -4, speed: -4 },
        explanation:
          'Kurang tepat. Situasi ini menonjolkan percepatan pembuatan & pembaruan aset (alasan Kecepatan).',
      },
      {
        pillar: 'PENGORGANISASIAN',
        label: '3. Pengorganisasian — Melacak lokasi penyimpanan dan penggunaan aset',
        delta: { accuracy: -4, speed: -4 },
        explanation:
          'Kurang tepat. Pelacakan lokasi penyimpanan termasuk alasan Pengorganisasian.',
      },
    ],
  },
  {
    id: 'pillar-2',
    studioCase:
      'Produser dan artis baru ingin membuka pratinjau seluruh aset audio, tekstur, dan animasi dari satu dasbor dengan fitur pengaturan aset yang praktis tanpa berpindah banyak aplikasi.',
    correctPillar: 'KENYAMANAN',
    options: [
      {
        pillar: 'KECEPATAN',
        label: '1. Kecepatan — Mempercepat pembaruan file secara massal',
        delta: { accuracy: -4, speed: -4 },
        explanation: 'Kurang tepat. Fokus kasus ini adalah akses mudah dan fitur pengaturan aset yang mempermudah pengelolaan.',
      },
      {
        pillar: 'KENYAMANAN',
        label: '2. Kenyamanan — Mempermudah pembuatan & pengelolaan lewat akses mudah ke seluruh aset serta fitur pengaturannya',
        delta: { accuracy: 5, speed: 6 },
        explanation:
          'Benar! Alasan Kenyamanan (I/O Software Inc., 2022) mempermudah kerja tim melalui akses mudah ke seluruh aset dan fitur pengaturannya.',
      },
      {
        pillar: 'PENGORGANISASIAN',
        label: '3. Pengorganisasian — Melacak di scene mana aset sedang dipakai',
        delta: { accuracy: -4, speed: -4 },
        explanation: 'Kurang tepat. Pelacakan lokasi penggunaan termasuk alasan Pengorganisasian.',
      },
    ],
  },
  {
    id: 'pillar-3',
    studioCase:
      'Tim ingin langsung mengetahui lokasi penyimpanan setiap aset tekstur, adegan mana saja yang memakainya, sekaligus menata folder saat membuat aset baru.',
    correctPillar: 'PENGORGANISASIAN',
    options: [
      {
        pillar: 'KECEPATAN',
        label: '1. Kecepatan — Membuat aset baru dengan cepat',
        delta: { accuracy: -4, speed: -4 },
        explanation: 'Kurang tepat. Kasus ini menekankan pelacakan lokasi penyimpanan dan penggunaan aset.',
      },
      {
        pillar: 'KENYAMANAN',
        label: '2. Kenyamanan — Akses mudah terhadap fitur pengaturan aset',
        delta: { accuracy: -4, speed: -4 },
        explanation: 'Kurang tepat. Pelacakan lokasi penyimpanan & penggunaan adalah inti dari Pengorganisasian.',
      },
      {
        pillar: 'PENGORGANISASIAN',
        label: '3. Pengorganisasian — Memudahkan penataan, pelacakan aset beserta lokasi penyimpanan/penggunaan, & saat membuat aset baru',
        delta: { accuracy: 6, speed: 5 },
        explanation:
          'Sempurna! Alasan Pengorganisasian membantu melacak aset, lokasi penyimpanan dan penggunaannya, serta menata aset baru.',
      },
    ],
  },
];

export const CONSIDERATION_FEATURE_CONFIGS: ConsiderationFeatureConfig[] = [
  {
    id: 'feat-1',
    featureName: 'Opsi Penyimpanan & Pencadangan (Storage + Backup & Restore)',
    problemPrompt:
      'Listrik lab sempat padam dan tim bekerja secara hibrida (di lab dan di rumah). Fitur manakah yang wajib aktif pada perangkat lunak manajemen aset?',
    options: [
      {
        label: 'Opsi penyimpanan lokal maupun online (cloud) + fungsi pencadangan & pemulihan otomatis (backup & restore)',
        isCorrect: true,
        delta: { accuracy: 6, speed: 5 },
        explanation:
          'Tepat! Dukungan penyimpanan lokal/online menjaga fleksibilitas kerja, sementara backup & restore otomatis mencegah aset hilang.',
      },
      {
        label: 'Simpan hanya di flashdisk tunggal tanpa cadangan agar hemat ruang server',
        isCorrect: false,
        delta: { accuracy: -7, speed: -6 },
        explanation:
          'Berbahaya! Tanpa opsi online/cloud dan backup & restore otomatis, kerusakan media akan melenyapkan seluruh aset.',
      },
    ],
  },
  {
    id: 'feat-2',
    featureName: 'Kontrol Versi & Dukungan Impor/Ekspor File',
    problemPrompt:
      'Artis 3D mengedit model di Maya lalu mengimpor ke Unity, namun perubahan terbaru ternyata merusak animasi gerakan. Fitur apa yang menyelamatkan tim?',
    options: [
      {
        label: 'Alat kontrol versi (version control) untuk mengembalikan revisi stabil + dukungan impor/ekspor file lintas format',
        isCorrect: true,
        delta: { accuracy: 6, speed: 6 },
        explanation:
          'Benar! Kontrol versi melacak setiap revisi agar mudah rollback, dan dukungan impor/ekspor memastikan pertukaran file antar-alat berjalan mulus.',
      },
      {
        label: 'Hapus seluruh proyek dan gambar ulang semua karakter di CorelDraw dari awal',
        isCorrect: false,
        delta: { accuracy: -6, speed: -8 },
        explanation:
          'Keliru! Dengan kontrol versi, tim cukup memulihkan versi sebelumnya tanpa mengulang produksi dari nol.',
      },
    ],
  },
];

export const ASSET_BOSS_EVAL_CASES: AssetBossCase[] = [
  {
    id: 'aboss-1',
    focusTag: 'Strategi Aset Gim Petualangan (Reuse & Anti Tumpang Tindih)',
    caseBrief:
      'Anda memimpin pembuatan gim petualangan 2D dengan 5 zona peta. Dua desainer tanpa sengaja membuat file `Pohon.png` versi berbeda di folder sama dan menaruh suara langkah kaki di folder gambar.',
    question:
      'Keputusan kurator manakah yang paling tepat untuk memulihkan gudang aset agar kesalahan turun dan akurasi meningkat?',
    options: [
      {
        label: 'Pisahkan direktori berdasarkan kategori (karakter, objek, latar, tekstur, gerakan, animasi, suara, video), beri penamaan & version control jelas agar tidak tumpang tindih, dan pakai ulang aset yang sama di seluruh zona peta',
        isCorrect: true,
        delta: { accuracy: 6, speed: 6 },
        explanation:
          'Tepat sekali! Penataan terstruktur mencegah file saling menimpa sekaligus memaksimalkan reuse aset di seluruh 5 zona.',
      },
      {
        label: 'Duplikasi semua file ke setiap folder level agar tiap level punya salinan terpisah bernama sama',
        isCorrect: false,
        delta: { accuracy: -7, speed: -7 },
        explanation:
          'Keliru! Menduplikasi file justru menggandakan risiko tumpang tindih dan inkonsistensi saat pembaruan.',
      },
      {
        label: 'Gambar ulang pohon dan rekam ulang suara langkah berbeda untuk tiap zona agar tidak dianggap reuse',
        isCorrect: false,
        delta: { accuracy: -6, speed: -7 },
        explanation:
          'Salah. Reuse aset justru merupakan fungsi inti manajemen aset gim untuk efisiensi produksi.',
      },
    ],
  },
  {
    id: 'aboss-2',
    focusTag: 'Kombinasi Perkakas Manual vs Platform Aset',
    caseBrief:
      'Studio kecil ingin mengejar lomba purwa-rupa gim dalam 10 hari menggunakan Unity/Unreal/GameMaker/RPG Maker MV, namun ingin tetap punya ikon dan audio orisinal khas Indonesia.',
    question:
      'Bagaimana kombinasi alat yang paling realistis dan efektif sesuai modul?',
    options: [
      {
        label: 'Percepat purwa-rupa lewat Asset Store/Marketplace/File System bawaan engine atau ioMoVo/echo3D, sambil membuat aset orisinal penting secara selektif memakai Photoshop/CorelDraw (grafis), Maya/3DS Max/Modo/ZBrush (3D), dan Audacity (suara)',
        isCorrect: true,
        delta: { accuracy: 6, speed: 7 },
        explanation:
          'Brilian! Strategi ini menghindari lambatnya pembuatan manual menyeluruh saat purwa-rupa sekaligus menjaga sentuhan orisinal.',
      },
      {
        label: 'Tolak semua platform manajemen aset dan buat seluruh 3D, tekstur, animasi, dan suara dari nol sebelum menyentuh prototipe',
        isCorrect: false,
        delta: { accuracy: -5, speed: -8 },
        explanation:
          'Tidak tepat untuk tenggat 10 hari. Pembuatan manual murni memakan waktu jauh lebih lama untuk tahap purwa-rupa.',
      },
      {
        label: 'Gunakan Audacity untuk membuat model 3D karakter utama dan CorelDraw untuk merekam dialog NPC',
        isCorrect: false,
        delta: { accuracy: -7, speed: -6 },
        explanation:
          'Salah fungsi! Audacity adalah pengolah suara, sedangkan CorelDraw adalah perangkat lunak desain grafis 2D.',
      },
    ],
  },
  {
    id: 'aboss-3',
    focusTag: 'Audit 3 Alasan Utama & 4 Fitur Pertimbangan',
    caseBrief:
      'Klien meminta evaluasi sistem manajemen aset baru sebelum dibeli studio agar tim bisa bekerja dari cloud maupun lokal, melacak lokasi aset dipakai di scene mana saja, dan tidak takut kehilangan revisi.',
    question:
      'Pernyataan audit manakah yang mencakup 3 alasan utama (I/O Software Inc., 2022) dan fitur pertimbangan secara lengkap?',
    options: [
      {
        label: 'Sistem harus memenuhi 3 alasan (Kecepatan pembaruan/pembuatan, Kenyamanan akses & pengaturan, Pengorganisasian & pelacakan lokasi penyimpanan/penggunaan) serta fitur penyimpanan lokal/online, backup & restore otomatis, version control, dan impor/ekspor file',
        isCorrect: true,
        delta: { accuracy: 7, speed: 6 },
        explanation:
          'Sempurna! Seluruh 3 alasan utama dan 4 fitur bahan pertimbangan terpenuhi secara akurat.',
      },
      {
        label: 'Sistem cukup menyediakan penyimpanan lokal saja tanpa version control dan tanpa fitur impor/ekspor agar tampilan tetap sederhana',
        isCorrect: false,
        delta: { accuracy: -7, speed: -6 },
        explanation:
          'Kurang lengkap dan berisiko tinggi! Tanpa kontrol versi, backup otomatis, dan impor/ekspor, tim rentan kehilangan progres dan sulit bertukar format.',
      },
      {
        label: 'Tiga alasan utama I/O Software Inc. adalah Kompleksitas, Duplikasi, dan Pembuatan Ulang',
        isCorrect: false,
        delta: { accuracy: -7, speed: -6 },
        explanation:
          'Keliru! Tiga alasan utama menurut I/O Software Inc. (2022) adalah Kecepatan, Kenyamanan, dan Pengorganisasian.',
      },
    ],
  },
];
