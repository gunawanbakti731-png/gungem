import { AlertCircle, ArrowRight, CheckCircle2, SearchCheck } from 'lucide-react';
import { useState } from 'react';
import { HAKI_POS4_VIOLATIONS } from '../../data/hakiLicenseCurriculum';

interface HakiStage4PatrolProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function HakiStage4Patrol({
  onCorrect,
  onMistake,
  onCompleteStage,
}: HakiStage4PatrolProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCase = HAKI_POS4_VIOLATIONS[caseIdx];

  function handleSelect(optIdx: number) {
    if (!activeCase || feedback?.isCorrect) return;
    const opt = activeCase.options[optIdx];
    if (!opt) return;

    if (opt.isLegal) {
      setFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextCase() {
    setFeedback(null);
    if (caseIdx + 1 < HAKI_POS4_VIOLATIONS.length) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 4 · Patroli Anti-Plagiasi &amp; Pembajakan
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Penanganan Kasus Pelanggaran Kekayaan Intelektual
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Laporan {caseIdx + 1} dari {HAKI_POS4_VIOLATIONS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-4">
        {HAKI_POS4_VIOLATIONS.map((item, idx) => {
          const done = idx < caseIdx || (idx === caseIdx && Boolean(feedback?.isCorrect));
          const current = idx === caseIdx;
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3 text-xs ${
                done
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-800'
                  : current
                    ? 'border-blue-500 bg-white font-semibold text-blue-800 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p className="truncate">{item.violationType}</p>
              <p className="mt-0.5 font-normal">{done ? 'Tertangani' : current ? 'Patroli Aktif' : 'Menunggu'}</p>
            </div>
          );
        })}
      </div>

      {activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <SearchCheck className="h-4 w-4" />
            <span>Kategori Pelanggaran: {activeCase.violationType}</span>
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
                      onClick={nextCase}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {caseIdx + 1 < HAKI_POS4_VIOLATIONS.length
                        ? 'Laporan Berikutnya'
                        : 'Selesaikan Pos 4'}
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
