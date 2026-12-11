import { ArrowRight, Award, CheckCircle2, Lock, Play } from 'lucide-react';
import { ASSETS, STAGES } from '../data/curriculum';
import { StageId, StageMeta } from '../types/game';

interface AdventureMapProps {
  stages?: StageMeta[];
  stageUnitLabel?: string;
  bannerImage?: string;
  mapKicker?: string;
  mapTitle?: string;
  mapDescription?: string;
  targetTitle?: string;
  completedStages: StageId[];
  xp: number;
  onSelectStage: (stageId: StageId) => void;
  onViewVictory: () => void;
}

export function AdventureMap({
  stages = STAGES,
  stageUnitLabel = 'Pos',
  bannerImage = ASSETS.vaultGate,
  mapKicker = 'Peta Petualangan Kota Pustaka',
  mapTitle = 'Jalur Pemulihan Arsip Basis Data',
  mapDescription = 'Selesaikan seluruh 5 pos pemeriksaan secara berurutan untuk memulihkan sistem arsip digital Kota Pustaka dan menyandang gelar Kepala Arsiparis.',
  targetTitle = 'Gerbang Relasi & Dewan Kepala Arsiparis',
  completedStages,
  xp,
  onSelectStage,
  onViewVictory,
}: AdventureMapProps) {
  const highestCompleted = completedStages.length > 0 ? Math.max(...completedStages) : 0;
  const nextStageId = Math.min(stages.length, highestCompleted + 1) as StageId;
  const allCompleted = completedStages.length === stages.length;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <div className="grid items-stretch gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-blue-700">{mapKicker}</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl text-balance">
              {mapTitle}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">{mapDescription}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 tabular-nums">
              <span>Progres Misi Keseluruhan</span>
              <span>
                {completedStages.length} dari {stages.length} {stageUnitLabel} Selesai
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${(completedStages.length / stages.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {allCompleted ? (
              <button
                type="button"
                onClick={onViewVictory}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                <Award className="h-4 w-4" />
                Lihat Sertifikat Kelulusan
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectStage(nextStageId)}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Play className="h-4 w-4" />
                Masuk ke {stageUnitLabel} {nextStageId}
              </button>
            )}
            <span className="text-xs text-slate-500 tabular-nums">Total perolehan: {xp} XP</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-48 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 lg:h-full lg:min-h-[210px]">
            <img
              src={bannerImage}
              alt={targetTitle}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 to-transparent p-4 text-white">
              <p className="text-xs font-medium text-amber-300">Target Akhir</p>
              <p className="text-sm font-semibold">{targetTitle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Checkpoints Route Grid */}
      <section aria-label={`Daftar ${stageUnitLabel}`} className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            {stageUnitLabel === 'Sektor'
              ? 'Daftar Sektor Pemulihan Kota Siber'
              : 'Pos Pemeriksaan Petualangan'}
          </h2>
          <p className="text-xs text-slate-500">
            Klik {stageUnitLabel.toLowerCase()} yang sudah terbuka untuk mulai atau mengulang
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage) => {
            const isCompleted = completedStages.includes(stage.id);
            const isUnlocked = stage.id === 1 || completedStages.includes((stage.id - 1) as StageId) || isCompleted;
            const isCurrent = !isCompleted && isUnlocked;

            return (
              <div
                key={stage.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                  isCurrent
                    ? 'border-blue-500 bg-white ring-2 ring-blue-100'
                    : isCompleted
                      ? 'border-slate-200 bg-white'
                      : 'border-slate-200 bg-slate-100/75 opacity-80'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-blue-700">
                      {stage.code} · {stage.location}
                    </span>
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        Selesai
                      </span>
                    ) : isUnlocked ? (
                      <span className="font-semibold text-amber-600">Terbuka</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Lock className="h-3.5 w-3.5" />
                        Terkunci
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {stage.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="text-xs text-slate-500 tabular-nums">
                    Hadiah: +{stage.xpReward} XP · {stage.badgeTitle}
                  </div>
                  <button
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => onSelectStage(stage.id)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                      isCurrent
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : isCompleted
                          ? 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                          : 'cursor-not-allowed bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isCompleted ? 'Ulangi' : isUnlocked ? `Mulai ${stageUnitLabel}` : 'Terkunci'}
                    {isUnlocked && <ArrowRight className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            );
          })}

          {/* Badge Showcase Card */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-600">Koleksi Lencana Misi</span>
                <span className="tabular-nums text-slate-500">
                  {completedStages.length}/{stages.length} Diraih
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Pencapaian Misi
              </h3>
              <ul className="mt-4 space-y-2">
                {stages.map((stage) => {
                  const earned = completedStages.includes(stage.id);
                  return (
                    <li
                      key={stage.id}
                      className={`flex items-center justify-between text-xs ${
                        earned ? 'font-medium text-slate-900' : 'text-slate-400'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Award
                          className={`h-4 w-4 shrink-0 ${
                            earned ? 'text-amber-500' : 'text-slate-300'
                          }`}
                        />
                        {stage.badgeTitle}
                      </span>
                      <span>{earned ? 'Diraih' : 'Belum'}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
              Selesaikan seluruh {stageUnitLabel.toLowerCase()} untuk meraih gelar akhir petualangan.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
