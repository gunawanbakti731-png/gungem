import { AlertCircle, ArrowRight, CheckCircle2, Rocket } from 'lucide-react';
import { useState } from 'react';
import { POS5_LAUNCH_BOSS_CASES } from '../../data/studioMarketCurriculum';

interface SmStage5LaunchBossProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function SmStage5LaunchBoss({
  onCorrect,
  onMistake,
  onCompleteStage,
}: SmStage5LaunchBossProps) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const bossCase = POS5_LAUNCH_BOSS_CASES[idx];

  function handlePick(optIdx: number) {
    if (!bossCase || feedback?.isCorrect) return;
    const opt = bossCase.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 55);
      onCorrect(55);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function handleNext() {
    setFeedback(null);
    if (idx + 1 < POS5_LAUNCH_BOSS_CASES.length) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  const readinessPercent = Math.round(
    ((idx + (feedback?.isCorrect ? 1 : 0)) / POS5_LAUNCH_BOSS_CASES.length) * 100
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 5 · Sidang Peluncuran Produk PLG (Boss Stage)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Evaluasi Terpadu Proses RPL, Build GDLC, &amp; Pemasaran Pasar Digital
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Sidang {idx + 1} dari {POS5_LAUNCH_BOSS_CASES.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700 tabular-nums">
          <span>Kesiapan Quality, Timeline &amp; Market Reach</span>
          <span>{readinessPercent}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${readinessPercent}%` }}
          />
        </div>
      </div>

      {bossCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Rocket className="h-4 w-4" />
              {bossCase.stageContext}
            </span>
            <span>Dewan Peluncuran Produk PLG</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
            <p className="text-sm leading-relaxed text-slate-700">{bossCase.scenario}</p>
            <p className="pt-1 text-base font-semibold text-slate-900">{bossCase.question}</p>
          </div>

          <div className="space-y-3">
            {bossCase.options.map((opt, optIdx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handlePick(optIdx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {feedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                feedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {feedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{feedback.message}</p>
                  {feedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {idx + 1 < POS5_LAUNCH_BOSS_CASES.length
                        ? 'Kasus Sidang Berikutnya'
                        : 'Selesaikan Misi & Rilis Produk'}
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
