import { ArrowRight, Award, CheckCircle2, FileBadge2, LayoutGrid, MapPin, RotateCcw, ShieldAlert, Trophy } from 'lucide-react';
import { ASSETS, STAGES } from '../data/curriculum';
import { LevelId, StageId, StageMeta } from '../types/game';

interface VictoryScreenProps {
  stages?: StageMeta[];
  kicker?: string;
  title?: string;
  description?: string;
  xp: number;
  completedStages: StageId[];
  shield: number;
  maxShield: number;
  shieldLabel?: string;
  efficiency?: number;
  stageUnitLabel?: string;
  levelNumber?: LevelId;
  levelTitle?: string;
  isLevelCompleted?: boolean;
  onOpenSuratKeterangan?: () => void;
  onOpenLevelCertificate?: () => void;
  nextGameOrderNumber?: number;
  nextGameTitle?: string;
  onGoToNextMission?: () => void;
  onBackToMap: () => void;
  onBackToMenu: () => void;
  onRestart: () => void;
}

export function VictoryScreen({
  stages = STAGES,
  kicker = 'Misi Kota Pustaka Tuntas',
  title = 'Selamat, Kepala Arsiparis Agung!',
  description = 'Seluruh arsip digital Kota Pustaka kini tersimpan permanen, bebas redundansi, terlindungi hak akses, dan mematuhi aturan integritas relasi.',
  xp,
  completedStages,
  shield,
  maxShield,
  shieldLabel = 'Perisai',
  efficiency,
  stageUnitLabel = 'Pos',
  levelNumber,
  levelTitle,
  isLevelCompleted = false,
  onOpenSuratKeterangan,
  onOpenLevelCertificate,
  nextGameOrderNumber,
  nextGameTitle,
  onGoToNextMission,
  onBackToMap,
  onBackToMenu,
  onRestart,
}: VictoryScreenProps) {
  const isMissionCompleted = completedStages.length >= stages.length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid items-stretch md:grid-cols-12">
          <div className="bg-blue-700 p-8 text-white md:col-span-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
              <Trophy className="h-8 w-8" />
            </div>
            <p className="mt-5 text-xs font-semibold text-amber-300">{kicker}</p>
            <h1 className="font-display mt-2 text-2xl font-bold sm:text-3xl">{title}</h1>
            <p className="mt-3 text-sm leading-relaxed text-blue-100">{description}</p>

            <div className="mt-6 flex items-center gap-3 rounded-lg bg-blue-800/70 p-3">
              <img
                src={ASSETS.avatar}
                alt="Arsiparis Elara"
                referrerPolicy="no-referrer"
                className="h-12 w-12 rounded-lg object-cover"
              />
              <div className="text-xs">
                <p className="font-semibold text-white">Total Perolehan: {xp} XP</p>
                <p className="text-blue-200 tabular-nums">
                  {typeof efficiency === 'number'
                    ? `Efisiensi Sistem Akhir: ${efficiency}%`
                    : `${shieldLabel} Tersisa: ${shield}/${maxShield}`}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between p-8 md:col-span-7">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Lencana Pencapaian yang Diraih ({completedStages.length}/{stages.length})
              </h2>
              <ul className="mt-4 space-y-2.5">
                {stages.map((stage) => {
                  const earned = completedStages.includes(stage.id);
                  return (
                    <li
                      key={stage.id}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <Award
                          className={`h-4 w-4 shrink-0 ${
                            earned ? 'text-amber-500' : 'text-slate-300'
                          }`}
                        />
                        <div>
                          <p className="font-semibold text-slate-900">{stage.badgeTitle}</p>
                          <p className="text-xs text-slate-500">{stage.badgeSubtitle}</p>
                        </div>
                      </div>
                      {earned && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                    </li>
                  );
                })}
              </ul>

              {isMissionCompleted && (onOpenSuratKeterangan || onOpenLevelCertificate) && (
                <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <p className="text-xs font-bold text-amber-900">
                    Penghargaan Resmi Penyelesaian Misi
                    {levelTitle ? ` · ${levelTitle}` : ''}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {isLevelCompleted
                      ? `Seluruh misi pada Level ${levelNumber ?? ''} telah tuntas! Anda berhak mencetak atau mengunduh Surat Keterangan Misi dan Sertifikat Kelulusan Akhir Level.`
                      : 'Misi ini telah tuntas! Buka Surat Keterangan Penyelesaian Misi Anda atau lanjutkan misi lainnya pada level ini untuk membuka Sertifikat Akhir Level.'}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {onOpenSuratKeterangan && (
                      <button
                        type="button"
                        onClick={onOpenSuratKeterangan}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        <FileBadge2 className="h-3.5 w-3.5" />
                        Lihat Surat Keterangan Misi
                      </button>
                    )}
                    {isLevelCompleted && onOpenLevelCertificate && (
                      <button
                        type="button"
                        onClick={onOpenLevelCertificate}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                      >
                        <Award className="h-3.5 w-3.5" />
                        Lihat Sertifikat Level {levelNumber}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              {isMissionCompleted && onGoToNextMission && nextGameTitle && (
                <button
                  type="button"
                  onClick={onGoToNextMission}
                  title={nextGameTitle}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Lanjut Misi {nextGameOrderNumber}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <RotateCcw className="h-4 w-4" />
                Main Lagi
              </button>
              <button
                type="button"
                onClick={onBackToMap}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <MapPin className="h-4 w-4" />
                Peta {stageUnitLabel}
              </button>
              <button
                type="button"
                onClick={onBackToMenu}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <LayoutGrid className="h-4 w-4" />
                Menu Game
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GameOverScreenProps {
  xp: number;
  activeStageId: StageId;
  shieldLabel?: string;
  efficiency?: number;
  stageUnitLabel?: string;
  onRetryStage: () => void;
  onBackToMenu: () => void;
  onRestart: () => void;
}

export function GameOverScreen({
  xp,
  activeStageId,
  shieldLabel = 'Perisai Integritas',
  efficiency,
  stageUnitLabel = 'Pos',
  onRetryStage,
  onBackToMenu,
  onRestart,
}: GameOverScreenProps) {
  const isEfficiencyMode = typeof efficiency === 'number';

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-red-100 text-red-600">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h1 className="font-display mt-5 text-2xl font-bold text-slate-900">
          {isEfficiencyMode ? 'Efisiensi Sistem Kritis (0%)' : `${shieldLabel} Habis`}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Terjadi beberapa kesalahan saat memverifikasi tantangan di {stageUnitLabel}{' '}
          {activeStageId}. Jangan khawatir—tinjau kembali Catatan Materi lalu pulihkan{' '}
          {isEfficiencyMode ? 'Efisiensi Sistem' : shieldLabel} Anda!
        </p>
        <p className="mt-4 text-xs font-medium text-slate-500 tabular-nums">
          XP Terkumpul Saat Ini: {xp} XP
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRetryStage}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            {isEfficiencyMode
              ? `Pulihkan Efisiensi & Ulangi Sektor ${activeStageId}`
              : `Pulihkan ${shieldLabel} & Ulangi Pos ${activeStageId}`}
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <RotateCcw className="h-4 w-4" />
            Main Lagi
          </button>
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <LayoutGrid className="h-4 w-4" />
            Menu Game
          </button>
        </div>
      </div>
    </div>
  );
}
