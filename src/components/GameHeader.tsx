import { Archive, Award, BookOpen, Compass, Cpu, Gauge, GitBranch, GitFork, HardHat, LayoutGrid, LayoutTemplate, ListOrdered, MapPin, Repeat, RotateCcw, Search, Shield, Store, Terminal, Triangle, Trophy, Volume2, VolumeX, Wrench } from 'lucide-react';
import { AlgoStabilityMeters } from '../data/algoArchitectCurriculum';
import { AssetPipelineMeters } from '../data/assetCuratorCurriculum';
import { Bab3ProcessMeters } from '../data/bab3CompetencyCurriculum';
import { Bab4MasteryMeters } from '../data/bab4CompetencyCurriculum';
import { Bab5MasteryMeters } from '../data/bab5CompetencyCurriculum';
import { BranchLogicMeters } from '../data/branchCppCurriculum';
import { CaseProductivityMeters } from '../data/caseToolkitCurriculum';
import { CompetencyBab1Meters } from '../data/competencyBab1Curriculum';
import { CppCompilerMeters } from '../data/cppLabCurriculum';
import { K3lhReadinessMeters } from '../data/k3lhCompetencyCurriculum';
import { LoopStabilityMeters } from '../data/loopCppCurriculum';
import { OsSystemMeters } from '../data/osEcosystemCurriculum';
import { TripleBalance } from '../data/projectCommanderCurriculum';
import { ReqClarityMeters } from '../data/requirementsDetectiveCurriculum';
import { SeqIntegrityMeters } from '../data/seqCppCurriculum';
import { UiUsabilityMeters } from '../data/uiStudioCurriculum';
import { StageId } from '../types/game';

interface GameHeaderProps {
  brandTitle?: string;
  shield: number;
  maxShield: number;
  shieldLabel?: string;
  efficiency?: number;
  tripleBalance?: TripleBalance;
  reqMeters?: ReqClarityMeters;
  caseMeters?: CaseProductivityMeters;
  osMeters?: OsSystemMeters;
  assetMeters?: AssetPipelineMeters;
  uiMeters?: UiUsabilityMeters;
  algoMeters?: AlgoStabilityMeters;
  cppMeters?: CppCompilerMeters;
  seqMeters?: SeqIntegrityMeters;
  branchMeters?: BranchLogicMeters;
  loopMeters?: LoopStabilityMeters;
  compBab1Meters?: CompetencyBab1Meters;
  k3lhCompMeters?: K3lhReadinessMeters;
  bab3CompMeters?: Bab3ProcessMeters;
  bab4CompMeters?: Bab4MasteryMeters;
  bab5CompMeters?: Bab5MasteryMeters;
  xp: number;
  completedCount: number;
  totalStages?: number;
  stageUnitLabel?: string;
  activeStageId: StageId | null;
  soundEnabled: boolean;
  notesButtonLabel?: string;
  onToggleSound: () => void;
  onOpenNotes: () => void;
  onGoToMap: () => void;
  onBackToMenu: () => void;
  onRestart: () => void;
}

