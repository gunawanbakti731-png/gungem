import { AlertCircle, ArrowRight, CheckCircle2, Search, ShieldAlert, UserX, Wrench } from 'lucide-react';
import { useState } from 'react';
import { HAZARD_PATROL_SPOTS, HAZARD_UNSAFE_ITEMS } from '../../data/hazardDetectiveCurriculum';

interface HazardStage1PatrolProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function HazardStage1Patrol({
  onCorrect,
  onMistake,
  onCompleteStage,
}: HazardStage1PatrolProps) {
  const [subStep, setSubStep] = useState<'PATROL' | 'SORT_UNSAFE'>('PATROL');
  const [spotIdx, setSpotIdx] = useState(0);
  const [pickedAction, setPickedAction] = useState('');
  const [spotFeedback, setSpotFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [unsafeIdx, setUnsafeIdx] = useState(0);
  const [unsafeFeedback, setUnsafeFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeSpot = HAZARD_PATROL_SPOTS[spotIdx];
  const activeUnsafe = HAZARD_UNSAFE_ITEMS[unsafeIdx];

  function verifySpotAction() {
    if (!activeSpot || spotFeedback?.isCorrect) return;
    if (!pickedAction) {
      setSpotFeedback({
        isCorrect: false,
        message: 'Pilih tindakan pengamanan yang tepat untuk temuan risiko pada area ini.',
      });
      return;
    }

    if (pickedAction === activeSpot.correctAction) {
      setSpotFeedback({ isCorrect: true, message: activeSpot.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSpotFeedback({
        isCorrect: false,
        message:
          'Langkah tersebut berisiko memicu kecelakaan kerja. Pilih prosedur pengamanan area yang melindungi keselamatan pengguna.',
      });
    }
  }

  function nextSpot() {
    setSpotFeedback(null);
    setPickedAction('');
    if (spotIdx + 1 < HAZARD_PATROL_SPOTS.length) {
      setSpotIdx((i) => i + 1);
    } else {
      setSubStep('SORT_UNSAFE');
    }
  }

  function classifyUnsafe(choice: 'TINDAKAN' | 'LINGKUNGAN') {
    if (!activeUnsafe || unsafeFeedback?.isCorrect) return;
    if (choice === activeUnsafe.correctCategory) {
      setUnsafeFeedback({ isCorrect: true, message: activeUnsafe.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setUnsafeFeedback({
        isCorrect: false,
        message:
          choice === 'TINDAKAN'
            ? 'Bukan Tindakan Tidak Aman. Perhatikan bahwa masalah ini muncul dari kondisi fisik ruang, mesin, atau lingkungan kerja.'
            : 'Bukan Kondisi Lingkungan. Perhatikan bahwa sumber masalah ini berasal dari perilaku/tindakan pekerja sendiri atau orang lain.',
      });
    }
  }

  function nextUnsafe() {
    setUnsafeFeedback(null);
    if (unsafeIdx + 1 < HAZARD_UNSAFE_ITEMS.length) {
      setUnsafeIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 1 · Patroli Area &amp; Deteksi Risiko
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'PATROL'
              ? 'Bagian 1: Deteksi Bahaya di Situasi Normal & Sibuk'
              : 'Bagian 2: Pilah Tindakan Tidak Aman vs Lingkungan Tidak Aman'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'PATROL' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Area Patrol Strip */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {HAZARD_PATROL_SPOTS.map((spot, idx) => {
          const cleared =
            subStep === 'SORT_UNSAFE' || idx < spotIdx || (idx === spotIdx && Boolean(spotFeedback?.isCorrect));
          const current = subStep === 'PATROL' && idx === spotIdx;
          return (
            <div
              key={spot.id}
              className={`rounded-xl border p-3 text-xs ${
                cleared
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                  : current
                    ? 'border-blue-500 bg-white font-semibold text-blue-900 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p>{spot.areaLabel}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? 'Area Aman Terverifikasi' : current ? `Situasi ${spot.situationContext}` : 'Menunggu Patroli'}
              </p>
            </div>
          );
        })}
      </div>

      {subStep === 'PATROL' && activeSpot && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
              <Search className="h-4 w-4" />
              <span>
                Temuan {spotIdx + 1} dari {HAZARD_PATROL_SPOTS.length}
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-amber-700">Situasi Kerja: {activeSpot.situationContext}</span>
            </div>
            <h2 className="font-display mt-1.5 text-lg font-bold text-slate-900">
              {activeSpot.hazardTitle}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{activeSpot.clue}</p>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">
              Pilih langkah penanganan Detektif Risiko yang tepat:
            </p>
            <div className="space-y-2.5">
              {activeSpot.candidateActions.map((action) => (
                <button
                  key={action}
                  type="button"
                  disabled={Boolean(spotFeedback?.isCorrect)}
                  onClick={() => {
                    setSpotFeedback(null);
                    setPickedAction(action);
                  }}
                  className={`w-full rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                    pickedAction === action
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          {!spotFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifySpotAction}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ShieldAlert className="h-4 w-4" />
              Amankan Area Sekarang
            </button>
          ) : (
            <button
              type="button"
              onClick={nextSpot}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {spotIdx + 1 < HAZARD_PATROL_SPOTS.length
                ? 'Lanjut Patroli Titik Berikutnya'
                : 'Lanjut Pilah Sumber Bahaya'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {spotFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                spotFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {spotFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{spotFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'SORT_UNSAFE' && activeUnsafe && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-blue-700 tabular-nums">
              Laporan Kejadian {unsafeIdx + 1} dari {HAZARD_UNSAFE_ITEMS.length}
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeUnsafe.scenario}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(unsafeFeedback?.isCorrect)}
              onClick={() => classifyUnsafe('TINDAKAN')}
              className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-left transition-colors hover:bg-amber-100/70 disabled:opacity-70"
            >
              <UserX className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Tindakan Tidak Aman</p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Perilaku pekerja: terburu-buru, tanpa APD, melanggar aturan, atau bercanda saat kerja
                </p>
              </div>
            </button>
            <button
              type="button"
              disabled={Boolean(unsafeFeedback?.isCorrect)}
              onClick={() => classifyUnsafe('LINGKUNGAN')}
              className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-left transition-colors hover:bg-blue-100/60 disabled:opacity-70"
            >
              <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Kondisi / Lingkungan Tidak Aman</p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Mesin/alat rusak tanpa pengaman, bising, becek/licin, ventilasi/suhu buruk, kotor
                </p>
              </div>
            </button>
          </div>

          {unsafeFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                unsafeFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {unsafeFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{unsafeFeedback.message}</p>
                  {unsafeFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextUnsafe}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {unsafeIdx + 1 < HAZARD_UNSAFE_ITEMS.length
                        ? 'Laporan Berikutnya'
                        : 'Selesaikan Pos 1'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
