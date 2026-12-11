import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { ArrowRight, Award, CheckCircle2, MapPin } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AdminResultsModal } from './components/AdminResultsModal';
import { AdventureMap } from './components/AdventureMap';
import { AuthGateScreen } from './components/AuthGateScreen';
import { GameHeader } from './components/GameHeader';
import { GameId, GamePortalMenu, GameProgressSummary } from './components/GamePortalMenu';
import { ReportsModal } from './components/ReportsModal';
import { GameOverScreen, VictoryScreen } from './components/ResultScreens';
import {
  LevelMissionSummaryItem,
  RewardDocumentModal,
  RewardDocumentMode,
} from './components/RewardDocumentModal';
import { StudyNotesModal } from './components/StudyNotesModal';
import { TitleMissionCard, TitleScreen } from './components/TitleScreen';
import { K3CompStage1SasaranSanitasi } from './components/k3lhCompetencyStages/K3CompStage1SasaranSanitasi';
import { K3CompStage2Sop5R } from './components/k3lhCompetencyStages/K3CompStage2Sop5R';
import { K3CompStage3FisikErgo } from './components/k3lhCompetencyStages/K3CompStage3FisikErgo';
import { K3CompStage4HeinrichCat1 } from './components/k3lhCompetencyStages/K3CompStage4HeinrichCat1';
import { K3CompStage5BossExam } from './components/k3lhCompetencyStages/K3CompStage5BossExam';
import { Bab3Stage1CanvasWhatWhyHow } from './components/bab3CompetencyStages/Bab3Stage1CanvasWhatWhyHow';
import { Bab3Stage2WhoWhereWhen } from './components/bab3CompetencyStages/Bab3Stage2WhoWhereWhen';
import { Bab3Stage3GdlcSnakeLadder } from './components/bab3CompetencyStages/Bab3Stage3GdlcSnakeLadder';
import { Bab3Stage4QaProject } from './components/bab3CompetencyStages/Bab3Stage4QaProject';
import { Bab3Stage5BossExam } from './components/bab3CompetencyStages/Bab3Stage5BossExam';
import { Bab4Stage1DbmsCaseOs } from './components/bab4CompetencyStages/Bab4Stage1DbmsCaseOs';
import { Bab4Stage2AssetMgmt } from './components/bab4CompetencyStages/Bab4Stage2AssetMgmt';
import { Bab4Stage3UiColorLegibility } from './components/bab4CompetencyStages/Bab4Stage3UiColorLegibility';
import { Bab4Stage4AlgoLogic } from './components/bab4CompetencyStages/Bab4Stage4AlgoLogic';
import { Bab4Stage5BossExam } from './components/bab4CompetencyStages/Bab4Stage5BossExam';
import { Bab5Stage1TypesArray } from './components/bab5CompetencyStages/Bab5Stage1TypesArray';
import { Bab5Stage2BranchNested } from './components/bab5CompetencyStages/Bab5Stage2BranchNested';
import { Bab5Stage3LoopTrace } from './components/bab5CompetencyStages/Bab5Stage3LoopTrace';
import { Bab5Stage4StackTower } from './components/bab5CompetencyStages/Bab5Stage4StackTower';
import { Bab5Stage5BossExam } from './components/bab5CompetencyStages/Bab5Stage5BossExam';
import { AlgoStage1Notations } from './components/algoArchitectStages/AlgoStage1Notations';
import { AlgoStage2DataTypes } from './components/algoArchitectStages/AlgoStage2DataTypes';
import { AlgoStage3SequenceBranch } from './components/algoArchitectStages/AlgoStage3SequenceBranch';
import { AlgoStage4LoopArena } from './components/algoArchitectStages/AlgoStage4LoopArena';
import { AlgoStage5BossSubprogram } from './components/algoArchitectStages/AlgoStage5BossSubprogram';
import { CppStage1Declaration } from './components/cppLabStages/CppStage1Declaration';
import { CppStage2Arithmetic } from './components/cppLabStages/CppStage2Arithmetic';
import { CppStage3RelationalLogic } from './components/cppLabStages/CppStage3RelationalLogic';
import { CppStage4AssignmentNegation } from './components/cppLabStages/CppStage4AssignmentNegation';
import { CppStage5BossCompiler } from './components/cppLabStages/CppStage5BossCompiler';
import { SeqStage1ExecutionGate } from './components/seqCppStages/SeqStage1ExecutionGate';
import { SeqStage2TriangleBalok } from './components/seqCppStages/SeqStage2TriangleBalok';
import { SeqStage3TimeConverter } from './components/seqCppStages/SeqStage3TimeConverter';
import { SeqStage4LineSensitivity } from './components/seqCppStages/SeqStage4LineSensitivity';
import { SeqStage5BossSequential } from './components/seqCppStages/SeqStage5BossSequential';
import { BranchStage1IfElseGate } from './components/branchCppStages/BranchStage1IfElseGate';
import { BranchStage2ElseIfChain } from './components/branchCppStages/BranchStage2ElseIfChain';
import { BranchStage3NestedIfMaze } from './components/branchCppStages/BranchStage3NestedIfMaze';
import { BranchStage4SwitchControl } from './components/branchCppStages/BranchStage4SwitchControl';
import { BranchStage5BossDecision } from './components/branchCppStages/BranchStage5BossDecision';
import { LoopStage1Anatomy } from './components/loopCppStages/LoopStage1Anatomy';
import { LoopStage2ForTrack } from './components/loopCppStages/LoopStage2ForTrack';
import { LoopStage3WhileDoWhile } from './components/loopCppStages/LoopStage3WhileDoWhile';
import { LoopStage4NestedMatrix } from './components/loopCppStages/LoopStage4NestedMatrix';
import { LoopStage5BossIteration } from './components/loopCppStages/LoopStage5BossIteration';
import { CompStage1PassionVision } from './components/competencyBab1Stages/CompStage1PassionVision';
import { CompStage2IotBigData } from './components/competencyBab1Stages/CompStage2IotBigData';
import { CompStage3GameGenreImpact } from './components/competencyBab1Stages/CompStage3GameGenreImpact';
import { CompStage4HakiProfessions } from './components/competencyBab1Stages/CompStage4HakiProfessions';
import { CompStage5BossExam } from './components/competencyBab1Stages/CompStage5BossExam';
import { AssetStage1WarehouseReuse } from './components/assetCuratorStages/AssetStage1WarehouseReuse';
import { AssetStage2ManualVsStore } from './components/assetCuratorStages/AssetStage2ManualVsStore';
import { AssetStage3PillarsFeatures } from './components/assetCuratorStages/AssetStage3PillarsFeatures';
import { AssetStage4BossEval } from './components/assetCuratorStages/AssetStage4BossEval';
import { UiStage1GalleryMayhew } from './components/uiStudioStages/UiStage1GalleryMayhew';
import { UiStage2LayoutStudio } from './components/uiStudioStages/UiStage2LayoutStudio';
import { UiStage3ColorLab } from './components/uiStudioStages/UiStage3ColorLab';
import { UiStage4TypographyLab } from './components/uiStudioStages/UiStage4TypographyLab';
import { UiStage5BossLogic } from './components/uiStudioStages/UiStage5BossLogic';
import { EmergencyStage1Readiness } from './components/emergencyStages/EmergencyStage1Readiness';
import { EmergencyStage2Categories } from './components/emergencyStages/EmergencyStage2Categories';
import { EmergencyStage3CrisisSim } from './components/emergencyStages/EmergencyStage3CrisisSim';
import { EmergencyStage4BossEval } from './components/emergencyStages/EmergencyStage4BossEval';
import { ErgoStage1AccidentAnalysis } from './components/ergonomicsStages/ErgoStage1AccidentAnalysis';
import { ErgoStage2Posture } from './components/ergonomicsStages/ErgoStage2Posture';
import { ErgoStage3Devices } from './components/ergonomicsStages/ErgoStage3Devices';
import { ErgoStage4LabRoom } from './components/ergonomicsStages/ErgoStage4LabRoom';
import { ErgoStage5Boss } from './components/ergonomicsStages/ErgoStage5Boss';
import { EthicsStage1GameBalance } from './components/ethicsStages/EthicsStage1GameBalance';
import { EthicsStage2IotGrid } from './components/ethicsStages/EthicsStage2IotGrid';
import { EthicsStage3CloudIt } from './components/ethicsStages/EthicsStage3CloudIt';
import { EthicsStage4BigData5V } from './components/ethicsStages/EthicsStage4BigData5V';
import { EthicsStage5HakiBoss } from './components/ethicsStages/EthicsStage5HakiBoss';
import { FiveRStage1Ringkas } from './components/fiveRStages/FiveRStage1Ringkas';
import { FiveRStage2Rapi } from './components/fiveRStages/FiveRStage2Rapi';
import { FiveRStage3Resik } from './components/fiveRStages/FiveRStage3Resik';
import { FiveRStage4RawatRajin } from './components/fiveRStages/FiveRStage4RawatRajin';
import { FiveRStage5Boss } from './components/fiveRStages/FiveRStage5Boss';
import { HakiStage1Concept } from './components/hakiStages/HakiStage1Concept';
import { HakiStage2FourPillars } from './components/hakiStages/HakiStage2FourPillars';
import { HakiStage3Licenses } from './components/hakiStages/HakiStage3Licenses';
import { HakiStage4Patrol } from './components/hakiStages/HakiStage4Patrol';
import { HakiStage5Boss } from './components/hakiStages/HakiStage5Boss';
import { HazardStage1Patrol } from './components/hazardStages/HazardStage1Patrol';
import { HazardStage2Classify } from './components/hazardStages/HazardStage2Classify';
import { HazardStage3SignsAlarms } from './components/hazardStages/HazardStage3SignsAlarms';
import { HazardStage4BossEval } from './components/hazardStages/HazardStage4BossEval';
import { Ind4Sector1Museum } from './components/ind4Stages/Ind4Sector1Museum';
import { Ind4Sector2Iot } from './components/ind4Stages/Ind4Sector2Iot';
import { Ind4Sector3CloudAi3D } from './components/ind4Stages/Ind4Sector3CloudAi3D';
import { Ind4Sector4Ethics } from './components/ind4Stages/Ind4Sector4Ethics';
import { K3lhStage1PortsRisk } from './components/k3lhStages/K3lhStage1PortsRisk';
import { K3lhStage2Booting } from './components/k3lhStages/K3lhStage2Booting';
import { K3lhStage3SterileZone } from './components/k3lhStages/K3lhStage3SterileZone';
import { K3lhStage4ShutdownEval } from './components/k3lhStages/K3lhStage4ShutdownEval';
import { QaStage1QualityLayered } from './components/qaPmStages/QaStage1QualityLayered';
import { QaStage2StrategyTeam } from './components/qaPmStages/QaStage2StrategyTeam';
import { QaStage3Whitebox } from './components/qaPmStages/QaStage3Whitebox';
import { QaStage4Blackbox } from './components/qaPmStages/QaStage4Blackbox';
import { QaStage5ProjectBoss } from './components/qaPmStages/QaStage5ProjectBoss';
import { PmStage1TripleConstraint } from './components/projectCommanderStages/PmStage1TripleConstraint';
import { PmStage2InitiationPlanning } from './components/projectCommanderStages/PmStage2InitiationPlanning';
import { PmStage3ExecutionQuality } from './components/projectCommanderStages/PmStage3ExecutionQuality';
import { PmStage4MonitorClosure } from './components/projectCommanderStages/PmStage4MonitorClosure';
import { PmStage5BossEval } from './components/projectCommanderStages/PmStage5BossEval';
import { ReqStage1Foundation } from './components/reqDetectiveStages/ReqStage1Foundation';
import { ReqStage2ClassifyTypes } from './components/reqDetectiveStages/ReqStage2ClassifyTypes';
import { ReqStage3InceptionElab } from './components/reqDetectiveStages/ReqStage3InceptionElab';
import { ReqStage4NegotiationSpec } from './components/reqDetectiveStages/ReqStage4NegotiationSpec';
import { ReqStage5ValidationBoss } from './components/reqDetectiveStages/ReqStage5ValidationBoss';
import { CaseStage1Readiness } from './components/caseWorkshopStages/CaseStage1Readiness';
import { CaseStage2PhaseMap } from './components/caseWorkshopStages/CaseStage2PhaseMap';
import { CaseStage3UpperRack } from './components/caseWorkshopStages/CaseStage3UpperRack';
import { CaseStage4LowerOsLine } from './components/caseWorkshopStages/CaseStage4LowerOsLine';
import { CaseStage5BossEval } from './components/caseWorkshopStages/CaseStage5BossEval';
import { OsStage1KernelUser } from './components/osGuardianStages/OsStage1KernelUser';
import { OsStage2DesktopCloud } from './components/osGuardianStages/OsStage2DesktopCloud';
import { OsStage3MobileArchive } from './components/osGuardianStages/OsStage3MobileArchive';
import { OsStage4AssetStudio } from './components/osGuardianStages/OsStage4AssetStudio';
import { OsStage5BossEval } from './components/osGuardianStages/OsStage5BossEval';
import { SdStage1Array1D } from './components/sdStages/SdStage1Array1D';
import { SdStage2Matrix3D } from './components/sdStages/SdStage2Matrix3D';
import { SdStage3LinkedList } from './components/sdStages/SdStage3LinkedList';
import { SdStage4Stack } from './components/sdStages/SdStage4Stack';
import { SdStage5Boss } from './components/sdStages/SdStage5Boss';
import { Stage1Memory } from './components/stages/Stage1Memory';
import { Stage2System } from './components/stages/Stage2System';
import { Stage3ModelsSql } from './components/stages/Stage3ModelsSql';
import { Stage4LibraryRelation } from './components/stages/Stage4LibraryRelation';
import { Stage5Boss } from './components/stages/Stage5Boss';
import { StartupStage1Cabinet } from './components/startupStages/StartupStage1Cabinet';
import { StartupStage2Studio } from './components/startupStages/StartupStage2Studio';
import { StartupStage3Branding } from './components/startupStages/StartupStage3Branding';
import { StartupStage4Incubator } from './components/startupStages/StartupStage4Incubator';
import { StartupStage5Boss } from './components/startupStages/StartupStage5Boss';
import { SmStage1ProcessRppl } from './components/studioMarketStages/SmStage1ProcessRppl';
import { SmStage2SdlcDistro } from './components/studioMarketStages/SmStage2SdlcDistro';
import { SmStage3GdlcStudio } from './components/studioMarketStages/SmStage3GdlcStudio';
import { SmStage4Marketing4p } from './components/studioMarketStages/SmStage4Marketing4p';
import { SmStage5LaunchBoss } from './components/studioMarketStages/SmStage5LaunchBoss';
import { TechStage1Trends } from './components/techStages/TechStage1Trends';
import { TechStage2Software } from './components/techStages/TechStage2Software';
import { TechStage3Studio } from './components/techStages/TechStage3Studio';
import { TechStage4Elements } from './components/techStages/TechStage4Elements';
import { TechStage5Boss } from './components/techStages/TechStage5Boss';
import { ASSETS, STAGES as DB_STAGES } from './data/curriculum';
import { BUDAYA5R_HERO_IMAGE, BUDAYA5R_STAGES } from './data/culture5rCurriculum';
import { EMERGENCY_HERO_IMAGE, EMERGENCY_STAGES } from './data/emergencyResponseCurriculum';
import { ERGONOMICS_HERO_IMAGE, ERGONOMICS_STAGES } from './data/ergonomicsCurriculum';
import { ETHICS_HERO_IMAGE, ETHICS_STAGES } from './data/ethicsCurriculum';
import { HAKI_HERO_IMAGE, HAKI_STAGES } from './data/hakiLicenseCurriculum';
import { HAZARD_HERO_IMAGE, HAZARD_STAGES } from './data/hazardDetectiveCurriculum';
import { IND4_CITY_IMAGE, IND4_STAGES } from './data/industry40Curriculum';
import { K3LH_HERO_IMAGE, K3LH_STAGES } from './data/k3lhLabCurriculum';
import {
  PROJECT_CMD_HERO_IMAGE,
  PROJECT_CMD_STAGES,
  TripleBalance,
} from './data/projectCommanderCurriculum';
import { QA_PM_HERO_IMAGE, QA_PM_STAGES } from './data/qaProjectCurriculum';
import {
  CASE_HERO_IMAGE,
  CASE_STAGES,
  CaseProductivityMeters,
} from './data/caseToolkitCurriculum';
import {
  ASSET_CURATOR_HERO_IMAGE,
  ASSET_CURATOR_STAGES,
  AssetPipelineMeters,
} from './data/assetCuratorCurriculum';
import {
  OS_HERO_IMAGE,
  OS_STAGES,
  OsSystemMeters,
} from './data/osEcosystemCurriculum';
import {
  REQ_DET_HERO_IMAGE,
  REQ_DET_STAGES,
  ReqClarityMeters,
} from './data/requirementsDetectiveCurriculum';
import { STARTUP_HERO_IMAGE, STARTUP_STAGES } from './data/startupCareerCurriculum';
import { SD_HERO_IMAGE, SD_STAGES } from './data/structureDataCurriculum';
import { STUDIO_MARKET_HERO_IMAGE, STUDIO_MARKET_STAGES } from './data/studioMarketCurriculum';
import { TECH_HERO_IMAGE, TECH_STAGES } from './data/techTrendsCurriculum';
import {
  ALGO_HERO_IMAGE,
  ALGO_STAGES,
  AlgoStabilityMeters,
} from './data/algoArchitectCurriculum';
import {
  CPP_HERO_IMAGE,
  CPP_STAGES,
  CppCompilerMeters,
} from './data/cppLabCurriculum';
import {
  SEQ_HERO_IMAGE,
  SEQ_STAGES,
  SeqIntegrityMeters,
} from './data/seqCppCurriculum';
import {
  BRANCH_HERO_IMAGE,
  BRANCH_STAGES,
  BranchLogicMeters,
} from './data/branchCppCurriculum';
import {
  LOOP_HERO_IMAGE,
  LOOP_STAGES,
  LoopStabilityMeters,
} from './data/loopCppCurriculum';
import {
  COMP_BAB1_HERO_IMAGE,
  COMP_BAB1_STAGES,
  CompetencyBab1Meters,
} from './data/competencyBab1Curriculum';
import {
  UI_STUDIO_HERO_IMAGE,
  UI_STUDIO_STAGES,
  UiUsabilityMeters,
} from './data/uiStudioCurriculum';
import {
  K3LH_COMP_HERO_IMAGE,
  K3LH_COMP_STAGES,
  K3lhReadinessMeters,
} from './data/k3lhCompetencyCurriculum';
import {
  BAB3_COMP_HERO_IMAGE,
  BAB3_COMP_STAGES,
  Bab3ProcessMeters,
  Canvas5W1HKey,
  INITIAL_MINIMARKET_5W1H,
  Minimarket5W1HState,
} from './data/bab3CompetencyCurriculum';
import {
  BAB4_COMP_HERO_IMAGE,
  BAB4_COMP_STAGES,
  Bab4MasteryMeters,
} from './data/bab4CompetencyCurriculum';
import {
  BAB5_COMP_HERO_IMAGE,
  BAB5_COMP_STAGES,
  Bab5MasteryMeters,
} from './data/bab5CompetencyCurriculum';
import {
  DEFAULT_PROGRESSION_SETTINGS,
  getHighestUnlockedLevel,
  getLevelById,
  getLevelForGame,
  getMissionOrderNumber,
  getSuggestedNextUnlockedMission,
  isMissionUnlocked,
  LEARNER_PROFILE_STORAGE_KEY,
  LEVEL_DEFINITIONS,
  loadLearnerProfile,
  MISSION_TITLES,
  ProgressionSettings,
} from './data/levelsAndRewards';
import { auth, googleProvider } from './lib/firebase';
import {
  ensureUserWorkspaceAndLoad,
  MissionProgressDoc,
  syncMissionAndSummaryToFirestore,
  syncSummaryToFirestore,
} from './services/firestoreSync';
import { GamePhase, LearnerProfile, LevelId, StageId } from './types/game';
import { missionMusic, soundFX } from './utils/sound';

const SOUND_PREF_STORAGE_KEY = 'pplg_arena_sound_enabled_v1';

const MAX_SHIELD = 5;
const INITIAL_EFFICIENCY = 80;
const STORAGE_KEYS: Record<GameId, string> = {
  TECH: 'lintas_era_progress_v1',
  IND4: 'komandan_pabrik40_progress_v1',
  ETHICS: 'penjaga_etika_plg_progress_v1',
  HAKI: 'benteng_haki_lisensi_progress_v1',
  STARTUP: 'rintis_startup_plg_progress_v1',
  K3LH: 'penjaga_lab_aman_k3lh_v1',
  HAZARD: 'detektif_risiko_bahaya_k3lh_v1',
  EMERGENCY: 'tim_tanggap_darurat_k3lh_v1',
  BUDAYA5R: 'master_budaya_5r_k3lh_v1',
  ERGONOMICS: 'arsitek_lab_ergonomis_k3lh_v1',
  K3LH_COMPETENCY: 'uji_kompetensi_k3lh_bab2_v1',
  QA_PM: 'inspektur_mutu_proyek_plg_v1',
  STUDIO_MARKET: 'studio_pasar_digital_plg_v1',
  PROJECT_CMD: 'komandan_proyek_plg_v1',
  REQ_DET: 'detektif_kebutuhan_plg_v1',
  BAB3_COMPETENCY: 'uji_kompetensi_bab3_5w1h_v1',
  CASE_WORKSHOP: 'bengkel_case_plg_v1',
  OS_GUARDIAN: 'penjaga_kernel_os_v1',
  ASSET_CURATOR: 'kurator_aset_gim_v1',
  UI_STUDIO: 'studio_arsitektur_ui_v1',
  ALGO_ARCHITECT: 'arsitek_logika_algoritma_v1',
  CPP_LAB: 'lab_kompilator_cpp_v1',
  SEQ_CPP: 'jalur_sekuensial_cpp_v1',
  BRANCH_CPP: 'persimpangan_logika_cpp_v1',
  LOOP_CPP: 'mesin_iterasi_cpp_v1',
  COMPETENCY_BAB1: 'uji_kompetensi_bab1_plg_v1',
  DB: 'kota_pustaka_progress_v1',
  BAB4_COMPETENCY: 'uji_kompetensi_bab4_piranti_logika_v1',
  SD: 'ekspedisi_memori_progress_v1',
  BAB5_COMPETENCY: 'uji_kompetensi_bab5_cpp_v1',
};

interface SavedState {
  completedStages: StageId[];
  xp: number;
  shield: number;
  efficiency: number;
}

const SD_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Misi 01',
    title: 'Statis vs Dinamis & Array 1D',
    description: 'Kenali perbedaan Array vs List/Stack, indeks 0..n-1, dan loop perulangan.',
  },
  {
    kicker: 'Misi 02',
    title: 'Matriks 2D & Kubus 3D',
    description: 'Petakan koordinat [baris][kolom] serta struktur char[baris][kolom][jumlah_char].',
  },
  {
    kicker: 'Misi 03',
    title: 'Single Linked List',
    description: 'Rangkai struct TNode, pointer head/next, hapusDepan aman, & Circular vs Non-Circular.',
  },
  {
    kicker: 'Misi 04 & 05',
    title: 'Menara Stack & Uji Akhir',
    description: 'Simulasi Push/Pop LIFO kotak A–F dan gerbang uji kompetensi Struktur Data.',
    accent: true,
  },
];

const TECH_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Misi 01',
    title: 'Tren Teknologi Modern',
    description: 'Transformasi pasca pandemi & solusi AI, ML, IoT, VR, Edge, Quantum, dan Cyber Security.',
  },
  {
    kicker: 'Misi 02',
    title: 'Klasifikasi Software',
    description: 'Kelompokkan PL Sistem, PL Aplikasi, dan PL Kecerdasan Buatan (termasuk Gim).',
  },
  {
    kicker: 'Misi 03',
    title: 'Engine, Bahasa & Genre',
    description: 'Pilih Unity, Construct 3, bahasa C#/Python, dan cocokkan 8 genre gim.',
  },
  {
    kicker: 'Misi 04 & 05',
    title: 'Formal vs Dramatis & Rilis',
    description: 'Uji kelengkapan Elemen Formal pembentuk gim serta Sidang Rilis Studio.',
    accent: true,
  },
];

const IND4_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Sektor 01',
    title: 'Museum Mesin Waktu',
    description: 'Pulihkan generator Revolusi Industri 1.0 (uap), 2.0 (listrik), 3.0 (robot), hingga 4.0 (siber).',
  },
  {
    kicker: 'Sektor 02',
    title: 'Distrik IoT Nusantara',
    description: 'Hubungkan 4 komponen IoT dan aktifkan eFishery, Gowes, Qlue, serta Hara.',
  },
  {
    kicker: 'Sektor 03',
    title: 'Awan, AI, Big Data & 3D',
    description: 'Deteksi Fraud bank, konfigurasi IaaS/PaaS/SaaS lokal, Chatbot AI, dan cetak suku cadang 3D.',
  },
  {
    kicker: 'Sektor 04 (Final)',
    title: 'Dewan Etika & Isu PLG',
    description: 'Selesaikan dilema inovasi vs risiko bidang Gim, IoT, Cloud Computing, IT, dan Big Data.',
    accent: true,
  },
];

const ETHICS_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Misi 01 & 02',
    title: 'Keseimbangan Gim & Grid IoT',
    description: 'Atasi kecanduan gim & timbang manfaat IoT melawan keamanan data dan energi.',
  },
  {
    kicker: 'Misi 03',
    title: 'Menara Awan & Arsip TI',
    description: 'Evaluasi Cloud Computing serta susun 6 fungsi dan 5 komponen Information Technology.',
  },
  {
    kicker: 'Misi 04',
    title: 'Pusat Kendali 5V Big Data',
    description: 'Pilah Volume, Velocity, Variety, Veracity, Value serta kelebihan vs privasi data.',
  },
  {
    kicker: 'Misi 05 (Boss)',
    title: 'Gerbang Kehormatan HAKI',
    description: 'Selesaikan kasus penyalinan kode program, hak cipta aset, & regulasi informasi.',
    accent: true,
  },
];

const HAKI_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Misi 01 & 02',
    title: 'Konsep HAKI & Empat Pilar UU',
    description: 'Pahami copyright, manfaat HAKI (WTO & devisa), serta UU Hak Cipta, Merek, Desain Industri, & Paten.',
  },
  {
    kicker: 'Misi 03',
    title: 'Gudang 7 Lisensi Software',
    description: 'Bedakan Berbayar, Freeware, Free Software, Shareware, Malware, Open Source, dan Firmware.',
  },
  {
    kicker: 'Misi 04',
    title: 'Patroli Anti-Plagiasi',
    description: 'Tangkal plagiasi karya tulis, konten internet, pembajakan software, dan hak cipta lagu.',
  },
  {
    kicker: 'Misi 05 (Boss)',
    title: 'Menara Technopreneur',
    description: 'Bangun inovasi technopreneurship modern yang kokoh di atas perlindungan HAKI & lisensi legal.',
    accent: true,
  },
];

const STARTUP_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Misi 01',
    title: 'Kabinet C-Level Startup',
    description: 'Cocokkan krisis perusahaan ke CEO, CTO, CFO, CMO, & COO serta sikap technopreneur.',
  },
  {
    kicker: 'Misi 02',
    title: '10 Profesi Produksi PLG',
    description: 'Tugaskan System Analyst, Game Designer, UI/UX, Game Artist, Front/Back End, Software Engineer, & QA.',
  },
  {
    kicker: 'Misi 03 & 04',
    title: 'Personal Branding & Ide Bisnis',
    description: 'Seimbangkan Kesan & Reputasi, olah sumber ide (Hobi, Malas, Sulit), & selaraskan Passion vs Vision.',
  },
  {
    kicker: 'Misi 05 (Boss)',
    title: 'Demo Day Investor',
    description: 'Hadapi simulasi pitching & uji kompetensi menyeluruh lintas profesi dan kewirausahaan PLG.',
    accent: true,
  },
];

const K3LH_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Inspeksi Meja & Port',
    description: 'Cek bahaya radiasi & listrik serta sambungkan mouse, keyboard, printer, scan, speaker, & LAN.',
  },
  {
    kicker: 'Pos 02',
    title: 'Kendali Daya (Booting)',
    description: 'Nyalakan stabilizer, tekan power CPU, login akun, hingga desktop & pointer siap.',
  },
  {
    kicker: 'Pos 03',
    title: 'Zona Steril Makanan',
    description: 'Singkirkan sisa makanan (undang semut) dan minuman (pemicu korsleting listrik).',
  },
  {
    kicker: 'Pos 04 (Final)',
    title: 'Shut Down & Evaluasi',
    description: 'Tutup semua aplikasi, Start -> Power -> Shut Down, matikan stabilizer, & uji kasus K3LH.',
    accent: true,
  },
];

const HAZARD_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Patroli Area & Risiko',
    description: 'Temukan cairan tumpah, benda jatuh, barang pecah, listrik/radiasi, & pilah tindakan vs lingkungan tidak aman.',
  },
  {
    kicker: 'Pos 02',
    title: 'Lab Klasifikasi Bahaya',
    description: 'Bedakan Bahaya Khusus vs Umum serta klasifikasi kecelakaan, penyebab (mesin/alat), & sifat luka.',
  },
  {
    kicker: 'Pos 03',
    title: 'Pusat Rambu & Alarm',
    description: 'Pasang tanda peringatan gambar, lampu warna, & kata-kata serta aktifkan alarm & sirine darurat.',
  },
  {
    kicker: 'Pos 04 (Boss)',
    title: 'Inspeksi Akhir K3LH',
    description: 'Uji kasus analisis kondisi berpotensi bahaya & penetapan rambu atau alarm keselamatan terpadu.',
    accent: true,
  },
];

