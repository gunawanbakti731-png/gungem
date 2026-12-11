import { AlertCircle, ArrowRight, CheckCircle2, ClipboardCheck, PowerOff, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import {
  K3LH_POS4_EVAL_CASES,
  K3LH_SHUTDOWN_STEPS,
  ShutdownSequenceStep,
} from '../../data/k3lhLabCurriculum';

interface K3lhStage4ShutdownEvalProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const SHUFFLED_SHUTDOWN_CARDS: ShutdownSequenceStep[] = [
  K3LH_SHUTDOWN_STEPS[2],
  K3LH_SHUTDOWN_STEPS[0],
  K3LH_SHUTDOWN_STEPS[4],
  K3LH_SHUTDOWN_STEPS[1],
  K3LH_SHUTDOWN_STEPS[3],
];

export function K3lhStage4ShutdownEval({
  onCorrect,
  onMistake,
  onCompleteStage,
}: K3lhStage4ShutdownEvalProps) {
  const [subStep, setSubStep] = useState<'SHUTDOWN' | 'EVAL'>('SHUTDOWN');
  const [completedShutCount, setCompletedShutCount] = useState(0);
  const [shutFeedback, setShutFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [evalIdx, setEvalIdx] = useState(0);
  const [evalFeedback, setEvalFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const isShutdownDone = completedShutCount === K3LH_SHUTDOWN_STEPS.length;
  const activeEval = K3LH_POS4_EVAL_CASES[evalIdx];

  function handleShutdownStep(step: ShutdownSequenceStep) {
    if (isShutdownDone) return;
    const expectedNumber = completedShutCount + 1;

    if (step.stepNumber === expectedNumber) {
      setCompletedShutCount((c) => c + 1);
      setStageScore((s) => s + 25);
      onCorrect(25);
      setShutFeedback({
        isCorrect: true,
        message: `Langkah ${step.stepNumber} tepat: ${step.detail}`,
      });
    } else if (step.stepNumber <= completedShutCount) {
      setShutFeedback({
        isCorrect: true,
        message: `Langkah "${step.label}" sudah selesai dijalankan.`,
      });
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setShutFeedback({
        isCorrect: false,
        message: `Urutan Shut Down keliru! Seharusnya jalankan Langkah ${expectedNumber} (${K3LH_SHUTDOWN_STEPS[expectedNumber - 1]?.label}) terlebih dahulu.`,
      });
    }
  }

  function handleEvalAnswer(optIdx: number) {
    if (!activeEval || evalFeedback?.isCorrect) return;
    const opt = activeEval.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setEvalFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setEvalFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextEval() {
    setEvalFeedback(null);
    if (evalIdx + 1 < K3LH_POS4_EVAL_CASES.length) {
      setEvalIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 4 · Prosedur Penutupan Lab (Misi Shut Down &amp; Evaluasi Akhir)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'SHUTDOWN'
              ? 'Bagian 1: Urutan Baku Mematikan (Shut Down) Komputer'
              : 'Bagian 2: Evaluasi Studi Kasus K3LH Praktik Komputer'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'SHUTDOWN' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'SHUTDOWN' && (
        <div className="space-y-5">
          {/* 5-step visual progress bar */}
          <div className="grid gap-2.5 sm:grid-cols-5">
            {K3LH_SHUTDOWN_STEPS.map((step) => {
              const done = step.stepNumber <= completedShutCount;
              return (
                <div
                  key={step.id}
                  className={`rounded-xl border p-3 text-xs ${
                    done
                      ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                      : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  <p className="font-mono font-bold">Langkah #{step.stepNumber}</p>
                  <p className="mt-0.5 font-normal">{done ? step.label : 'Menunggu prosedur'}</p>
                </div>
              );
            })}
          </div>

          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <PowerOff className="h-4 w-4 text-blue-600" />
                <span>Susun dan tekan langkah Shut Down secara berurutan (1 sampai 5):</span>
              </div>
              {!isShutdownDone && completedShutCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCompletedShutCount(0);
                    setShutFeedback(null);
                  }}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Ulang Urutan
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SHUFFLED_SHUTDOWN_CARDS.map((step) => {
                const done = step.stepNumber <= completedShutCount;
                return (
                  <button
                    key={step.id}
                    type="button"
                    disabled={done || isShutdownDone}
                    onClick={() => handleShutdownStep(step)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      done
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{step.label}</span>
                      {done && (
                        <span className="font-mono text-xs font-bold text-emerald-700">
                          #{step.stepNumber}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{step.detail}</p>
                  </button>
                );
              })}
            </div>

            {shutFeedback && (
              <div
                className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                  shutFeedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {shutFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <span>{shutFeedback.message}</span>
              </div>
            )}

            {isShutdownDone && (
              <button
                type="button"
                onClick={() => setSubStep('EVAL')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Lanjut ke Evaluasi Kasus K3LH
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {subStep === 'EVAL' && activeEval && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <ClipboardCheck className="h-4 w-4" />
              <span>
                Studi Kasus {evalIdx + 1} dari {K3LH_POS4_EVAL_CASES.length}
              </span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeEval.prompt}
            </p>
          </div>

          <div className="space-y-3">
            {activeEval.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(evalFeedback?.isCorrect)}
                onClick={() => handleEvalAnswer(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {evalFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                evalFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {evalFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{evalFeedback.message}</p>
                  {evalFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextEval}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {evalIdx + 1 < K3LH_POS4_EVAL_CASES.length
                        ? 'Studi Kasus Berikutnya'
                        : 'Tuntaskan Misi K3LH Lab'}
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
