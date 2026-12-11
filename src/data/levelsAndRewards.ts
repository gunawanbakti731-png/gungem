import { GameId, LearnerProfile, LevelId } from '../types/game';

export interface LevelDefinition {
  id: LevelId;
  code: string;
  title: string;
  subtitle: string;
  curriculumRange: string;
  certificateTitle: string;
  competencySummary: string;
  competencyGameId: GameId;
  gameIds: GameId[];
}

export const LEARNER_PROFILE_STORAGE_KEY = 'pplg_arena_learner_profile_v1';

export const DEFAULT_LEARNER_PROFILE: LearnerProfile = {
  studentName: 'Peserta Didik PPLG',
  schoolClass: 'X PPLG',
};

export function loadLearnerProfile(): LearnerProfile {
  try {
    const raw = localStorage.getItem(LEARNER_PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_LEARNER_PROFILE;
    const parsed = JSON.parse(raw) as Partial<LearnerProfile>;
    return {
      studentName:
        typeof parsed.studentName === 'string' && parsed.studentName.trim().length > 0
          ? parsed.studentName
          : DEFAULT_LEARNER_PROFILE.studentName,
      schoolClass:
        typeof parsed.schoolClass === 'string' && parsed.schoolClass.trim().length > 0
          ? parsed.schoolClass
          : DEFAULT_LEARNER_PROFILE.schoolClass,
    };
  } catch {
    return DEFAULT_LEARNER_PROFILE;
  }
}

export const LEVEL_DEFINITIONS: LevelDefinition[] = [
  {
    id: 1,
    code: 'LEVEL 1',
    title: 'Level 1 · Dunia Kerja & Industri Digital PLG',
    subtitle: 'Bab 1 — Tren Teknologi, Industri 4.0, Etika, HAKI, Startup, & Uji Kompetensi Level 1',
    curriculumRange: 'Misi 1–6',
    certificateTitle: 'Sertifikat Kompetensi Dasar Dunia Kerja & Ekosistem Industri PPLG (Level 1)',
    competencySummary:
      'Menuntaskan 6 misi pembelajaran meliputi tren teknologi modern, Revolusi Industri 4.0, etika & isu industri PLG, HAKI & lisensi, profesi & technopreneurship, serta uji kompetensi Bab 1.',
    competencyGameId: 'COMPETENCY_BAB1',
    gameIds: ['TECH', 'IND4', 'ETHICS', 'HAKI', 'STARTUP', 'COMPETENCY_BAB1'],
  },
  {
    id: 2,
    code: 'LEVEL 2',
    title: 'Level 2 · Keselamatan Kerja & Budaya Industri (K3LH & 5R)',
    subtitle: 'Bab 2 — K3LH Lab Komputer, Bahaya, Tanggap Darurat, Budaya 5R, Ergonomi, & Uji Kompetensi Level 2',
    curriculumRange: 'Misi 7–12',
    certificateTitle: 'Sertifikat Kesiapan Keselamatan Kerja, Ergonomi & Budaya 5R Lab PPLG (Level 2)',
    competencySummary:
      'Menuntaskan 6 misi K3LH mencakup prosedur booting/shutdown aman, identifikasi risiko & rambu bahaya, tanggap darurat, budaya kerja 5R/5S, ergonomi kerja, serta uji kompetensi Bab 2.',
    competencyGameId: 'K3LH_COMPETENCY',
    gameIds: ['K3LH', 'HAZARD', 'EMERGENCY', 'BUDAYA5R', 'ERGONOMICS', 'K3LH_COMPETENCY'],
  },
  {
    id: 3,
    code: 'LEVEL 3',
    title: 'Level 3 · Proses Bisnis, Mutu & Rekayasa Kebutuhan PLG',
    subtitle: 'Bab 3 — Budaya Mutu QA/PM, Proses PLG & GDLC, Manajemen Proyek, Rekayasa Kebutuhan, & Uji Kompetensi Level 3',
    curriculumRange: 'Misi 13–17',
    certificateTitle: 'Sertifikat Manajemen Proyek, Budaya Mutu & Rekayasa Kebutuhan PLG (Level 3)',
    competencySummary:
      'Menuntaskan 5 misi inti proses bisnis pengembangan perangkat lunak dan gim: QA & pengujian, proses PLG/GDLC & pemasaran 4P/4C, Triple Constraint proyek, rekayasa kebutuhan klien, serta Uji Kompetensi Bab 3 (5W1H Minimarket & GDLC Ular Tangga).',
    competencyGameId: 'BAB3_COMPETENCY',
    gameIds: ['QA_PM', 'STUDIO_MARKET', 'PROJECT_CMD', 'REQ_DET', 'BAB3_COMPETENCY'],
  },
  {
    id: 4,
    code: 'LEVEL 4',
    title: 'Level 4 · Piranti Bantu, Sistem Operasi, UI, Algoritma & Basis Data',
    subtitle: 'Bab 4 — CASE Tools, Ragam OS, Aset Gim, Desain UI, Algoritma Dasar, Basis Data, & Uji Kompetensi Level 4',
    curriculumRange: 'Misi 18–24',
    certificateTitle: 'Sertifikat Penguasaan Piranti Pengembangan, UI, Algoritma & Basis Data (Level 4)',
    competencySummary:
      'Menuntaskan 7 misi piranti dan alat bantu pengembangan: CASE tools, ekosistem OS, manajemen aset gim, perancangan UI Mayhew, logika algoritma & flowchart, basis data relasional, serta Uji Kompetensi Bab 4.',
    competencyGameId: 'BAB4_COMPETENCY',
    gameIds: ['CASE_WORKSHOP', 'OS_GUARDIAN', 'ASSET_CURATOR', 'UI_STUDIO', 'ALGO_ARCHITECT', 'DB', 'BAB4_COMPETENCY'],
  },
  {
    id: 5,
    code: 'LEVEL 5',
    title: 'Level 5 · Pemrograman Terstruktur C++ & Struktur Data',
    subtitle: 'Bab 5 — Tipe Data & Operator, Sekuensial, Percabangan, Perulangan, Struktur Data, & Uji Kompetensi Level 5',
    curriculumRange: 'Misi 25–30',
    certificateTitle: 'Sertifikat Kelulusan Pemrograman Terstruktur C++ & Struktur Data (Level 5)',
    competencySummary:
      'Menuntaskan 6 misi pemrograman terstruktur C++ dan struktur data: tipe data & operator logika, struktur sekuensial, percabangan if/switch, perulangan for/while/do-while, array/linked list/stack, serta Uji Kompetensi Bab 5.',
    competencyGameId: 'BAB5_COMPETENCY',
    gameIds: ['CPP_LAB', 'SEQ_CPP', 'BRANCH_CPP', 'LOOP_CPP', 'SD', 'BAB5_COMPETENCY'],
  },
];

export const MISSION_TITLES: Record<GameId, string> = {
  TECH: 'Lintas Era Digital: Misi Studio Gim & Perangkat Lunak',
  IND4: 'Komandan Pabrik 4.0: Misi Penyelamatan Kota Siber',
  ETHICS: 'Penjaga Etika & Masa Depan PLG: Misi Isu Industri',
  HAKI: 'Benteng Hak Cipta & Lisensi: Misi Penjaga HAKI',
  STARTUP: 'Rintis Startup PLG: Misi Karier & Technopreneur',
  COMPETENCY_BAB1: 'Arena Uji Kompetensi PLG: Misi Passion, Visi & Tren Industri',
  K3LH: 'Penjaga Lab Aman: Misi K3LH Praktik Komputer',
  HAZARD: 'Detektif Risiko & Tanda Bahaya: Misi Keselamatan Kerja',
  EMERGENCY: 'Tim Tanggap Darurat K3LH: Misi Penyelamatan Zona Kerja',
  BUDAYA5R: 'Master Budaya 5R: Misi Bengkel & Lab Rapi',
  ERGONOMICS: 'Arsitek Lab Ergonomis: Misi Pencegahan Kecelakaan Kerja',
  K3LH_COMPETENCY: 'Komando K3LH & Tanggap Darurat: Misi Uji Kompetensi Keselamatan Kerja',
  QA_PM: 'Inspektur Mutu & Manajer Proyek PLG: Misi Rilis Sempurna',
  STUDIO_MARKET: 'Studio & Pasar Digital: Misi Proses PLG, GDLC & Pemasaran',
  PROJECT_CMD: 'Komandan Proyek PLG: Misi Ruang Lingkup, Waktu & Biaya',
  REQ_DET: 'Detektif Kebutuhan PLG: Misi Keinginan Klien & Sistem',
  BAB3_COMPETENCY: 'Komando Proses Bisnis PLG: Misi 5W1H Minimarket & Uji Kompetensi Bab 3',
  CASE_WORKSHOP: 'Bengkel CASE & Piranti Lunak: Misi Menertibkan Proyek PLG',
  OS_GUARDIAN: 'Penjaga Kernel & Ekosistem OS: Misi Ragam Sistem Operasi',
  ASSET_CURATOR: 'Kurator Aset Gim: Misi Gudang & Pipeline Produksi',
  UI_STUDIO: 'Studio Arsitektur UI: Misi Antarmuka Ramah Pengguna',
  ALGO_ARCHITECT: 'Arsitek Logika & Algoritma: Misi Menaklukkan Kode Semu & Alur Program',
  DB: 'Petualangan Arsiparis Kota Pustaka: Misi Basis Data',
  BAB4_COMPETENCY: 'Komando Piranti & Logika PLG: Misi Uji Kompetensi Bab 4',
  CPP_LAB: 'Lab Kompilator C++: Misi Tipe Data, Operator & Ekspresi Logika',
  SEQ_CPP: 'Jalur Sekuensial C++: Misi Eksekusi Berurutan & Konversi Data',
  BRANCH_CPP: 'Persimpangan Logika C++: Misi Struktur Kontrol Percabangan',
  LOOP_CPP: 'Mesin Iterasi C++: Misi Struktur Kontrol Perulangan',
  SD: 'Ekspedisi Memori & Rantai Data: Misi Struktur Data',
  BAB5_COMPETENCY: 'Komando Struktur Program C++: Misi Uji Kompetensi Bab 5',
};

export interface ProgressionSettings {
  requiredGamesLevel1: number;
  requiredGamesLevel2: number;
  requiredGamesLevel3: number;
  requiredGamesLevel4: number;
}

export const DEFAULT_PROGRESSION_SETTINGS: ProgressionSettings = {
  requiredGamesLevel1: 3,
  requiredGamesLevel2: 3,
  requiredGamesLevel3: 3,
  requiredGamesLevel4: 3,
};

export const ORDERED_MISSION_IDS: GameId[] = LEVEL_DEFINITIONS.flatMap(
  (lvl) => lvl.gameIds,
);

export function getMissionOrderNumber(gameId: GameId): number {
  const index = ORDERED_MISSION_IDS.indexOf(gameId);
  return index >= 0 ? index + 1 : 1;
}

export function getPreviousMissionId(gameId: GameId): GameId | null {
  const index = ORDERED_MISSION_IDS.indexOf(gameId);
  return index > 0 ? ORDERED_MISSION_IDS[index - 1] : null;
}

export function getNextMissionId(gameId: GameId): GameId | null {
  const index = ORDERED_MISSION_IDS.indexOf(gameId);
  return index >= 0 && index < ORDERED_MISSION_IDS.length - 1
    ? ORDERED_MISSION_IDS[index + 1]
    : null;
}

export function getRequiredGamesForLevel(
  levelId: LevelId,
  settings: ProgressionSettings = DEFAULT_PROGRESSION_SETTINGS,
): number {
  const lvl = getLevelById(levelId);
  const regularCount = Math.max(1, lvl.gameIds.length - 1);
  if (levelId === 1) return Math.min(regularCount, Math.max(1, settings.requiredGamesLevel1));
  if (levelId === 2) return Math.min(regularCount, Math.max(1, settings.requiredGamesLevel2));
  if (levelId === 3) return Math.min(regularCount, Math.max(1, settings.requiredGamesLevel3));
  if (levelId === 4) return Math.min(regularCount, Math.max(1, settings.requiredGamesLevel4));
  return Math.min(regularCount, 3);
}

export function countCompletedTotalGamesInLevel(
  levelId: LevelId,
  isCompleted: (id: GameId) => boolean,
): number {
  const lvl = getLevelById(levelId);
  return lvl.gameIds.filter((id) => isCompleted(id)).length;
}

export function countCompletedRegularGamesInLevel(
  levelId: LevelId,
  isCompleted: (id: GameId) => boolean,
): number {
  const lvl = getLevelById(levelId);
  return lvl.gameIds.filter((id) => id !== lvl.competencyGameId && isCompleted(id)).length;
}

export function isLevelUnlocked(
  levelId: LevelId,
  isCompleted: (id: GameId) => boolean,
  settings: ProgressionSettings = DEFAULT_PROGRESSION_SETTINGS,
): boolean {
  if (levelId === 1) return true;
  const previousLevelId = (levelId - 1) as LevelId;
  if (!isLevelUnlocked(previousLevelId, isCompleted, settings)) {
    return false;
  }
  const required = getRequiredGamesForLevel(previousLevelId, settings);
  return countCompletedTotalGamesInLevel(previousLevelId, isCompleted) >= required;
}

export function isCompetencyUnlockedForLevel(
  levelId: LevelId,
  isCompleted: (id: GameId) => boolean,
  settings: ProgressionSettings = DEFAULT_PROGRESSION_SETTINGS,
): boolean {
  const levelDef = getLevelById(levelId);
  return isMissionUnlocked(levelDef.competencyGameId, isCompleted, settings);
}

export function isMissionUnlocked(
  gameId: GameId,
  isCompleted: (id: GameId) => boolean,
  settings: ProgressionSettings = DEFAULT_PROGRESSION_SETTINGS,
): boolean {
  const levelDef = getLevelForGame(gameId);
  if (!isLevelUnlocked(levelDef.id, isCompleted, settings)) return false;
  const indexInLevel = levelDef.gameIds.indexOf(gameId);
  if (indexInLevel <= 0) return true;
  const prevGameId = levelDef.gameIds[indexInLevel - 1];
  return isCompleted(prevGameId);
}

export function getHighestUnlockedLevel(
  isCompleted: (id: GameId) => boolean,
  settings: ProgressionSettings = DEFAULT_PROGRESSION_SETTINGS,
): LevelId {
  let highest: LevelId = 1;
  for (const lvl of LEVEL_DEFINITIONS) {
    if (isLevelUnlocked(lvl.id, isCompleted, settings)) {
      highest = lvl.id;
    }
  }
  return highest;
}

export function getSuggestedNextUnlockedMission(
  currentGameId: GameId,
  isCompleted: (id: GameId) => boolean,
  settings: ProgressionSettings = DEFAULT_PROGRESSION_SETTINGS,
): GameId | null {
  const currentIndex = ORDERED_MISSION_IDS.indexOf(currentGameId);
  if (currentIndex < 0) return null;

  for (let i = currentIndex + 1; i < ORDERED_MISSION_IDS.length; i += 1) {
    const candidate = ORDERED_MISSION_IDS[i];
    if (isMissionUnlocked(candidate, isCompleted, settings) && !isCompleted(candidate)) {
      return candidate;
    }
  }
  for (let i = 0; i < currentIndex; i += 1) {
    const candidate = ORDERED_MISSION_IDS[i];
    if (isMissionUnlocked(candidate, isCompleted, settings) && !isCompleted(candidate)) {
      return candidate;
    }
  }
  return getNextMissionId(currentGameId);
}

export function getLevelForGame(gameId: GameId): LevelDefinition {
  return (
    LEVEL_DEFINITIONS.find((lvl) => lvl.gameIds.includes(gameId)) ?? LEVEL_DEFINITIONS[0]
  );
}

export function getLevelById(levelId: LevelId): LevelDefinition {
  return LEVEL_DEFINITIONS.find((lvl) => lvl.id === levelId) ?? LEVEL_DEFINITIONS[0];
}

export function formatIndonesianDate(date: Date = new Date()): string {
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

export function buildDocumentSerial(
  prefix: 'SK' | 'SRT',
  code: string,
  xp: number,
): string {
  const year = new Date().getFullYear();
  const checksum = ((xp % 899) + 100).toString();
  return `${prefix}/PPLG-${code}/${year}/${checksum}`;
}
