import { AlertCircle, ArrowRight, CheckCircle2, Rocket, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { HAKI_POS5_BOSS } from '../../data/hakiLicenseCurriculum';

interface HakiStage5BossProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function HakiStage5Boss({
  onCorrect,
  onMistake,
  onCompleteStage,
}: HakiStage5BossProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCase = HAKI_POS5_BOSS[caseIdx];

  function handleSelect(optIdx: number) {
    if (!activeCase || feedback?.isCorrect) return;
    const opt = activeCase.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function handleNext() {
    setFeedback(null);
    if (caseIdx + 1 < HAKI_POS5_BOSS.length) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-amber-600">
            Pos 5 (Boss Stage) · Menara Technopreneur
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Inovasi Technopreneurship Beretika HAKI &amp; Lisensi Legal
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Tahap {caseIdx + 1} dari {HAKI_POS5_BOSS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Rocket className="h-4 w-4 text-amber-500" />
              {activeCase.challengeTitle}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Validasi Legal Shield
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeCase.scenario}
            </p>
          </div>

          <div className="space-y-3">
            {activeCase.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handleSelect(idx)}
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
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {caseIdx + 1 < HAKI_POS5_BOSS.length
                        ? 'Tantangan Technopreneur Berikutnya'
                        : 'Selesaikan Benteng Hak Cipta & Lisensi'}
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
