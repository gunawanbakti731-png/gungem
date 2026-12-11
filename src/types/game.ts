export type GameId =
  | 'TECH'
  | 'IND4'
  | 'ETHICS'
  | 'HAKI'
  | 'STARTUP'
  | 'COMPETENCY_BAB1'
  | 'K3LH'
  | 'HAZARD'
  | 'EMERGENCY'
  | 'BUDAYA5R'
  | 'ERGONOMICS'
  | 'K3LH_COMPETENCY'
  | 'QA_PM'
  | 'STUDIO_MARKET'
  | 'PROJECT_CMD'
  | 'REQ_DET'
  | 'BAB3_COMPETENCY'
  | 'CASE_WORKSHOP'
  | 'OS_GUARDIAN'
  | 'ASSET_CURATOR'
  | 'UI_STUDIO'
  | 'ALGO_ARCHITECT'
  | 'DB'
  | 'BAB4_COMPETENCY'
  | 'CPP_LAB'
  | 'SEQ_CPP'
  | 'BRANCH_CPP'
  | 'LOOP_CPP'
  | 'BAB5_COMPETENCY'
  | 'SD';

export type LevelId = 1 | 2 | 3 | 4 | 5;

export interface LearnerProfile {
  studentName: string;
  schoolClass: string;
}

export type GamePhase = 'TITLE' | 'MAP' | 'STAGE' | 'VICTORY' | 'GAME_OVER';

export type StageId = 1 | 2 | 3 | 4 | 5;

export interface Badge {
  id: string;
  stageId: StageId;
  title: string;
  subtitle: string;
}

export interface StudySection {
  heading: string;
  points: string[];
  codeSnippet?: string;
}

export interface StudyVisual {
  imageUrl: string;
  alt: string;
  caption: string;
}

export interface StageMeta {
  id: StageId;
  code: string;
  title: string;
  location: string;
  summary: string;
  xpReward: number;
  badgeTitle: string;
  badgeSubtitle: string;
  studyVisual?: StudyVisual;
  diagramKey?: string;
  studyNotes: StudySection[];
}

export interface StageResult {
  stageId: StageId;
  score: number;
  mistakes: number;
  completedAt: number;
}

export interface CategoryRecord {
  ID_Kategori: string;
  Nm_Kategori: string;
}

export interface BookRecord {
  Kode_Buku: string;
  Judul_Buku: string;
  Nm_Pengarang: string;
  Penerbit: string;
  ID_Kategori: string;
  No_Urut: number;
}
