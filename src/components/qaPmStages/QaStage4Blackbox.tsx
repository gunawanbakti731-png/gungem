import { AlertCircle, ArrowRight, Box, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { BLACKBOX_CASES } from '../../data/qaProjectCurriculum';

interface QaStage4BlackboxProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function QaStage4Blackbox({
  onCorrect,
  onMistake,
  onCompleteStage,
}: QaStage4BlackboxProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCase = BLACKBOX_CASES[caseIdx];

  function handlePick(optIdx: number) {
    if (!activeCase || feedback?.isCorrect) return;
    const opt = activeCase.options[optIdx];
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

  function nextCase() {
    setFeedback(null);
    if (caseIdx + 1 < BLACKBOX_CASES.length) {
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
            Pos 4 · Kotak Hitam Fungsional (Blackbox Testing)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Uji Input Benar/Salah &amp; Deteksi 5 Kategori Cacat Fungsional
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Pengujian {caseIdx + 1} dari {BLACKBOX_CASES.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Box className="h-4 w-4" />
              <span>{activeCase.categoryTarget}</span>
            </div>
            <h2 className="text-base font-bold text-slate-900">{activeCase.endpointFeature}</h2>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-blue-200 bg-white p-3">
                <p className="font-semibold text-blue-800">Masukan Uji (Input)</p>
                <p className="mt-1 font-mono text-slate-700">{activeCase.sampleInput}</p>
              </div>
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
                <p className="font-semibold text-amber-900">Keluaran Teramati (Output)</p>
                <p className="mt-1 text-amber-950">{activeCase.observedOutput}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {activeCase.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handlePick(idx)}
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
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {caseIdx + 1 < BLACKBOX_CASES.length
                        ? 'Lanjut ke Uji Fungsional Berikutnya'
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