const EMERGENCY_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Markas Kesiapsiagaan',
    description: 'Lengkapi 5 aspek prosedur darurat: identifikasi bahaya, APAR/alarm/P3K, tim K3LH, sosialisasi, & pelatihan.',
  },
  {
    kicker: 'Pos 02',
    title: 'Komando Kategori 1–3',
    description: 'Analisis laporan insiden menjadi Kategori 1 (internal), Kategori 2 (bantuan luar), atau Kategori 3 (nasional/internasional).',
  },
  {
    kicker: 'Pos 03',
    title: 'Simulasi Situasi Kritis',
    description: 'Jaga meteran ketenangan & kecepatan saat korsleting, tamu mencurigakan, & operasikan APAR, alarm, serta P3K.',
  },
  {
    kicker: 'Pos 04 (Boss)',
    title: 'Komandan Darurat K3LH',
    description: 'Evaluasi kasus terpadu kategori darurat, sikap, pengetahuan, dan keterampilan tenaga kerja.',
    accent: true,
  },
];

const BUDAYA5R_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Zona Ringkas (Seiri)',
    description: 'Pilah barang layak pakai vs tidak terpakai, susun penyimpanan mudah akses, & cegah pemborosan.',
  },
  {
    kicker: 'Pos 02',
    title: 'Zona Rapi (Seiton)',
    description: 'Tempatkan alat sesuai fungsi, frekuensi, & fitur (terbuka/tertutup), pasang label, dan kembalikan rapi.',
  },
  {
    kicker: 'Pos 03',
    title: 'Zona Resik (Seiso)',
    description: 'Jaga tempat kerja & mesin bebas debu, kotoran, serta bau sebagai kebiasaan seluruh personel.',
  },
  {
    kicker: 'Pos 04 & 05',
    title: 'Rawat, Rajin & Benteng K3LH',
    description: 'Standarisasi 5R, disiplin positif, padanan 5S Jepang, serta pencegahan kerugian material & moril.',
    accent: true,
  },
];

const ERGONOMICS_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Analisis Kecelakaan Kerja',
    description: 'Bedakan kecerobohan pekerja vs alat/ruang tidak aman, 10 jenis kecelakaan, & kerugian material/moril.',
  },
  {
    kicker: 'Pos 02',
    title: 'Studio Postur Ergonomis',
    description: 'Atur pencahayaan ruang, punggung tersandar, kaki rata, sudut siku >90°, & jarak mata 45–60 cm.',
  },
  {
    kicker: 'Pos 03',
    title: 'Kalibrasi Monitor & Periferal',
    description: 'Sejajarkan mata 5–6 cm tepi atas monitor, pasang filter anti-silau, luruskan pergelangan di keyboard/mouse.',
  },
  {
    kicker: 'Pos 04 & 05',
    title: 'Inspeksi Lab & Sertifikasi',
    description: 'Audit lokasi lab bebas air/medan magnet/kimia serta evaluasi terpadu Arsitek Lab Ergonomis.',
    accent: true,
  },
];

const QA_PM_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Mutu & Pengujian Berjenjang',
    description: 'Pahami produk intangible PLG, definisi IEEE & Presman-Maxim, serta alur Unit -> Integrasi -> Validasi -> Sistem.',
  },
  {
    kicker: 'Pos 02',
    title: 'Strategi & Tim Independen',
    description: 'Susun pengujian formal terjadwal oleh tim independen serta pilih pendekatan Top-Down atau Bottom-Up.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Whitebox & Blackbox Testing',
    description: 'Bedah cabang logika & loop internal (Whitebox), lalu temukan 5 kategori galat fungsional I/O (Blackbox).',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Ruang Kendali Proyek PLG',
    description: 'Kuasai definisi proyek PMI (sementara & unik), faktor keunikan, serta manajemen sumber daya & risiko.',
    accent: true,
  },
];

const STUDIO_MARKET_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Peta Jalan & RPPL',
    description: 'Urutkan 5 kerangka proses (Communication–Deployment), 6 aktivitas kebutuhan, & peran tim RPPL.',
  },
  {
    kicker: 'Pos 02',
    title: 'Lab SDLC & Distribusi',
    description: 'Pilih Waterfall, Inkremental, atau Integrasi & Konfigurasi (Reuse) serta distro installer, cloud, & app store.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Studio GDLC & Strategi 4P',
    description: 'Jalankan 6 fase GDLC (Initiation–Release) lalu selaraskan riset pasar, 4P Kotler-Keller, & 4C konsumen.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Peluncuran PLG',
    description: 'Uji ketepatan proses RPL, kualitas build, & teknik promosi daring/luring hingga penutupan proyek.',
    accent: true,
  },
];

const PROJECT_CMD_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Batasan Rangkap Tiga',
    description: 'Identifikasi proyek PMI (sementara & unik) serta seimbangkan Ruang Lingkup, Waktu, & Biaya.',
  },
  {
    kicker: 'Pos 02',
    title: 'Inisiasi, Rencana & Kebutuhan',
    description: 'Petakan pemangku kepentingan, 8 komponen rencana proyek, dan Rekayasa Kebutuhan pelanggan.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Eksekusi, Kendali & Penutupan',
    description: 'Kelola tim, QA, & pengadaan, cegah penyimpangan jadwal/scope creep, lalu tutup proyek & pengadaan.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Komandan Proyek PLG',
    description: 'Uji kasus terpadu 5 fase siklus hidup proyek, Triple Constraint, & kebutuhan pengguna.',
    accent: true,
  },
];

const INITIAL_BALANCE: TripleBalance = { scope: 80, time: 80, cost: 80 };

const REQ_DET_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Makna Kebutuhan & Output Awal',
    description: 'Pahami definisi kebutuhan (Young), hindari coding terburu-buru, & mulai dari output pemangku kepentingan.',
  },
  {
    kicker: 'Pos 02',
    title: 'Klasifikasi Jenis Kebutuhan',
    description: 'Pilah Kebutuhan Pengguna vs Sistem serta Fungsional vs Non-Fungsional (kecepatan, waktu, keamanan).',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Permulaan hingga Spesifikasi',
    description: 'Jalankan Permulaan, Elisitasi, Elaborasi (tahu kapan berhenti), Negosiasi win-win, & Spesifikasi terstruktur.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Gerbang Validasi Kebutuhan',
    description: 'Audit konsistensi, kelengkapan, & standar dokumen sebelum desain dan implementasi berjalan.',
    accent: true,
  },
];

const INITIAL_REQ_METERS: ReqClarityMeters = { clarity: 75, alignment: 75 };

const CASE_WORKSHOP_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Kesiapan & Strategi CASE',
    description: 'Urutkan 4 langkah persiapan sebelum memakai CASE Tools & kelola keuntungan vs potensi kerugiannya.',
  },
  {
    kicker: 'Pos 02',
    title: 'Upper, Lower & Integrated',
    description: 'Petakan Perencanaan–Desain (Upper CASE), Implementasi–Pemeliharaan (Lower CASE), & ekosistem terpadu.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: '13 Jenis CASE Tool & Peran OS',
    description: 'Pasangkan StarUML, EPF Composer, MsProject, Doxygen, Git, Netbeans, Laravel, JMeter, Bugzilla, & jembatan OS.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Kepala Piranti',
    description: 'Audit menyeluruh pemilihan perkakas CASE dan fungsi Sistem Operasi penghubung user–software–hardware.',
    accent: true,
  },
];

const INITIAL_CASE_METERS: CaseProductivityMeters = { productivity: 75, quality: 75 };

const OS_GUARDIAN_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Kernel vs User & CLI/GUI',
    description: 'Pisahkan hak akses Kernel Mode vs User Mode, peran jembatan hardware, serta evolusi CLI ke GUI.',
  },
  {
    kicker: 'Pos 02',
    title: 'Desktop, Server & Cloud OS',
    description: 'Bedakan Microsoft Windows, Unix (Bell Labs), Linux (distro), MacOS (Klasik vs XNU), & Chrome OS.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'OS Mobile & Tata Aset Gim',
    description: 'Kuasai iOS vs Android (dessert), OS klasik lainnya, serta pengelolaan aset gim bebas tumpang tindih.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Penjaga Kernel & OS',
    description: 'Audit arsitektur Kernel/User Mode, pemilihan OS lintas platform, & standar produksi aset gim.',
    accent: true,
  },
];

const INITIAL_OS_METERS: OsSystemMeters = { stability: 75, security: 75 };

const ASSET_CURATOR_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Gudang Aset & Reuse',
    description: 'Beri label lokasi/versi, cadangkan, dan pakai ulang aset gim (karakter, objek, latar, suara) bebas tumpang tindih.',
  },
  {
    kicker: 'Pos 02',
    title: 'Manual vs Platform Aset',
    description: 'Pilah CorelDraw/Photoshop, Maya/3DS Max/Modo/ZBrush, Audacity melawan ioMoVo, echo3D, Unity, Unreal & RPG Maker MV.',
  },
  {
    kicker: 'Pos 03',
    title: '3 Alasan & 4 Fitur Wajib',
    description: 'Kuasai pilar Kecepatan, Kenyamanan, Pengorganisasian (I/O Software Inc.) serta storage, backup/restore, versi, & impor/ekspor.',
  },
  {
    kicker: 'Pos 04 (Boss)',
    title: 'Sidang Kurator & Pipeline',
    description: 'Selesaikan kasus nyata studio gim petualangan agar gudang aset rapi, akurat, dan siap produksi cepat.',
    accent: true,
  },
];

const INITIAL_ASSET_METERS: AssetPipelineMeters = { accuracy: 75, speed: 75 };

const UI_STUDIO_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: '7 Jenis UI & Prinsip Mayhew',
    description: 'Identifikasi GUI, CLI, Menu-Driven, Touch, VUI, Form-Based, Natural Language serta 16 prinsip UI Deborah J. Mayhew.',
  },
  {
    kicker: 'Pos 02',
    title: 'Tata Letak & Live Preview',
    description: 'Uji Desktop vs Mobile, hierarki ukuran, perjalanan visual, asimetris, ruang negatif, patahkan pola, superposisi, & grid.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Warna RGB/CMYK & Tipografi',
    description: 'Bedakan Additive (RGB/Lab/HLS) vs Subtractive (CMYK), Text vs Display Type, Readability, serta Legibility CAPTCHA.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Direktur UI & Algoritma',
    description: 'Pecahkan kasus lintas perangkat dan jalankan simulasi algoritma menukar dua gelas berwarna dengan gelas bantu.',
    accent: true,
  },
];

const INITIAL_UI_METERS: UiUsabilityMeters = { uxScore: 75, usabilityScore: 75 };

const ALGO_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Prinsip Knuth & Notasi',
    description: 'Kuasai 5 fitur Knuth, struktur Kepala–Deklarasi–Deskripsi pseudocode, serta simbol Flowchart.',
  },
  {
    kicker: 'Pos 02',
    title: 'Tipe Data, Variabel & Operator',
    description: 'Uji div, mod, /, logika AND/OR/XOR/NOT, string concat, validasi nama variabel, & tipe record.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Runtutan, Cabang & Loop',
    description: 'Trace pertukaran gelas A/B/C, percabangan if/case, serta loop For, While, & Repeat-Until.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Arsitek Sub-Program',
    description: 'Bedakan Procedure vs Function (return), variabel global vs lokal, serta evaluasi logika terpadu.',
    accent: true,
  },
];

const INITIAL_ALGO_METERS: AlgoStabilityMeters = { logicAccuracy: 75, executionStability: 75 };

const CPP_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Deklarasi & Identifier C++',
    description: 'Bedah int, float, char, bool, int a[12], for, cin/cout, variabel vs konstanta, & bug sintaks.',
  },
  {
    kicker: 'Pos 02',
    title: 'Prioritas Aritmatika & %',
    description: 'Hitung 10+4*2/4 vs (10+4)*2/4, modulo 20%3*2 vs 20%(3*2), dan pembagian int.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Relasi, &&/|| & Assignment =',
    description: 'Uji operator relasi >, <, ==, !=, gerbang &&/||, arah penugasan kanan-ke-kiri, & negasi !.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Kompilator Pemula',
    description: 'Prediksi output layar cout dari program C++ lengkap serta tangkap bug logika dan tipe data.',
    accent: true,
  },
];

const INITIAL_CPP_METERS: CppCompilerMeters = { compilerStability: 75, logicHp: 80 };

const SEQ_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Eksekusi Satu-per-Satu',
    description: 'Pahami struktur sekuensial dari baris pertama hingga terakhir tanpa pengulangan instruksi.',
  },
  {
    kicker: 'Pos 02',
    title: 'Segitiga & Balok C++',
    description: 'Susun Input→Proses→Output Luas Segitiga (0.5) serta Luas Permukaan & Volume Balok.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Konversi Detik & Urutan Baris',
    description: 'Lacak 3728 detik ke jam/menit/detik serta bedakan baris sensitif urutan vs independen.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Arsitek Sekuensial',
    description: 'Debug overwrite variabel p, vol, dan lp langkah demi langkah pada program C++ terpadu.',
    accent: true,
  },
];

const INITIAL_SEQ_METERS: SeqIntegrityMeters = { sequenceIntegrity: 75, executionHp: 80 };

const BRANCH_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Gerbang if & if ... else',
    description: 'Uji batas nilai > 70 (input 70), blok majemuk { ... } bonus Payung, & diskon bertingkat.',
  },
  {
    kicker: 'Pos 02',
    title: 'Rantai else if (x)',
    description: 'Klasifikasikan bilangan Positif, Negatif, atau Nol & bandingkan else if vs if tunggal.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Nested IF & switch-case',
    description: 'Lacak komisi salesman, aturan switch (int/char/bool, break, default), serta == vs =.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Arsitek Keputusan',
    description: 'Prediksi output program percabangan terpadu dengan simulator branch tracer interaktif.',
    accent: true,
  },
];

const INITIAL_BRANCH_METERS: BranchLogicMeters = { branchAccuracy: 75, decisionHp: 80 };

const LOOP_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Anatomi & Infinite Loop',
    description: 'Identifikasi Inisialisasi, Proses, Iterasi (++/--), & Terminasi agar bebas perulangan tanpa henti.',
  },
  {
    kicker: 'Pos 02',
    title: 'Lintasan FOR Naik & Turun',
    description: 'Atur batas (<= vs <) dan arah iterasi (n++ vs n--) saat jumlah perulangan diketahui pasti.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'WHILE, DO-WHILE & Nested',
    description: 'Lacak T, N, X menuju T=120, cetak "C++" 15x & login, serta pola matriks 1234 & segitiga #.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Arsitek Iterasi',
    description: 'Debugging kode loop C++ serta pemetaan menuju struktur data statis (array) & dinamis (list, stack).',
    accent: true,
  },
];

const INITIAL_LOOP_METERS: LoopStabilityMeters = { loopStability: 75, terminationHp: 80 };

const COMP_BAB1_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Passion, Visi & Personal Branding',
    description: 'Bedakan dorongan Passion dengan Vision realistis jangka pendek/panjang serta citra diri industri.',
  },
  {
    kicker: 'Pos 02',
    title: 'IoT Cloud, Big Data 5V & Industri 4.0',
    description: 'Petakan peran Cloud IoT, 5V Big Data, tren AI/Metaverse/VR, & penggabungan siber-otomatisasi.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Genre Gim, HAKI, Profesi & Malware',
    description: 'Kuasai 5 genre & 5 dampak positif gim, Hak Cipta otomatis, profesi PLG, serta waspada Malware.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Uji Kompetensi Bab 1',
    description: 'Tuntaskan 10 soal komprehensif Uji Kompetensi Bab 1 Perkembangan Dunia Kerja PLG.',
    accent: true,
  },
];

const INITIAL_COMP_BAB1_METERS: CompetencyBab1Meters = { competencyMeter: 75, accuracyHp: 80 };

const K3LH_COMP_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Sasaran K3, Sanitasi & Darurat',
    description: 'Kuasai sasaran K3 (keselamatan operator, alat, proses), sanitasi hidup bersih, & 4 prinsip darurat.',
  },
  {
    kicker: 'Pos 02',
    title: 'Prosedur SOP, APD & 5R',
    description: 'Terapkan APD, posisi ergonomis, prosedur SOP, 5R usai bekerja, serta bedakan Ringkas vs Rapi.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'Bahaya Fisik/Ergonomis & Heinrich',
    description: 'Klasifikasikan bising/suhu/radiasi vs nyeri sendi/pinggang, kerugian Heinrich, & Darurat Kategori I.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Inspektur K3LH Bab 2',
    description: 'Tuntaskan 10 soal komprehensif Uji Kompetensi Bab 2 Keselamatan Kerja & Tanggap Darurat.',
    accent: true,
  },
];

const INITIAL_K3LH_COMP_METERS: K3lhReadinessMeters = {
  safetyReadiness: 75,
  emergencyReadiness: 80,
};

const BAB3_COMP_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Kanvas 5W1H: What, Why & How',
    description: 'Petakan fitur POS minimarket, akar masalah operasional, dan alur input–output ke Kanvas 5W1H.',
  },
  {
    kicker: 'Pos 02',
    title: 'Stakeholder, Where & When',
    description: 'Lengkapi Kanvas 5W1H dengan peran langsung/tidak langsung, lingkungan kasir, & jadwal rilis realistis.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'GDLC Ular Tangga, Mutu & Proyek',
    description: 'Kuasai proses berurutan-iteratif GDLC Ular Tangga, Whitebox vs Blackbox, & manajemen proyek terencana.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang Uji Kompetensi Bab 3',
    description: 'Tuntaskan 5 tantangan & studi kasus komprehensif Aktivitas 3–7 hingga Uji Kompetensi Bab 3.',
    accent: true,
  },
];

const INITIAL_BAB3_COMP_METERS: Bab3ProcessMeters = {
  processAlignment: 75,
  qaReadiness: 80,
};

const BAB4_COMP_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'DBMS, SQL DDL, CASE & OS',
    description: 'Uji tujuan DBMS, perintah struktur tabel DDL, keuntungan CASE Tools, & OS stand alone.',
  },
  {
    kicker: 'Pos 02',
    title: 'Manajemen Aset Gim',
    description: 'Kuasai 3 alasan utama aset gim serta pilah platform manajemen dari alat pembuat manual.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'UI, Warna, Notasi & Logika',
    description: 'Uji jenis UI vs Direct Manipulation, warna Additive, legibility, 3 notasi, Ojol, & Pilah Sampah.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang 15 Soal Uji Bab 4',
    description: 'Taklukkan 15 soal Uji Kompetensi Bab 4 termasuk evaluasi aritmatika C = A + B * 2 / 4.',
    accent: true,
  },
];

const INITIAL_BAB4_COMP_METERS: Bab4MasteryMeters = {
  bab4Mastery: 75,
  accuracyHp: 80,
};

const BAB5_COMP_MISSION_CARDS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Pos 01',
    title: 'Tipe Data, Variabel & Array',
    description: 'Pilah tipe data C++ vs const/void, deklarasi int umursiswa[], & array 1D vs 2D.',
  },
  {
    kicker: 'Pos 02',
    title: 'if-else if & Nested IF',
    description: 'Uji wujud zat (gas/cair/padat), Nested IF x/y/z = 7, & trace variabel N = 75 -> 60.',
  },
  {
    kicker: 'Pos 03 & 04',
    title: 'FOR, DO WHILE, T/N/X & Stack',
    description: 'Simulasikan loop while (T <= 100) -> 120, do..while 512, serta menara Push/Pop Stack.',
  },
  {
    kicker: 'Pos 05 (Boss)',
    title: 'Sidang 10 Soal Uji Bab 5',
    description: 'Taklukkan 10 soal Uji Kompetensi Bab 5 Pemrograman Terstruktur C++.',
    accent: true,
  },
];

const INITIAL_BAB5_COMP_METERS: Bab5MasteryMeters = {
  bab5Mastery: 75,
  compilerHp: 80,
};

const BAB3_CANVAS_STORAGE_KEY = 'uji_kompetensi_bab3_canvas_v1';

function loadMinimarketCanvas(): Minimarket5W1HState {
  try {
    const raw = window.localStorage.getItem(BAB3_CANVAS_STORAGE_KEY);
    if (!raw) return INITIAL_MINIMARKET_5W1H;
    const parsed = JSON.parse(raw) as Partial<Minimarket5W1HState>;
    return {
      what: typeof parsed.what === 'string' ? parsed.what : '',
      why: typeof parsed.why === 'string' ? parsed.why : '',
      how: typeof parsed.how === 'string' ? parsed.how : '',
      who: typeof parsed.who === 'string' ? parsed.who : '',
      where: typeof parsed.where === 'string' ? parsed.where : '',
      when: typeof parsed.when === 'string' ? parsed.when : '',
    };
  } catch {
    return INITIAL_MINIMARKET_5W1H;
  }
}

const EMPTY_SAVED_STATE: SavedState = {
  completedStages: [],
  xp: 0,
  shield: MAX_SHIELD,
  efficiency: INITIAL_EFFICIENCY,
};

function getScopedStorageKey(baseKey: string, uid?: string | null): string {
  return uid ? `${baseKey}__${uid}` : baseKey;
}