export function GameHeader({
  brandTitle = 'Kota Pustaka',
  shield,
  maxShield,
  shieldLabel = 'Perisai',
  efficiency,
  tripleBalance,
  reqMeters,
  caseMeters,
  osMeters,
  assetMeters,
  uiMeters,
  algoMeters,
  cppMeters,
  seqMeters,
  branchMeters,
  loopMeters,
  compBab1Meters,
  k3lhCompMeters,
  bab3CompMeters,
  bab4CompMeters,
  bab5CompMeters,
  xp,
  completedCount,
  totalStages = 5,
  stageUnitLabel = 'Pos',
  activeStageId,
  soundEnabled,
  notesButtonLabel = 'Catatan Materi',
  onToggleSound,
  onOpenNotes,
  onGoToMap,
  onBackToMenu,
  onRestart,
}: GameHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onGoToMap}
            className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-700"
          >
            {brandTitle}
          </button>
          <span className="hidden text-slate-300 sm:inline" aria-hidden="true">|</span>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-700 tabular-nums">
            {typeof efficiency === 'number' ? (
              <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0" title="Efisiensi Sistem Kota Siber">
                <Gauge className={`h-4 w-4 ${efficiency < 50 ? 'text-red-600' : 'text-blue-600'}`} />
                <span>Efisiensi Sistem: {efficiency}%</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0" title={shieldLabel}>
                <Shield className={`h-4 w-4 ${shield <= 1 ? 'text-red-600' : 'text-blue-600'}`} />
                <span>
                  {shieldLabel}: {shield}/{maxShield}
                </span>
              </div>
            )}
            <span className="text-slate-300" aria-hidden="true">·</span>
            <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0" title="Total Pengalaman">
              <Trophy className="h-4 w-4 text-amber-500" />
              <span>{xp} XP</span>
            </div>
            <span className="hidden text-slate-300 sm:inline" aria-hidden="true">·</span>
            <span className="hidden whitespace-nowrap shrink-0 text-slate-600 sm:inline">
              Progres: {completedCount}/{totalStages} {stageUnitLabel}
            </span>
            {tripleBalance && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Keseimbangan Ruang Lingkup, Waktu, dan Biaya"
                >
                  <Triangle className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    S:{tripleBalance.scope}% · T:{tripleBalance.time}% · C:{tripleBalance.cost}%
                  </span>
                </span>
              </>
            )}
            {reqMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Kejelasan Kebutuhan dan Keselarasan Klien-Sistem"
                >
                  <Search className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Clarity:{reqMeters.clarity}% · Align:{reqMeters.alignment}%
                  </span>
                </span>
              </>
            )}
            {caseMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Produktivitas Bengkel & Kualitas Pengendalian CASE"
                >
                  <Wrench className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Prod:{caseMeters.productivity}% · Qual:{caseMeters.quality}%
                  </span>
                </span>
              </>
            )}
            {osMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Stabilitas Kernel & Keamanan Ekosistem OS"
                >
                  <Cpu className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Stab:{osMeters.stability}% · Sec:{osMeters.security}%
                  </span>
                </span>
              </>
            )}
            {assetMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Asset Accuracy & Pipeline Speed Gudang Aset Gim"
                >
                  <Archive className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Acc:{assetMeters.accuracy}% · Spd:{assetMeters.speed}%
                  </span>
                </span>
              </>
            )}
            {uiMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="UX & Usability Score Studio Arsitektur UI"
                >
                  <LayoutTemplate className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    UX:{uiMeters.uxScore}% · Usb:{uiMeters.usabilityScore}%
                  </span>
                </span>
              </>
            )}
            {algoMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Logic & Execution Stability Arsitek Logika & Algoritma"
                >
                  <GitBranch className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Logic:{algoMeters.logicAccuracy}% · Stab:{algoMeters.executionStability}%
                  </span>
                </span>
              </>
            )}
            {cppMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Compiler Stability & Logic HP Lab Kompilator C++"
                >
                  <Terminal className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Stab:{cppMeters.compilerStability}% · HP:{cppMeters.logicHp}%
                  </span>
                </span>
              </>
            )}
            {seqMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Sequence Integrity & Execution HP Jalur Sekuensial C++"
                >
                  <ListOrdered className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Integ:{seqMeters.sequenceIntegrity}% · HP:{seqMeters.executionHp}%
                  </span>
                </span>
              </>
            )}
            {branchMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Branch Accuracy & Decision HP Persimpangan Logika C++"
                >
                  <GitFork className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Acc:{branchMeters.branchAccuracy}% · HP:{branchMeters.decisionHp}%
                  </span>
                </span>
              </>
            )}
            {loopMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Loop Stability & Termination HP Mesin Iterasi C++"
                >
                  <Repeat className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Stab:{loopMeters.loopStability}% · HP:{loopMeters.terminationHp}%
                  </span>
                </span>
              </>
            )}
            {compBab1Meters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Competency Meter & Accuracy HP Arena Uji Kompetensi PLG"
                >
                  <Compass className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Comp:{compBab1Meters.competencyMeter}% · HP:{compBab1Meters.accuracyHp}%
                  </span>
                </span>
              </>
            )}
            {k3lhCompMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Safety Readiness & Emergency Readiness Komando K3LH"
                >
                  <HardHat className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Safe:{k3lhCompMeters.safetyReadiness}% · Emrg:{k3lhCompMeters.emergencyReadiness}%
                  </span>
                </span>
              </>
            )}
            {bab3CompMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Process Alignment & QA Readiness Komando Proses Bisnis PLG Bab 3"
                >
                  <Store className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Proc:{bab3CompMeters.processAlignment}% · QA:{bab3CompMeters.qaReadiness}%
                  </span>
                </span>
              </>
            )}
            {bab4CompMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Bab 4 Mastery & Accuracy HP Komando Piranti & Logika PLG Bab 4"
                >
                  <Award className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Bab4:{bab4CompMeters.bab4Mastery}% · HP:{bab4CompMeters.accuracyHp}%
                  </span>
                </span>
              </>
            )}
            {bab5CompMeters && (
              <>
                <span className="hidden text-slate-300 lg:inline" aria-hidden="true">·</span>
                <span
                  className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-blue-700 lg:inline-flex"
                  title="Bab 5 Mastery & Compiler HP Komando Struktur Program C++ Bab 5"
                >
                  <Terminal className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Bab5:{bab5CompMeters.bab5Mastery}% · HP:{bab5CompMeters.compilerHp}%
                  </span>
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            title="Kembali ke menu pemilihan game"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-slate-600" />
            Menu Game
          </button>
          {activeStageId !== null && (
            <button
              type="button"
              onClick={onGoToMap}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <MapPin className="h-3.5 w-3.5 text-blue-600" />
              Peta {stageUnitLabel}
            </button>
          )}
          <button
            type="button"
            onClick={onOpenNotes}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {notesButtonLabel}
          </button>
          <button
            type="button"
            onClick={onToggleSound}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
              soundEnabled
                ? 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
            aria-label={soundEnabled ? 'Nonaktifkan audio dan efek suara' : 'Aktifkan audio dan efek suara'}
            title={soundEnabled ? 'Audio & Instrumen Aktif (klik untuk nonaktifkan)' : 'Audio Nonaktif (klik untuk aktifkan)'}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Audio Aktif' : 'Audio Mati'}</span>
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            title="Mulai ulang petualangan"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Main Lagi</span>
          </button>
        </div>
      </div>
    </header>
  );
}
