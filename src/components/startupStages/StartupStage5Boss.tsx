import { AlertCircle, ArrowRight, CheckCircle2, Presentation } from 'lucide-react';
import { useState } from 'react';
import { STARTUP_POS5_BOSS } from '../../data/startupCareerCurriculum';

interface StartupStage5BossProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function StartupStage5Boss({
  onCorrect,
  onMistake,
  onCompleteStage,
}: StartupStage5BossProps) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const active = STARTUP_POS5_BOSS[idx];

  function handlePitchAnswer(optIdx: number) {
    if (!active || feedback?.isCorrect) return;
    const opt = active.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 45);
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextPanel() {
    setFeedback(null);
    if (idx + 1 < STARTUP_POS5_BOSS.length) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Pos 5 · Demo Day &amp; Uji Kompetensi (Boss Stage)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Pitching Investor &amp; Uji Lintas Profesi PLG serta Kewirausahaan
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Panel {idx + 1} dari {STARTUP_POS5_BOSS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Investor Panel Progress */}
      <div className="grid gap-2.5 sm:grid-cols-5">
        {STARTUP_POS5_BOSS.map((item, i) => {
          const cleared = i < idx || (i === idx && Boolean(feedback?.isCorrect));
          const current = i === idx;
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3 text-xs ${
                cleared
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-800'
                  : current
                    ? 'border-blue-500 bg-white font-semibold text-blue-800 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p>{item.stageTag}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? 'Investor Yakin' : current ? 'Sedang Pitching' : 'Menunggu Giliran'}
              </p>
            </div>
          );
        })}
      </div>

      {active && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Presentation className="h-4 w-4" />
              <span>{active.stageTag}</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {active.investorPrompt}
            </p>
          </div>

          <div className="space-y-3">
            {active.options.map((opt, optIdx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handlePitchAnswer(optIdx)}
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
                      onClick={nextPanel}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {idx + 1 < STARTUP_POS5_BOSS.length
                        ? 'Panel Investor Berikutnya'
                        : 'Tuntaskan Demo Day & Klaim Gelar'}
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
