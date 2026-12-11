import { useState } from 'react';
import {
  Archive,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Compass,
  ClipboardCopy,
  Cpu,
  Database,
  Factory,
  FileBadge2,
  FileText,
  Flame,
  FolderKanban,
  Gamepad2,
  GitBranch,
  GitFork,
  HardHat,
  Layers,
  LayoutTemplate,
  ListOrdered,
  Lock,
  LogOut,
  MessageSquareText,
  MonitorCheck,
  Repeat,
  Rocket,
  Save,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Store,
  Terminal,
  Trophy,
  UserCheck,
  Users,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import { ALGO_HERO_IMAGE } from '../data/algoArchitectCurriculum';
import { ASSET_CURATOR_HERO_IMAGE } from '../data/assetCuratorCurriculum';
import { BAB3_COMP_HERO_IMAGE } from '../data/bab3CompetencyCurriculum';
import { BAB4_COMP_HERO_IMAGE } from '../data/bab4CompetencyCurriculum';
import { BAB5_COMP_HERO_IMAGE } from '../data/bab5CompetencyCurriculum';
import { BRANCH_HERO_IMAGE } from '../data/branchCppCurriculum';
import { CASE_HERO_IMAGE } from '../data/caseToolkitCurriculum';
import { COMP_BAB1_HERO_IMAGE } from '../data/competencyBab1Curriculum';
import { CPP_HERO_IMAGE } from '../data/cppLabCurriculum';
import { ASSETS } from '../data/curriculum';
import { BUDAYA5R_HERO_IMAGE } from '../data/culture5rCurriculum';
import { EMERGENCY_HERO_IMAGE } from '../data/emergencyResponseCurriculum';
import { ERGONOMICS_HERO_IMAGE } from '../data/ergonomicsCurriculum';
import { ETHICS_HERO_IMAGE } from '../data/ethicsCurriculum';
import { HAKI_HERO_IMAGE } from '../data/hakiLicenseCurriculum';
import { HAZARD_HERO_IMAGE } from '../data/hazardDetectiveCurriculum';
import { IND4_CITY_IMAGE } from '../data/industry40Curriculum';
import { K3LH_COMP_HERO_IMAGE } from '../data/k3lhCompetencyCurriculum';
import { K3LH_HERO_IMAGE } from '../data/k3lhLabCurriculum';
import {
  countCompletedTotalGamesInLevel,
  getMissionOrderNumber,
  getRequiredGamesForLevel,
  isLevelUnlocked,
  isMissionUnlocked,
  LEVEL_DEFINITIONS,
  MISSION_TITLES,
  ProgressionSettings,
} from '../data/levelsAndRewards';
import { LOOP_HERO_IMAGE } from '../data/loopCppCurriculum';
import { OS_HERO_IMAGE } from '../data/osEcosystemCurriculum';
import { PROJECT_CMD_HERO_IMAGE } from '../data/projectCommanderCurriculum';
import { QA_PM_HERO_IMAGE } from '../data/qaProjectCurriculum';
import { REQ_DET_HERO_IMAGE } from '../data/requirementsDetectiveCurriculum';
import { SEQ_HERO_IMAGE } from '../data/seqCppCurriculum';
import { STARTUP_HERO_IMAGE } from '../data/startupCareerCurriculum';
import { SD_HERO_IMAGE } from '../data/structureDataCurriculum';
import { STUDIO_MARKET_HERO_IMAGE } from '../data/studioMarketCurriculum';
import { TECH_HERO_IMAGE } from '../data/techTrendsCurriculum';
import { UI_STUDIO_HERO_IMAGE } from '../data/uiStudioCurriculum';
import { GameId, LearnerProfile, LevelId } from '../types/game';

export type { GameId };

export interface GameProgressSummary {
  completedCount: number;
  totalStages: number;
  xp: number;
}

interface GamePortalMenuProps {
  techProgress: GameProgressSummary;
  ind4Progress: GameProgressSummary;
  ethicsProgress: GameProgressSummary;
  hakiProgress: GameProgressSummary;
  startupProgress: GameProgressSummary;
  k3lhProgress: GameProgressSummary;
  hazardProgress: GameProgressSummary;
  emergencyProgress: GameProgressSummary;
  budaya5rProgress: GameProgressSummary;
  ergonomicsProgress: GameProgressSummary;
  k3lhCompProgress: GameProgressSummary;
  qaPmProgress: GameProgressSummary;
  studioMarketProgress: GameProgressSummary;
  projectCmdProgress: GameProgressSummary;
  reqDetProgress: GameProgressSummary;
  bab3CompProgress: GameProgressSummary;
  caseWorkshopProgress: GameProgressSummary;
  osGuardianProgress: GameProgressSummary;
  assetCuratorProgress: GameProgressSummary;
  uiStudioProgress: GameProgressSummary;
  algoArchitectProgress: GameProgressSummary;
  cppLabProgress: GameProgressSummary;
  seqCppProgress: GameProgressSummary;
  branchCppProgress: GameProgressSummary;
  loopCppProgress: GameProgressSummary;
  compBab1Progress: GameProgressSummary;
  dbProgress: GameProgressSummary;
  bab4CompProgress: GameProgressSummary;
  sdProgress: GameProgressSummary;
  bab5CompProgress: GameProgressSummary;
  learnerProfile: LearnerProfile;
  userUid: string;
  userEmail: string;
  isAdmin: boolean;
  teacherNote?: string;
  progressionSettings: ProgressionSettings;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onUpdateLearnerProfile: (next: LearnerProfile) => void;
  onSaveLearnerProfile: () => void;
  onOpenReports: () => void;
  onOpenAdminVault: () => void;
  onSwitchAccount: () => void;
  onSignOut: () => void;
  onSelectGame: (gameId: GameId) => void;
  onOpenNotesForGame: (gameId: GameId) => void;
  onOpenSuratKeterangan: (gameId: GameId) => void;
  onOpenLevelCertificate: (levelId: LevelId) => void;
}

export function GamePortalMenu({
  techProgress,
  ind4Progress,
  ethicsProgress,
  hakiProgress,
  startupProgress,
  k3lhProgress,
  hazardProgress,
  emergencyProgress,
  budaya5rProgress,
  ergonomicsProgress,
  k3lhCompProgress,
  qaPmProgress,
  studioMarketProgress,
  projectCmdProgress,
  reqDetProgress,
  bab3CompProgress,
  caseWorkshopProgress,
  osGuardianProgress,
  assetCuratorProgress,
  uiStudioProgress,
  algoArchitectProgress,
  cppLabProgress,
  seqCppProgress,
  branchCppProgress,
  loopCppProgress,
  compBab1Progress,
  dbProgress,
  bab4CompProgress,
  sdProgress,
  bab5CompProgress,
  learnerProfile,
  userUid,
  userEmail,
  isAdmin,
  teacherNote,
  progressionSettings,
  soundEnabled,
  onToggleSound,
  onUpdateLearnerProfile,
  onSaveLearnerProfile,
  onOpenReports,
  onOpenAdminVault,
  onSwitchAccount,
  onSignOut,
  onSelectGame,
  onOpenNotesForGame,
  onOpenSuratKeterangan,
  onOpenLevelCertificate,
}: GamePortalMenuProps) {
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<'ALL' | LevelId>('ALL');
  const [copiedUid, setCopiedUid] = useState(false);
  const [profileSavedFlash, setProfileSavedFlash] = useState(false);

  const games = [
    {
      id: 'TECH' as GameId,
      babLabel: 'Bab 1 · Tren Teknologi & Studio Gim',
      title: 'Lintas Era Digital: Misi Studio Gim & Perangkat Lunak',
      description:
        'Cocokkan tren teknologi modern (AI, IoT, VR, Cyber Security), sortir perangkat lunak, rakit engine & genre gim, lalu uji Elemen Formal vs Dramatis.',
      image: TECH_HERO_IMAGE,
      imageAlt: 'Ilustrasi Studio Gim Lintas Era Digital',
      icon: Gamepad2,
      unit: 'Pos',
      progress: techProgress,
      ctaLabel: techProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'IND4' as GameId,
      babLabel: 'Bab 1 · Industri 4.0 & Isu PLG',
      title: 'Komandan Pabrik 4.0: Misi Penyelamatan Kota Siber',
      description:
        'Pulihkan generator Revolusi Industri 1.0–4.0, aktifkan IoT Nusantara (eFishery, Gowes, Qlue, Hara), Cloud lokal, Fraud Detection, 3D Print, dan etika PLG.',
      image: IND4_CITY_IMAGE,
      imageAlt: 'Ilustrasi Kota Siber untuk Misi Komandan Pabrik 4.0',
      icon: Factory,
      unit: 'Sektor',
      progress: ind4Progress,
      ctaLabel: ind4Progress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'ETHICS' as GameId,
      babLabel: 'Bab 1 · Isu Industri PLG & HAKI',
      title: 'Penjaga Etika & Masa Depan PLG: Misi Isu Industri',
      description:
        'Hadapi dilema kecanduan gim, risiko keamanan IoT, Cloud Computing, 6 fungsi & 5 komponen TI, 5V Big Data, dan kasus hak cipta kode (HAKI).',
      image: ETHICS_HERO_IMAGE,
      imageAlt: 'Ilustrasi Gerbang Etika Digital dan HAKI',
      icon: Scale,
      unit: 'Pos',
      progress: ethicsProgress,
      ctaLabel: ethicsProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'HAKI' as GameId,
      babLabel: 'Bab 1 · HAKI, Lisensi, & Technopreneurship',
      title: 'Benteng Hak Cipta & Lisensi: Misi Penjaga HAKI',
      description:
        'Kuasai manfaat HAKI, 4 pilar KI & UU-nya, 7 kategori lisensi software, patroli anti-plagiasi/pembajakan, hingga Menara Technopreneur.',
      image: HAKI_HERO_IMAGE,
      imageAlt: 'Ilustrasi Benteng Hak Cipta dan Lisensi Penjaga HAKI',
      icon: ShieldCheck,
      unit: 'Pos',
      progress: hakiProgress,
      ctaLabel: hakiProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'STARTUP' as GameId,
      babLabel: 'Bab 1 · Profesi, Branding & Technopreneur',
      title: 'Rintis Startup PLG: Misi Karier & Technopreneur',
      description:
        'Susun kabinet C-Level (CEO–COO), tugaskan 10 profesi teknis PLG, bangun Personal Branding, inkubasi ide bisnis (Hobi, Malas, Sulit), & Demo Day.',
      image: STARTUP_HERO_IMAGE,
      imageAlt: 'Ilustrasi Studio Startup PLG untuk Misi Karier dan Technopreneur',
      icon: Briefcase,
      unit: 'Pos',
      progress: startupProgress,
      ctaLabel: startupProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'COMPETENCY_BAB1' as GameId,
      babLabel: 'Bab 1 · Passion, Visi & Uji Kompetensi',
      title: 'Arena Uji Kompetensi PLG: Misi Passion, Visi & Tren Industri',
      description:
        'Kuasai Passion vs Vision, Personal Branding, IoT Cloud, Big Data 5V, Industri 4.0, 5 Genre & 5 Dampak Positif Gim, Hak Cipta otomatis, profesi PLG, Malware, & 10 Soal Uji Kompetensi Bab 1.',
      image: COMP_BAB1_HERO_IMAGE,
      imageAlt: 'Ilustrasi Arena Uji Kompetensi PLG dengan Kompas Passion, Visi, IoT Cloud, dan Big Data 5V',
      icon: Compass,
      unit: 'Pos',
      progress: compBab1Progress,
      ctaLabel: compBab1Progress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
    },
    {
      id: 'K3LH' as GameId,
      babLabel: 'Bab 2 · K3LH Praktik Komputer',
      title: 'Penjaga Lab Aman: Misi K3LH Praktik Komputer',
      description:
        'Inspeksi 6 port perangkat, jalankan urutan baku Booting & Shut Down, serta bersihkan zona meja dari makanan (semut) dan minuman (korsleting).',
      image: K3LH_HERO_IMAGE,
      imageAlt: 'Ilustrasi Laboratorium Komputer Aman K3LH',
      icon: HardHat,
      unit: 'Pos',
      progress: k3lhProgress,
      ctaLabel: k3lhProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'HAZARD' as GameId,
      babLabel: 'Bab 2 · Bahaya & Tanda Bahaya K3LH',
      title: 'Detektif Risiko & Tanda Bahaya: Misi Keselamatan Kerja',
      description:
        'Deteksi tindakan vs lingkungan tidak aman, klasifikasi Bahaya Khusus/Umum & sifat luka, pasang rambu gambar/warna/kata-kata, serta aktifkan alarm darurat.',
      image: HAZARD_HERO_IMAGE,
      imageAlt: 'Ilustrasi Detektif Risiko memeriksa rambu Pintu Darurat dan keselamatan bengkel lab',
      icon: ShieldAlert,
      unit: 'Pos',
      progress: hazardProgress,
      ctaLabel: hazardProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'EMERGENCY' as GameId,
      babLabel: 'Bab 2 · Prosedur Keadaan Darurat K3LH',
      title: 'Tim Tanggap Darurat K3LH: Misi Penyelamatan Zona Kerja',
      description:
        'Lengkapi 5 aspek prosedur darurat, pilah Kategori 1–3, jaga ketenangan, serta kuasai sikap, pengetahuan, dan keterampilan APAR, alarm kebakaran, & P3K.',
      image: EMERGENCY_HERO_IMAGE,
      imageAlt: 'Ilustrasi Tim Tanggap Darurat K3LH memeriksa APAR, alarm kebakaran, dan kotak P3K',
      icon: Flame,
      unit: 'Pos',
      progress: emergencyProgress,
      ctaLabel: emergencyProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'BUDAYA5R' as GameId,
      babLabel: 'Bab 2 · Budaya Kerja Industri 5R / 5S',
      title: 'Master Budaya 5R: Misi Bengkel & Lab Rapi',
      description:
        'Terapkan Ringkas (Seiri), Rapi (Seiton), Resik (Seiso), Rawat (Seiketsu), & Rajin (Shitsuke) serta cegah kecelakaan kerja berkerugian material dan moril.',
      image: BUDAYA5R_HERO_IMAGE,
      imageAlt: 'Ilustrasi bengkel dan laboratorium komputer menerapkan budaya kerja 5R',
      icon: Sparkles,
      unit: 'Pos',
      progress: budaya5rProgress,
      ctaLabel: budaya5rProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'ERGONOMICS' as GameId,
      babLabel: 'Bab 2 · Ergonomi & Pencegahan Kecelakaan',
      title: 'Arsitek Lab Ergonomis: Misi Pencegahan Kecelakaan Kerja',
      description:
        'Analisis penyebab kecelakaan kerja, kalibrasi interaktif postur duduk (siku >90°, jarak 45–60 cm), ergonomi monitor/keyboard/mouse, dan inspeksi ruang lab.',
      image: ERGONOMICS_HERO_IMAGE,
      imageAlt: 'Ilustrasi stasiun kerja laboratorium komputer ergonomis',
      icon: MonitorCheck,
      unit: 'Pos',
      progress: ergonomicsProgress,
      ctaLabel: ergonomicsProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'K3LH_COMPETENCY' as GameId,
      babLabel: 'Bab 2 · Uji Kompetensi K3LH & Tanggap Darurat',
      title: 'Komando K3LH & Tanggap Darurat: Misi Uji Kompetensi Keselamatan Kerja',
      description:
        'Kuasai sasaran K3 & sanitasi, 4 prinsip keadaan darurat, prosedur SOP/APD & 5R usai bekerja, bahaya Fisik vs Ergonomis, kerugian Heinrich, Darurat Kategori I, & 10 Soal Uji Kompetensi Bab 2.',
      image: K3LH_COMP_HERO_IMAGE,
      imageAlt: 'Ilustrasi Komando K3LH dan Tanggap Darurat memeriksa rambu keselamatan dan APAR',
      icon: HardHat,
      unit: 'Pos',
      progress: k3lhCompProgress,
      ctaLabel: k3lhCompProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
    },
    {
      id: 'QA_PM' as GameId,
      babLabel: 'Bab 3 · Budaya Mutu & Manajemen Proyek PLG',
      title: 'Inspektur Mutu & Manajer Proyek PLG: Misi Rilis Sempurna',
      description:
        'Audit produk intangible & pengujian berjenjang, susun tim independen Top-Down/Bottom-Up, bedah kode Whitebox, uji Blackbox, serta kelola proyek PMI.',
      image: QA_PM_HERO_IMAGE,
      imageAlt: 'Ilustrasi studio Inspektur Mutu dan Manajemen Proyek PLG',
      icon: ClipboardCheck,
      unit: 'Pos',
      progress: qaPmProgress,
      ctaLabel: qaPmProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'STUDIO_MARKET' as GameId,
      babLabel: 'Bab 3 · Proses PLG, GDLC, & Pemasaran',
      title: 'Studio & Pasar Digital: Misi Proses PLG, GDLC & Pemasaran',
      description:
        'Kuasai 5 kerangka proses RPL & RPPL, model Waterfall/Inkremental/Reuse & distro, 6 fase GDLC, serta strategi pemasaran 4P + 4C daring dan luring.',
      image: STUDIO_MARKET_HERO_IMAGE,
      imageAlt: 'Ilustrasi studio pengembangan perangkat lunak dan gim terhubung ke panggung peluncuran digital',
      icon: Rocket,
      unit: 'Pos',
      progress: studioMarketProgress,
      ctaLabel: studioMarketProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'PROJECT_CMD' as GameId,
      babLabel: 'Bab 3 · Manajemen Proyek PLG & Kebutuhan',
      title: 'Komandan Proyek PLG: Misi Ruang Lingkup, Waktu & Biaya',
      description:
        'Seimbangkan Triple Constraint (Scope, Time, Cost), kuasai proyek PMI, 5 fase siklus hidup (Inisiasi hingga Penutupan), & Rekayasa Kebutuhan pelanggan.',
      image: PROJECT_CMD_HERO_IMAGE,
      imageAlt: 'Ilustrasi Ruang Kendali Komandan Proyek PLG dengan Segitiga Triple Constraint',
      icon: FolderKanban,
      unit: 'Pos',
      progress: projectCmdProgress,
      ctaLabel: projectCmdProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'REQ_DET' as GameId,
      babLabel: 'Bab 3 · Rekayasa Kebutuhan PLG',
      title: 'Detektif Kebutuhan PLG: Misi Keinginan Klien & Sistem',
      description:
        'Pahami makna kebutuhan (Young), pilah Kebutuhan Pengguna vs Sistem & Fungsional vs Non-Fungsional, serta tuntaskan 6 tahap Permulaan hingga Validasi.',
      image: REQ_DET_HERO_IMAGE,
      imageAlt: 'Ilustrasi Ruang Detektif Kebutuhan PLG yang menyelaraskan klien dan sistem',
      icon: Search,
      unit: 'Pos',
      progress: reqDetProgress,
      ctaLabel: reqDetProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'BAB3_COMPETENCY' as GameId,
      babLabel: 'Bab 3 · 5W1H Minimarket & Uji Kompetensi Bab 3',
      title: 'Komando Proses Bisnis PLG: Misi 5W1H Minimarket & Uji Kompetensi Bab 3',
      description:
        'Susun Kanvas 5W1H sistem penjualan minimarket (What, Why, How, Who, Where, When), evaluasi siklus GDLC Gim Ular Tangga, uji Whitebox vs Blackbox, & taklukkan Sidang Uji Kompetensi Bab 3.',
      image: BAB3_COMP_HERO_IMAGE,
      imageAlt: 'Ilustrasi Komando Proses Bisnis PLG dengan Kanvas 5W1H Minimarket dan papan GDLC Ular Tangga',
      icon: Store,
      unit: 'Pos',
      progress: bab3CompProgress,
      ctaLabel: bab3CompProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
    },
    {
      id: 'CASE_WORKSHOP' as GameId,
      babLabel: 'Bab 4 · Piranti Pengembangan & OS',
      title: 'Bengkel CASE & Piranti Lunak: Misi Menertibkan Proyek PLG',
      description:
        'Kuasai 4 langkah persiapan & keuntungan/risiko CASE, petakan Upper/Lower/Integrated CASE, 13 jenis CASE Tools (StarUML–Bugzilla), & peran Sistem Operasi.',
      image: CASE_HERO_IMAGE,
      imageAlt: 'Ilustrasi Bengkel CASE dan Piranti Lunak Pengembangan PLG',
      icon: Wrench,
      unit: 'Pos',
      progress: caseWorkshopProgress,
      ctaLabel: caseWorkshopProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'OS_GUARDIAN' as GameId,
      babLabel: 'Bab 4 · Ragam Sistem Operasi & Aset Gim',
      title: 'Penjaga Kernel & Ekosistem OS: Misi Ragam Sistem Operasi',
      description:
        'Kuasai Kernel Mode vs User Mode, CLI ke GUI, Windows, Unix, Linux, MacOS, Chrome OS, iOS, Android, OS klasik, serta tata kelola aset gim bebas tumpang tindih.',
      image: OS_HERO_IMAGE,
      imageAlt: 'Ilustrasi Ruang Kendali Penjaga Kernel dan Ekosistem Sistem Operasi',
      icon: Layers,
      unit: 'Pos',
      progress: osGuardianProgress,
      ctaLabel: osGuardianProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'ASSET_CURATOR' as GameId,
      babLabel: 'Bab 4 · Pengelolaan Aset Gim',
      title: 'Kurator Aset Gim: Misi Gudang & Pipeline Produksi',
      description:
        'Kelola aset reusable bebas tumpang tindih, bandingkan alat manual vs platform manajemen (Unity, Unreal, ioMoVo, echo3D), 3 alasan I/O Software, & 4 fitur wajib.',
      image: ASSET_CURATOR_HERO_IMAGE,
      imageAlt: 'Ilustrasi Gudang dan Pipeline Produksi Kurator Aset Gim',
      icon: Archive,
      unit: 'Pos',
      progress: assetCuratorProgress,
      ctaLabel: assetCuratorProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'UI_STUDIO' as GameId,
      babLabel: 'Bab 4 · Antarmuka UI & Algoritma',
      title: 'Studio Arsitektur UI: Misi Antarmuka Ramah Pengguna',
      description:
        'Kuasai 7 jenis UI & 16 prinsip Mayhew, uji live preview tata letak Moreno, warna Additive RGB vs Subtractive CMYK, tipografi, & logika algoritma dasar.',
      image: UI_STUDIO_HERO_IMAGE,
      imageAlt: 'Ilustrasi Stasiun Kerja Studio Arsitektur UI Desktop dan Mobile',
      icon: LayoutTemplate,
      unit: 'Pos',
      progress: uiStudioProgress,
      ctaLabel: uiStudioProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'ALGO_ARCHITECT' as GameId,
      babLabel: 'Bab 4 · Dasar Algoritma Pemrograman',
      title: 'Arsitek Logika & Algoritma: Misi Menaklukkan Kode Semu & Alur Program',
      description:
        'Kuasai 5 fitur Knuth, pseudocode & flowchart, tipe data/operator (div/mod/XOR/record), runtutan & if/case, loop For/While/Repeat, serta Procedure vs Function.',
      image: ALGO_HERO_IMAGE,
      imageAlt: 'Ilustrasi Menara Kendali Arsitek Logika dan Algoritma dengan Flowchart dan Pseudocode',
      icon: GitBranch,
      unit: 'Pos',
      progress: algoArchitectProgress,
      ctaLabel: algoArchitectProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'DB' as GameId,
      babLabel: 'Bab 4 · Basis Data',
      title: 'Petualangan Arsiparis Kota Pustaka: Misi Basis Data',
      description:
        'Pisahkan memori volatile vs basis data, susun komponen DBMS, kelompokkan SQL (DDL/DML/DCL), dan uji relasi One-to-Many TKategori–TBuku.',
      image: ASSETS.heroCity,
      imageAlt: 'Ilustrasi Kota Pustaka untuk Misi Basis Data',
      icon: Database,
      unit: 'Pos',
      progress: dbProgress,
      ctaLabel: dbProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'BAB4_COMPETENCY' as GameId,
      babLabel: 'Bab 4 · Uji Kompetensi Piranti & Logika PLG',
      title: 'Komando Piranti & Logika PLG: Misi Uji Kompetensi Bab 4',
      description:
        'Kuasai DBMS & DDL, keuntungan CASE, fungsi & OS stand alone, 3 alasan aset gim vs alat manual, jenis UI vs Direct Manipulation, Additive RGB, legibility, & 15 soal Uji Kompetensi Bab 4.',
      image: BAB4_COMP_HERO_IMAGE,
      imageAlt: 'Ilustrasi Komando Piranti dan Logika PLG Uji Kompetensi Bab 4',
      icon: Award,
      unit: 'Pos',
      progress: bab4CompProgress,
      ctaLabel: bab4CompProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
    },
    {
      id: 'CPP_LAB' as GameId,
      babLabel: 'Bab 5 · Penggunaan Tipe Data & Identifier C++',
      title: 'Lab Kompilator C++: Misi Tipe Data, Operator & Ekspresi Logika',
      description:
        'Bedah int, float, char, bool, int a[12], variabel vs konstanta, prioritas * / % vs kurung, relasi ==/!=, &&/||, assignment kanan-ke-kiri, & negasi (!).',
      image: CPP_HERO_IMAGE,
      imageAlt: 'Ilustrasi Laboratorium Kompilator C++ dengan blok memori tipe data dan gerbang logika',
      icon: Terminal,
      unit: 'Pos',
      progress: cppLabProgress,
      ctaLabel: cppLabProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'SEQ_CPP' as GameId,
      babLabel: 'Bab 5 · Struktur Sekuensial C++',
      title: 'Jalur Sekuensial C++: Misi Eksekusi Berurutan & Konversi Data',
      description:
        'Kuasai eksekusi satu-per-satu tanpa pengulangan, susun Input→Proses→Output Luas Segitiga & Balok, konversi 3728 detik (jam, menit, detik), & uji sensitivitas urutan baris.',
      image: SEQ_HERO_IMAGE,
      imageAlt: 'Ilustrasi Jalur Sekuensial C++ dengan alur eksekusi berurutan dan gerbang konversi data',
      icon: ListOrdered,
      unit: 'Pos',
      progress: seqCppProgress,
      ctaLabel: seqCppProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'BRANCH_CPP' as GameId,
      babLabel: 'Bab 5 · Struktur Kontrol Percabangan C++',
      title: 'Persimpangan Logika C++: Misi Struktur Kontrol Percabangan',
      description:
        'Kuasai if/if-else (batas nilai >70 & diskon Payung), rantai else if (positif/negatif/nol), Nested IF komisi salesman, switch-case (int/char/bool, break, default), serta == vs =.',
      image: BRANCH_HERO_IMAGE,
      imageAlt: 'Ilustrasi Persimpangan Logika C++ dengan jalur cabang true/false dan selektor switch-case',
      icon: GitFork,
      unit: 'Pos',
      progress: branchCppProgress,
      ctaLabel: branchCppProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'LOOP_CPP' as GameId,
      babLabel: 'Bab 5 · Struktur Kontrol Perulangan C++',
      title: 'Mesin Iterasi C++: Misi Struktur Kontrol Perulangan',
      description:
        'Kuasai 4 bagian loop (cegah infinite loop), FOR menaik/menurun, WHILE (akumulator T, N, X) vs DO...WHILE (15x "C++", menu & login), Nested Loop 1234 & #, serta Array vs List/Stack.',
      image: LOOP_HERO_IMAGE,
      imageAlt: 'Ilustrasi Mesin Iterasi C++ dengan lintasan siklus FOR, WHILE, DO WHILE, dan matriks nested loop',
      icon: Repeat,
      unit: 'Pos',
      progress: loopCppProgress,
      ctaLabel: loopCppProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'SD' as GameId,
      babLabel: 'Bab 5 · Struktur Data',
      title: 'Ekspedisi Memori & Rantai Data: Misi Struktur Data',
      description:
        'Kuasai struktur statis vs dinamis, rak array 1D–3D, rangkai pointer Single Linked List, serta simulasikan operasi Push & Pop Stack (LIFO).',
      image: SD_HERO_IMAGE,
      imageAlt: 'Ilustrasi Gudang Memori dan Jembatan Node',
      icon: Cpu,
      unit: 'Pos',
      progress: sdProgress,
      ctaLabel: sdProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-blue-600 text-white hover:bg-blue-700',
    },
    {
      id: 'BAB5_COMPETENCY' as GameId,
      babLabel: 'Bab 5 · Uji Kompetensi Struktur Program C++',
      title: 'Komando Struktur Program C++: Misi Uji Kompetensi Bab 5',
      description:
        'Kuasai tipe data C++, variabel, array 1D & multidimensi, if-else if suhu zat, Nested IF, loop FOR & DO WHILE, pelacakan T/N/X, Stack Push/Pop, & 10 soal Uji Kompetensi Bab 5.',
      image: BAB5_COMP_HERO_IMAGE,
      imageAlt: 'Ilustrasi Komando Struktur Program C++ Uji Kompetensi Bab 5',
      icon: Terminal,
      unit: 'Pos',
      progress: bab5CompProgress,
      ctaLabel: bab5CompProgress.completedCount > 0 ? 'Lanjutkan Misi' : 'Mainkan Misi',
      ctaClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
    },
  ];

  const gameById = Object.fromEntries(games.map((g) => [g.id, g])) as Record<
    GameId,
    (typeof games)[number]
  >;

  const isIdCompleted = (id: GameId) =>
    gameById[id].progress.completedCount >= gameById[id].progress.totalStages;

  const totalCompletedMissions = games.filter((g) => isIdCompleted(g.id)).length;
  const totalXpAll = games.reduce((sum, g) => sum + g.progress.xp, 0);
  const completedLevelsCount = LEVEL_DEFINITIONS.filter((lvl) =>
    lvl.gameIds.every((id) => isIdCompleted(id)),
  ).length;

  const visibleLevels =
    selectedLevelFilter === 'ALL'
      ? LEVEL_DEFINITIONS
      : LEVEL_DEFINITIONS.filter((lvl) => lvl.id === selectedLevelFilter);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              Arena Misi Informatika
            </span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">|</span>
            <span className="text-xs font-medium text-slate-600">
              {userEmail} ·{' '}
              <span className={isAdmin ? 'font-bold text-amber-700' : 'font-semibold text-blue-700'}>
                {isAdmin ? 'Admin / Guru' : 'Peserta Didik'}
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                soundEnabled
                  ? 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
              aria-label={soundEnabled ? 'Nonaktifkan audio misi' : 'Aktifkan audio misi'}
              title={soundEnabled ? 'Audio Misi Aktif (klik untuk nonaktifkan)' : 'Audio Misi Nonaktif (klik untuk aktifkan)'}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{soundEnabled ? 'Audio Aktif' : 'Audio Mati'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenReports}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"
            >
              <FileText className="h-3.5 w-3.5" />
              Menu Laporan
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdminVault}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400"
              >
                <Database className="h-3.5 w-3.5" />
                Wadah Data Hasil Admin/Guru
              </button>
            )}
            <button
              type="button"
              onClick={onSwitchAccount}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Users className="h-3.5 w-3.5 text-blue-600" />
              Ganti Akun
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-rose-50 hover:text-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:py-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold text-blue-700">
              Menu Pilihan Game Petualangan Edukatif · 5 Level Terstruktur PPLG
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              Pilih Level &amp; Misi Petualangan Belajar Anda
            </h1>
            <p className="text-base leading-relaxed text-slate-600">
              Tiga puluh petualangan interaktif disusun dalam 5 Level pembelajaran (termasuk{' '}
              <span className="font-semibold text-slate-800">Uji Kompetensi</span> di setiap akhir
              level). Seluruh misi dan pos terkunci dan dikerjakan secara{' '}
              <span className="font-semibold text-slate-800">berurutan</span>—tuntaskan misi aktif
              untuk membuka misi berikutnya serta lanjut ke level selanjutnya, raih{' '}
              <span className="font-semibold text-slate-800">Surat Keterangan Misi</span>, dan
              buka <span className="font-semibold text-slate-800">Sertifikat Akhir Level</span>.
            </p>
          </div>

          {/* Summary Progress Counter */}
          <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center tabular-nums shrink-0">
            <div className="px-2">
              <p className="text-xs font-medium text-slate-500">Surat Keterangan</p>
              <p className="font-display mt-1 text-xl font-bold text-blue-700">
                {totalCompletedMissions}/{games.length}
              </p>
            </div>
            <div className="border-x border-slate-200 px-3">
              <p className="text-xs font-medium text-slate-500">Sertifikat Level</p>
              <p className="font-display mt-1 text-xl font-bold text-amber-600">
                {completedLevelsCount}/{LEVEL_DEFINITIONS.length}
              </p>
            </div>
            <div className="px-2">
              <p className="text-xs font-medium text-slate-500">Total Skor</p>
              <p className="font-display mt-1 text-xl font-bold text-slate-900">{totalXpAll} XP</p>
            </div>
          </div>
        </div>

        {/* Teacher Evaluation Feedback Banner if present */}
        {teacherNote && teacherNote.trim().length > 0 && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4">
            <MessageSquareText className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-amber-900">Catatan Evaluasi dari Guru / Admin</p>
              <p className="text-sm leading-relaxed text-amber-950">{teacherNote}</p>
            </div>
          </div>
        )}

        {/* Participant Profile Bar + Level Tabs */}
        <div className="mt-7 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="grid gap-4 border-b border-slate-100 pb-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <UserCheck className="h-3.5 w-3.5 text-blue-600" />
                  Nama Peserta (Untuk Sertifikat &amp; Rekap Guru)
                </span>
                <input
                  type="text"
                  value={learnerProfile.studentName}
                  onChange={(e) =>
                    onUpdateLearnerProfile({ ...learnerProfile, studentName: e.target.value })
                  }
                  placeholder="Tulis nama lengkap Anda"
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </label>
            </div>
            <div className="lg:col-span-3">
              <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
                <span className="font-semibold text-slate-800">Kelas / Rombel</span>
                <input
                  type="text"
                  value={learnerProfile.schoolClass}
                  onChange={(e) =>
                    onUpdateLearnerProfile({ ...learnerProfile, schoolClass: e.target.value })
                  }
                  placeholder="Contoh: X PPLG 1"
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-5">
              <button
                type="button"
                onClick={() => {
                  onSaveLearnerProfile();
                  setProfileSavedFlash(true);
                  setTimeout(() => setProfileSavedFlash(false), 2000);
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Save className="h-3.5 w-3.5" />
                {profileSavedFlash ? 'Profil Tersimpan' : 'Simpan Profil ke Cloud'}
              </button>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(userUid);
                  setCopiedUid(true);
                  setTimeout(() => setCopiedUid(false), 2000);
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
                title="Salin ID Akun (untuk pemberian akses guru/admin tambahan)"
              >
                <ClipboardCopy className="h-3.5 w-3.5" />
                {copiedUid ? 'ID Tersalin' : 'Salin ID Akun'}
              </button>
            </div>
          </div>

          {/* Level Filter Navigation */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedLevelFilter('ALL')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedLevelFilter === 'ALL'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Semua Level ({games.length} Misi)
            </button>
            {LEVEL_DEFINITIONS.map((lvl) => {
              const doneInLevel = lvl.gameIds.filter((id) => isIdCompleted(id)).length;
              const unlockedLvl = isLevelUnlocked(lvl.id, isIdCompleted, progressionSettings);
              const isSelected = selectedLevelFilter === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSelectedLevelFilter(lvl.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors tabular-nums ${
                    isSelected
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {!unlockedLvl && (
                    <Lock
                      className={`h-3 w-3 ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}
                    />
                  )}
                  <span>Level {lvl.id}</span>
                  <span className={isSelected ? 'text-blue-100' : 'text-slate-400'}>
                    ({doneInLevel}/{lvl.gameIds.length})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Level Sections */}
        <div className="mt-8 space-y-12">
          {visibleLevels.map((levelDef) => {
            const levelGames = levelDef.gameIds.map((id) => gameById[id]);
            const levelUnlocked = isLevelUnlocked(levelDef.id, isIdCompleted, progressionSettings);
            const requiredInThisLevel = getRequiredGamesForLevel(levelDef.id, progressionSettings);
            const requiredInPrevLevel =
              levelDef.id > 1
                ? getRequiredGamesForLevel((levelDef.id - 1) as LevelId, progressionSettings)
                : 0;
            const doneTotalInPrevLevel =
              levelDef.id > 1
                ? countCompletedTotalGamesInLevel((levelDef.id - 1) as LevelId, isIdCompleted)
                : 0;
            const remainingForComp = levelGames.filter(
              (g) => g.id !== levelDef.competencyGameId && !isIdCompleted(g.id),
            ).length;
            const compGame = gameById[levelDef.competencyGameId];
            const isCompDone = isIdCompleted(levelDef.competencyGameId);
            const isCompUnlocked = isMissionUnlocked(
              levelDef.competencyGameId,
              isIdCompleted,
              progressionSettings,
            );
            const completedMissionsCount = levelGames.filter((g) => isIdCompleted(g.id)).length;
            const totalLevelMissions = levelGames.length;
            const isLevelCompleted = completedMissionsCount === totalLevelMissions;
            const levelTotalXp = levelGames.reduce((sum, g) => sum + g.progress.xp, 0);
            const remainingMissions = totalLevelMissions - completedMissionsCount;

            return (
              <section key={levelDef.id} className="space-y-5">
                {/* Level Header Banner */}
                <div
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-5 lg:flex-row lg:items-center ${
                    levelUnlocked
                      ? 'border-slate-200 bg-white'
                      : 'border-slate-200 bg-slate-100/80'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-blue-700">
                      <span>{levelDef.code}</span>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="text-slate-600">{levelDef.curriculumRange}</span>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="text-emerald-700 tabular-nums">
                        {completedMissionsCount}/{totalLevelMissions} Misi Tuntas
                      </span>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="text-slate-700 tabular-nums">{levelTotalXp} XP</span>
                      {levelDef.id < 5 && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">·</span>
                          <span className="text-blue-700 tabular-nums">
                            Syarat Lanjut Level {levelDef.id + 1}:{' '}
                            {Math.min(completedMissionsCount, requiredInThisLevel)}/
                            {requiredInThisLevel} Game
                          </span>
                        </>
                      )}
                      {!levelUnlocked && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <Lock className="h-3 w-3" />
                            Terkunci ({doneTotalInPrevLevel}/{requiredInPrevLevel} Game Level{' '}
                            {levelDef.id - 1})
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {levelDef.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-slate-600">{levelDef.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {isCompUnlocked ? (
                      <button
                        type="button"
                        onClick={() => onSelectGame(levelDef.competencyGameId)}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-4 py-2.5 text-xs font-bold transition-colors tabular-nums ${
                          isCompDone
                            ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        <ClipboardCheck className="h-4 w-4" />
                        {isCompDone
                          ? `Uji Kompetensi Level ${levelDef.id} Tuntas`
                          : compGame.progress.completedCount > 0
                            ? `Lanjutkan Uji Kompetensi (${compGame.progress.completedCount}/${compGame.progress.totalStages})`
                            : `Uji Kompetensi Level ${levelDef.id}`}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title={
                          !levelUnlocked
                            ? `Selesaikan minimal ${requiredInPrevLevel} misi berurutan di Level ${levelDef.id - 1} terlebih dahulu`
                            : `Selesaikan ${remainingForComp} misi sebelumnya di Level ${levelDef.id} secara berurutan untuk membuka Uji Kompetensi`
                        }
                        className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-500 tabular-nums"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        {!levelUnlocked
                          ? `Uji Kompetensi Level ${levelDef.id} (Terkunci)`
                          : `Uji Kompetensi Level ${levelDef.id} (Sisa ${remainingForComp} Misi)`}
                      </button>
                    )}

                    {isLevelCompleted ? (
                      <button
                        type="button"
                        onClick={() => onOpenLevelCertificate(levelDef.id)}
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400"
                      >
                        <Award className="h-4 w-4" />
                        Buka Sertifikat Level {levelDef.id}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title={`Tuntaskan ${remainingMissions} misi lagi untuk membuka Sertifikat Level ${levelDef.id}`}
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-500"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        Sertifikat Level {levelDef.id} (Sisa {remainingMissions} Misi)
                      </button>
                    )}
                  </div>
                </div>

                {/* Mission Cards Grid */}
                <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {levelGames.map((game, idxInLevel) => {
                    const Icon = game.icon;
                    const orderNumber = getMissionOrderNumber(game.id);
                    const isMissionCompleted = isIdCompleted(game.id);
                    const isUnlocked = isMissionUnlocked(
                      game.id,
                      isIdCompleted,
                      progressionSettings,
                    );
                    const isCurrentNext = isUnlocked && !isMissionCompleted;
                    const isCompetencyCard = game.id === levelDef.competencyGameId;
                    const prevInLevelId = idxInLevel > 0 ? levelDef.gameIds[idxInLevel - 1] : null;
                    const lockReason = !levelUnlocked
                      ? `Terkunci. Selesaikan minimal ${requiredInPrevLevel} misi berurutan di Level ${levelDef.id - 1} untuk membuka Level ${levelDef.id}.`
                      : prevInLevelId
                        ? `Terkunci. Selesaikan Misi ${getMissionOrderNumber(prevInLevelId)} (${MISSION_TITLES[prevInLevelId]}) terlebih dahulu secara berurutan.`
                        : 'Selesaikan level sebelumnya secara berurutan untuk mengaktifkan misi ini.';

                    return (
                      <article
                        key={game.id}
                        className={`flex flex-col justify-between overflow-hidden rounded-xl border transition-colors ${
                          isMissionCompleted
                            ? 'border-emerald-300 bg-white hover:border-emerald-400'
                            : isCurrentNext
                              ? isCompetencyCard
                                ? 'border-amber-400 bg-white ring-2 ring-amber-100'
                                : 'border-blue-500 bg-white ring-2 ring-blue-100'
                              : 'border-slate-200 bg-slate-100/75 opacity-80'
                        }`}
                      >
                        <div>
                          <div className="relative h-52 overflow-hidden border-b border-slate-200 bg-slate-100">
                            <img
                              src={game.image}
                              alt={game.imageAlt}
                              referrerPolicy="no-referrer"
                              className={`h-full w-full object-cover ${
                                isUnlocked ? '' : 'grayscale opacity-75'
                              }`}
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent p-5 text-white">
                              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-300">
                                <Icon className="h-4 w-4 shrink-0" />
                                <span>
                                  Misi {orderNumber} · {game.babLabel}
                                </span>
                              </div>
                              <h3 className="font-display mt-1 text-lg font-bold leading-snug">
                                {game.title}
                              </h3>
                            </div>
                          </div>

                          <div className="space-y-3 p-5">
                            <p className="text-sm leading-relaxed text-slate-600">
                              {game.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600 tabular-nums">
                              <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                                Progres: {game.progress.completedCount}/{game.progress.totalStages}{' '}
                                {game.unit}
                              </span>
                              <span className="text-slate-300" aria-hidden="true">·</span>
                              <span>{game.progress.xp} XP</span>
                              <span className="text-slate-300" aria-hidden="true">·</span>
                              {isMissionCompleted ? (
                                <span className="font-semibold text-emerald-700">Tuntas</span>
                              ) : isUnlocked ? (
                                <span className="font-semibold text-blue-700">Terbuka</span>
                              ) : (
                                <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                                  <Lock className="h-3 w-3" />
                                  Terkunci
                                </span>
                              )}
                            </div>

                            {!isUnlocked && (
                              <p className="text-xs leading-relaxed text-slate-500">{lockReason}</p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={!isUnlocked}
                              onClick={() => onOpenNotesForGame(game.id)}
                              title={isUnlocked ? 'Buka ringkasan materi misi ini' : lockReason}
                              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                                isUnlocked
                                  ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                                  : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                              }`}
                            >
                              <BookOpen
                                className={`h-3.5 w-3.5 ${
                                  isUnlocked ? 'text-blue-600' : 'text-slate-400'
                                }`}
                              />
                              Materi
                            </button>
                            {isMissionCompleted && (
                              <button
                                type="button"
                                onClick={() => onOpenSuratKeterangan(game.id)}
                                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
                                title="Buka Surat Keterangan Penyelesaian Misi"
                              >
                                <FileBadge2 className="h-3.5 w-3.5 text-emerald-700" />
                                Surat Ket.
                              </button>
                            )}
                          </div>
                          {isUnlocked ? (
                            <button
                              type="button"
                              onClick={() => onSelectGame(game.id)}
                              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                                isMissionCompleted
                                  ? 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                                  : game.ctaClass
                              }`}
                            >
                              {isMissionCompleted ? 'Ulangi Misi' : game.ctaLabel}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled
                              title={lockReason}
                              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-not-allowed rounded-lg bg-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-500"
                            >
                              <Lock className="h-3.5 w-3.5" />
                              Terkunci
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