function loadSavedState(key: string): SavedState {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return { ...EMPTY_SAVED_STATE };
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    if (!Array.isArray(parsed.completedStages) || typeof parsed.xp !== 'number') {
      return { ...EMPTY_SAVED_STATE };
    }
    return {
      completedStages: parsed.completedStages.filter((id): id is StageId => id >= 1 && id <= 5),
      xp: parsed.xp,
      shield: typeof parsed.shield === 'number' && parsed.shield > 0 ? parsed.shield : MAX_SHIELD,
      efficiency:
        typeof parsed.efficiency === 'number' && parsed.efficiency > 0
          ? Math.min(100, parsed.efficiency)
          : INITIAL_EFFICIENCY,
    };
  } catch {
    return { ...EMPTY_SAVED_STATE };
  }
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [workspaceLoading, setWorkspaceLoading] = useState(false);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [teacherNote, setTeacherNote] = useState('');
  const [adminVaultOpen, setAdminVaultOpen] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(false);
  const [progressionSettings, setProgressionSettings] = useState<ProgressionSettings>(
    DEFAULT_PROGRESSION_SETTINGS,
  );
  const [asyncError, setAsyncError] = useState<Error | null>(null);

  if (asyncError) {
    throw asyncError;
  }

  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [activeStageId, setActiveStageId] = useState<StageId>(1);
  const [stageAttemptKey, setStageAttemptKey] = useState(0);

  const [techState, setTechState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.TECH));
  const [ind4State, setInd4State] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.IND4));
  const [ethicsState, setEthicsState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.ETHICS));
  const [hakiState, setHakiState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.HAKI));
  const [startupState, setStartupState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.STARTUP));
  const [k3lhState, setK3lhState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.K3LH));
  const [hazardState, setHazardState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.HAZARD));
  const [emergencyState, setEmergencyState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.EMERGENCY));
  const [budaya5rState, setBudaya5rState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.BUDAYA5R));
  const [ergonomicsState, setErgonomicsState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.ERGONOMICS));
  const [qaPmState, setQaPmState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.QA_PM));
  const [studioMarketState, setStudioMarketState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.STUDIO_MARKET)
  );
  const [projectCmdState, setProjectCmdState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.PROJECT_CMD)
  );
  const [projectBalance, setProjectBalance] = useState<TripleBalance>(INITIAL_BALANCE);
  const [reqDetState, setReqDetState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.REQ_DET)
  );
  const [reqMeters, setReqMeters] = useState<ReqClarityMeters>(INITIAL_REQ_METERS);
  const [caseWorkshopState, setCaseWorkshopState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.CASE_WORKSHOP)
  );
  const [caseMeters, setCaseMeters] = useState<CaseProductivityMeters>(INITIAL_CASE_METERS);
  const [osGuardianState, setOsGuardianState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.OS_GUARDIAN)
  );
  const [osMeters, setOsMeters] = useState<OsSystemMeters>(INITIAL_OS_METERS);
  const [assetCuratorState, setAssetCuratorState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.ASSET_CURATOR)
  );
  const [assetMeters, setAssetMeters] = useState<AssetPipelineMeters>(INITIAL_ASSET_METERS);
  const [uiStudioState, setUiStudioState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.UI_STUDIO)
  );
  const [uiMeters, setUiMeters] = useState<UiUsabilityMeters>(INITIAL_UI_METERS);
  const [algoArchitectState, setAlgoArchitectState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.ALGO_ARCHITECT)
  );
  const [algoMeters, setAlgoMeters] = useState<AlgoStabilityMeters>(INITIAL_ALGO_METERS);
  const [cppLabState, setCppLabState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.CPP_LAB)
  );
  const [cppMeters, setCppMeters] = useState<CppCompilerMeters>(INITIAL_CPP_METERS);
  const [seqCppState, setSeqCppState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.SEQ_CPP)
  );
  const [seqMeters, setSeqMeters] = useState<SeqIntegrityMeters>(INITIAL_SEQ_METERS);
  const [branchCppState, setBranchCppState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.BRANCH_CPP)
  );
  const [branchMeters, setBranchMeters] = useState<BranchLogicMeters>(INITIAL_BRANCH_METERS);
  const [loopCppState, setLoopCppState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.LOOP_CPP)
  );
  const [loopMeters, setLoopMeters] = useState<LoopStabilityMeters>(INITIAL_LOOP_METERS);
  const [compBab1State, setCompBab1State] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.COMPETENCY_BAB1)
  );
  const [compBab1Meters, setCompBab1Meters] =
    useState<CompetencyBab1Meters>(INITIAL_COMP_BAB1_METERS);
  const [k3lhCompState, setK3lhCompState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.K3LH_COMPETENCY)
  );
  const [k3lhCompMeters, setK3lhCompMeters] =
    useState<K3lhReadinessMeters>(INITIAL_K3LH_COMP_METERS);
  const [bab3CompState, setBab3CompState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.BAB3_COMPETENCY)
  );
  const [bab3CompMeters, setBab3CompMeters] =
    useState<Bab3ProcessMeters>(INITIAL_BAB3_COMP_METERS);
  const [minimarketCanvasState, setMinimarketCanvasState] =
    useState<Minimarket5W1HState>(() => loadMinimarketCanvas());
  const [dbState, setDbState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.DB));
  const [bab4CompState, setBab4CompState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.BAB4_COMPETENCY)
  );
  const [bab4CompMeters, setBab4CompMeters] =
    useState<Bab4MasteryMeters>(INITIAL_BAB4_COMP_METERS);
  const [sdState, setSdState] = useState<SavedState>(() => loadSavedState(STORAGE_KEYS.SD));
  const [bab5CompState, setBab5CompState] = useState<SavedState>(() =>
    loadSavedState(STORAGE_KEYS.BAB5_COMPETENCY)
  );
  const [bab5CompMeters, setBab5CompMeters] =
    useState<Bab5MasteryMeters>(INITIAL_BAB5_COMP_METERS);

  const [learnerProfile, setLearnerProfile] = useState<LearnerProfile>(() => loadLearnerProfile());
  const [rewardModal, setRewardModal] = useState<{
    isOpen: boolean;
    mode: RewardDocumentMode;
    gameId?: GameId;
    levelId: LevelId;
  }>({
    isOpen: false,
    mode: 'SURAT_KETERANGAN',
    gameId: 'TECH',
    levelId: 1,
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(SOUND_PREF_STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [notesGameId, setNotesGameId] = useState<GameId>('TECH');
  const [notesStageId, setNotesStageId] = useState<StageId>(1);

  const [justClearedStage, setJustClearedStage] = useState<{
    stageId: StageId;
    mistakes: number;
    xpBonus: number;
  } | null>(null);

  const currentUid = currentUser?.uid ?? null;

  const hydrateGameStatesForUser = useCallback(
    (uid: string, cloudMissions: Partial<Record<GameId, MissionProgressDoc>>) => {
      const resolveState = (gid: GameId): SavedState => {
        const cloud = cloudMissions[gid];
        if (cloud) {
          return {
            completedStages: cloud.completedStages,
            xp: cloud.xp,
            shield: cloud.shield > 0 ? cloud.shield : MAX_SHIELD,
            efficiency: cloud.efficiency > 0 ? Math.min(100, cloud.efficiency) : INITIAL_EFFICIENCY,
          };
        }
        return loadSavedState(getScopedStorageKey(STORAGE_KEYS[gid], uid));
      };

      setTechState(resolveState('TECH'));
      setInd4State(resolveState('IND4'));
      setEthicsState(resolveState('ETHICS'));
      setHakiState(resolveState('HAKI'));
      setStartupState(resolveState('STARTUP'));
      setCompBab1State(resolveState('COMPETENCY_BAB1'));
      setK3lhState(resolveState('K3LH'));
      setHazardState(resolveState('HAZARD'));
      setEmergencyState(resolveState('EMERGENCY'));
      setBudaya5rState(resolveState('BUDAYA5R'));
      setErgonomicsState(resolveState('ERGONOMICS'));
      setK3lhCompState(resolveState('K3LH_COMPETENCY'));
      setQaPmState(resolveState('QA_PM'));
      setStudioMarketState(resolveState('STUDIO_MARKET'));
      setProjectCmdState(resolveState('PROJECT_CMD'));
      setReqDetState(resolveState('REQ_DET'));
      setBab3CompState(resolveState('BAB3_COMPETENCY'));
      setCaseWorkshopState(resolveState('CASE_WORKSHOP'));
      setOsGuardianState(resolveState('OS_GUARDIAN'));
      setAssetCuratorState(resolveState('ASSET_CURATOR'));
      setUiStudioState(resolveState('UI_STUDIO'));
      setAlgoArchitectState(resolveState('ALGO_ARCHITECT'));
      setDbState(resolveState('DB'));
      setBab4CompState(resolveState('BAB4_COMPETENCY'));
      setCppLabState(resolveState('CPP_LAB'));
      setSeqCppState(resolveState('SEQ_CPP'));
      setBranchCppState(resolveState('BRANCH_CPP'));
      setLoopCppState(resolveState('LOOP_CPP'));
      setSdState(resolveState('SD'));
      setBab5CompState(resolveState('BAB5_COMPETENCY'));
    },
    [],
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      setAuthError(null);
      setActiveGame(null);
      setPhase('TITLE');
      setAdminVaultOpen(false);
      setReportsOpen(false);

      if (!user) {
        setIsAdminUser(false);
        setTeacherNote('');
        setWorkspaceLoading(false);
        return;
      }

      setWorkspaceLoading(true);
      const scopedProfileKey = getScopedStorageKey(LEARNER_PROFILE_STORAGE_KEY, user.uid);
      let localFallbackProfile = loadLearnerProfile();
      try {
        const rawScoped = window.localStorage.getItem(scopedProfileKey);
        if (rawScoped) {
          const parsed = JSON.parse(rawScoped) as Partial<LearnerProfile>;
          if (typeof parsed.studentName === 'string' && parsed.studentName.trim()) {
            localFallbackProfile = {
              studentName: parsed.studentName,
              schoolClass:
                typeof parsed.schoolClass === 'string' && parsed.schoolClass.trim()
                  ? parsed.schoolClass
                  : localFallbackProfile.schoolClass,
            };
          }
        } else if (user.displayName) {
          localFallbackProfile = {
            studentName: user.displayName,
            schoolClass: 'X PPLG',
          };
        }
      } catch {
        // Ignore storage error
      }

      void ensureUserWorkspaceAndLoad(user, localFallbackProfile)
        .then((workspace) => {
          setIsAdminUser(workspace.isAdmin);
          setLearnerProfile(workspace.profile);
          setTeacherNote(workspace.teacherNote);
          setProgressionSettings(workspace.progressionSettings);
          hydrateGameStatesForUser(user.uid, workspace.missionsByGame);
        })
        .catch((err) => {
          setAsyncError(err instanceof Error ? err : new Error(String(err)));
        })
        .finally(() => {
          setWorkspaceLoading(false);
        });
    });

    return unsubscribe;
  }, [hydrateGameStatesForUser]);

  useEffect(() => {
    if (!currentUid) return;
    const statesToPersist: Array<[GameId, SavedState]> = [
      ['TECH', techState],
      ['IND4', ind4State],
      ['ETHICS', ethicsState],
      ['HAKI', hakiState],
      ['STARTUP', startupState],
      ['COMPETENCY_BAB1', compBab1State],
      ['K3LH', k3lhState],
      ['HAZARD', hazardState],
      ['EMERGENCY', emergencyState],
      ['BUDAYA5R', budaya5rState],
      ['ERGONOMICS', ergonomicsState],
      ['K3LH_COMPETENCY', k3lhCompState],
      ['QA_PM', qaPmState],
      ['STUDIO_MARKET', studioMarketState],
      ['PROJECT_CMD', projectCmdState],
      ['REQ_DET', reqDetState],
      ['BAB3_COMPETENCY', bab3CompState],
      ['CASE_WORKSHOP', caseWorkshopState],
      ['OS_GUARDIAN', osGuardianState],
      ['ASSET_CURATOR', assetCuratorState],
      ['UI_STUDIO', uiStudioState],
      ['ALGO_ARCHITECT', algoArchitectState],
      ['DB', dbState],
      ['BAB4_COMPETENCY', bab4CompState],
      ['CPP_LAB', cppLabState],
      ['SEQ_CPP', seqCppState],
      ['BRANCH_CPP', branchCppState],
      ['LOOP_CPP', loopCppState],
      ['SD', sdState],
      ['BAB5_COMPETENCY', bab5CompState],
    ];
    for (const [gid, stateVal] of statesToPersist) {
      try {
        window.localStorage.setItem(
          getScopedStorageKey(STORAGE_KEYS[gid], currentUid),
          JSON.stringify(stateVal),
        );
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [
    currentUid,
    techState,
    ind4State,
    ethicsState,
    hakiState,
    startupState,
    compBab1State,
    k3lhState,
    hazardState,
    emergencyState,
    budaya5rState,
    ergonomicsState,
    k3lhCompState,
    qaPmState,
    studioMarketState,
    projectCmdState,
    reqDetState,
    bab3CompState,
    caseWorkshopState,
    osGuardianState,
    assetCuratorState,
    uiStudioState,
    algoArchitectState,
    dbState,
    bab4CompState,
    cppLabState,
    seqCppState,
    branchCppState,
    loopCppState,
    sdState,
    bab5CompState,
  ]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        getScopedStorageKey(BAB3_CANVAS_STORAGE_KEY, currentUid),
        JSON.stringify(minimarketCanvasState),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [currentUid, minimarketCanvasState]);

  useEffect(() => {
    if (!currentUid) return;
    try {
      window.localStorage.setItem(
        getScopedStorageKey(LEARNER_PROFILE_STORAGE_KEY, currentUid),
        JSON.stringify(learnerProfile),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [currentUid, learnerProfile]);

  const currentGameId: GameId = activeGame ?? 'TECH';
  const currentState =
    currentGameId === 'TECH'
      ? techState
      : currentGameId === 'IND4'
        ? ind4State
        : currentGameId === 'ETHICS'
          ? ethicsState
          : currentGameId === 'HAKI'
            ? hakiState
            : currentGameId === 'STARTUP'
              ? startupState
              : currentGameId === 'K3LH'
                ? k3lhState
                : currentGameId === 'HAZARD'
                  ? hazardState
                  : currentGameId === 'EMERGENCY'
                    ? emergencyState
                    : currentGameId === 'BUDAYA5R'
                      ? budaya5rState
                      : currentGameId === 'ERGONOMICS'
                        ? ergonomicsState
                        : currentGameId === 'K3LH_COMPETENCY'
                          ? k3lhCompState
                          : currentGameId === 'QA_PM'
                            ? qaPmState
                            : currentGameId === 'STUDIO_MARKET'
                              ? studioMarketState
                              : currentGameId === 'PROJECT_CMD'
                                ? projectCmdState
                                : currentGameId === 'REQ_DET'
                                  ? reqDetState
                                  : currentGameId === 'BAB3_COMPETENCY'
                                    ? bab3CompState
                                    : currentGameId === 'CASE_WORKSHOP'
                                    ? caseWorkshopState
                                    : currentGameId === 'OS_GUARDIAN'
                                      ? osGuardianState
                                      : currentGameId === 'ASSET_CURATOR'
                                        ? assetCuratorState
                                        : currentGameId === 'UI_STUDIO'
                                          ? uiStudioState
                                          : currentGameId === 'ALGO_ARCHITECT'
                                            ? algoArchitectState
                                            : currentGameId === 'CPP_LAB'
                                              ? cppLabState
                                              : currentGameId === 'SEQ_CPP'
                                                ? seqCppState
                                                : currentGameId === 'BRANCH_CPP'
                                                  ? branchCppState
                                                  : currentGameId === 'LOOP_CPP'
                                                    ? loopCppState
                                                    : currentGameId === 'COMPETENCY_BAB1'
                                                      ? compBab1State
                                                      : currentGameId === 'DB'
                                                        ? dbState
                                                        : currentGameId === 'BAB4_COMPETENCY'
                                                          ? bab4CompState
                                                          : currentGameId === 'BAB5_COMPETENCY'
                                                            ? bab5CompState
                                                            : sdState;
  const setCurrentState =
    currentGameId === 'TECH'
      ? setTechState
      : currentGameId === 'IND4'
        ? setInd4State
        : currentGameId === 'ETHICS'
          ? setEthicsState
          : currentGameId === 'HAKI'
            ? setHakiState
            : currentGameId === 'STARTUP'
              ? setStartupState
              : currentGameId === 'K3LH'
                ? setK3lhState
                : currentGameId === 'HAZARD'
                  ? setHazardState
                  : currentGameId === 'EMERGENCY'
                    ? setEmergencyState
                    : currentGameId === 'BUDAYA5R'
                      ? setBudaya5rState
                      : currentGameId === 'ERGONOMICS'
                        ? setErgonomicsState
                        : currentGameId === 'K3LH_COMPETENCY'
                          ? setK3lhCompState
                          : currentGameId === 'QA_PM'
                            ? setQaPmState
                            : currentGameId === 'STUDIO_MARKET'
                              ? setStudioMarketState
                              : currentGameId === 'PROJECT_CMD'
                                ? setProjectCmdState
                                : currentGameId === 'REQ_DET'
                                  ? setReqDetState
                                  : currentGameId === 'BAB3_COMPETENCY'
                                    ? setBab3CompState
                                    : currentGameId === 'CASE_WORKSHOP'
                                    ? setCaseWorkshopState
                                    : currentGameId === 'OS_GUARDIAN'
                                      ? setOsGuardianState
                                      : currentGameId === 'ASSET_CURATOR'
                                        ? setAssetCuratorState
                                        : currentGameId === 'UI_STUDIO'
                                          ? setUiStudioState
                                          : currentGameId === 'ALGO_ARCHITECT'
                                            ? setAlgoArchitectState
                                            : currentGameId === 'CPP_LAB'
                                              ? setCppLabState
                                              : currentGameId === 'SEQ_CPP'
                                                ? setSeqCppState
                                                : currentGameId === 'BRANCH_CPP'
                                                  ? setBranchCppState
                                                  : currentGameId === 'LOOP_CPP'
                                                    ? setLoopCppState
                                                    : currentGameId === 'COMPETENCY_BAB1'
                                                      ? setCompBab1State
                                                      : currentGameId === 'DB'
                                                        ? setDbState
                                                        : currentGameId === 'BAB4_COMPETENCY'
                                                          ? setBab4CompState
                                                          : currentGameId === 'BAB5_COMPETENCY'
                                                            ? setBab5CompState
                                                            : setSdState;
  const activeStages =
    currentGameId === 'TECH'
      ? TECH_STAGES
      : currentGameId === 'IND4'
        ? IND4_STAGES
        : currentGameId === 'ETHICS'
          ? ETHICS_STAGES
          : currentGameId === 'HAKI'
            ? HAKI_STAGES
            : currentGameId === 'STARTUP'
              ? STARTUP_STAGES
              : currentGameId === 'K3LH'
                ? K3LH_STAGES
                : currentGameId === 'HAZARD'
                  ? HAZARD_STAGES
                  : currentGameId === 'EMERGENCY'
                    ? EMERGENCY_STAGES
                    : currentGameId === 'BUDAYA5R'
                      ? BUDAYA5R_STAGES
                      : currentGameId === 'ERGONOMICS'
                        ? ERGONOMICS_STAGES
                        : currentGameId === 'K3LH_COMPETENCY'
                          ? K3LH_COMP_STAGES
                          : currentGameId === 'QA_PM'
                            ? QA_PM_STAGES
                            : currentGameId === 'STUDIO_MARKET'
                              ? STUDIO_MARKET_STAGES
                              : currentGameId === 'PROJECT_CMD'
                                ? PROJECT_CMD_STAGES
                                : currentGameId === 'REQ_DET'
                                  ? REQ_DET_STAGES
                                  : currentGameId === 'BAB3_COMPETENCY'
                                    ? BAB3_COMP_STAGES
                                    : currentGameId === 'CASE_WORKSHOP'
                                    ? CASE_STAGES
                                    : currentGameId === 'OS_GUARDIAN'
                                      ? OS_STAGES
                                      : currentGameId === 'ASSET_CURATOR'
                                        ? ASSET_CURATOR_STAGES
                                        : currentGameId === 'UI_STUDIO'
                                          ? UI_STUDIO_STAGES
                                          : currentGameId === 'ALGO_ARCHITECT'
                                            ? ALGO_STAGES
                                            : currentGameId === 'CPP_LAB'
                                              ? CPP_STAGES
                                              : currentGameId === 'SEQ_CPP'
                                                ? SEQ_STAGES
                                                : currentGameId === 'BRANCH_CPP'
                                                  ? BRANCH_STAGES
                                                  : currentGameId === 'LOOP_CPP'
                                                    ? LOOP_STAGES
                                                    : currentGameId === 'COMPETENCY_BAB1'
                                                      ? COMP_BAB1_STAGES
                                                      : currentGameId === 'DB'
                                                        ? DB_STAGES
                                                        : currentGameId === 'BAB4_COMPETENCY'
                                                          ? BAB4_COMP_STAGES
                                                          : currentGameId === 'BAB5_COMPETENCY'
                                                            ? BAB5_COMP_STAGES
                                                            : SD_STAGES;
  const isInd4 = currentGameId === 'IND4';
  const isEthics = currentGameId === 'ETHICS';
  const isHaki = currentGameId === 'HAKI';
  const isStartup = currentGameId === 'STARTUP';
  const isK3lh = currentGameId === 'K3LH';
  const isHazard = currentGameId === 'HAZARD';
  const isEmergency = currentGameId === 'EMERGENCY';
  const isBudaya5r = currentGameId === 'BUDAYA5R';
  const isErgonomics = currentGameId === 'ERGONOMICS';
  const isK3lhComp = currentGameId === 'K3LH_COMPETENCY';
  const isQaPm = currentGameId === 'QA_PM';
  const isStudioMarket = currentGameId === 'STUDIO_MARKET';
  const isProjectCmd = currentGameId === 'PROJECT_CMD';
  const isReqDet = currentGameId === 'REQ_DET';
  const isBab3Comp = currentGameId === 'BAB3_COMPETENCY';
  const isCaseWorkshop = currentGameId === 'CASE_WORKSHOP';
  const isOsGuardian = currentGameId === 'OS_GUARDIAN';
  const isAssetCurator = currentGameId === 'ASSET_CURATOR';
  const isUiStudio = currentGameId === 'UI_STUDIO';
  const isAlgoArchitect = currentGameId === 'ALGO_ARCHITECT';
  const isCppLab = currentGameId === 'CPP_LAB';
  const isSeqCpp = currentGameId === 'SEQ_CPP';
  const isBranchCpp = currentGameId === 'BRANCH_CPP';
  const isLoopCpp = currentGameId === 'LOOP_CPP';
  const isCompBab1 = currentGameId === 'COMPETENCY_BAB1';
  const isBab4Comp = currentGameId === 'BAB4_COMPETENCY';
  const isBab5Comp = currentGameId === 'BAB5_COMPETENCY';
  const totalStages = activeStages.length;
  const stageUnitLabel = isInd4 ? 'Sektor' : 'Pos';
  const shieldLabel = isEthics
    ? 'Ethics Shield'
    : isHaki
      ? 'Legal Shield'
      : isStartup
        ? 'Startup Shield'
        : isK3lh
          ? 'Safety Meter'
          : isHazard
            ? 'Safety Shield'
            : isEmergency
              ? 'Readiness & Calm'
              : isBudaya5r
                ? 'Disiplin & Keamanan'
                : isErgonomics
                  ? 'Ergonomics & Safety Meter'
                  : isQaPm
                    ? 'Quality & Release Meter'
                    : isStudioMarket
                      ? 'Quality, Timeline & Market Reach'
                      : isProjectCmd
                        ? 'Stabilitas Proyek'
                        : isReqDet
                          ? 'Kredibilitas Detektif'
                          : isCaseWorkshop
                            ? 'Productivity & Quality Shield'
                            : isOsGuardian
                              ? 'Kernel & Ecosystem Shield'
                              : isAssetCurator
                                ? 'Asset Accuracy & Pipeline Speed'
                                : isUiStudio
                                  ? 'UX & Usability Score'
                                  : isAlgoArchitect
                                    ? 'Logic & Execution Stability'
                                    : isCppLab
                                      ? 'Compiler Stability & Logic HP'
                                      : isSeqCpp
                                        ? 'Sequence Integrity & Execution HP'
                                        : isBranchCpp
                                          ? 'Branch Accuracy & Decision HP'
                                          : isLoopCpp
                                            ? 'Loop Stability & Termination HP'
                                            : isCompBab1
                                              ? 'Competency Meter & Accuracy HP'
                                              : isK3lhComp
                                                ? 'Safety & Emergency Readiness'
                                                : isBab3Comp
                                                  ? 'Process & QA Readiness'
                                                  : isBab4Comp
                                                    ? 'Bab 4 Mastery & Accuracy HP'
                                                    : isBab5Comp
                                                      ? 'Bab 5 Mastery & Compiler HP'
                                                      : 'Perisai';

  const handleUpdateBalance = useCallback((delta: TripleBalance) => {
    setProjectBalance((prev) => ({
      scope: Math.max(15, Math.min(100, prev.scope + delta.scope)),
      time: Math.max(15, Math.min(100, prev.time + delta.time)),
      cost: Math.max(15, Math.min(100, prev.cost + delta.cost)),
    }));
  }, []);

  const handleUpdateReqMeters = useCallback((delta: ReqClarityMeters) => {
    setReqMeters((prev) => ({
      clarity: Math.max(15, Math.min(100, prev.clarity + delta.clarity)),
      alignment: Math.max(15, Math.min(100, prev.alignment + delta.alignment)),
    }));
  }, []);

  const handleUpdateCaseMeters = useCallback((delta: CaseProductivityMeters) => {
    setCaseMeters((prev) => ({
      productivity: Math.max(15, Math.min(100, prev.productivity + delta.productivity)),
      quality: Math.max(15, Math.min(100, prev.quality + delta.quality)),
    }));
  }, []);

  const handleUpdateOsMeters = useCallback((delta: OsSystemMeters) => {
    setOsMeters((prev) => ({
      stability: Math.max(15, Math.min(100, prev.stability + delta.stability)),
      security: Math.max(15, Math.min(100, prev.security + delta.security)),
    }));
  }, []);

  const handleUpdateAssetMeters = useCallback((delta: AssetPipelineMeters) => {
    setAssetMeters((prev) => ({
      accuracy: Math.max(15, Math.min(100, prev.accuracy + delta.accuracy)),
      speed: Math.max(15, Math.min(100, prev.speed + delta.speed)),
    }));
  }, []);

  const handleUpdateUiMeters = useCallback((delta: UiUsabilityMeters) => {
    setUiMeters((prev) => ({
      uxScore: Math.max(15, Math.min(100, prev.uxScore + delta.uxScore)),
      usabilityScore: Math.max(15, Math.min(100, prev.usabilityScore + delta.usabilityScore)),
    }));
  }, []);

  const handleUpdateAlgoMeters = useCallback((delta: AlgoStabilityMeters) => {
    setAlgoMeters((prev) => ({
      logicAccuracy: Math.max(15, Math.min(100, prev.logicAccuracy + delta.logicAccuracy)),
      executionStability: Math.max(
        15,
        Math.min(100, prev.executionStability + delta.executionStability)
      ),
    }));
  }, []);

  const handleUpdateCppMeters = useCallback((delta: CppCompilerMeters) => {
    setCppMeters((prev) => ({
      compilerStability: Math.max(
        15,
        Math.min(100, prev.compilerStability + delta.compilerStability)
      ),
      logicHp: Math.max(15, Math.min(100, prev.logicHp + delta.logicHp)),
    }));
  }, []);

  const handleUpdateSeqMeters = useCallback((delta: SeqIntegrityMeters) => {
    setSeqMeters((prev) => ({
      sequenceIntegrity: Math.max(
        15,
        Math.min(100, prev.sequenceIntegrity + delta.sequenceIntegrity)
      ),
      executionHp: Math.max(15, Math.min(100, prev.executionHp + delta.executionHp)),
    }));
  }, []);

  const handleUpdateBranchMeters = useCallback((delta: BranchLogicMeters) => {
    setBranchMeters((prev) => ({
      branchAccuracy: Math.max(15, Math.min(100, prev.branchAccuracy + delta.branchAccuracy)),
      decisionHp: Math.max(15, Math.min(100, prev.decisionHp + delta.decisionHp)),
    }));
  }, []);

  const handleUpdateLoopMeters = useCallback((delta: LoopStabilityMeters) => {
    setLoopMeters((prev) => ({
      loopStability: Math.max(15, Math.min(100, prev.loopStability + delta.loopStability)),
      terminationHp: Math.max(15, Math.min(100, prev.terminationHp + delta.terminationHp)),
    }));
  }, []);

  const handleUpdateCompBab1Meters = useCallback((delta: CompetencyBab1Meters) => {
    setCompBab1Meters((prev) => ({
      competencyMeter: Math.max(15, Math.min(100, prev.competencyMeter + delta.competencyMeter)),
      accuracyHp: Math.max(15, Math.min(100, prev.accuracyHp + delta.accuracyHp)),
    }));
  }, []);

  const handleUpdateK3lhCompMeters = useCallback((delta: K3lhReadinessMeters) => {
    setK3lhCompMeters((prev) => ({
      safetyReadiness: Math.max(15, Math.min(100, prev.safetyReadiness + delta.safetyReadiness)),
      emergencyReadiness: Math.max(
        15,
        Math.min(100, prev.emergencyReadiness + delta.emergencyReadiness)
      ),
    }));
  }, []);

  const handleUpdateBab3CompMeters = useCallback((delta: Bab3ProcessMeters) => {
    setBab3CompMeters((prev) => ({
      processAlignment: Math.max(15, Math.min(100, prev.processAlignment + delta.processAlignment)),
      qaReadiness: Math.max(15, Math.min(100, prev.qaReadiness + delta.qaReadiness)),
    }));
  }, []);

  const handleUpdateBab4CompMeters = useCallback((delta: Bab4MasteryMeters) => {
    setBab4CompMeters((prev) => ({
      bab4Mastery: Math.max(15, Math.min(100, prev.bab4Mastery + delta.bab4Mastery)),
      accuracyHp: Math.max(15, Math.min(100, prev.accuracyHp + delta.accuracyHp)),
    }));
  }, []);

  const handleUpdateBab5CompMeters = useCallback((delta: Bab5MasteryMeters) => {
    setBab5CompMeters((prev) => ({
      bab5Mastery: Math.max(15, Math.min(100, prev.bab5Mastery + delta.bab5Mastery)),
      compilerHp: Math.max(15, Math.min(100, prev.compilerHp + delta.compilerHp)),
    }));
  }, []);

  const handleUpdateMinimarketCanvas = useCallback((key: Canvas5W1HKey, value: string) => {
    setMinimarketCanvasState((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const handleCorrect = useCallback(
    (xpGain: number) => {
      soundFX.success(soundEnabled);
      setCurrentState((prev) => ({
        ...prev,
        xp: prev.xp + xpGain,
        efficiency: isInd4 ? Math.min(100, prev.efficiency + 5) : prev.efficiency,
      }));
    },
    [isInd4, setCurrentState, soundEnabled]
  );

  const handleMistake = useCallback(() => {
    soundFX.error(soundEnabled);
    setCurrentState((prev) => {
      if (isInd4) {
        const nextEfficiency = Math.max(0, prev.efficiency - 20);
        if (nextEfficiency === 0) {
          setPhase('GAME_OVER');
        }
        return { ...prev, efficiency: nextEfficiency };
      }
      const nextShield = Math.max(0, prev.shield - 1);
      if (nextShield === 0) {
        setPhase('GAME_OVER');
      }
      return { ...prev, shield: nextShield };
    });
  }, [isInd4, setCurrentState, soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_PREF_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (next) {
        soundFX.click(true);
      } else {
        missionMusic.stop();
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const syncPlayback = () => {
      if (activeGame !== null && soundEnabled && !document.hidden) {
        missionMusic.start(activeGame);
      } else {
        missionMusic.stop();
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      document.removeEventListener('visibilitychange', syncPlayback);
      missionMusic.stop();
    };
  }, [activeGame, soundEnabled]);

  const handleSelectGameFromPortal = (gameId: GameId) => {
    if (!isGameUnlocked(gameId)) return;
    soundFX.click(soundEnabled);
    setActiveGame(gameId);
    setJustClearedStage(null);
    setActiveStageId(1);
    setNotesGameId(gameId);
    setNotesStageId(1);
    setPhase('TITLE');
  };

  const handleOpenNotesFromPortal = (gameId: GameId) => {
    if (!isGameUnlocked(gameId)) return;
    soundFX.click(soundEnabled);
    setNotesGameId(gameId);
    setNotesStageId(1);
    setNotesOpen(true);
  };

  const handleBackToMenu = () => {
    soundFX.click(soundEnabled);
    setJustClearedStage(null);
    setActiveGame(null);
    setPhase('TITLE');
  };

  const handleStartNew = () => {
    soundFX.click(soundEnabled);
    const resetGameState: SavedState = {
      completedStages: [],
      xp: 0,
      shield: MAX_SHIELD,
      efficiency: INITIAL_EFFICIENCY,
    };
    setCurrentState(resetGameState);
    if (isProjectCmd) {
      setProjectBalance(INITIAL_BALANCE);
    }
    if (isReqDet) {
      setReqMeters(INITIAL_REQ_METERS);
    }
    if (isCaseWorkshop) {
      setCaseMeters(INITIAL_CASE_METERS);
    }
    if (isOsGuardian) {
      setOsMeters(INITIAL_OS_METERS);
    }
    if (isAssetCurator) {
      setAssetMeters(INITIAL_ASSET_METERS);
    }
    if (isUiStudio) {
      setUiMeters(INITIAL_UI_METERS);
    }
    if (isAlgoArchitect) {
      setAlgoMeters(INITIAL_ALGO_METERS);
    }
    if (isCppLab) {
      setCppMeters(INITIAL_CPP_METERS);
    }
    if (isSeqCpp) {
      setSeqMeters(INITIAL_SEQ_METERS);
    }
    if (isBranchCpp) {
      setBranchMeters(INITIAL_BRANCH_METERS);
    }
    if (isLoopCpp) {
      setLoopMeters(INITIAL_LOOP_METERS);
    }
    if (isCompBab1) {
      setCompBab1Meters(INITIAL_COMP_BAB1_METERS);
    }
    if (isK3lhComp) {
      setK3lhCompMeters(INITIAL_K3LH_COMP_METERS);
    }
    if (isBab3Comp) {
      setBab3CompMeters(INITIAL_BAB3_COMP_METERS);
      setMinimarketCanvasState(INITIAL_MINIMARKET_5W1H);
    }
    if (isBab4Comp) {
      setBab4CompMeters(INITIAL_BAB4_COMP_METERS);
    }
    if (isBab5Comp) {
      setBab5CompMeters(INITIAL_BAB5_COMP_METERS);
    }
    setJustClearedStage(null);
    setActiveStageId(1);
    setNotesStageId(1);
    setStageAttemptKey((k) => k + 1);
    setPhase('MAP');
    syncMissionToCloud(currentGameId, resetGameState);
  };

  const handleContinue = () => {
    soundFX.click(soundEnabled);
    setJustClearedStage(null);
    setPhase('MAP');
  };

  const handleSelectStage = (stageId: StageId) => {
    const isStageUnlocked =
      stageId === 1 ||
      currentState.completedStages.includes((stageId - 1) as StageId) ||
      currentState.completedStages.includes(stageId);
    if (!isStageUnlocked) return;
    soundFX.click(soundEnabled);
    setJustClearedStage(null);
    setActiveStageId(stageId);
    setNotesGameId(currentGameId);
    setNotesStageId(stageId);
    setStageAttemptKey((k) => k + 1);
    setPhase('STAGE');
  };

  const handleCompleteStage = (stageId: StageId, mistakes: number) => {
    soundFX.stageClear(soundEnabled);
    const meta = activeStages.find((s) => s.id === stageId);
    const firstTime = !currentState.completedStages.includes(stageId);
    const xpBonus = firstTime && meta ? meta.xpReward : 50;

    const nextGameState: SavedState = {
      completedStages: currentState.completedStages.includes(stageId)
        ? currentState.completedStages
        : [...currentState.completedStages, stageId],
      xp: currentState.xp + xpBonus,
      shield: Math.min(MAX_SHIELD, currentState.shield + 1),
      efficiency: Math.min(100, currentState.efficiency + 10),
    };
    setCurrentState(nextGameState);
    syncMissionToCloud(currentGameId, nextGameState);

    const finalStageId = totalStages;
    if (stageId === finalStageId) {
      setJustClearedStage(null);
      setPhase('VICTORY');
    } else {
      setJustClearedStage({ stageId, mistakes, xpBonus });
    }
  };

  const handleRetryStage = () => {
    soundFX.click(soundEnabled);
    setCurrentState((prev) => ({
      ...prev,
      shield: MAX_SHIELD,
      efficiency: INITIAL_EFFICIENCY,
    }));
    setJustClearedStage(null);
    setStageAttemptKey((k) => k + 1);
    setPhase('STAGE');
  };

  const handleOpenNotesInGame = () => {
    soundFX.click(soundEnabled);
    setNotesGameId(currentGameId);
    setNotesStageId(phase === 'STAGE' ? activeStageId : 1);
    setNotesOpen(true);
  };

  const clearedMeta = justClearedStage
    ? activeStages.find((s) => s.id === justClearedStage.stageId)
    : null;

  const brandTitle =
    activeGame === 'TECH'
      ? 'Lintas Era Digital'
      : activeGame === 'IND4'
        ? 'Komandan Pabrik 4.0'
        : activeGame === 'ETHICS'
          ? 'Penjaga Etika PLG'
          : activeGame === 'HAKI'
            ? 'Benteng HAKI'
            : activeGame === 'STARTUP'
              ? 'Rintis Startup PLG'
              : activeGame === 'K3LH'
                ? 'Penjaga Lab Aman'
                : activeGame === 'HAZARD'
                  ? 'Detektif Risiko K3LH'
                  : activeGame === 'EMERGENCY'
                    ? 'Tanggap Darurat K3LH'
                    : activeGame === 'BUDAYA5R'
                      ? 'Master Budaya 5R'
                      : activeGame === 'ERGONOMICS'
                        ? 'Arsitek Lab Ergonomis'
                        : activeGame === 'QA_PM'
                          ? 'Inspektur Mutu & Proyek PLG'
                          : activeGame === 'STUDIO_MARKET'
                            ? 'Studio & Pasar Digital'
                            : activeGame === 'PROJECT_CMD'
                              ? 'Komandan Proyek PLG'
                              : activeGame === 'REQ_DET'
                                ? 'Detektif Kebutuhan PLG'
                                : activeGame === 'CASE_WORKSHOP'
                                  ? 'Bengkel CASE PLG'
                                  : activeGame === 'OS_GUARDIAN'
                                    ? 'Penjaga Kernel OS'
                                    : activeGame === 'ASSET_CURATOR'
                                      ? 'Kurator Aset Gim'
                                      : activeGame === 'UI_STUDIO'
                                        ? 'Studio Arsitektur UI'
                                        : activeGame === 'ALGO_ARCHITECT'
                                          ? 'Arsitek Logika & Algoritma'
                                          : activeGame === 'CPP_LAB'
                                            ? 'Lab Kompilator C++'
                                            : activeGame === 'SEQ_CPP'
                                              ? 'Jalur Sekuensial C++'
                                              : activeGame === 'BRANCH_CPP'
                                                ? 'Persimpangan Logika C++'
                                                : activeGame === 'LOOP_CPP'
                                                  ? 'Mesin Iterasi C++'
                                                  : activeGame === 'COMPETENCY_BAB1'
                                                    ? 'Arena Uji Kompetensi PLG'
                                                    : activeGame === 'K3LH_COMPETENCY'
                                                      ? 'Komando K3LH & Darurat'
                                                      : activeGame === 'BAB3_COMPETENCY'
                                                        ? 'Komando Proses Bisnis PLG'
                                                        : activeGame === 'BAB4_COMPETENCY'
                                                          ? 'Komando Piranti & Logika PLG'
                                                          : activeGame === 'BAB5_COMPETENCY'
                                                            ? 'Komando Struktur Program C++'
                                                            : activeGame === 'DB'
                                                              ? 'Kota Pustaka'
                                                              : 'Ekspedisi Memori';

  const progressByGame: Record<GameId, GameProgressSummary> = {
    TECH: { completedCount: techState.completedStages.length, totalStages: TECH_STAGES.length, xp: techState.xp },
    IND4: { completedCount: ind4State.completedStages.length, totalStages: IND4_STAGES.length, xp: ind4State.xp },
    ETHICS: { completedCount: ethicsState.completedStages.length, totalStages: ETHICS_STAGES.length, xp: ethicsState.xp },
    HAKI: { completedCount: hakiState.completedStages.length, totalStages: HAKI_STAGES.length, xp: hakiState.xp },
    STARTUP: { completedCount: startupState.completedStages.length, totalStages: STARTUP_STAGES.length, xp: startupState.xp },
    COMPETENCY_BAB1: { completedCount: compBab1State.completedStages.length, totalStages: COMP_BAB1_STAGES.length, xp: compBab1State.xp },
    K3LH: { completedCount: k3lhState.completedStages.length, totalStages: K3LH_STAGES.length, xp: k3lhState.xp },
    HAZARD: { completedCount: hazardState.completedStages.length, totalStages: HAZARD_STAGES.length, xp: hazardState.xp },
    EMERGENCY: { completedCount: emergencyState.completedStages.length, totalStages: EMERGENCY_STAGES.length, xp: emergencyState.xp },
    BUDAYA5R: { completedCount: budaya5rState.completedStages.length, totalStages: BUDAYA5R_STAGES.length, xp: budaya5rState.xp },
    ERGONOMICS: { completedCount: ergonomicsState.completedStages.length, totalStages: ERGONOMICS_STAGES.length, xp: ergonomicsState.xp },
    K3LH_COMPETENCY: { completedCount: k3lhCompState.completedStages.length, totalStages: K3LH_COMP_STAGES.length, xp: k3lhCompState.xp },
    QA_PM: { completedCount: qaPmState.completedStages.length, totalStages: QA_PM_STAGES.length, xp: qaPmState.xp },
    STUDIO_MARKET: { completedCount: studioMarketState.completedStages.length, totalStages: STUDIO_MARKET_STAGES.length, xp: studioMarketState.xp },
    PROJECT_CMD: { completedCount: projectCmdState.completedStages.length, totalStages: PROJECT_CMD_STAGES.length, xp: projectCmdState.xp },
    REQ_DET: { completedCount: reqDetState.completedStages.length, totalStages: REQ_DET_STAGES.length, xp: reqDetState.xp },
    BAB3_COMPETENCY: { completedCount: bab3CompState.completedStages.length, totalStages: BAB3_COMP_STAGES.length, xp: bab3CompState.xp },
    CASE_WORKSHOP: { completedCount: caseWorkshopState.completedStages.length, totalStages: CASE_STAGES.length, xp: caseWorkshopState.xp },
    OS_GUARDIAN: { completedCount: osGuardianState.completedStages.length, totalStages: OS_STAGES.length, xp: osGuardianState.xp },
    ASSET_CURATOR: { completedCount: assetCuratorState.completedStages.length, totalStages: ASSET_CURATOR_STAGES.length, xp: assetCuratorState.xp },
    UI_STUDIO: { completedCount: uiStudioState.completedStages.length, totalStages: UI_STUDIO_STAGES.length, xp: uiStudioState.xp },
    ALGO_ARCHITECT: { completedCount: algoArchitectState.completedStages.length, totalStages: ALGO_STAGES.length, xp: algoArchitectState.xp },
    DB: { completedCount: dbState.completedStages.length, totalStages: DB_STAGES.length, xp: dbState.xp },
    BAB4_COMPETENCY: { completedCount: bab4CompState.completedStages.length, totalStages: BAB4_COMP_STAGES.length, xp: bab4CompState.xp },
    CPP_LAB: { completedCount: cppLabState.completedStages.length, totalStages: CPP_STAGES.length, xp: cppLabState.xp },
    SEQ_CPP: { completedCount: seqCppState.completedStages.length, totalStages: SEQ_STAGES.length, xp: seqCppState.xp },
    BRANCH_CPP: { completedCount: branchCppState.completedStages.length, totalStages: BRANCH_STAGES.length, xp: branchCppState.xp },
    LOOP_CPP: { completedCount: loopCppState.completedStages.length, totalStages: LOOP_STAGES.length, xp: loopCppState.xp },
    SD: { completedCount: sdState.completedStages.length, totalStages: SD_STAGES.length, xp: sdState.xp },
    BAB5_COMPETENCY: { completedCount: bab5CompState.completedStages.length, totalStages: BAB5_COMP_STAGES.length, xp: bab5CompState.xp },
  };

  const buildLevelMissionsSummary = (levelId: LevelId): LevelMissionSummaryItem[] => {
    const levelDef = getLevelById(levelId);
    return levelDef.gameIds.map((gid) => {
      const p = progressByGame[gid];
      return {
        gameId: gid,
        title: MISSION_TITLES[gid],
        completedCount: p.completedCount,
        totalStages: p.totalStages,
        xp: p.xp,
        completed: p.completedCount >= p.totalStages,
      };
    });
  };

  const isGameCompleted = (gid: GameId): boolean =>
    progressByGame[gid].completedCount >= progressByGame[gid].totalStages;

  const isGameUnlocked = (gid: GameId): boolean =>
    isMissionUnlocked(gid, isGameCompleted, progressionSettings);

  const checkLevelCompleted = (levelId: LevelId): boolean => {
    const levelDef = getLevelById(levelId);
    return levelDef.gameIds.every((gid) => isGameCompleted(gid));
  };

  const buildSummaryMetrics = (
    overrideGameId?: GameId,
    overrideState?: SavedState,
  ) => {
    const mergedProgress: Record<GameId, GameProgressSummary> = {
      ...progressByGame,
      ...(overrideGameId && overrideState
        ? {
            [overrideGameId]: {
              completedCount: overrideState.completedStages.length,
              totalStages: progressByGame[overrideGameId].totalStages,
              xp: overrideState.xp,
            },
          }
        : {}),
    };
    const isCompletedInSnapshot = (gid: GameId) =>
      mergedProgress[gid].completedCount >= mergedProgress[gid].totalStages;

    const totalXp = Object.values(mergedProgress).reduce((sum, p) => sum + p.xp, 0);
    const completedMissionsCount = (Object.keys(mergedProgress) as GameId[]).filter((gid) =>
      isCompletedInSnapshot(gid),
    ).length;
    const completedLevelsCount = LEVEL_DEFINITIONS.filter((lvl) =>
      lvl.gameIds.every((gid) => isCompletedInSnapshot(gid)),
    ).length;
    const highestUnlockedLevel = getHighestUnlockedLevel(
      isCompletedInSnapshot,
      progressionSettings,
    );

    return {
      studentName: learnerProfile.studentName,
      schoolClass: learnerProfile.schoolClass,
      totalXp,
      completedMissionsCount,
      completedLevelsCount,
      highestUnlockedLevel,
    };
  };

  const syncMissionToCloud = (gameId: GameId, nextState: SavedState) => {
    if (!currentUser) return;
    const levelDef = getLevelForGame(gameId);
    const totalStagesForGame = progressByGame[gameId].totalStages;
    const summaryMetrics = buildSummaryMetrics(gameId, nextState);
    void syncMissionAndSummaryToFirestore(
      currentUser.uid,
      {
        gameId,
        missionTitle: MISSION_TITLES[gameId],
        levelId: levelDef.id,
        completedStages: nextState.completedStages,
        totalStages: totalStagesForGame,
        completed: nextState.completedStages.length >= totalStagesForGame,
        xp: nextState.xp,
        shield: nextState.shield,
        efficiency: nextState.efficiency,
      },
      summaryMetrics,
    ).catch((err) => {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    });
  };

  const handleSaveProfileToCloud = () => {
    if (!currentUser) return;
    const summaryMetrics = buildSummaryMetrics();
    void syncSummaryToFirestore(currentUser.uid, summaryMetrics).catch((err) => {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    });
  };

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal masuk dengan Google.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(`Login gagal: ${msg}`);
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    soundFX.click(soundEnabled);
    await signOut(auth);
  };

  const nextSequentialGameId = getSuggestedNextUnlockedMission(
    currentGameId,
    isGameCompleted,
    progressionSettings,
  );

  const handleOpenSuratKeterangan = (gameId: GameId) => {
    soundFX.click(soundEnabled);
    const lvl = getLevelForGame(gameId);
    setRewardModal({
      isOpen: true,
      mode: 'SURAT_KETERANGAN',
      gameId,
      levelId: lvl.id,
    });
  };

  const handleOpenLevelCertificate = (levelId: LevelId) => {
    soundFX.click(soundEnabled);
    setRewardModal({
      isOpen: true,
      mode: 'SERTIFIKAT_LEVEL',
      levelId,
    });
  };

  const currentLevelDef = getLevelForGame(currentGameId);

  if (!authReady || !currentUser || workspaceLoading) {
    return (
      <AuthGateScreen
        loading={!authReady || workspaceLoading}
        signingIn={signingIn}
        authError={authError}
        onSignInWithGoogle={() => void handleGoogleSignIn()}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className={reportsOpen || rewardModal.isOpen || adminVaultOpen ? 'print:hidden' : undefined}>
      {activeGame === null ? (
        <GamePortalMenu
          techProgress={progressByGame.TECH}
          ind4Progress={progressByGame.IND4}
          ethicsProgress={progressByGame.ETHICS}
          hakiProgress={progressByGame.HAKI}
          startupProgress={progressByGame.STARTUP}
          k3lhProgress={progressByGame.K3LH}
          hazardProgress={progressByGame.HAZARD}
          emergencyProgress={progressByGame.EMERGENCY}
          budaya5rProgress={progressByGame.BUDAYA5R}
          ergonomicsProgress={progressByGame.ERGONOMICS}
          k3lhCompProgress={progressByGame.K3LH_COMPETENCY}
          qaPmProgress={progressByGame.QA_PM}
          studioMarketProgress={progressByGame.STUDIO_MARKET}
          projectCmdProgress={progressByGame.PROJECT_CMD}
          reqDetProgress={progressByGame.REQ_DET}
          bab3CompProgress={progressByGame.BAB3_COMPETENCY}
          caseWorkshopProgress={progressByGame.CASE_WORKSHOP}
          osGuardianProgress={progressByGame.OS_GUARDIAN}
          assetCuratorProgress={progressByGame.ASSET_CURATOR}
          uiStudioProgress={progressByGame.UI_STUDIO}
          algoArchitectProgress={progressByGame.ALGO_ARCHITECT}
          cppLabProgress={progressByGame.CPP_LAB}
          seqCppProgress={progressByGame.SEQ_CPP}
          branchCppProgress={progressByGame.BRANCH_CPP}
          loopCppProgress={progressByGame.LOOP_CPP}
          compBab1Progress={progressByGame.COMPETENCY_BAB1}
          dbProgress={progressByGame.DB}
          bab4CompProgress={progressByGame.BAB4_COMPETENCY}
          sdProgress={progressByGame.SD}
          bab5CompProgress={progressByGame.BAB5_COMPETENCY}
          learnerProfile={learnerProfile}
          userUid={currentUser.uid}
          userEmail={currentUser.email ?? currentUser.displayName ?? 'Pengguna'}
          isAdmin={isAdminUser}
          teacherNote={teacherNote}
          progressionSettings={progressionSettings}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onUpdateLearnerProfile={setLearnerProfile}
          onSaveLearnerProfile={handleSaveProfileToCloud}
          onOpenReports={() => {
            soundFX.click(soundEnabled);
            setReportsOpen(true);
          }}
          onOpenAdminVault={() => {
            soundFX.click(soundEnabled);
            setAdminVaultOpen(true);
          }}
          onSwitchAccount={() => void handleGoogleSignIn()}
          onSignOut={() => void handleSignOut()}
          onSelectGame={handleSelectGameFromPortal}
          onOpenNotesForGame={handleOpenNotesFromPortal}
          onOpenSuratKeterangan={handleOpenSuratKeterangan}
          onOpenLevelCertificate={handleOpenLevelCertificate}
        />
      ) : (
        <>
          {phase !== 'TITLE' && (
            <GameHeader
              brandTitle={brandTitle}
              shield={currentState.shield}
              maxShield={MAX_SHIELD}
              shieldLabel={shieldLabel}
              efficiency={isInd4 ? currentState.efficiency : undefined}
              tripleBalance={isProjectCmd ? projectBalance : undefined}
              reqMeters={isReqDet ? reqMeters : undefined}
              caseMeters={isCaseWorkshop ? caseMeters : undefined}
              osMeters={isOsGuardian ? osMeters : undefined}
              assetMeters={isAssetCurator ? assetMeters : undefined}
              uiMeters={isUiStudio ? uiMeters : undefined}
              algoMeters={isAlgoArchitect ? algoMeters : undefined}
              cppMeters={isCppLab ? cppMeters : undefined}
              seqMeters={isSeqCpp ? seqMeters : undefined}
              branchMeters={isBranchCpp ? branchMeters : undefined}
              loopMeters={isLoopCpp ? loopMeters : undefined}
              compBab1Meters={isCompBab1 ? compBab1Meters : undefined}
              k3lhCompMeters={isK3lhComp ? k3lhCompMeters : undefined}
              bab3CompMeters={isBab3Comp ? bab3CompMeters : undefined}
              bab4CompMeters={isBab4Comp ? bab4CompMeters : undefined}
              bab5CompMeters={isBab5Comp ? bab5CompMeters : undefined}
              xp={currentState.xp}
              completedCount={currentState.completedStages.length}
              totalStages={totalStages}
              stageUnitLabel={stageUnitLabel}
              activeStageId={phase === 'STAGE' ? activeStageId : null}
              soundEnabled={soundEnabled}
              notesButtonLabel={
                isK3lh
                  ? 'Catatan Materi K3LH'
                  : isEmergency
                    ? 'Catatan Materi Darurat'
                    : isBudaya5r
                      ? 'Catatan Materi 5R'
                      : isAssetCurator
                        ? 'Catatan Materi Aset'
                        : isUiStudio
                          ? 'Catatan Materi UI'
                          : isAlgoArchitect
                            ? 'Catatan Materi Algoritma'
                            : isCppLab
                              ? 'Catatan Materi C++'
                              : isSeqCpp
                                ? 'Catatan Materi Sekuensial'
                                : isBranchCpp
                                  ? 'Catatan Materi Percabangan'
                                  : isLoopCpp
                                    ? 'Catatan Materi Perulangan'
                                    : isCompBab1
                                      ? 'Catatan Materi Bab 1'
                                      : isK3lhComp
                                        ? 'Catatan Materi K3LH'
                                        : isBab3Comp
                                          ? 'Catatan Materi Bab 3'
                                          : isBab4Comp
                                            ? 'Catatan Materi Bab 4'
                                            : isBab5Comp
                                              ? 'Catatan Materi Bab 5'
                                              : undefined
              }
              onToggleSound={handleToggleSound}
              onOpenNotes={handleOpenNotesInGame}
              onGoToMap={() => {
                soundFX.click(soundEnabled);
                setJustClearedStage(null);
                setPhase('MAP');
              }}
              onBackToMenu={handleBackToMenu}
              onRestart={handleStartNew}
            />
          )}

          {phase === 'TITLE' && (
            <TitleScreen
              brandTitle={brandTitle}
              navItems={
                activeGame === 'TECH'
                  ? ['Bab 1 Teknologi & Gim', '5 Pos Misi', 'Studio Developer']
                  : activeGame === 'IND4'
                    ? ['Bab 1 Industri 4.0', '4 Sektor Kota', 'Isu Penting PLG']
                    : activeGame === 'ETHICS'
                      ? ['Bab 1 Isu Industri PLG', '5 Pos Keputusan', 'Etika & HAKI']
                      : activeGame === 'HAKI'
                        ? ['Bab 1 HAKI & Lisensi', '5 Pos Penjagaan', 'Technopreneurship']
                        : activeGame === 'STARTUP'
                          ? ['Bab 1 Profesi & Bisnis', '5 Pos Startup', 'Demo Day Investor']
                          : activeGame === 'K3LH'
                            ? ['Bab 2 K3LH Lab', '4 Pos Inspeksi', 'Praktik Aman Komputer']
                            : activeGame === 'HAZARD'
                              ? ['Bab 2 Bahaya Tempat Kerja', '4 Pos Detektif', 'Rambu & Alarm K3LH']
                              : activeGame === 'EMERGENCY'
                                ? ['Bab 2 Keadaan Darurat', '4 Pos Komando', 'APAR · Alarm · P3K']
                                : activeGame === 'BUDAYA5R'
                                  ? ['Bab 2 Budaya Kerja 5R', '5 Pos Inspeksi', '5S & Cegah Kecelakaan']
                                  : activeGame === 'ERGONOMICS'
                                    ? ['Bab 2 Ergonomi & Lab', '5 Pos Kalibrasi', 'Cegah Kecelakaan Kerja']
                                    : activeGame === 'QA_PM'
                                      ? ['Bab 3 Mutu & Proyek PLG', '5 Pos QA & PM', 'Whitebox & Blackbox']
                                      : activeGame === 'STUDIO_MARKET'
                                        ? ['Bab 3 Proses & Pasar PLG', '5 Pos SDLC & GDLC', 'Strategi 4P & 4C']
                                        : activeGame === 'PROJECT_CMD'
                                          ? ['Bab 3 Manajemen Proyek PLG', '5 Pos Siklus Hidup', 'Scope · Time · Cost']
                                          : activeGame === 'REQ_DET'
                                            ? ['Bab 3 Rekayasa Kebutuhan', '5 Pos Detektif', '6 Tahap Permulaan–Validasi']
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? ['Bab 4 Piranti & CASE Tools', '5 Pos Bengkel', 'Upper · Lower · OS']
                                                : activeGame === 'OS_GUARDIAN'
                                                  ? ['Bab 4 Ragam OS & Aset Gim', '5 Pos Penjagaan', 'Kernel · Desktop · Mobile']
                                                  : activeGame === 'ASSET_CURATOR'
                                                    ? ['Bab 4 Pengelolaan Aset Gim', '4 Pos Pipeline', 'Reuse · Manual vs Store · 4 Fitur']
                                                    : activeGame === 'UI_STUDIO'
                                                      ? ['Bab 4 Antarmuka UI & Algoritma', '5 Pos Studio', 'Mayhew · Moreno · RGB/CMYK']
                                                      : activeGame === 'ALGO_ARCHITECT'
                                                        ? ['Bab 4 Dasar Algoritma', '5 Pos Logika', 'Pseudocode · Flowchart · Sub-Program']
                                                        : activeGame === 'CPP_LAB'
                                                          ? ['Bab 5 Tipe Data & Operator C++', '5 Pos Lab', 'int/float/char/bool · Logika · cout']
                                                          : activeGame === 'SEQ_CPP'
                                                            ? ['Bab 5 Struktur Sekuensial C++', '5 Pos Misi', 'Berurutan · Konversi · Sensitivitas Baris']
                                                            : activeGame === 'BRANCH_CPP'
                                                              ? ['Bab 5 Struktur Kontrol Percabangan C++', '5 Pos Misi', 'if-else · else if · Nested IF · switch-case']
                                                               : activeGame === 'LOOP_CPP'
                                                                 ? ['Bab 5 Struktur Kontrol Perulangan C++', '5 Pos Misi', 'FOR · WHILE · DO...WHILE · Nested Loop']
                                                                 : activeGame === 'COMPETENCY_BAB1'
                                                                   ? ['Bab 1 Passion, Visi & Tren Industri', '5 Pos Uji', 'IoT · Big Data 5V · Gim · HAKI']
                                                                   : activeGame === 'K3LH_COMPETENCY'
                                                                     ? ['Bab 2 K3LH & Tanggap Darurat', '5 Pos Uji', 'Sasaran K3 · 5R · Heinrich · Cat I']
                                                                     : activeGame === 'BAB3_COMPETENCY'
                                                                       ? ['Bab 3 Proses Bisnis PLG', '5 Pos Uji', '5W1H Minimarket · GDLC · QA']
                                                                       : activeGame === 'BAB4_COMPETENCY'
                                                                         ? ['Bab 4 Uji Kompetensi', '5 Pos Uji', 'DBMS · Aset · UI · Algoritma']
                                                                         : activeGame === 'BAB5_COMPETENCY'
                                                                           ? ['Bab 5 Uji Kompetensi', '5 Pos Uji', 'Array · Nested IF · Loop · Stack']
                                                                           : activeGame === 'DB'
                                                                           ? ['Bab 4 Basis Data', '5 Pos Misi', 'Studi Kasus Perpustakaan']
                                                                           : ['Bab 5 Struktur Data', '5 Pos Misi', 'Array · Linked List · Stack']
              }
              kicker={
                activeGame === 'TECH'
                  ? 'Game Petualangan Edukatif · Bab 1 Dasar Pengembangan Perangkat Lunak & Gim'
                  : activeGame === 'IND4'
                    ? 'Simulasi Strategi & Krisis · Bab 1 Penerapan Industri 4.0 & Isu PLG'
                    : activeGame === 'ETHICS'
                      ? 'Decision RPG Edukatif · Bab 1 Isu-Isu Penting Bidang PLG & HAKI'
                      : activeGame === 'HAKI'
                        ? 'Game Petualangan Edukatif · Bab 1 HAKI, Lisensi Software, & Technopreneurship'
                        : activeGame === 'STARTUP'
                          ? 'Career & Startup RPG · Bab 1 Jenis Profesi, Kewirausahaan, & Peluang Usaha PLG'
                          : activeGame === 'K3LH'
                            ? 'Lab Safety Simulation RPG · Bab 2 K3LH Praktik Kerja Aman Komputer'
                            : activeGame === 'HAZARD'
                              ? 'Hazard Detective RPG · Bab 2 Bahaya di Tempat Kerja & Tanda Peringatan K3LH'
                              : activeGame === 'EMERGENCY'
                                ? 'Emergency Response RPG · Bab 2 Prosedur-Prosedur dalam Keadaan Darurat K3LH'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Workplace Culture RPG · Bab 2 Penerapan Budaya Kerja Industri 5R & K3LH'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Ergonomics & Lab Inspector RPG · Bab 2 Pencegahan Kecelakaan & Ergonomi K3LH'
                                    : activeGame === 'QA_PM'
                                      ? 'QA & Project RPG · Bab 3 Proses Bisnis, Budaya Mutu, & Manajemen Proyek PLG'
                                      : activeGame === 'STUDIO_MARKET'
                                        ? 'Studio & Market RPG · Bab 3 Proses Pengembangan PLG, GDLC, & Pemasaran Digital'
                                        : activeGame === 'PROJECT_CMD'
                                          ? 'Project Management RPG · Bab 3 Manajemen Proyek PLG & Rekayasa Kebutuhan'
                                          : activeGame === 'REQ_DET'
                                            ? 'Requirements Detective RPG · Bab 3 Proses Bisnis & Rekayasa Kebutuhan PLG'
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? 'Engineering Toolkit RPG · Bab 4 Piranti & Alat Bantu Pengembangan serta Pengantar OS'
                                              : activeGame === 'OS_GUARDIAN'
                                                ? 'OS & Kernel RPG · Bab 4 Ragam Sistem Operasi & Pengantar Pengelolaan Aset Gim'
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? 'Game Asset & Pipeline RPG · Bab 4 Piranti Pengembangan & Pengelolaan Aset Gim'
                                                  : activeGame === 'UI_STUDIO'
                                                    ? 'UI & Design Studio RPG · Bab 4 Antarmuka Pengguna & Pengantar Algoritma'
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? 'Algorithm & Logic RPG · Bab 4 Dasar Algoritma Pemrograman'
                                                      : activeGame === 'CPP_LAB'
                                                        ? 'C++ Logic & Type RPG · Bab 5 Penggunaan Tipe Data dan Identifier'
                                                        : activeGame === 'SEQ_CPP'
                                                          ? 'Sequential Execution RPG · Bab 5 Struktur Sekuensial Pemrograman Terstruktur'
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? 'Branching Logic RPG · Bab 5 Struktur Kontrol Percabangan C++'
                                                            : activeGame === 'LOOP_CPP'
                                                              ? 'Loop & Iteration RPG · Bab 5 Struktur Kontrol Perulangan C++'
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? 'PLG Career & Tech Quiz RPG · Bab 1 Passion, Visi & Uji Kompetensi Dunia Kerja'
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? 'K3LH Inspector & Emergency RPG · Bab 2 Uji Kompetensi Keselamatan Kerja'
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? 'Business Process & Requirements RPG · Bab 3 5W1H Minimarket & Uji Kompetensi'
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? 'Bab 4 Mastery RPG · Piranti, Aset Gim, UI, & Logika Algoritma PPLG'
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? 'C++ Structured Programming RPG · Bab 5 Uji Kompetensi Pemrograman Terstruktur'
                                                                        : activeGame === 'DB'
                                                                          ? 'Game Petualangan Edukatif · Dasar Pengembangan Perangkat Lunak & Gim'
                                                                          : 'Game Petualangan Edukatif · Pemrograman Terstruktur (Bab 5)'
              }
              title={
                activeGame === 'TECH'
                  ? 'Lintas Era Digital: Misi Studio Gim & Perangkat Lunak'
                  : activeGame === 'IND4'
                    ? 'Komandan Pabrik 4.0: Misi Penyelamatan Kota Siber'
                    : activeGame === 'ETHICS'
                      ? 'Penjaga Etika & Masa Depan PLG: Misi Isu Industri'
                      : activeGame === 'HAKI'
                        ? 'Benteng Hak Cipta & Lisensi: Misi Penjaga HAKI'
                        : activeGame === 'STARTUP'
                          ? 'Rintis Startup PLG: Misi Karier & Technopreneur'
                          : activeGame === 'K3LH'
                            ? 'Penjaga Lab Aman: Misi K3LH Praktik Komputer'
                            : activeGame === 'HAZARD'
                              ? 'Detektif Risiko & Tanda Bahaya: Misi Keselamatan Kerja'
                              : activeGame === 'EMERGENCY'
                                ? 'Tim Tanggap Darurat K3LH: Misi Penyelamatan Zona Kerja'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Master Budaya 5R: Misi Bengkel & Lab Rapi'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Arsitek Lab Ergonomis: Misi Pencegahan Kecelakaan Kerja'
                                    : activeGame === 'QA_PM'
                                      ? 'Inspektur Mutu & Manajer Proyek PLG: Misi Rilis Sempurna'
                                      : activeGame === 'STUDIO_MARKET'
                                        ? 'Studio & Pasar Digital: Misi Proses PLG, GDLC & Pemasaran'
                                        : activeGame === 'PROJECT_CMD'
                                          ? 'Komandan Proyek PLG: Misi Menyeimbangkan Ruang Lingkup, Waktu & Biaya'
                                          : activeGame === 'REQ_DET'
                                            ? 'Detektif Kebutuhan PLG: Misi Menyelaraskan Keinginan Klien & Sistem'
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? 'Bengkel CASE & Piranti Lunak: Misi Menertibkan Proyek PLG'
                                              : activeGame === 'OS_GUARDIAN'
                                                ? 'Penjaga Kernel & Ekosistem OS: Misi Ragam Sistem Operasi'
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? 'Kurator Aset Gim: Misi Gudang & Pipeline Produksi'
                                                  : activeGame === 'UI_STUDIO'
                                                    ? 'Studio Arsitektur UI: Misi Antarmuka Ramah Pengguna'
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? 'Arsitek Logika & Algoritma: Misi Menaklukkan Kode Semu & Alur Program'
                                                      : activeGame === 'CPP_LAB'
                                                        ? 'Lab Kompilator C++: Misi Tipe Data, Operator & Ekspresi Logika'
                                                        : activeGame === 'SEQ_CPP'
                                                          ? 'Jalur Sekuensial C++: Misi Eksekusi Berurutan & Konversi Data'
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? 'Persimpangan Logika C++: Misi Struktur Kontrol Percabangan'
                                                            : activeGame === 'LOOP_CPP'
                                                              ? 'Mesin Iterasi C++: Misi Struktur Kontrol Perulangan'
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? 'Arena Uji Kompetensi PLG: Misi Passion, Visi & Tren Industri'
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? 'Komando K3LH & Tanggap Darurat: Misi Uji Kompetensi Keselamatan Kerja'
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? 'Komando Proses Bisnis PLG: Misi 5W1H Minimarket & Uji Kompetensi Bab 3'
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? 'Komando Piranti & Logika PLG: Misi Uji Kompetensi Bab 4'
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? 'Komando Struktur Program C++: Misi Uji Kompetensi Bab 5'
                                                                        : activeGame === 'DB'
                                                                          ? 'Petualangan Arsiparis Kota Pustaka: Misi Basis Data'
                                                                          : 'Ekspedisi Memori & Rantai Data: Misi Struktur Data'
              }
              description={
                activeGame === 'TECH'
                  ? 'Jelajahi evolusi era digital dari tren teknologi modern (AI, IoT, VR, Cyber Security), sortir perangkat lunak, rakit engine dan genre di bengkel studio, hingga uji kelengkapan Elemen Formal & Dramatis gim.'
                  : activeGame === 'IND4'
                    ? 'Selamatkan Kota Siber dengan memulihkan generator Revolusi Industri 1.0–4.0, merangkai 4 komponen IoT & inovasi Nusantara (eFishery, Gowes, Qlue, Hara), mengonfigurasi Cloud lokal, Big Data Fraud Detection, AI, 3D Printing, serta merumuskan etika isu PLG.'
                    : activeGame === 'ETHICS'
                      ? 'Jadilah Penjaga Etika digital! Seimbangkan waktu bermain gim, timbang manfaat vs ancaman keamanan IoT dan Cloud Computing, susun 6 fungsi & 5 komponen TI, pilah 5V Big Data, dan tegakkan HAKI atas kode program.'
                      : activeGame === 'HAKI'
                        ? 'Jaga Benteng HAKI dari ancaman pembajakan dan plagiasi! Kuasai konsep copyright & manfaat HAKI, 4 pilar UU Kekayaan Intelektual, 7 jenis lisensi software (Berbayar hingga Firmware), patroli anti-pelanggaran KI, dan misi Technopreneurship.'
                        : activeGame === 'STARTUP'
                          ? 'Rintis startup perangkat lunak dan gim dari nol! Susun kabinet C-Level (CEO, CTO, CFO, CMO, COO), tugaskan 10 profesi teknis dari Perencanaan hingga Pengujian, bangun Brand Value (Kesan + Reputasi), inkubasi ide bisnis (Hobi, Malas, Sulit), dan taklukkan Demo Day!'
                          : activeGame === 'K3LH'
                            ? 'Amankan laboratorium komputer sebelum ngoding! Inspeksi 6 port perangkat (mouse, keyboard, printer, scan, speaker, LAN), waspadai bahaya radiasi & listrik, ikuti urutan baku Booting & Shut Down, serta singkirkan makanan/minuman pemicu semut dan korsleting.'
                            : activeGame === 'HAZARD'
                              ? 'Jadilah Detektif Risiko K3LH! Telusuri bahaya di situasi normal maupun sibuk, bedakan tindakan tidak aman vs lingkungan tidak aman, klasifikasikan Bahaya Khusus vs Umum dan sifat luka, pasang tanda peringatan (gambar, lampu warna, kata-kata), serta aktifkan alarm darurat.'
                              : activeGame === 'EMERGENCY'
                                ? 'Pimpin Tim Tanggap Darurat K3LH menyelamatkan zona kerja! Susun 5 aspek prosedur kesiapsiagaan, tentukan penanganan Kategori 1, 2, atau 3, jaga meteran ketenangan saat krisis, serta operasikan APAR, alarm kebakaran, dan alat P3K dengan tepat.'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Sulap bengkel & laboratorium berantakan menjadi ruang praktik berstandar industri! Terapkan Ringkas (Seiri), Rapi (Seiton), Resik (Seiso), Rawat (Seiketsu), Rajin (Shitsuke), kuasai 3 manfaat utama 5R, serta cegah kecelakaan kerja yang merugikan secara material dan moril.'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Rancang laboratorium komputer yang aman dan ergonomis! Analisis faktor kecerobohan vs alat rusak, simulasikan postur duduk (siku >90°, jarak mata 45–60 cm), kalibrasi monitor 5–6 cm, keyboard, & mouse, serta inspeksi kelayakan ruang lab.'
                                    : activeGame === 'QA_PM'
                                      ? 'Pimpin proses penjaminan mutu & proyek PLG menuju rilis sempurna! Susun pengujian berjenjang (Unit -> Integrasi -> Validasi -> Sistem), bentuk tim independen, bedah kode dengan Whitebox Testing, uji fungsional Blackbox Testing, dan kendalikan proyek sesuai standar PMI.'
                                      : activeGame === 'STUDIO_MARKET'
                                        ? 'Pimpin studio dari cetak biru rekayasa hingga menembus pasar digital! Susun 5 kerangka proses RPL & dokumen RPPL, pilih model Waterfall/Inkremental/Reuse beserta kanal distro, kendalikan 6 fase GDLC (Initiation–Release), dan menangkan pasar lewat strategi 4P + 4C.'
                                        : activeGame === 'PROJECT_CMD'
                                          ? 'Pimpin proyek PLG dari Inisiasi hingga Penutupan! Seimbangkan Batasan Rangkap Tiga (Scope, Time, Cost), susun 8 komponen rencana proyek, gali kebutuhan pelanggan lewat Rekayasa Kebutuhan, jalankan eksekusi & QA, serta kendalikan penyimpangan hingga tutup pengadaan.'
                                          : activeGame === 'REQ_DET'
                                            ? 'Selaraskan keinginan klien dan cetak biru sistem sebelum coding! Pahami makna kebutuhan (Young), mulai dari output pemangku kepentingan, pilah Kebutuhan Pengguna vs Sistem dan Fungsional vs Non-Fungsional, serta tuntaskan 6 tahap Permulaan hingga Validasi.'
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? 'Tertibkan proyek PLG besar di Bengkel CASE! Kuasai konsep CASE era 1980-an & 4 langkah kesiapan, petakan Upper/Lower/Integrated CASE, pasang 13 kategori CASE Tools (StarUML, EPF Composer, MsProject, Doxygen, CaseComplete, Git, Netbeans, Laravel, JMeter, Bugzilla), serta aktifkan jembatan Sistem Operasi.'
                                              : activeGame === 'OS_GUARDIAN'
                                                ? 'Jaga batas Kernel Mode vs User Mode dan petakan ragam Sistem Operasi dunia! Jelajahi Windows, Unix, Linux, MacOS Klasik/XNU, Chrome OS, iOS, Android, OS sejarah lainnya, hingga pengelolaan aset gim manual agar bebas tumpang tindih.'
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? 'Kelola gudang aset studio agar reusable dan bebas tumpang tindih! Beri label lokasi & versi, cadangkan, bandingkan alat manual (CorelDraw, Photoshop, Maya, 3DS Max, Modo, ZBrush, Audacity) dengan platform (ioMoVo, echo3D, GameMaker, Unity, Unreal 4, RPG Maker MV), terapkan 3 alasan I/O Software Inc., & aktifkan 4 fitur pertimbangan.'
                                                  : activeGame === 'UI_STUDIO'
                                                    ? 'Rancang antarmuka ramah pengguna! Identifikasi 7 jenis UI (GUI–Natural Language), terapkan 16 prinsip Mayhew (2008), uji live preview tata letak Moreno (2020), warna Additive RGB vs Subtractive CMYK, Text vs Display Type (Readability vs Legibility/CAPTCHA), serta simulasi algoritma tukar 2 gelas.'
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? 'Taklukkan logika dan alur program! Kuasai 5 fitur Knuth, notasi Deskriptif/Pseudocode/Flowchart, 5 tipe data & operator (div, mod, XOR, record), konstruksi Runtutan & Pemilihan (if/case), loop For/While/Repeat-Until dengan simulator trace variabel, hingga Procedure vs Function.'
                                                      : activeGame === 'CPP_LAB'
                                                        ? 'Kuasai dasar pemrograman C++! Bedah tipe data int, float, char, bool, array int a[12], variabel vs konstanta, prioritas operator * / % dan tanda kurung, gerbang relasi ==/!= serta &&/||, penugasan kanan-ke-kiri dengan negasi (!), hingga prediksi output cout.'
                                                        : activeGame === 'SEQ_CPP'
                                                          ? 'Taklukkan alur eksekusi sekuensial C++! Pahami instruksi satu-per-satu tanpa pengulangan, susun Input→Proses→Output Luas Segitiga & Balok, lacak konversi 3728 detik ke jam/menit/detik, uji sensitivitas penukaran baris kode, dan debug overwrite variabel.'
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? 'Kuasai percabangan logika C++! Uji kasus batas > 70, blok majemuk diskon & bonus Payung, rantai else if (positif/negatif/nol), Nested IF komisi salesman, switch-case (int, char, bool, break, default), serta jebakan == vs = dan && vs ||.'
                                                            : activeGame === 'LOOP_CPP'
                                                              ? 'Kuasai struktur kontrol perulangan C++! Identifikasi 4 bagian loop bebas infinite loop, lintasan FOR menaik & menurun, WHILE (akumulator T, N, X menuju T=120) vs DO...WHILE (15x "C++", menu & login), Nested Loop 1234 & segitiga #, hingga jembatan Array vs List & Stack.'
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? 'Uji kesiapan karier dan wawasan industri Bab 1 PPLG Kelas X! Kuasai Passion vs Vision realistis, Personal Branding, peran Cloud pada IoT, Big Data 5V, Revolusi Industri 4.0, 5 Genre & 5 Dampak Positif Gim, Hak Cipta otomatis, profesi inti PLG, waspada Malware, dan 10 soal Uji Kompetensi Bab 1.'
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? 'Uji kesiapan keselamatan kerja dan tanggap darurat Bab 2 PPLG Kelas X! Kuasai sasaran K3 & sanitasi, 4 prinsip keadaan darurat, prosedur SOP/APD/ergonomi & 5R usai bekerja, bahaya Fisik vs Ergonomis, kerugian Heinrich, Darurat Kategori I, dan 10 soal Uji Kompetensi Bab 2.'
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? 'Taklukkan misi proses bisnis PLG dan Uji Kompetensi Bab 3! Susun Kanvas 5W1H sistem penjualan minimarket (What, Why, How, Who, Where, When), evaluasi siklus GDLC Gim Ular Tangga yang berurutan dan iteratif, bedah pengujian Whitebox vs Blackbox, serta kelola proyek PLG terencana.'
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? 'Uji ketangguhan penguasaan Bab 4 Piranti & Alat Bantu Pengembangan PPLG Kelas X! Kuasai tujuan DBMS & perintah struktur tabel DDL, keuntungan CASE Tools, fungsi OS & OS stand alone, 3 alasan aset gim vs alat manual, jenis UI vs Direct Manipulation, warna Additive RGB, legibility, 3 notasi/struktur algoritma, serta 15 soal Sidang Uji Kompetensi Bab 4.'
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? 'Uji ketangguhan penguasaan Bab 5 Pemrograman Terstruktur C++ PPLG Kelas X! Kuasai tipe data C++ vs const/void/define, variabel, deklarasi & pemilahan array 1D vs multidimensi, percabangan if-else if suhu wujud zat, Nested IF x/y/z = 7, trace N = 75 -> 60, perulangan FOR & DO WHILE deret 512, pelacakan WHILE T/N/X = 120, Stack Push & Pop, hingga 10 soal Sidang Uji Kompetensi Bab 5.'
                                                                        : activeGame === 'DB'
                                                                          ? 'Arsip digital Kota Pustaka mengalami gangguan sinkronisasi. Bantu Arsiparis Elara menyelamatkan catatan dari memori sementara, menata arsitektur DBMS, menguasai mantra SQL, serta menjaga integritas relasi tabel perpustakaan.'
                                                                          : 'Masuki ruang memori utama bersama Arsiparis Elara! Kuasai struktur data statis vs dinamis, telusuri rak Array 1D–3D, rangkai pointer Single Linked List, dan kendalikan tumpukan Stack (Push & Pop).'
              }
              heroImage={
                activeGame === 'TECH'
                  ? TECH_HERO_IMAGE
                  : activeGame === 'IND4'
                    ? IND4_CITY_IMAGE
                    : activeGame === 'ETHICS'
                      ? ETHICS_HERO_IMAGE
                      : activeGame === 'HAKI'
                        ? HAKI_HERO_IMAGE
                        : activeGame === 'STARTUP'
                          ? STARTUP_HERO_IMAGE
                          : activeGame === 'K3LH'
                            ? K3LH_HERO_IMAGE
                            : activeGame === 'HAZARD'
                              ? HAZARD_HERO_IMAGE
                              : activeGame === 'EMERGENCY'
                                ? EMERGENCY_HERO_IMAGE
                                : activeGame === 'BUDAYA5R'
                                  ? BUDAYA5R_HERO_IMAGE
                                  : activeGame === 'ERGONOMICS'
                                    ? ERGONOMICS_HERO_IMAGE
                                    : activeGame === 'QA_PM'
                                      ? QA_PM_HERO_IMAGE
                                      : activeGame === 'STUDIO_MARKET'
                                        ? STUDIO_MARKET_HERO_IMAGE
                                        : activeGame === 'PROJECT_CMD'
                                          ? PROJECT_CMD_HERO_IMAGE
                                          : activeGame === 'REQ_DET'
                                            ? REQ_DET_HERO_IMAGE
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? CASE_HERO_IMAGE
                                              : activeGame === 'OS_GUARDIAN'
                                                ? OS_HERO_IMAGE
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? ASSET_CURATOR_HERO_IMAGE
                                                  : activeGame === 'UI_STUDIO'
                                                    ? UI_STUDIO_HERO_IMAGE
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? ALGO_HERO_IMAGE
                                                      : activeGame === 'CPP_LAB'
                                                        ? CPP_HERO_IMAGE
                                                        : activeGame === 'SEQ_CPP'
                                                          ? SEQ_HERO_IMAGE
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? BRANCH_HERO_IMAGE
                                                            : activeGame === 'LOOP_CPP'
                                                              ? LOOP_HERO_IMAGE
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? COMP_BAB1_HERO_IMAGE
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? K3LH_COMP_HERO_IMAGE
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? BAB3_COMP_HERO_IMAGE
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? BAB4_COMP_HERO_IMAGE
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? BAB5_COMP_HERO_IMAGE
                                                                        : activeGame === 'DB'
                                                                          ? ASSETS.heroCity
                                                                          : SD_HERO_IMAGE
              }
              heroCaption={
                activeGame === 'TECH'
                  ? '5 Pos Perjalanan dari Era Digital Awal Menuju Studio Gim Modern'
                  : activeGame === 'IND4'
                    ? '4 Sektor Kota Siber: Mesin Waktu, IoT Nusantara, Cloud & 3D, dan Dewan Etika'
                    : activeGame === 'ETHICS'
                      ? '5 Pos Keputusan: Keseimbangan Gim, Grid IoT, Cloud & TI, 5V Big Data, & HAKI'
                      : activeGame === 'HAKI'
                        ? '5 Pos Benteng: Konsep HAKI, 4 Pilar UU KI, 7 Lisensi Software, Patroli KI, & Technopreneur'
                        : activeGame === 'STARTUP'
                          ? '5 Pos Startup: Kabinet C-Level, Studio Produksi PLG, Personal Branding, Inkubator Bisnis, & Demo Day'
                          : activeGame === 'K3LH'
                            ? '4 Pos Laboratorium: Inspeksi Port, Booting Baku, Zona Steril Makanan/Minuman, & Shut Down'
                            : activeGame === 'HAZARD'
                              ? '4 Pos Detektif Risiko: Patroli Area, Klasifikasi Bahaya, Pusat Rambu & Alarm, & Audit K3LH'
                              : activeGame === 'EMERGENCY'
                                ? '4 Pos Tanggap Darurat: Markas Kesiapsiagaan, Komando Kategori 1–3, Simulasi Kritis, & Evaluasi Komandan'
                                : activeGame === 'BUDAYA5R'
                                  ? '5 Pos Budaya Kerja Industri: Ringkas, Rapi, Resik, Rawat & Rajin, serta Benteng K3LH'
                                  : activeGame === 'ERGONOMICS'
                                    ? '5 Pos Kalibrasi: Analisis Kecelakaan, Postur Duduk, Monitor/Keyboard/Mouse, Ruang Lab, & Sertifikasi'
                                    : activeGame === 'QA_PM'
                                      ? '5 Pos Penjaminan Mutu & Proyek: Pengujian Berjenjang, Strategi Tim, Whitebox, Blackbox, & Kendali PMI'
                                      : activeGame === 'STUDIO_MARKET'
                                        ? '5 Pos Studio & Pasar Digital: Peta Jalan RPPL, Lab SDLC & Distro, Siklus GDLC, Strategi 4P, & Sidang Peluncuran'
                                        : activeGame === 'PROJECT_CMD'
                                          ? '5 Pos Manajemen Proyek: Triple Constraint, Inisiasi & Perencanaan, Eksekusi & QA, Kendali & Penutupan, & Sidang Akhir'
                                          : activeGame === 'REQ_DET'
                                            ? '5 Pos Rekayasa Kebutuhan: Fondasi & Output, Jenis Kebutuhan, Permulaan–Elaborasi, Negosiasi–Spesifikasi, & Validasi'
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? '5 Pos Bengkel CASE: Kesiapan, Upper/Lower/Integrated, Perkakas Hulu, Perakitan & OS, serta Sidang Akhir'
                                              : activeGame === 'OS_GUARDIAN'
                                                ? '5 Pos Penjaga Kernel & OS: Kernel/User Mode, Desktop & Cloud, Mobile & Arsip OS, Aset Gim, & Sidang Akhir'
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? '4 Pos Kurator Aset: Gudang Reuse, Manual vs Asset Store, 3 Pilar & 4 Fitur Wajib, serta Sidang Pipeline'
                                                  : activeGame === 'UI_STUDIO'
                                                    ? '5 Pos Studio UI: Galeri Mayhew, Tata Letak Moreno, Lab Warna RGB/CMYK, Tipografi, & Algoritma Dasar'
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? '5 Pos Arsitek Logika: Knuth & Notasi, Tipe Data & Operator, Runtutan & Cabang, Loop Trace, & Sub-Program'
                                                      : activeGame === 'CPP_LAB'
                                                        ? '5 Pos Lab C++: Deklarasi & Identifier, Prioritas Aritmatika, Gerbang Relasi, Assignment, & Sidang Kompilator'
                                                        : activeGame === 'SEQ_CPP'
                                                          ? '5 Pos Sekuensial C++: Gerbang Satu-per-Satu, Segitiga & Balok, Konversi Detik, Sensitivitas Baris, & Sidang Debug'
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? '5 Pos Percabangan C++: Gerbang if/if-else, Rantai else if, Labirin Nested IF, switch-case, & Sidang Keputusan'
                                                            : activeGame === 'LOOP_CPP'
                                                              ? '5 Pos Perulangan C++: Anatomi Loop, Lintasan FOR, WHILE vs DO...WHILE, Nested Matrix, & Sidang Iterasi'
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? '5 Pos Uji Kompetensi Bab 1: Passion & Visi, IoT & 5V, Genre & Dampak Gim, HAKI & Profesi, & 10 Soal Sidang Agung'
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? '5 Pos Uji Kompetensi Bab 2: Sasaran K3 & Sanitasi, SOP & 5R, Fisik vs Ergonomis, Heinrich & Kategori I, & 10 Soal Sidang Inspektur'
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? '5 Pos Uji Kompetensi Bab 3: Kanvas 5W1H Minimarket, Stakeholder, GDLC Ular Tangga, Whitebox/Blackbox & Proyek, & Sidang Akhir'
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? '5 Pos Uji Kompetensi Bab 4: DBMS/CASE/OS, Manajemen Aset Gim, UI/Additive/Legibility, Notasi & Struktur Algoritma, & 15 Soal Sidang Akhir'
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? '5 Pos Uji Kompetensi Bab 5: Tipe Data & Array, if-else if & Nested IF, FOR/DO WHILE/T-N-X, Menara Stack Push/Pop, & 10 Soal Sidang Akhir'
                                                                        : activeGame === 'DB'
                                                                          ? '5 Pos Pembelajaran Terstruktur dari Konsep Dasar hingga Relasi SQL'
                                                                          : '5 Pos Interaktif: Rak Array, Matriks 2D/3D, Jembatan Node & Menara Stack'
              }
              guideSubtitle={
                isInd4
                  ? 'Keputusan tepat meningkatkan Efisiensi Sistem Kota Siber (%) dan XP. Keputusan keliru menurunkan Efisiensi Sistem sebesar 20%.'
                  : isEthics
                    ? 'Keputusan etis yang tepat menambah XP dan membuka lencana. Keputusan keliru mengurangi satu Ethics Shield.'
                    : isHaki
                      ? 'Analisis HAKI dan lisensi yang tepat menambah XP dan membuka lencana. Pelanggaran atau klasifikasi keliru mengurangi satu Legal Shield.'
                      : isStartup
                        ? 'Keputusan manajemen tim, personal branding, dan bisnis yang tepat menambah XP dan membuka lencana. Keputusan keliru mengurangi satu Startup Shield.'
                        : isK3lh
                          ? 'Prosedur K3LH yang tepat menambah XP dan membuka lencana keselamatan lab. Pelanggaran prosedur mengurangi satu Safety Meter.'
                          : isHazard
                            ? 'Identifikasi risiko, klasifikasi bahaya, dan pemilihan rambu/alarm yang tepat menambah XP. Kesalahan mengurangi satu Safety Shield.'
                            : isEmergency
                              ? 'Respons tenang dan prosedur darurat yang tepat menambah XP serta menjaga Readiness & Calm Meter. Kepanikan atau salah langkah menguranginya.'
                              : isBudaya5r
                                ? 'Penerapan 5R (Ringkas, Rapi, Resik, Rawat, Rajin) yang tepat menambah XP dan membuka lencana. Kelalaian mengurangi satu Disiplin & Keamanan.'
                                : isErgonomics
                                  ? 'Kalibrasi ergonomi, pencegahan kecelakaan, dan inspeksi lab yang tepat menambah XP. Kesalahan mengurangi satu Ergonomics & Safety Meter.'
                                  : isQaPm
                                    ? 'Pengujian berjenjang, analisis Whitebox/Blackbox, dan manajemen proyek yang tepat menambah XP. Bug lolos rilis mengurangi satu Quality & Release Meter.'
                                    : isStudioMarket
                                      ? 'Keputusan proses RPL, SDLC, siklus GDLC, & pemasaran 4P yang tepat menambah XP. Miskomunikasi atau salah strategi mengurangi Quality, Timeline & Market Reach.'
                                      : isProjectCmd
                                        ? 'Keputusan manajemen proyek yang tepat menjaga keseimbangan Scope, Time, & Cost sekaligus menambah XP. Kelalaian mengurangi Stabilitas Proyek.'
                                        : isReqDet
                                          ? 'Penggalian, klasifikasi, negosiasi, dan validasi kebutuhan yang tepat meningkatkan Requirements Clarity & Alignment serta XP. Asumsi terburu-buru mengurangi Kredibilitas Detektif.'
                                          : isCaseWorkshop
                                            ? 'Pemilihan strategi persiapan, kelompok fase, 13 jenis CASE Tools, dan konsep OS yang tepat meningkatkan Productivity & Quality Meter serta XP.'
                                            : isOsGuardian
                                              ? 'Pemisahan Kernel/User Mode, identifikasi ragam OS desktop–mobile, dan pengelolaan aset gim yang tepat meningkatkan Kernel Stability & Ecosystem Security serta XP.'
                                              : isAssetCurator
                                                ? 'Pengorganisasian gudang reusable, pemilihan platform manajemen aset, 3 alasan I/O Software Inc., & 4 fitur wajib meningkatkan Asset Accuracy & Pipeline Speed serta XP.'
                                                : isUiStudio
                                                  ? 'Penerapan 16 prinsip Mayhew, 7 aspek tata letak Moreno, warna RGB/CMYK, tipografi, & logika algoritma meningkatkan UX & Usability Score serta XP.'
                                                  : isAlgoArchitect
                                                    ? 'Analisis fitur Knuth, simbol Flowchart, operator div/mod/logika, konstruksi Runtutan/Pemilihan/Loop, serta Function vs Procedure meningkatkan Logic & Execution Stability serta XP.'
                                                    : isCppLab
                                                      ? 'Audit deklarasi C++, ketelitian prioritas operator * / %, evaluasi relasi && / ||, serta pelacakan assignment kanan-ke-kiri meningkatkan Compiler Stability & Logic HP serta XP.'
                                                      : isSeqCpp
                                                        ? 'Pelacakan alur berurutan, perhitungan rumus geometri & konversi detik, serta audit sensitivitas urutan baris meningkatkan Sequence Integrity & Execution HP serta XP.'
                                                        : isBranchCpp
                                                          ? 'Ketepatan melacak syarat if/else if, validasi Nested IF, kontrol break/default pada switch-case, serta pemakaian == dan &&/|| meningkatkan Branch Accuracy & Decision HP serta XP.'
                                                          : isLoopCpp
                                                            ? 'Ketepatan mencegah infinite loop, melacak FOR, WHILE, DO...WHILE, akumulator T-N-X, dan Nested Loop meningkatkan Loop Stability & Termination HP serta XP.'
                                                            : isCompBab1
                                                              ? 'Analisis Passion, Vision realistis, Personal Branding, ekosistem IoT/Big Data 5V/Industri 4.0, genre & dampak gim, Hak Cipta, profesi PLG, serta Malware meningkatkan Competency Meter & Accuracy HP serta XP.'
                                                              : isK3lhComp
                                                                ? 'Penerapan sasaran K3 & sanitasi, 4 prinsip keadaan darurat, SOP/APD/5R, pemilahan bahaya Fisik vs Ergonomis, analisis Heinrich & Darurat Kategori I meningkatkan Safety & Emergency Readiness serta XP.'
                                                                : isBab3Comp
                                                                  ? 'Analisis 5W1H minimarket (What, Why, How, Who, Where, When), siklus GDLC Gim Ular Tangga, Whitebox vs Blackbox Testing, dan manajemen proyek terencana meningkatkan Process Alignment & QA Readiness serta XP.'
                                                                  : isBab4Comp
                                                                    ? 'Penguasaan DBMS & DDL, keuntungan CASE, OS stand alone, manajemen aset gim, jenis UI vs Direct Manipulation, warna Additive, legibility, dan alur algoritma meningkatkan Bab 4 Mastery & Accuracy HP serta XP.'
                                                                    : isBab5Comp
                                                                      ? 'Penguasaan tipe data & array C++, percabangan if-else if & Nested IF, pelacakan perulangan FOR/WHILE/DO WHILE, serta operasi Stack Push/Pop meningkatkan Bab 5 Mastery & Compiler HP serta XP.'
                                                                      : undefined
              }
              missionCards={
                activeGame === 'TECH'
                  ? TECH_MISSION_CARDS
                  : activeGame === 'IND4'
                    ? IND4_MISSION_CARDS
                    : activeGame === 'ETHICS'
                      ? ETHICS_MISSION_CARDS
                      : activeGame === 'HAKI'
                        ? HAKI_MISSION_CARDS
                        : activeGame === 'STARTUP'
                          ? STARTUP_MISSION_CARDS
                          : activeGame === 'K3LH'
                            ? K3LH_MISSION_CARDS
                            : activeGame === 'HAZARD'
                              ? HAZARD_MISSION_CARDS
                              : activeGame === 'EMERGENCY'
                                ? EMERGENCY_MISSION_CARDS
                                : activeGame === 'BUDAYA5R'
                                  ? BUDAYA5R_MISSION_CARDS
                                  : activeGame === 'ERGONOMICS'
                                    ? ERGONOMICS_MISSION_CARDS
                                    : activeGame === 'QA_PM'
                                      ? QA_PM_MISSION_CARDS
                                      : activeGame === 'STUDIO_MARKET'
                                        ? STUDIO_MARKET_MISSION_CARDS
                                        : activeGame === 'PROJECT_CMD'
                                          ? PROJECT_CMD_MISSION_CARDS
                                          : activeGame === 'REQ_DET'
                                            ? REQ_DET_MISSION_CARDS
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? CASE_WORKSHOP_MISSION_CARDS
                                              : activeGame === 'OS_GUARDIAN'
                                                ? OS_GUARDIAN_MISSION_CARDS
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? ASSET_CURATOR_MISSION_CARDS
                                                  : activeGame === 'UI_STUDIO'
                                                    ? UI_STUDIO_MISSION_CARDS
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? ALGO_MISSION_CARDS
                                                      : activeGame === 'CPP_LAB'
                                                        ? CPP_MISSION_CARDS
                                                        : activeGame === 'SEQ_CPP'
                                                          ? SEQ_MISSION_CARDS
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? BRANCH_MISSION_CARDS
                                                            : activeGame === 'LOOP_CPP'
                                                              ? LOOP_MISSION_CARDS
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? COMP_BAB1_MISSION_CARDS
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? K3LH_COMP_MISSION_CARDS
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? BAB3_COMP_MISSION_CARDS
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? BAB4_COMP_MISSION_CARDS
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? BAB5_COMP_MISSION_CARDS
                                                                        : activeGame === 'DB'
                                                                          ? undefined
                                                                          : SD_MISSION_CARDS
              }
              totalStages={totalStages}
              stageUnitLabel={stageUnitLabel}
              integrityNote={
                isInd4
                  ? 'Pantau meter Efisiensi Sistem Kota Siber (0–100%) di tiap sektor krisis'
                  : isEthics
                    ? '5 Ethics Shield tersedia di setiap perjalanan misi etika digital'
                    : isHaki
                      ? '5 Legal Shield melindungi perjalanan Anda di seluruh benteng HAKI'
                      : isStartup
                        ? '5 Startup Shield menjaga reputasi pendiri hingga panggung Demo Day'
                        : isK3lh
                          ? '5 Safety Meter K3LH menjaga keselamatan praktikan dan perangkat lab'
                          : isHazard
                            ? '5 Safety Shield melindungi patroli Detektif Risiko di tempat kerja'
                            : isEmergency
                              ? '5 Readiness & Calm menjaga kesiapan Tim Tanggap Darurat K3LH'
                              : isBudaya5r
                                ? '5 Disiplin & Keamanan menjaga budaya 5R dan bebas kecelakaan kerja'
                                : isErgonomics
                                  ? '5 Ergonomics & Safety Meter menjaga kenyamanan tubuh dan keselamatan lab'
                                  : isQaPm
                                    ? '5 Quality & Release Meter menjaga stabilitas kualitas dan jadwal rilis proyek'
                                    : isStudioMarket
                                      ? '5 indikator Quality, Timeline & Market Reach menjaga keberhasilan rilis hingga pasar'
                                      : isProjectCmd
                                        ? '5 Stabilitas Proyek + Indikator Scope / Time / Cost Balance memantau keseimbangan proyek'
                                        : isReqDet
                                          ? '5 Kredibilitas Detektif + Meter Kejelasan & Keselarasan Klien-Sistem memandu penyelidikan'
                                          : isCaseWorkshop
                                            ? '5 Productivity & Quality Shield + Meter Produktivitas & Kualitas menjaga ketertiban bengkel CASE'
                                            : isOsGuardian
                                              ? '5 Kernel & Ecosystem Shield + Meter Stabilitas & Keamanan menjaga proteksi sistem operasi'
                                              : isAssetCurator
                                                ? '5 Asset Accuracy & Pipeline Speed Shield + Meter Akurasi & Kecepatan menjaga produksi aset gim'
                                                : isUiStudio
                                                  ? '5 UX & Usability Score Shield + Live Preview memandu perancangan antarmuka ramah pengguna'
                                                  : isAlgoArchitect
                                                    ? '5 Logic & Execution Stability Shield + Simulator Trace Variabel memandu perancangan algoritma'
                                                    : isCppLab
                                                      ? '5 Compiler Stability & Logic HP + Konsol Output C++ Mini memandu pengujian kode program'
                                                      : isSeqCpp
                                                        ? '5 Sequence Integrity & Execution HP + Simulator Trace Baris-demi-Baris memandu eksekusi sekuensial'
                                                        : isBranchCpp
                                                          ? '5 Branch Accuracy & Decision HP + Simulator Branch Tracer memandu penelusuran cabang logika'
                                                          : isLoopCpp
                                                            ? '5 Loop Stability & Termination HP + Simulator Step Tracer memandu pelacakan iterasi'
                                                            : isCompBab1
                                                              ? '5 Competency Meter & Accuracy HP + Simulator Kompas, Radar IoT/5V, & 10 Soal Uji Kompetensi Bab 1'
                                                              : isK3lhComp
                                                                ? '5 Safety & Emergency Readiness + Simulator 5R/SOP, Inspeksi Bahaya Fisik/Ergonomis, & 10 Soal Uji Kompetensi Bab 2'
                                                                : isBab3Comp
                                                                  ? '5 Process & QA Readiness + Kanvas Interaktif 5W1H Minimarket, Inspeksi 6 Fase GDLC Ular Tangga, & 5 Soal Uji Kompetensi Bab 3'
                                                                  : isBab4Comp
                                                                    ? '5 Bab 4 Mastery & Accuracy HP + Panel DBMS/CASE/OS, Kurator Aset Gim, Simulator Legibility, & 15 Soal Uji Kompetensi Bab 4'
                                                                    : isBab5Comp
                                                                      ? '5 Bab 5 Mastery & Compiler HP + Inspektor Array 1D/2D, Stepper Nested IF & Loop T/N/X, Menara Stack Push/Pop, & 10 Soal Uji Bab 5'
                                                                      : undefined
              }
              hasSavedProgress={currentState.completedStages.length > 0 || currentState.xp > 0}
              savedXp={currentState.xp}
              completedCount={currentState.completedStages.length}
              notesButtonLabel={
                isK3lh
                  ? 'Catatan Materi K3LH'
                  : isEmergency
                    ? 'Catatan Materi Darurat'
                    : isBudaya5r
                      ? 'Catatan Materi 5R'
                      : isAssetCurator
                        ? 'Catatan Materi Aset'
                        : isUiStudio
                          ? 'Catatan Materi UI'
                          : isAlgoArchitect
                            ? 'Catatan Materi Algoritma'
                            : isCppLab
                              ? 'Catatan Materi C++'
                              : isSeqCpp
                                ? 'Catatan Materi Sekuensial'
                                : isBranchCpp
                                  ? 'Catatan Materi Percabangan'
                                  : isLoopCpp
                                    ? 'Catatan Materi Perulangan'
                                    : isCompBab1
                                      ? 'Catatan Materi Bab 1'
                                      : isK3lhComp
                                        ? 'Catatan Materi K3LH'
                                        : isBab3Comp
                                          ? 'Catatan Materi Bab 3'
                                          : isBab4Comp
                                            ? 'Catatan Materi Bab 4'
                                            : isBab5Comp
                                              ? 'Catatan Materi Bab 5'
                                              : undefined
              }
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
              onStartNew={handleStartNew}
              onContinue={handleContinue}
              onOpenNotes={handleOpenNotesInGame}
              onBackToMenu={handleBackToMenu}
            />
          )}

          {phase === 'MAP' && (
            <AdventureMap
              stages={activeStages}
              stageUnitLabel={stageUnitLabel}
              bannerImage={
                activeGame === 'TECH'
                  ? TECH_HERO_IMAGE
                  : activeGame === 'IND4'
                    ? IND4_CITY_IMAGE
                    : activeGame === 'ETHICS'
                      ? ETHICS_HERO_IMAGE
                      : activeGame === 'HAKI'
                        ? HAKI_HERO_IMAGE
                        : activeGame === 'STARTUP'
                          ? STARTUP_HERO_IMAGE
                          : activeGame === 'K3LH'
                            ? K3LH_HERO_IMAGE
                            : activeGame === 'HAZARD'
                              ? HAZARD_HERO_IMAGE
                              : activeGame === 'EMERGENCY'
                                ? EMERGENCY_HERO_IMAGE
                                : activeGame === 'BUDAYA5R'
                                  ? BUDAYA5R_HERO_IMAGE
                                  : activeGame === 'ERGONOMICS'
                                    ? ERGONOMICS_HERO_IMAGE
                                    : activeGame === 'QA_PM'
                                      ? QA_PM_HERO_IMAGE
                                      : activeGame === 'STUDIO_MARKET'
                                        ? STUDIO_MARKET_HERO_IMAGE
                                        : activeGame === 'PROJECT_CMD'
                                          ? PROJECT_CMD_HERO_IMAGE
                                          : activeGame === 'REQ_DET'
                                            ? REQ_DET_HERO_IMAGE
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? CASE_HERO_IMAGE
                                              : activeGame === 'OS_GUARDIAN'
                                                ? OS_HERO_IMAGE
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? ASSET_CURATOR_HERO_IMAGE
                                                  : activeGame === 'UI_STUDIO'
                                                    ? UI_STUDIO_HERO_IMAGE
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? ALGO_HERO_IMAGE
                                                      : activeGame === 'CPP_LAB'
                                                        ? CPP_HERO_IMAGE
                                                        : activeGame === 'SEQ_CPP'
                                                          ? SEQ_HERO_IMAGE
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? BRANCH_HERO_IMAGE
                                                            : activeGame === 'LOOP_CPP'
                                                              ? LOOP_HERO_IMAGE
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? COMP_BAB1_HERO_IMAGE
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? K3LH_COMP_HERO_IMAGE
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? BAB3_COMP_HERO_IMAGE
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? BAB4_COMP_HERO_IMAGE
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? BAB5_COMP_HERO_IMAGE
                                                                        : activeGame === 'DB'
                                                                          ? ASSETS.vaultGate
                                                                          : SD_HERO_IMAGE
              }
              mapKicker={
                activeGame === 'TECH'
                  ? 'Peta Perjalanan Lintas Era Digital'
                  : activeGame === 'IND4'
                    ? 'Peta Krisis Kota Siber · Komandan Pabrik 4.0'
                    : activeGame === 'ETHICS'
                      ? 'Peta Misi Penjaga Etika & Masa Depan PLG'
                      : activeGame === 'HAKI'
                        ? 'Peta Benteng Hak Cipta & Lisensi Perangkat Lunak'
                        : activeGame === 'STARTUP'
                          ? 'Peta Perintisan Startup & Karier PLG'
                          : activeGame === 'K3LH'
                            ? 'Denah Peta Laboratorium Komputer · K3LH Bab 2'
                            : activeGame === 'HAZARD'
                              ? 'Peta Patroli Detektif Risiko & Tanda Bahaya · K3LH Bab 2'
                              : activeGame === 'EMERGENCY'
                                ? 'Peta Zona Kerja Tanggap Darurat · K3LH Bab 2'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Peta Inspeksi Budaya Kerja Industri 5R · K3LH Bab 2'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Peta Kalibrasi Ergonomi & Tata Ruang Lab · K3LH Bab 2'
                                    : activeGame === 'QA_PM'
                                      ? 'Peta Inspeksi Mutu & Manajemen Proyek · Bab 3 PLG'
                                      : activeGame === 'STUDIO_MARKET'
                                        ? 'Peta Studio Pengembangan & Pasar Digital · Bab 3 PLG'
                                        : activeGame === 'PROJECT_CMD'
                                          ? 'Peta Komando Manajemen Proyek · Bab 3 PLG'
                                          : activeGame === 'REQ_DET'
                                            ? 'Peta Investigasi Rekayasa Kebutuhan · Bab 3 PLG'
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? 'Peta Bengkel Piranti Pengembangan CASE & Sistem Operasi · Bab 4'
                                              : activeGame === 'OS_GUARDIAN'
                                                ? 'Peta Penjaga Kernel, Ragam Sistem Operasi & Aset Gim · Bab 4'
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? 'Peta Kurator Aset Gim & Pipeline Produksi · Bab 4'
                                                  : activeGame === 'UI_STUDIO'
                                                    ? 'Peta Studio Arsitektur UI & Dasar Algoritma · Bab 4'
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? 'Peta Menara Arsitek Logika & Algoritma · Bab 4'
                                                      : activeGame === 'CPP_LAB'
                                                        ? 'Peta Lab Kompilator C++ · Bab 5 Pemrograman Terstruktur'
                                                        : activeGame === 'SEQ_CPP'
                                                          ? 'Peta Jalur Sekuensial C++ · Bab 5 Pemrograman Terstruktur'
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? 'Peta Persimpangan Logika C++ · Bab 5 Struktur Kontrol Percabangan'
                                                            : activeGame === 'LOOP_CPP'
                                                              ? 'Peta Mesin Iterasi C++ · Bab 5 Struktur Kontrol Perulangan'
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? 'Peta Arena Uji Kompetensi PLG · Bab 1 Perkembangan Dunia Kerja'
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? 'Peta Pos Komando K3LH & Tanggap Darurat · Uji Kompetensi Bab 2'
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? 'Peta Komando Proses Bisnis PLG · Kanvas 5W1H & Uji Kompetensi Bab 3'
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? 'Peta Komando Piranti & Logika PLG · Uji Kompetensi Bab 4'
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? 'Peta Komando Struktur Program C++ · Uji Kompetensi Bab 5'
                                                                        : activeGame === 'DB'
                                                                          ? 'Peta Petualangan Kota Pustaka'
                                                                          : 'Peta Ekspedisi Memori & Rantai Data'
              }
              mapTitle={
                activeGame === 'TECH'
                  ? 'Jalur Evolusi Teknologi ke Studio Gim Modern'
                  : activeGame === 'IND4'
                    ? 'Pemulihan 4 Sektor Kota Siber Industri 4.0'
                    : activeGame === 'ETHICS'
                      ? 'Jalur Keputusan Isu Industri PLG & HAKI'
                      : activeGame === 'HAKI'
                        ? 'Jalur Penjagaan Kekayaan Intelektual & Technopreneurship'
                        : activeGame === 'STARTUP'
                          ? 'Jalur Karier Profesi PLG hingga Demo Day Startup'
                          : activeGame === 'K3LH'
                            ? '4 Pos Keselamatan Kerja Praktik Komputer'
                            : activeGame === 'HAZARD'
                              ? '4 Pos Deteksi Bahaya & Rambu Keselamatan Kerja'
                              : activeGame === 'EMERGENCY'
                                ? '4 Pos Penyelamatan & Prosedur Keadaan Darurat'
                                : activeGame === 'BUDAYA5R'
                                  ? '5 Pos Budaya Kerja Industri 5R & Pencegahan Kecelakaan'
                                  : activeGame === 'ERGONOMICS'
                                    ? '5 Pos Ergonomi Kerja Komputer & Standar Lab'
                                    : activeGame === 'QA_PM'
                                      ? '5 Pos Penjaminan Mutu, Whitebox/Blackbox, & Manajemen Proyek'
                                      : activeGame === 'STUDIO_MARKET'
                                        ? '5 Pos Proses RPL, Model SDLC, Siklus GDLC, & Strategi Pemasaran 4P'
                                        : activeGame === 'PROJECT_CMD'
                                          ? '5 Pos Siklus Hidup Proyek PMI, Triple Constraint & Rekayasa Kebutuhan'
                                          : activeGame === 'REQ_DET'
                                            ? '5 Pos Rekayasa Kebutuhan: Fondasi hingga Validasi Spesifikasi'
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? '5 Pos Bengkel CASE Tools, 13 Jenis Perkakas & Sistem Operasi'
                                              : activeGame === 'OS_GUARDIAN'
                                                ? '5 Pos Penjaga Kernel, Ekosistem OS Dunia & Pengelolaan Aset Gim'
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? '4 Pos Pengelolaan Aset Gim & Pipeline Produksi Studio'
                                                  : activeGame === 'UI_STUDIO'
                                                    ? '5 Pos Perancangan Antarmuka Ramah Pengguna & Logika Dasar'
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? '5 Pos Menaklukkan Kode Semu, Alur Program & Sub-Program'
                                                      : activeGame === 'CPP_LAB'
                                                        ? '5 Pos Tipe Data, Prioritas Operator, Gerbang Relasi & Assignment C++'
                                                        : activeGame === 'SEQ_CPP'
                                                          ? '5 Pos Eksekusi Berurutan, Konversi Detik & Sensitivitas Urutan Baris'
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? '5 Pos Gerbang IF-ELSE, Rantai ELSE IF, Nested IF & Switch-Case'
                                                            : activeGame === 'LOOP_CPP'
                                                              ? '5 Pos Anatomi Loop, FOR Naik/Turun, WHILE vs DO...WHILE & Nested Loop'
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? '5 Pos Passion & Visi, IoT & 5V, Genre Gim, HAKI & Profesi, & Uji Kompetensi'
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? '5 Pos Sasaran K3 & Sanitasi, SOP/5R, Fisik vs Ergonomis, Heinrich & Darurat Cat I'
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? '5 Pos 5W1H Minimarket, Stakeholder, GDLC Ular Tangga, Mutu & Proyek, & Sidang Bab 3'
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? '5 Pos DBMS/CASE/OS, Aset Gim, UI/Additive/Legibility, Algoritma & 15 Soal Bab 4'
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? '5 Pos Tipe Data/Array, Percabangan, Perulangan T/N/X, Stack & 10 Soal Bab 5'
                                                                        : activeGame === 'DB'
                                                                          ? 'Jalur Pemulihan Arsip Basis Data'
                                                                          : 'Jalur Penjelajahan Struktur Data'
              }
              mapDescription={
                activeGame === 'TECH'
                  ? 'Tuntaskan seluruh 5 pos studio—mulai dari Portal Tren Masa Depan, Pabrik Software, Bengkel Engine & Genre, hingga Ruang Arsitek Gim.'
                  : activeGame === 'IND4'
                    ? 'Pulihkan seluruh 4 sektor kota secara berurutan—Museum Mesin Waktu, Distrik IoT Nusantara, Pusat Data Awan & 3D, hingga Dewan Etika PLG.'
                    : activeGame === 'ETHICS'
                      ? 'Selesaikan 5 pos keputusan—Arena Keseimbangan Gim, Grid Kota IoT, Menara Awan & TI, Pusat Kendali 5V Big Data, dan Gerbang Kehormatan HAKI.'
                      : activeGame === 'HAKI'
                        ? 'Tuntaskan 5 pos pemeriksaan berurutan—Balai KI, Ruang Regulasi 4 Pilar UU, Gudang 7 Lisensi Software, Patroli Anti-Plagiasi, dan Menara Technopreneur.'
                        : activeGame === 'STARTUP'
                          ? 'Selesaikan seluruh 5 pos secara berurutan—Ruang Rapat C-Level, Studio Produksi 10 Profesi PLG, Panggung Personal Branding, Inkubator Ide Bisnis, hingga Demo Day.'
                          : activeGame === 'K3LH'
                            ? 'Selesaikan 4 pos inspeksi laboratorium secara berurutan—Inspeksi Meja & Port, Ruang Kendali Daya (Booting), Patroli Zona Steril Makanan/Minuman, serta Prosedur Shut Down.'
                            : activeGame === 'HAZARD'
                              ? 'Selesaikan 4 pos inspeksi berurutan—Patroli Area & Deteksi Risiko, Laboratorium Klasifikasi Bahaya, Pusat Rambu & Alarm Keselamatan, hingga Inspeksi Akhir K3LH.'
                              : activeGame === 'EMERGENCY'
                                ? 'Selesaikan 4 pos tanggap darurat secara berurutan—Markas Kesiapsiagaan 5 Aspek, Ruang Komando Kategori 1–3, Simulasi Situasi Kritis, hingga Evaluasi Komandan.'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Selesaikan 5 pos inspeksi berurutan—Zona Ringkas (Seiri), Zona Rapi (Seiton), Zona Resik (Seiso), Zona Rawat & Rajin (Seiketsu & Shitsuke), hingga Benteng Pencegahan Kecelakaan Kerja.'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Tuntaskan 5 pos secara berurutan—Analisis Kecelakaan Kerja, Studio Postur Ergonomis, Kalibrasi Monitor/Keyboard/Mouse, Inspeksi Ruang Lab, hingga Sertifikasi K3LH & Ergonomi.'
                                    : activeGame === 'QA_PM'
                                      ? 'Tuntaskan 5 pos secara berurutan—Ruang Mutu & Cacat Tersembunyi, Lab Strategi & Tim Independen, Ruang Bedah Kode (Whitebox), Kotak Hitam Fungsional (Blackbox), hingga Ruang Kendali Proyek PLG.'
                                      : activeGame === 'STUDIO_MARKET'
                                        ? 'Tuntaskan 5 pos secara berurutan—Ruang Peta Jalan & RPPL, Laboratorium SDLC & Distribusi, Studio GDLC, Arena Riset & Strategi 4P, hingga Sidang Peluncuran Produk PLG.'
                                        : activeGame === 'PROJECT_CMD'
                                          ? 'Tuntaskan 5 pos secara berurutan—Ruang Kendali Batasan Rangkap Tiga, Meja Inisiasi & Perencanaan, Lapangan Eksekusi & Penjaminan Mutu, Menara Pemantauan, Pengendalian & Penutupan, hingga Sidang Evaluasi Manajer Proyek.'
                                          : activeGame === 'REQ_DET'
                                            ? 'Tuntaskan 5 pos secara berurutan—Kantor Klien & Fondasi Kebutuhan, Meja Klasifikasi Jenis Kebutuhan, Studio Permulaan–Elaborasi, Meja Negosiasi & Spesifikasi, hingga Gerbang Validasi Kebutuhan.'
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? 'Tuntaskan 5 pos secara berurutan—Ruang Kesiapan & Strategi CASE, Peta Fase Upper/Lower/Integrated, Rak Perkakas Hulu, Lini Perakitan & Jembatan OS, hingga Sidang Kepala Piranti.'
                                              : activeGame === 'OS_GUARDIAN'
                                                ? 'Tuntaskan 5 pos secara berurutan—Benteng Kernel/User Mode, Galeri Desktop & Cloud OS, Arena Mobile & OS Dunia, Studio Pengelolaan Aset Gim, hingga Sidang Penjaga Kernel.'
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? 'Tuntaskan 4 pos secara berurutan—Gudang Aset & Reuse Karakter, Bengkel Manual vs Platform Aset, Menara 3 Alasan & 4 Fitur Wajib, hingga Sidang Kurator & Pipeline.'
                                                  : activeGame === 'UI_STUDIO'
                                                    ? 'Tuntaskan 5 pos secara berurutan—Galeri Jenis & Prinsip Mayhew, Ruang Tata Letak Moreno, Laboratorium Warna RGB/CMYK, Tipografi Readability/Legibility, hingga Sidang Direktur UI & Logika Dasar.'
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? 'Tuntaskan 5 pos secara berurutan—Menara Prinsip & Notasi Algoritma, Gudang Tipe Data & Operator, Laboratorium Runtutan & Percabangan, Arena Pengulangan, hingga Sidang Arsitek Sub-Program.'
                                                      : activeGame === 'CPP_LAB'
                                                        ? 'Tuntaskan 5 pos laboratorium secara berurutan—Ruang Deklarasi & Identifier, Ruang Aritmatika & Prioritas Operator, Gerbang Relasi & Ekspresi OR/AND, Ruang Penugasan Kanan-ke-Kiri & Negasi (!), hingga Sidang Kompilator Pemula.'
                                                        : activeGame === 'SEQ_CPP'
                                                          ? 'Tuntaskan 5 pos jalur secara berurutan—Gerbang Eksekusi Satu-per-Satu, Ruang Rumus Segitiga & Balok, Mesin Konversi Detik ke Jam/Menit/Detik, Uji Sensitivitas Urutan Baris, hingga Sidang Arsitek Sekuensial.'
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? 'Tuntaskan 5 pos percabangan secara berurutan—Gerbang Satu & Dua Kondisi (if/if-else), Persimpangan Banyak Kondisi (else if), Labirin Nested IF Komisi Salesman, Panel Kendali switch-case & Operator, hingga Sidang Arsitek Keputusan C++.'
                                                            : activeGame === 'LOOP_CPP'
                                                              ? 'Tuntaskan 5 pos perulangan secara berurutan—Ruang Anatomi Loop, Lintasan FOR Menaik & Menurun, Ruang Evaluasi WHILE vs DO...WHILE, Matriks Perulangan Bersarang (Nested Loop), hingga Sidang Arsitek Iterasi C++.'
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? 'Tuntaskan 5 pos secara berurutan—Kompas Passion & Visi, Radar IoT & Big Data 5V, Studio Genre & Dampak Positif Gim, Balai Hak Cipta & Profesi, hingga Sidang Agung 10 Soal Uji Kompetensi Bab 1.'
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? 'Tuntaskan 5 pos secara berurutan—Ruang Sasaran K3 & Sanitasi, Pos Prosedur SOP & Gudang 5R, Laboratorium Bahaya Fisik vs Ergonomis, Ruang Kerugian Heinrich & Darurat Kategori I, hingga Sidang Akhir 10 Soal Inspektur K3LH.'
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? 'Tuntaskan 5 pos secara berurutan—Meja Investigasi 5W1H Minimarket (What/Why/How), Ruang Stakeholder, Where & When, Studio Alur Proses & Gim Ular Tangga, Lab Pengujian Whitebox/Blackbox & Proyek, hingga Sidang Akhir Uji Kompetensi Bab 3.'
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? 'Tuntaskan 5 pos secara berurutan—Ruang Basis Data & Piranti CASE, Gudang Manajemen Aset Gim, Studio Antarmuka & Legibility, Menara Notasi & Alur Logika, hingga Sidang Akhir 15 Soal Uji Kompetensi Bab 4.'
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? 'Tuntaskan 5 pos secara berurutan—Ruang Tipe Data, Variabel & Array, Persimpangan if-else if & Nested IF, Mesin Perulangan FOR/DO WHILE/T-N-X, Menara Push & Pop Stack, hingga Sidang Akhir 10 Soal Uji Kompetensi Bab 5.'
                                                                        : activeGame === 'DB'
                                                                          ? 'Selesaikan seluruh 5 pos pemeriksaan secara berurutan untuk memulihkan sistem arsip digital Kota Pustaka dan menyandang gelar Kepala Arsiparis.'
                                                                          : 'Taklukkan seluruh 5 pos laboratorium memori—mulai dari Array berindeks, Matriks 2D/3D, Single Linked List, hingga Stack LIFO.'
              }
              targetTitle={
                activeGame === 'TECH'
                  ? 'Sidang Rilis Studio & Peluncuran Gim Perdana'
                  : activeGame === 'IND4'
                    ? 'Pemulihan Penuh Kota Siber & Dewan Etika PLG'
                    : activeGame === 'ETHICS'
                      ? 'Gerbang Kehormatan HAKI & Etika Digital PLG'
                      : activeGame === 'HAKI'
                        ? 'Menara Technopreneur & Sertifikat Penjaga HAKI'
                        : activeGame === 'STARTUP'
                          ? 'Demo Day Investor & Gelar Founder Technopreneur PLG'
                          : activeGame === 'K3LH'
                            ? 'Penutupan Lab Aman & Sertifikat Komandan K3LH'
                            : activeGame === 'HAZARD'
                              ? 'Sertifikat Komandan Detektif Risiko & Rambu K3LH'
                              : activeGame === 'EMERGENCY'
                                ? 'Sertifikat Komandan Tim Tanggap Darurat K3LH'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Sertifikat Master Budaya Kerja 5R & Bengkel Rapi'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Sertifikat Arsitek Lab Ergonomis & Teknisi K3LH'
                                    : activeGame === 'QA_PM'
                                      ? 'Rilis Sempurna & Sertifikat Inspektur Mutu & Manajer Proyek PLG'
                                      : activeGame === 'STUDIO_MARKET'
                                        ? 'Peluncuran Produk PLG & Sertifikat Master Studio & Pasar Digital'
                                        : activeGame === 'PROJECT_CMD'
                                          ? 'Sidang Komandan Proyek PLG & Keseimbangan Triple Constraint'
                                          : activeGame === 'REQ_DET'
                                            ? 'Gerbang Validasi Spesifikasi & Sertifikat Detektif Kebutuhan PLG'
                                            : activeGame === 'CASE_WORKSHOP'
                                              ? 'Sidang Kepala Piranti & Sertifikat Komandan Bengkel CASE PLG'
                                              : activeGame === 'OS_GUARDIAN'
                                                ? 'Sidang Penjaga Kernel & Sertifikat Arsitek Ekosistem OS'
                                                : activeGame === 'ASSET_CURATOR'
                                                  ? 'Sidang Kurator & Sertifikat Manajer Pipeline Aset Gim'
                                                  : activeGame === 'UI_STUDIO'
                                                    ? 'Sidang Direktur UI & Sertifikat Arsitek Antarmuka Ramah Pengguna'
                                                    : activeGame === 'ALGO_ARCHITECT'
                                                      ? 'Sidang Arsitek Sub-Program & Sertifikat Ahli Logika Algoritma'
                                                      : activeGame === 'CPP_LAB'
                                                        ? 'Sidang Kompilator Pemula & Sertifikat Ahli Tipe Data dan Logika C++'
                                                        : activeGame === 'SEQ_CPP'
                                                          ? 'Sidang Arsitek Sekuensial & Sertifikat Ahli Eksekusi Berurutan C++'
                                                          : activeGame === 'BRANCH_CPP'
                                                            ? 'Sidang Arsitek Keputusan & Sertifikat Ahli Percabangan Logika C++'
                                                            : activeGame === 'LOOP_CPP'
                                                              ? 'Sidang Arsitek Iterasi & Sertifikat Ahli Perulangan C++'
                                                              : activeGame === 'COMPETENCY_BAB1'
                                                                ? 'Sidang Agung Uji Kompetensi Bab 1 & Sertifikat Talenta PLG Siap Industri'
                                                                : activeGame === 'K3LH_COMPETENCY'
                                                                  ? 'Sidang Akhir Inspektur K3LH & Surat Keterangan Uji Kompetensi Bab 2'
                                                                  : activeGame === 'BAB3_COMPETENCY'
                                                                    ? 'Sidang Akhir Uji Kompetensi Bab 3 & Sertifikat Level 3 Proses Bisnis PLG'
                                                                    : activeGame === 'BAB4_COMPETENCY'
                                                                      ? 'Sidang Akhir 15 Soal Uji Kompetensi Bab 4 & Sertifikat Level 4 Piranti & Logika PLG'
                                                                      : activeGame === 'BAB5_COMPETENCY'
                                                                        ? 'Sidang Akhir 10 Soal Uji Kompetensi Bab 5 & Sertifikat Level 5 Pemrograman Terstruktur C++'
                                                                        : activeGame === 'DB'
                                                                          ? 'Gerbang Relasi & Dewan Kepala Arsiparis'
                                                                          : 'Gerbang Uji Kompetensi Grandmaster Struktur Data'
              }
              completedStages={currentState.completedStages}
              xp={currentState.xp}
              onSelectStage={handleSelectStage}
              onViewVictory={() => setPhase('VICTORY')}
            />
          )}

          {phase === 'STAGE' && (
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              {justClearedStage && clearedMeta ? (
                <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="mt-4 text-xs font-semibold text-blue-700">
                    {clearedMeta.code} Selesai
                  </p>
                  <h1 className="font-display mt-1 text-2xl font-bold text-slate-900">
                    {clearedMeta.title} Tuntas!
                  </h1>
                  <p className="mt-2 text-sm text-slate-600">
                    Anda meraih bonus penyelesaian{' '}
                    <span className="font-semibold text-slate-900">+{justClearedStage.xpBonus} XP</span>{' '}
                    {isInd4
                      ? 'dan meningkatkan Efisiensi Sistem sebesar +10%.'
                      : `dan memulihkan 1 ${shieldLabel}.`}
                  </p>

                  <div className="mt-6 flex items-center justify-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left">
                    <Award className="h-8 w-8 shrink-0 text-amber-500" />
                    <div>
                      <p className="text-xs font-semibold text-amber-800">Lencana Terbuka</p>
                      <p className="text-sm font-bold text-slate-900">{clearedMeta.badgeTitle}</p>
                      <p className="text-xs text-slate-600">{clearedMeta.badgeSubtitle}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {justClearedStage.stageId < totalStages && (
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectStage((justClearedStage.stageId + 1) as StageId)
                        }
                        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        Lanjut ke {stageUnitLabel} {justClearedStage.stageId + 1}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setJustClearedStage(null);
                        setPhase('MAP');
                      }}
                      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      <MapPin className="h-4 w-4" />
                      Kembali ke Peta {stageUnitLabel}
                    </button>
                  </div>
                </div>
              ) : (
                <div key={`${activeGame}-${activeStageId}-${stageAttemptKey}`}>
                  {activeGame === 'TECH' && (
                    <>
                      {activeStageId === 1 && (
                        <TechStage1Trends
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <TechStage2Software
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <TechStage3Studio
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <TechStage4Elements
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <TechStage5Boss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'DB' && (
                    <>
                      {activeStageId === 1 && (
                        <Stage1Memory
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <Stage2System
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <Stage3ModelsSql
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <Stage4LibraryRelation
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <Stage5Boss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'SD' && (
                    <>
                      {activeStageId === 1 && (
                        <SdStage1Array1D
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <SdStage2Matrix3D
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <SdStage3LinkedList
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <SdStage4Stack
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <SdStage5Boss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'IND4' && (
                    <>
                      {activeStageId === 1 && (
                        <Ind4Sector1Museum
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <Ind4Sector2Iot
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <Ind4Sector3CloudAi3D
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <Ind4Sector4Ethics
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'ETHICS' && (
                    <>
                      {activeStageId === 1 && (
                        <EthicsStage1GameBalance
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <EthicsStage2IotGrid
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <EthicsStage3CloudIt
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <EthicsStage4BigData5V
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <EthicsStage5HakiBoss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'HAKI' && (
                    <>
                      {activeStageId === 1 && (
                        <HakiStage1Concept
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <HakiStage2FourPillars
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <HakiStage3Licenses
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <HakiStage4Patrol
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <HakiStage5Boss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'STARTUP' && (
                    <>
                      {activeStageId === 1 && (
                        <StartupStage1Cabinet
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <StartupStage2Studio
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <StartupStage3Branding
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <StartupStage4Incubator
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <StartupStage5Boss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'K3LH' && (
                    <>
                      {activeStageId === 1 && (
                        <K3lhStage1PortsRisk
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <K3lhStage2Booting
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <K3lhStage3SterileZone
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <K3lhStage4ShutdownEval
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'HAZARD' && (
                    <>
                      {activeStageId === 1 && (
                        <HazardStage1Patrol
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <HazardStage2Classify
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <HazardStage3SignsAlarms
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <HazardStage4BossEval
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'EMERGENCY' && (
                    <>
                      {activeStageId === 1 && (
                        <EmergencyStage1Readiness
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <EmergencyStage2Categories
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <EmergencyStage3CrisisSim
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <EmergencyStage4BossEval
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'BUDAYA5R' && (
                    <>
                      {activeStageId === 1 && (
                        <FiveRStage1Ringkas
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <FiveRStage2Rapi
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <FiveRStage3Resik
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <FiveRStage4RawatRajin
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <FiveRStage5Boss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'ERGONOMICS' && (
                    <>
                      {activeStageId === 1 && (
                        <ErgoStage1AccidentAnalysis
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <ErgoStage2Posture
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <ErgoStage3Devices
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <ErgoStage4LabRoom
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <ErgoStage5Boss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'QA_PM' && (
                    <>
                      {activeStageId === 1 && (
                        <QaStage1QualityLayered
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <QaStage2StrategyTeam
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <QaStage3Whitebox
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <QaStage4Blackbox
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <QaStage5ProjectBoss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'STUDIO_MARKET' && (
                    <>
                      {activeStageId === 1 && (
                        <SmStage1ProcessRppl
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <SmStage2SdlcDistro
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <SmStage3GdlcStudio
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <SmStage4Marketing4p
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <SmStage5LaunchBoss
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'PROJECT_CMD' && (
                    <>
                      {activeStageId === 1 && (
                        <PmStage1TripleConstraint
                          balance={projectBalance}
                          onUpdateBalance={handleUpdateBalance}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <PmStage2InitiationPlanning
                          balance={projectBalance}
                          onUpdateBalance={handleUpdateBalance}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <PmStage3ExecutionQuality
                          balance={projectBalance}
                          onUpdateBalance={handleUpdateBalance}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <PmStage4MonitorClosure
                          balance={projectBalance}
                          onUpdateBalance={handleUpdateBalance}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <PmStage5BossEval
                          balance={projectBalance}
                          onUpdateBalance={handleUpdateBalance}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'REQ_DET' && (
                    <>
                      {activeStageId === 1 && (
                        <ReqStage1Foundation
                          meters={reqMeters}
                          onUpdateMeters={handleUpdateReqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <ReqStage2ClassifyTypes
                          meters={reqMeters}
                          onUpdateMeters={handleUpdateReqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <ReqStage3InceptionElab
                          meters={reqMeters}
                          onUpdateMeters={handleUpdateReqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <ReqStage4NegotiationSpec
                          meters={reqMeters}
                          onUpdateMeters={handleUpdateReqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <ReqStage5ValidationBoss
                          meters={reqMeters}
                          onUpdateMeters={handleUpdateReqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'CASE_WORKSHOP' && (
                    <>
                      {activeStageId === 1 && (
                        <CaseStage1Readiness
                          meters={caseMeters}
                          onUpdateMeters={handleUpdateCaseMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <CaseStage2PhaseMap
                          meters={caseMeters}
                          onUpdateMeters={handleUpdateCaseMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <CaseStage3UpperRack
                          meters={caseMeters}
                          onUpdateMeters={handleUpdateCaseMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <CaseStage4LowerOsLine
                          meters={caseMeters}
                          onUpdateMeters={handleUpdateCaseMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <CaseStage5BossEval
                          meters={caseMeters}
                          onUpdateMeters={handleUpdateCaseMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'OS_GUARDIAN' && (
                    <>
                      {activeStageId === 1 && (
                        <OsStage1KernelUser
                          meters={osMeters}
                          onUpdateMeters={handleUpdateOsMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <OsStage2DesktopCloud
                          meters={osMeters}
                          onUpdateMeters={handleUpdateOsMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <OsStage3MobileArchive
                          meters={osMeters}
                          onUpdateMeters={handleUpdateOsMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <OsStage4AssetStudio
                          meters={osMeters}
                          onUpdateMeters={handleUpdateOsMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <OsStage5BossEval
                          meters={osMeters}
                          onUpdateMeters={handleUpdateOsMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'ASSET_CURATOR' && (
                    <>
                      {activeStageId === 1 && (
                        <AssetStage1WarehouseReuse
                          meters={assetMeters}
                          onUpdateMeters={handleUpdateAssetMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <AssetStage2ManualVsStore
                          meters={assetMeters}
                          onUpdateMeters={handleUpdateAssetMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <AssetStage3PillarsFeatures
                          meters={assetMeters}
                          onUpdateMeters={handleUpdateAssetMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <AssetStage4BossEval
                          meters={assetMeters}
                          onUpdateMeters={handleUpdateAssetMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'UI_STUDIO' && (
                    <>
                      {activeStageId === 1 && (
                        <UiStage1GalleryMayhew
                          meters={uiMeters}
                          onUpdateMeters={handleUpdateUiMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <UiStage2LayoutStudio
                          meters={uiMeters}
                          onUpdateMeters={handleUpdateUiMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <UiStage3ColorLab
                          meters={uiMeters}
                          onUpdateMeters={handleUpdateUiMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <UiStage4TypographyLab
                          meters={uiMeters}
                          onUpdateMeters={handleUpdateUiMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <UiStage5BossLogic
                          meters={uiMeters}
                          onUpdateMeters={handleUpdateUiMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'ALGO_ARCHITECT' && (
                    <>
                      {activeStageId === 1 && (
                        <AlgoStage1Notations
                          meters={algoMeters}
                          onUpdateMeters={handleUpdateAlgoMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <AlgoStage2DataTypes
                          meters={algoMeters}
                          onUpdateMeters={handleUpdateAlgoMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <AlgoStage3SequenceBranch
                          meters={algoMeters}
                          onUpdateMeters={handleUpdateAlgoMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <AlgoStage4LoopArena
                          meters={algoMeters}
                          onUpdateMeters={handleUpdateAlgoMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <AlgoStage5BossSubprogram
                          meters={algoMeters}
                          onUpdateMeters={handleUpdateAlgoMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'CPP_LAB' && (
                    <>
                      {activeStageId === 1 && (
                        <CppStage1Declaration
                          meters={cppMeters}
                          onUpdateMeters={handleUpdateCppMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <CppStage2Arithmetic
                          meters={cppMeters}
                          onUpdateMeters={handleUpdateCppMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <CppStage3RelationalLogic
                          meters={cppMeters}
                          onUpdateMeters={handleUpdateCppMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <CppStage4AssignmentNegation
                          meters={cppMeters}
                          onUpdateMeters={handleUpdateCppMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <CppStage5BossCompiler
                          meters={cppMeters}
                          onUpdateMeters={handleUpdateCppMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'SEQ_CPP' && (
                    <>
                      {activeStageId === 1 && (
                        <SeqStage1ExecutionGate
                          meters={seqMeters}
                          onUpdateMeters={handleUpdateSeqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <SeqStage2TriangleBalok
                          meters={seqMeters}
                          onUpdateMeters={handleUpdateSeqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <SeqStage3TimeConverter
                          meters={seqMeters}
                          onUpdateMeters={handleUpdateSeqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <SeqStage4LineSensitivity
                          meters={seqMeters}
                          onUpdateMeters={handleUpdateSeqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <SeqStage5BossSequential
                          meters={seqMeters}
                          onUpdateMeters={handleUpdateSeqMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'BRANCH_CPP' && (
                    <>
                      {activeStageId === 1 && (
                        <BranchStage1IfElseGate
                          meters={branchMeters}
                          onUpdateMeters={handleUpdateBranchMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <BranchStage2ElseIfChain
                          meters={branchMeters}
                          onUpdateMeters={handleUpdateBranchMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <BranchStage3NestedIfMaze
                          meters={branchMeters}
                          onUpdateMeters={handleUpdateBranchMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <BranchStage4SwitchControl
                          meters={branchMeters}
                          onUpdateMeters={handleUpdateBranchMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <BranchStage5BossDecision
                          meters={branchMeters}
                          onUpdateMeters={handleUpdateBranchMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'LOOP_CPP' && (
                    <>
                      {activeStageId === 1 && (
                        <LoopStage1Anatomy
                          meters={loopMeters}
                          onUpdateMeters={handleUpdateLoopMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <LoopStage2ForTrack
                          meters={loopMeters}
                          onUpdateMeters={handleUpdateLoopMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <LoopStage3WhileDoWhile
                          meters={loopMeters}
                          onUpdateMeters={handleUpdateLoopMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <LoopStage4NestedMatrix
                          meters={loopMeters}
                          onUpdateMeters={handleUpdateLoopMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <LoopStage5BossIteration
                          meters={loopMeters}
                          onUpdateMeters={handleUpdateLoopMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'COMPETENCY_BAB1' && (
                    <>
                      {activeStageId === 1 && (
                        <CompStage1PassionVision
                          meters={compBab1Meters}
                          onUpdateMeters={handleUpdateCompBab1Meters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <CompStage2IotBigData
                          meters={compBab1Meters}
                          onUpdateMeters={handleUpdateCompBab1Meters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <CompStage3GameGenreImpact
                          meters={compBab1Meters}
                          onUpdateMeters={handleUpdateCompBab1Meters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <CompStage4HakiProfessions
                          meters={compBab1Meters}
                          onUpdateMeters={handleUpdateCompBab1Meters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <CompStage5BossExam
                          meters={compBab1Meters}
                          onUpdateMeters={handleUpdateCompBab1Meters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'K3LH_COMPETENCY' && (
                    <>
                      {activeStageId === 1 && (
                        <K3CompStage1SasaranSanitasi
                          meters={k3lhCompMeters}
                          onUpdateMeters={handleUpdateK3lhCompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <K3CompStage2Sop5R
                          meters={k3lhCompMeters}
                          onUpdateMeters={handleUpdateK3lhCompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <K3CompStage3FisikErgo
                          meters={k3lhCompMeters}
                          onUpdateMeters={handleUpdateK3lhCompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <K3CompStage4HeinrichCat1
                          meters={k3lhCompMeters}
                          onUpdateMeters={handleUpdateK3lhCompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <K3CompStage5BossExam
                          meters={k3lhCompMeters}
                          onUpdateMeters={handleUpdateK3lhCompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'BAB3_COMPETENCY' && (
                    <>
                      {activeStageId === 1 && (
                        <Bab3Stage1CanvasWhatWhyHow
                          meters={bab3CompMeters}
                          canvas={minimarketCanvasState}
                          onUpdateCanvas={handleUpdateMinimarketCanvas}
                          onUpdateMeters={handleUpdateBab3CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <Bab3Stage2WhoWhereWhen
                          meters={bab3CompMeters}
                          canvas={minimarketCanvasState}
                          onUpdateCanvas={handleUpdateMinimarketCanvas}
                          onUpdateMeters={handleUpdateBab3CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <Bab3Stage3GdlcSnakeLadder
                          meters={bab3CompMeters}
                          canvas={minimarketCanvasState}
                          onUpdateMeters={handleUpdateBab3CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <Bab3Stage4QaProject
                          meters={bab3CompMeters}
                          onUpdateMeters={handleUpdateBab3CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <Bab3Stage5BossExam
                          meters={bab3CompMeters}
                          canvas={minimarketCanvasState}
                          onUpdateMeters={handleUpdateBab3CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'BAB4_COMPETENCY' && (
                    <>
                      {activeStageId === 1 && (
                        <Bab4Stage1DbmsCaseOs
                          meters={bab4CompMeters}
                          onUpdateMeters={handleUpdateBab4CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <Bab4Stage2AssetMgmt
                          meters={bab4CompMeters}
                          onUpdateMeters={handleUpdateBab4CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <Bab4Stage3UiColorLegibility
                          meters={bab4CompMeters}
                          onUpdateMeters={handleUpdateBab4CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <Bab4Stage4AlgoLogic
                          meters={bab4CompMeters}
                          onUpdateMeters={handleUpdateBab4CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <Bab4Stage5BossExam
                          meters={bab4CompMeters}
                          onUpdateMeters={handleUpdateBab4CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                  {activeGame === 'BAB5_COMPETENCY' && (
                    <>
                      {activeStageId === 1 && (
                        <Bab5Stage1TypesArray
                          meters={bab5CompMeters}
                          onUpdateMeters={handleUpdateBab5CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(1, mistakes)}
                        />
                      )}
                      {activeStageId === 2 && (
                        <Bab5Stage2BranchNested
                          meters={bab5CompMeters}
                          onUpdateMeters={handleUpdateBab5CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(2, mistakes)}
                        />
                      )}
                      {activeStageId === 3 && (
                        <Bab5Stage3LoopTrace
                          meters={bab5CompMeters}
                          onUpdateMeters={handleUpdateBab5CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(3, mistakes)}
                        />
                      )}
                      {activeStageId === 4 && (
                        <Bab5Stage4StackTower
                          meters={bab5CompMeters}
                          onUpdateMeters={handleUpdateBab5CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(4, mistakes)}
                        />
                      )}
                      {activeStageId === 5 && (
                        <Bab5Stage5BossExam
                          meters={bab5CompMeters}
                          onUpdateMeters={handleUpdateBab5CompMeters}
                          onCorrect={handleCorrect}
                          onMistake={handleMistake}
                          onCompleteStage={(mistakes) => handleCompleteStage(5, mistakes)}
                        />
                      )}
                    </>
                  )}
                </div>
              )}
            </main>
          )}

          {phase === 'VICTORY' && (
            <VictoryScreen
              stages={activeStages}
              kicker={
                activeGame === 'TECH'
                  ? 'Misi Studio Gim Tuntas'
                  : activeGame === 'IND4'
                    ? 'Penyelamatan Kota Siber Tuntas'
                    : activeGame === 'ETHICS'
                      ? 'Misi Penjaga Etika & HAKI Tuntas'
                      : activeGame === 'HAKI'
                        ? 'Misi Benteng HAKI & Lisensi Tuntas'
                        : activeGame === 'STARTUP'
                          ? 'Demo Day Rintis Startup PLG Tuntas'
                          : activeGame === 'K3LH'
                            ? 'Inspeksi Lab Aman K3LH Tuntas'
                            : activeGame === 'HAZARD'
                              ? 'Audit Detektif Risiko & Rambu K3LH Tuntas'
                              : activeGame === 'EMERGENCY'
                                ? 'Misi Tim Tanggap Darurat K3LH Tuntas'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Misi Master Budaya 5R Tuntas'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Sertifikasi Arsitek Lab Ergonomis Tuntas'
                                    : activeGame === 'K3LH_COMPETENCY'
                                      ? 'Uji Kompetensi K3LH Bab 2 Tuntas'
                                      : activeGame === 'BAB3_COMPETENCY'
                                        ? 'Uji Kompetensi Proses Bisnis PLG Bab 3 Tuntas'
                                        : activeGame === 'BAB4_COMPETENCY'
                                          ? 'Uji Kompetensi Piranti & Logika PLG Bab 4 Tuntas'
                                          : activeGame === 'BAB5_COMPETENCY'
                                            ? 'Uji Kompetensi Struktur Program C++ Bab 5 Tuntas'
                                            : activeGame === 'QA_PM'
                                        ? 'Misi Rilis Sempurna & Manajemen Proyek Tuntas'
                                        : activeGame === 'STUDIO_MARKET'
                                          ? 'Misi Studio & Pasar Digital PLG Tuntas'
                                          : activeGame === 'PROJECT_CMD'
                                            ? 'Misi Komandan Proyek PLG Tuntas'
                                            : activeGame === 'REQ_DET'
                                              ? 'Misi Detektif Kebutuhan PLG Tuntas'
                                              : activeGame === 'CASE_WORKSHOP'
                                                ? 'Misi Bengkel CASE & Piranti Lunak Tuntas'
                                                : activeGame === 'OS_GUARDIAN'
                                                  ? 'Misi Penjaga Kernel & Ekosistem OS Tuntas'
                                                  : activeGame === 'ASSET_CURATOR'
                                                    ? 'Misi Kurator Aset Gim & Pipeline Produksi Tuntas'
                                                    : activeGame === 'UI_STUDIO'
                                                      ? 'Misi Studio Arsitektur UI & Algoritma Dasar Tuntas'
                                                      : activeGame === 'ALGO_ARCHITECT'
                                                        ? 'Misi Arsitek Logika & Algoritma Tuntas'
                                                        : activeGame === 'CPP_LAB'
                                                          ? 'Misi Lab Kompilator C++ Tuntas'
                                                          : activeGame === 'SEQ_CPP'
                                                            ? 'Misi Jalur Sekuensial C++ Tuntas'
                                                            : activeGame === 'BRANCH_CPP'
                                                              ? 'Misi Persimpangan Logika C++ Tuntas'
                                                              : activeGame === 'LOOP_CPP'
                                                                ? 'Misi Mesin Iterasi C++ Tuntas'
                                                                : activeGame === 'COMPETENCY_BAB1'
                                                                  ? 'Uji Kompetensi Bab 1 PLG Tuntas'
                                                                  : activeGame === 'DB'
                                                                    ? 'Misi Kota Pustaka Tuntas'
                                                                    : 'Ekspedisi Struktur Data Tuntas'
              }
              title={
                activeGame === 'TECH'
                  ? 'Selamat, Produser Studio Lintas Era!'
                  : activeGame === 'IND4'
                    ? 'Selamat, Komandan Pabrik 4.0 Agung!'
                    : activeGame === 'ETHICS'
                      ? 'Selamat, Penjaga Etika & HAKI Agung!'
                      : activeGame === 'HAKI'
                        ? 'Selamat, Penjaga Benteng HAKI Agung!'
                        : activeGame === 'STARTUP'
                          ? 'Selamat, Founder & Technopreneur Unggul!'
                          : activeGame === 'K3LH'
                            ? 'Selamat, Penjaga Lab Aman K3LH!'
                            : activeGame === 'HAZARD'
                              ? 'Selamat, Komandan Detektif Risiko K3LH!'
                              : activeGame === 'EMERGENCY'
                                ? 'Selamat, Komandan Tanggap Darurat K3LH!'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Selamat, Master Budaya Kerja 5R!'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Selamat, Arsitek Lab Ergonomis & Teknisi K3LH!'
                                    : activeGame === 'K3LH_COMPETENCY'
                                      ? 'Selamat, Inspektur Utama K3LH & Tanggap Darurat!'
                                      : activeGame === 'BAB3_COMPETENCY'
                                        ? 'Selamat, Komandan Proses Bisnis PLG Bab 3!'
                                        : activeGame === 'BAB4_COMPETENCY'
                                          ? 'Selamat, Komandan Piranti & Logika PLG Bab 4!'
                                          : activeGame === 'BAB5_COMPETENCY'
                                            ? 'Selamat, Komandan Struktur Program C++ Bab 5!'
                                            : activeGame === 'QA_PM'
                                        ? 'Selamat, Inspektur Mutu & Manajer Proyek PLG!'
                                        : activeGame === 'STUDIO_MARKET'
                                          ? 'Selamat, Produser Studio & Ahli Pemasaran Digital PLG!'
                                          : activeGame === 'PROJECT_CMD'
                                            ? 'Selamat, Komandan Proyek PLG Agung!'
                                            : activeGame === 'REQ_DET'
                                              ? 'Selamat, Detektif Kebutuhan PLG Utama!'
                                              : activeGame === 'CASE_WORKSHOP'
                                                ? 'Selamat, Komandan Bengkel CASE & Piranti PLG!'
                                                : activeGame === 'OS_GUARDIAN'
                                                  ? 'Selamat, Penjaga Agung Kernel & Ekosistem OS!'
                                                  : activeGame === 'ASSET_CURATOR'
                                                    ? 'Selamat, Kurator Agung Gudang & Pipeline Aset Gim!'
                                                    : activeGame === 'UI_STUDIO'
                                                      ? 'Selamat, Direktur Studio Arsitektur UI Agung!'
                                                      : activeGame === 'ALGO_ARCHITECT'
                                                        ? 'Selamat, Arsitek Utama Logika & Algoritma!'
                                                        : activeGame === 'CPP_LAB'
                                                          ? 'Selamat, Komandan Lab Kompilator C++!'
                                                          : activeGame === 'SEQ_CPP'
                                                            ? 'Selamat, Arsitek Jalur Sekuensial C++!'
                                                            : activeGame === 'BRANCH_CPP'
                                                              ? 'Selamat, Arsitek Persimpangan Logika C++!'
                                                              : activeGame === 'LOOP_CPP'
                                                                ? 'Selamat, Grandmaster Mesin Iterasi C++!'
                                                                : activeGame === 'COMPETENCY_BAB1'
                                                                  ? 'Selamat, Juara Uji Kompetensi Bab 1 PLG!'
                                                                  : activeGame === 'DB'
                                                                    ? 'Selamat, Kepala Arsiparis Agung!'
                                                                    : 'Selamat, Grandmaster Struktur Data!'
              }
              description={
                activeGame === 'TECH'
                  ? 'Anda telah menaklukkan tren teknologi modern, klasifikasi perangkat lunak, ekosistem engine & genre gim, serta perancangan Elemen Formal & Dramatis hingga siap rilis.'
                  : activeGame === 'IND4'
                    ? 'Kota Siber pulih dengan Efisiensi Sistem optimal! Anda menguasai evolusi Industri 1.0–4.0, 5 pilar (IoT, Big Data, AI, Cloud, 3D Print), serta menyeimbangkan isu etika PLG.'
                    : activeGame === 'ETHICS'
                      ? 'Anda menguasai keseimbangan bermain gim, tantangan IoT & Cloud Computing, 6 fungsi & 5 komponen TI, 5V Big Data, serta menjunjung tinggi HAKI atas karya intelektual digital.'
                      : activeGame === 'HAKI'
                        ? 'Benteng Hak Cipta & Lisensi kini kokoh! Anda menguasai manfaat HAKI bagi usaha, individu, dan pemerintah (WTO & devisa), 4 pilar UU KI, 7 lisensi perangkat lunak, pencegahan plagiasi/pembajakan, serta prinsip Technopreneurship.'
                        : activeGame === 'STARTUP'
                          ? 'Investor Demo Day terpukau! Anda menguasai struktur eksekutif C-Level (CEO–COO), 10 profesi teknis siklus PLG, Brand Value (Kesan + Reputasi), 3 sumber ide usaha (Hobi, Malas, Sulit), 6 model bisnis PLG, serta keselarasan Passion dan Vision.'
                          : activeGame === 'K3LH'
                            ? 'Laboratorium komputer kini aman dan tertib K3LH! Anda menguasai penyambungan 6 perangkat pendukung, kesadaran bahaya radiasi & listrik, urutan baku Booting dan Shut Down, serta menjaga area komputer steril dari makanan dan minuman.'
                            : activeGame === 'HAZARD'
                              ? 'Seluruh area tempat kerja dan laboratorium kini terlindungi! Anda menguasai deteksi bahaya di situasi normal/sibuk, pemilahan tindakan vs lingkungan tidak aman, Bahaya Khusus vs Umum & klasifikasi luka, serta pemasangan tanda peringatan (gambar, lampu warna, kata-kata) dan alarm darurat.'
                              : activeGame === 'EMERGENCY'
                                ? 'Zona kerja kini siaga penuh! Anda menguasai 5 aspek penyusunan prosedur darurat, klasifikasi Kategori 1, 2, dan 3, serta penerapan sikap tenang-tanggap, pengetahuan bahaya & orang mencurigakan, dan keterampilan memakai APAR, alarm kebakaran, dan alat P3K.'
                                : activeGame === 'BUDAYA5R'
                                  ? 'Bengkel dan laboratorium kini tertata rapi berstandar industri! Anda menguasai budaya 5R & padanan 5S Jepang (Ringkas/Seiri, Rapi/Seiton, Resik/Seiso, Rawat/Seiketsu, Rajin/Shitsuke), 3 manfaat utama 5R, serta pencegahan kecelakaan kerja yang merugikan secara material dan moril.'
                                  : activeGame === 'ERGONOMICS'
                                    ? 'Laboratorium komputer kini aman, nyaman, dan memenuhi standar ergonomi! Anda menguasai pengendalian faktor kecerobohan & alat tidak aman, postur duduk (siku >90°, jarak mata 45–60 cm), kalibrasi monitor 5–6 cm, keyboard, & mouse, serta syarat lokasi dan teknis ruang lab.'
                                    : activeGame === 'K3LH_COMPETENCY'
                                      ? `Kompetensi K3LH & Tanggap Darurat Bab 2 tuntas paripurna (Safety Readiness ${k3lhCompMeters.safetyReadiness}% · Emergency Readiness ${k3lhCompMeters.emergencyReadiness}%)! Anda menguasai sasaran K3 & sanitasi, 4 prinsip keadaan darurat, prosedur SOP/APD & 5R usai bekerja, bahaya Fisik vs Ergonomis, kerugian tersembunyi Heinrich, Darurat Kategori I, serta 10 soal Uji Kompetensi Bab 2.`
                                      : activeGame === 'BAB3_COMPETENCY'
                                        ? `Kompetensi Proses Bisnis PLG Bab 3 tuntas paripurna (Process Alignment ${bab3CompMeters.processAlignment}% · QA Readiness ${bab3CompMeters.qaReadiness}%)! Anda berhasil melengkapi Kanvas 5W1H Sistem Penjualan Minimarket, memetakan pemangku kepentingan langsung & tidak langsung, menguasai siklus GDLC Gim Ular Tangga, membedah pengujian Whitebox vs Blackbox, serta mengelola proyek PLG secara terencana.`
                                        : activeGame === 'BAB4_COMPETENCY'
                                          ? `Kompetensi Piranti & Logika PLG Bab 4 tuntas paripurna (Bab 4 Mastery ${bab4CompMeters.bab4Mastery}% · Accuracy HP ${bab4CompMeters.accuracyHp}%)! Anda menguasai tujuan DBMS & SQL DDL, keuntungan CASE Tools, fungsi OS & OS stand alone, 3 alasan aset gim vs alat manual, jenis UI vs Direct Manipulation, warna Additive RGB, legibility, notasi & struktur algoritma, hingga 15 soal Sidang Uji Kompetensi Bab 4.`
                                          : activeGame === 'BAB5_COMPETENCY'
                                            ? `Kompetensi Struktur Program C++ Bab 5 tuntas paripurna (Bab 5 Mastery ${bab5CompMeters.bab5Mastery}% · Compiler HP ${bab5CompMeters.compilerHp}%)! Anda menguasai tipe data C++ vs const/void/define, konsep variabel, deklarasi array 1D & multidimensi, percabangan if-else if suhu wujud zat, Nested IF x/y/z = 7, trace N = 75 -> 60, perulangan FOR & DO WHILE deret 512, pelacakan while (T <= 100) -> 120, Stack Push & Pop, hingga 10 soal Sidang Uji Kompetensi Bab 5.`
                                            : activeGame === 'QA_PM'
                                        ? 'Produk PLG siap rilis dengan mutu prima dan tata kelola proyek terarah! Anda menguasai sifat intangible perangkat lunak, definisi kualitas IEEE & Presman-Maxim, pengujian berjenjang (Unit -> Integrasi -> Validasi -> Sistem), tim independen, Whitebox & Blackbox Testing, serta manajemen proyek standar PMI.'
                                        : activeGame === 'STUDIO_MARKET'
                                          ? 'Produk studio resmi menguasai pasar digital! Anda menguasai 5 kerangka proses RPL & dokumen RPPL, model Waterfall, Inkremental, & Integrasi/Reuse beserta jalur distribusi, siklus 6 fase GDLC (Initiation–Release), serta riset pasar dan bauran 4P + 4C daring dan luring.'
                                          : activeGame === 'PROJECT_CMD'
                                            ? `Proyek PLG selesai seimbang (Scope ${projectBalance.scope}% · Time ${projectBalance.time}% · Cost ${projectBalance.cost}%)! Anda menguasai konsep proyek PMI (sementara & unik), Triple Constraint, 5 fase siklus hidup (Inisiasi hingga Penutupan), serta Rekayasa Kebutuhan pelanggan.`
                                            : activeGame === 'REQ_DET'
                                              ? `Keinginan klien dan spesifikasi sistem kini selaras (Clarity ${reqMeters.clarity}% · Alignment ${reqMeters.alignment}%)! Anda menguasai makna kebutuhan (Young), penggalian berbasis output, pemilahan User/System dan Fungsional/Non-Fungsional, serta 6 tahap Permulaan hingga Validasi.`
                                              : activeGame === 'CASE_WORKSHOP'
                                                ? `Bengkel CASE kini tertib penuh (Productivity ${caseMeters.productivity}% · Quality ${caseMeters.quality}%)! Anda menguasai konsep CASE era 1980-an, 4 langkah kesiapan, Upper/Lower/Integrated CASE, 13 jenis CASE Tools (StarUML hingga Bugzilla), serta jembatan Sistem Operasi.`
                                                : activeGame === 'OS_GUARDIAN'
                                                  ? `Ekosistem OS dan aset studio terjaga kokoh (Stability ${osMeters.stability}% · Security ${osMeters.security}%)! Anda menguasai batas Kernel Mode vs User Mode, CLI ke GUI, Windows, Unix, Linux, MacOS, Chrome OS, iOS, Android, OS sejarah lainnya, serta pengelolaan aset gim manual agar bebas tumpang tindih.`
                                                  : activeGame === 'ASSET_CURATOR'
                                                    ? `Gudang aset studio rapi & pipeline produksi melesat (Accuracy ${assetMeters.accuracy}% · Speed ${assetMeters.speed}%)! Anda menguasai pengertian aset gim reusable, manajemen aset bebas tumpang tindih, alat manual vs platform (ioMoVo, echo3D, GameMaker, Unity, Unreal 4, RPG Maker MV), 3 alasan I/O Software Inc., serta 4 fitur wajib.`
                                                    : activeGame === 'UI_STUDIO'
                                                      ? `Antarmuka studio ramah pengguna terwujud (UX ${uiMeters.uxScore}% · Usability ${uiMeters.usabilityScore}%)! Anda menguasai 7 jenis UI, 16 prinsip Mayhew (2008), 7 kaidah tata letak Moreno (2020), warna Additive RGB vs Subtractive CMYK, Text vs Display Type (Readability vs Legibility/CAPTCHA), serta pengantar algoritma dua gelas.`
                                                      : activeGame === 'ALGO_ARCHITECT'
                                                        ? `Logika dan alur program terkendali sempurna (Logic ${algoMeters.logicAccuracy}% · Stability ${algoMeters.executionStability}%)! Anda menguasai 5 fitur Knuth, notasi Deskriptif/Pseudocode/Flowchart, 5 tipe data & operator (div, mod, XOR, record), konstruksi Runtutan, Pemilihan (if/case), Pengulangan (For/While/Repeat-Until), serta Procedure vs Function.`
                                                        : activeGame === 'CPP_LAB'
                                                          ? `Kompilator C++ berjalan tanpa bug (Stability ${cppMeters.compilerStability}% · Logic HP ${cppMeters.logicHp}%)! Anda menguasai tipe data int, float, char, bool, array int a[12], variabel vs konstanta, prioritas * / % dan tanda kurung, relasi ==/!=, gerbang &&/||, penugasan kanan-ke-kiri dengan negasi (!), serta prediksi output cout.`
                                                          : activeGame === 'SEQ_CPP'
                                                            ? `Alur eksekusi sekuensial berjalan presisi (Sequence Integrity ${seqMeters.sequenceIntegrity}% · Execution HP ${seqMeters.executionHp}%)! Anda menguasai eksekusi satu-per-satu tanpa pengulangan, alur Input–Proses–Output Luas Segitiga (0.5) & Balok, konversi 3728 detik ke jam/menit/detik, analisis sensitivitas urutan baris, serta debugging overwrite variabel C++.`
                                                            : activeGame === 'BRANCH_CPP'
                                                              ? `Seluruh jalur keputusan berjalan akurat (Branch Accuracy ${branchMeters.branchAccuracy}% · Decision HP ${branchMeters.decisionHp}%)! Anda menguasai percabangan if, blok majemuk diskon & bonus Payung, kasus batas > 70, rantai else if (positif/negatif/nol), Nested IF komisi salesman, switch-case (int/char/bool, break, default), serta pemakaian == vs = dan && vs ||.`
                                                              : activeGame === 'LOOP_CPP'
                                                                ? `Mesin iterasi berjalan stabil bebas infinite loop (Loop Stability ${loopMeters.loopStability}% · Termination HP ${loopMeters.terminationHp}%)! Anda menguasai 4 bagian perulangan, FOR menaik & menurun, WHILE (akumulator T, N, X menuju T=120) vs DO...WHILE (15x "C++", menu & login), Nested Loop 1234 & segitiga #, serta peralihan ke Array (statis) dan List & Stack (dinamis).`
                                                                : activeGame === 'COMPETENCY_BAB1'
                                                                  ? `Kompetensi Bab 1 PPLG Kelas X tuntas paripurna (Competency Meter ${compBab1Meters.competencyMeter}% · Accuracy HP ${compBab1Meters.accuracyHp}%)! Anda menguasai Passion vs Vision realistis, Personal Branding, peran Cloud pada IoT, Big Data 5V, Revolusi Industri 4.0, 5 Genre & 5 Dampak Positif Gim, Hak Cipta otomatis, profesi PLG, Malware, serta 10 soal Uji Kompetensi Bab 1.`
                                                                  : activeGame === 'DB'
                                                                    ? 'Seluruh arsip digital Kota Pustaka kini tersimpan permanen, bebas redundansi, terlindungi hak akses, dan mematuhi aturan integritas relasi.'
                                                                    : 'Anda telah menguasai struktur data statis vs dinamis, pengindeksan Array 1D–3D, rantai pointer Single Linked List, serta operasi LIFO pada Stack.'
              }
              xp={currentState.xp}
              completedStages={currentState.completedStages}
              shield={currentState.shield}
              maxShield={MAX_SHIELD}
              shieldLabel={shieldLabel}
              efficiency={isInd4 ? currentState.efficiency : undefined}
              stageUnitLabel={stageUnitLabel}
              levelNumber={currentLevelDef.id}
              levelTitle={currentLevelDef.title}
              isLevelCompleted={checkLevelCompleted(currentLevelDef.id)}
              onOpenSuratKeterangan={() => handleOpenSuratKeterangan(currentGameId)}
              onOpenLevelCertificate={() => handleOpenLevelCertificate(currentLevelDef.id)}
              nextGameOrderNumber={
                nextSequentialGameId ? getMissionOrderNumber(nextSequentialGameId) : undefined
              }
              nextGameTitle={
                nextSequentialGameId ? MISSION_TITLES[nextSequentialGameId] : undefined
              }
              onGoToNextMission={
                nextSequentialGameId &&
                isGameCompleted(currentGameId) &&
                isGameUnlocked(nextSequentialGameId)
                  ? () => {
                      soundFX.click(soundEnabled);
                      setActiveGame(nextSequentialGameId);
                      setJustClearedStage(null);
                      setActiveStageId(1);
                      setNotesGameId(nextSequentialGameId);
                      setNotesStageId(1);
                      setPhase('TITLE');
                    }
                  : undefined
              }
              onBackToMap={() => setPhase('MAP')}
              onBackToMenu={handleBackToMenu}
              onRestart={handleStartNew}
            />
          )}

          {phase === 'GAME_OVER' && (
            <GameOverScreen
              xp={currentState.xp}
              activeStageId={activeStageId}
              shieldLabel={
                isEthics
                  ? 'Ethics Shield'
                  : isHaki
                    ? 'Legal Shield'
                    : isStartup
                      ? 'Startup Shield'
                      : isK3lh
                        ? 'Safety Meter'
                        : isHazard
                          ? 'Safety Shield'
                          : isEmergency
                            ? 'Readiness & Calm'
                            : isBudaya5r
                              ? 'Disiplin & Keamanan'
                              : isErgonomics
                                ? 'Ergonomics & Safety Meter'
                                : isK3lhComp
                                  ? 'Safety & Emergency Readiness'
                                  : isBab3Comp
                                    ? 'Process & QA Readiness'
                                    : isBab4Comp
                                      ? 'Bab 4 Mastery & Accuracy HP'
                                      : isBab5Comp
                                        ? 'Bab 5 Mastery & Compiler HP'
                                        : isQaPm
                                    ? 'Quality & Release Meter'
                                    : isStudioMarket
                                      ? 'Quality, Timeline & Market Reach'
                                      : isProjectCmd
                                        ? 'Stabilitas Proyek'
                                        : isReqDet
                                          ? 'Kredibilitas Detektif'
                                          : isCaseWorkshop
                                            ? 'Productivity & Quality Shield'
                                            : isOsGuardian
                                              ? 'Kernel & Ecosystem Shield'
                                              : isAssetCurator
                                                ? 'Asset Accuracy & Pipeline Speed'
                                                : isUiStudio
                                                  ? 'UX & Usability Score'
                                                  : isAlgoArchitect
                                                    ? 'Logic & Execution Stability'
                                                    : isCppLab
                                                      ? 'Compiler Stability & Logic HP'
                                                      : isSeqCpp
                                                        ? 'Sequence Integrity & Execution HP'
                                                        : isBranchCpp
                                                          ? 'Branch Accuracy & Decision HP'
                                                          : isLoopCpp
                                                            ? 'Loop Stability & Termination HP'
                                                            : isCompBab1
                                                              ? 'Competency Meter & Accuracy HP'
                                                              : 'Perisai Integritas'
              }
              efficiency={isInd4 ? currentState.efficiency : undefined}
              stageUnitLabel={stageUnitLabel}
              onRetryStage={handleRetryStage}
              onBackToMenu={handleBackToMenu}
              onRestart={handleStartNew}
            />
          )}
        </>
      )}

      <StudyNotesModal
        isOpen={notesOpen}
        activeStageId={notesStageId}
        stages={
          notesGameId === 'TECH'
            ? TECH_STAGES
            : notesGameId === 'IND4'
              ? IND4_STAGES
              : notesGameId === 'ETHICS'
                ? ETHICS_STAGES
                : notesGameId === 'HAKI'
                  ? HAKI_STAGES
                  : notesGameId === 'STARTUP'
                    ? STARTUP_STAGES
                    : notesGameId === 'K3LH'
                      ? K3LH_STAGES
                      : notesGameId === 'HAZARD'
                        ? HAZARD_STAGES
                        : notesGameId === 'EMERGENCY'
                          ? EMERGENCY_STAGES
                          : notesGameId === 'BUDAYA5R'
                            ? BUDAYA5R_STAGES
                            : notesGameId === 'ERGONOMICS'
                              ? ERGONOMICS_STAGES
                              : notesGameId === 'K3LH_COMPETENCY'
                                ? K3LH_COMP_STAGES
                                : notesGameId === 'BAB3_COMPETENCY'
                                  ? BAB3_COMP_STAGES
                                  : notesGameId === 'BAB4_COMPETENCY'
                                    ? BAB4_COMP_STAGES
                                    : notesGameId === 'BAB5_COMPETENCY'
                                      ? BAB5_COMP_STAGES
                                      : notesGameId === 'QA_PM'
                                  ? QA_PM_STAGES
                                  : notesGameId === 'STUDIO_MARKET'
                                    ? STUDIO_MARKET_STAGES
                                    : notesGameId === 'PROJECT_CMD'
                                      ? PROJECT_CMD_STAGES
                                      : notesGameId === 'REQ_DET'
                                        ? REQ_DET_STAGES
                                        : notesGameId === 'CASE_WORKSHOP'
                                          ? CASE_STAGES
                                          : notesGameId === 'OS_GUARDIAN'
                                            ? OS_STAGES
                                            : notesGameId === 'ASSET_CURATOR'
                                              ? ASSET_CURATOR_STAGES
                                              : notesGameId === 'UI_STUDIO'
                                                ? UI_STUDIO_STAGES
                                                : notesGameId === 'ALGO_ARCHITECT'
                                                  ? ALGO_STAGES
                                                  : notesGameId === 'CPP_LAB'
                                                    ? CPP_STAGES
                                                    : notesGameId === 'SEQ_CPP'
                                                      ? SEQ_STAGES
                                                      : notesGameId === 'BRANCH_CPP'
                                                        ? BRANCH_STAGES
                                                        : notesGameId === 'LOOP_CPP'
                                                          ? LOOP_STAGES
                                                          : notesGameId === 'COMPETENCY_BAB1'
                                                            ? COMP_BAB1_STAGES
                                                            : notesGameId === 'DB'
                                                              ? DB_STAGES
                                                              : SD_STAGES
        }
        moduleTitle={
          notesGameId === 'TECH'
            ? 'Catatan Materi Perkembangan Teknologi & Gim'
            : notesGameId === 'IND4'
              ? 'Catatan Materi Industri 4.0 & Isu PLG'
              : notesGameId === 'ETHICS'
                ? 'Catatan Materi Isu Industri PLG & HAKI'
                : notesGameId === 'HAKI'
                  ? 'Catatan Materi HAKI, Lisensi & Technopreneurship'
                  : notesGameId === 'STARTUP'
                    ? 'Catatan Materi Profesi, Personal Branding, & Bisnis PLG'
                    : notesGameId === 'K3LH'
                      ? 'Catatan Materi K3LH Praktik Kerja Aman Komputer'
                      : notesGameId === 'HAZARD'
                        ? 'Catatan Materi Bahaya di Tempat Kerja & Tanda Bahaya K3LH'
                        : notesGameId === 'EMERGENCY'
                          ? 'Catatan Materi Prosedur Keadaan Darurat K3LH'
                          : notesGameId === 'BUDAYA5R'
                            ? 'Catatan Materi Budaya Kerja Industri 5R & K3LH'
                            : notesGameId === 'ERGONOMICS'
                              ? 'Catatan Materi Pencegahan Kecelakaan, Ergonomi, & Ruang Lab'
                              : notesGameId === 'K3LH_COMPETENCY'
                                ? 'Catatan Materi Uji Kompetensi K3LH & Tanggap Darurat Bab 2'
                                : notesGameId === 'BAB3_COMPETENCY'
                                  ? 'Catatan Materi 5W1H Minimarket, GDLC & Uji Kompetensi Bab 3'
                                  : notesGameId === 'BAB4_COMPETENCY'
                                    ? 'Catatan Materi Bab 4: Piranti, Aset Gim, UI & Logika Algoritma'
                                    : notesGameId === 'BAB5_COMPETENCY'
                                      ? 'Catatan Materi Bab 5: Tipe Data, Array, Percabangan, Loop & Stack'
                                      : notesGameId === 'QA_PM'
                                  ? 'Catatan Materi Budaya Mutu & Manajemen Proyek PLG'
                                  : notesGameId === 'STUDIO_MARKET'
                                    ? 'Catatan Materi Proses PLG, GDLC, & Pemasaran Digital'
                                    : notesGameId === 'PROJECT_CMD'
                                      ? 'Catatan Materi Manajemen Proyek PLG & Rekayasa Kebutuhan'
                                      : notesGameId === 'REQ_DET'
                                        ? 'Catatan Materi Rekayasa Kebutuhan (Requirement Engineering)'
                                        : notesGameId === 'CASE_WORKSHOP'
                                          ? 'Catatan Materi Tools Pengembangan (CASE) & Pengantar Sistem Operasi'
                                          : notesGameId === 'OS_GUARDIAN'
                                            ? 'Catatan Materi Ragam Sistem Operasi & Pengelolaan Aset Gim'
                                            : notesGameId === 'ASSET_CURATOR'
                                              ? 'Catatan Materi Pengelolaan Aset Gim & Pipeline Produksi'
                                              : notesGameId === 'UI_STUDIO'
                                                ? 'Catatan Materi Antarmuka Pengguna (UI) & Dasar Algoritma'
                                                : notesGameId === 'ALGO_ARCHITECT'
                                                  ? 'Catatan Materi Dasar Algoritma Pemrograman'
                                                  : notesGameId === 'CPP_LAB'
                                                    ? 'Catatan Materi Tipe Data, Operator & Identifier C++'
                                                    : notesGameId === 'SEQ_CPP'
                                                      ? 'Catatan Materi Struktur Sekuensial C++'
                                                      : notesGameId === 'BRANCH_CPP'
                                                        ? 'Catatan Materi Struktur Kontrol Percabangan C++'
                                                        : notesGameId === 'LOOP_CPP'
                                                          ? 'Catatan Materi Struktur Kontrol Perulangan C++'
                                                          : notesGameId === 'COMPETENCY_BAB1'
                                                            ? 'Catatan Materi Passion, Visi, & Uji Kompetensi Bab 1 PLG'
                                                            : notesGameId === 'DB'
                                                              ? 'Catatan Materi Basis Data'
                                                              : 'Catatan Materi Struktur Data'
        }
        moduleSubtitle={
          notesGameId === 'TECH'
            ? 'Bab 1 · Perkembangan Teknologi pada Bidang PPLG'
            : notesGameId === 'IND4'
              ? 'Bab 1 · Penerapan Industri 4.0 & Isu-Isu Penting PLG'
              : notesGameId === 'ETHICS'
                ? 'Bab 1 · Isu-Isu Penting PLG (Gim, IoT, Cloud, TI, Big Data 5V, & HAKI)'
                : notesGameId === 'HAKI'
                  ? 'Bab 1 · HAKI, 4 Pilar UU KI, 7 Lisensi Software & Technopreneurship'
                  : notesGameId === 'STARTUP'
                    ? 'Bab 1 · Jenis-Jenis Profesi, Kewirausahaan, & Peluang Usaha PLG'
                    : notesGameId === 'K3LH'
                      ? 'Bab 2 · Kesehatan, Keselamatan Kerja, & Lingkungan Hidup (K3LH)'
                      : notesGameId === 'HAZARD'
                        ? 'Bab 2 · Bahaya-Bahaya di Tempat Kerja, Klasifikasi, & Rambu Peringatan'
                        : notesGameId === 'EMERGENCY'
                          ? 'Bab 2 · Prosedur-Prosedur dalam Keadaan Darurat & Kategori 1–3'
                          : notesGameId === 'BUDAYA5R'
                            ? 'Bab 2 · Penerapan Budaya Kerja Industri 5R (5S) & Pencegahan Kecelakaan Kerja'
                            : notesGameId === 'ERGONOMICS'
                              ? 'Bab 2 · Pencegahan Kecelakaan Kerja, Ergonomi Komputer, & Pengaturan Lab'
                              : notesGameId === 'K3LH_COMPETENCY'
                                ? 'Bab 2 · Uji Kompetensi K3LH: Sasaran K3, Sanitasi, SOP/5R, Bahaya Fisik/Ergonomis, Heinrich & Darurat Kategori I'
                                : notesGameId === 'BAB3_COMPETENCY'
                                  ? 'Bab 3 · Analisis 5W1H Minimarket, GDLC Gim Ular Tangga, Pengujian Whitebox/Blackbox & Manajemen Proyek PLG'
                                  : notesGameId === 'BAB4_COMPETENCY'
                                    ? 'Bab 4 · DBMS & DDL, CASE Tools, OS Stand Alone, Aset Gim, UI Additive & Legibility, serta Notasi & Struktur Algoritma'
                                    : notesGameId === 'BAB5_COMPETENCY'
                                      ? 'Bab 5 · Tipe Data C++, Variabel, Array 1D/2D, if-else if & Nested IF, FOR/DO WHILE/T-N-X, serta Stack Push & Pop'
                                      : notesGameId === 'QA_PM'
                                  ? 'Bab 3 · Proses Bisnis, Pengujian Perangkat Lunak (Whitebox/Blackbox), & Proyek PMI'
                                  : notesGameId === 'STUDIO_MARKET'
                                    ? 'Bab 3 · 5 Kerangka Proses RPL, Model SDLC, Siklus GDLC, & Pemasaran 4P/4C'
                                    : notesGameId === 'PROJECT_CMD'
                                      ? 'Bab 3 · Konsep Proyek PMI, Triple Constraint, 5 Fase Siklus Hidup, & Rekayasa Kebutuhan'
                                      : notesGameId === 'REQ_DET'
                                        ? 'Bab 3 · Makna Kebutuhan (Young), Jenis Kebutuhan, & 6 Tahap Permulaan–Validasi'
                                        : notesGameId === 'CASE_WORKSHOP'
                                          ? 'Bab 4 · Piranti & Alat Bantu Pengembangan (13 Jenis CASE Tools) & Sistem Operasi'
                                          : notesGameId === 'OS_GUARDIAN'
                                            ? 'Bab 4 · Kernel/User Mode, Ragam Sistem Operasi (Desktop–Mobile), & Pengelolaan Aset Gim'
                                            : notesGameId === 'ASSET_CURATOR'
                                              ? 'Bab 4 · Aset Reusable, Alat Manual vs Asset Store, 3 Alasan I/O Software Inc., & 4 Fitur Wajib'
                                              : notesGameId === 'UI_STUDIO'
                                                ? 'Bab 4 · 7 Jenis UI, 16 Prinsip Mayhew, Tata Letak Moreno, RGB/CMYK, Tipografi & Algoritma'
                                                : notesGameId === 'ALGO_ARCHITECT'
                                                  ? 'Bab 4 · Fitur Knuth, Pseudocode, Flowchart, Tipe Data, Runtutan, Percabangan, Loop & Sub-Program'
                                                  : notesGameId === 'CPP_LAB'
                                                    ? 'Bab 5 · Tipe Data Dasar (int, float, char, bool), Identifier, Operator Aritmatika/Relasi/Logika & Assignment'
                                                    : notesGameId === 'SEQ_CPP'
                                                      ? 'Bab 5 · Eksekusi Berurutan, Input–Proses–Output (Segitiga & Balok), Konversi Detik, & Sensitivitas Baris'
                                                      : notesGameId === 'BRANCH_CPP'
                                                        ? 'Bab 5 · Percabangan if/if-else, Rantai else if, Nested IF Komisi Salesman, switch-case, & Operator == / && / ||'
                                                        : notesGameId === 'LOOP_CPP'
                                                          ? 'Bab 5 · 4 Bagian Loop, FOR Naik/Turun, WHILE (T, N, X), DO...WHILE, Nested Loop 1234/# & Array vs List/Stack'
                                                          : notesGameId === 'COMPETENCY_BAB1'
                                                            ? 'Bab 1 · Passion, Vision Realistis, Personal Branding, IoT Cloud, Big Data 5V, Industri 4.0, Gim, HAKI, Profesi PLG & Malware'
                                                            : notesGameId === 'DB'
                                                              ? 'Bab 4 · Dasar-Dasar Pengembangan Perangkat Lunak dan Gim'
                                                              : 'Bab 5 · Pemrograman Terstruktur (Array, Linked List, Stack)'
        }
        onClose={() => setNotesOpen(false)}
        onSelectStageTab={(id) => setNotesStageId(id)}
      />
      </div>

      <RewardDocumentModal
        isOpen={rewardModal.isOpen}
        mode={rewardModal.mode}
        gameId={rewardModal.gameId}
        levelId={rewardModal.levelId}
        learnerProfile={learnerProfile}
        onUpdateLearnerProfile={setLearnerProfile}
        missionXp={rewardModal.gameId ? progressByGame[rewardModal.gameId].xp : 0}
        missionCompletedStages={
          rewardModal.gameId ? progressByGame[rewardModal.gameId].completedCount : 0
        }
        missionTotalStages={
          rewardModal.gameId ? progressByGame[rewardModal.gameId].totalStages : 5
        }
        levelMissionsSummary={buildLevelMissionsSummary(rewardModal.levelId)}
        onClose={() => setRewardModal((prev) => ({ ...prev, isOpen: false }))}
      />

      <ReportsModal
        isOpen={reportsOpen}
        learnerProfile={learnerProfile}
        userEmail={currentUser.email ?? currentUser.displayName ?? 'Pengguna'}
        isAdmin={isAdminUser}
        teacherNote={teacherNote}
        progressionSettings={progressionSettings}
        progressByGame={progressByGame}
        onOpenSuratKeterangan={handleOpenSuratKeterangan}
        onOpenLevelCertificate={handleOpenLevelCertificate}
        onClose={() => setReportsOpen(false)}
      />

      {isAdminUser && (
        <AdminResultsModal
          isOpen={adminVaultOpen}
          currentUid={currentUser.uid}
          currentEmail={currentUser.email ?? currentUser.displayName ?? 'Admin'}
          progressionSettings={progressionSettings}
          onProgressionSettingsUpdated={(next) => setProgressionSettings(next)}
          onClose={() => setAdminVaultOpen(false)}
        />
      )}
    </div>
  );
}
