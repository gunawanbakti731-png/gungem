import { AlertCircle, ArrowRight, CheckCircle2, KeyRound, MonitorCheck, Power, RotateCcw, Zap } from 'lucide-react';
import { useState } from 'react';
import { BootSequenceStep, K3LH_BOOT_STEPS } from '../../data/k3lhLabCurriculum';

interface K3lhStage2BootingProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const SHUFFLED_BOOT_CARDS: BootSequenceStep[] = [
  K3LH_BOOT_STEPS[2],
  K3LH_BOOT_STEPS[0],
  K3LH_BOOT_STEPS[3],
  K3LH_BOOT_STEPS[1],
];

export function K3lhStage2Booting({
  onCorrect,
  onMistake,
  onCompleteStage,
}: K3lhStage2BootingProps) {
  const [completedStepCount, setCompletedStepCount] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const isBootDone = completedStepCount === K3LH_BOOT_STEPS.length;

  function handleStepClick(step: BootSequenceStep) {
    if (isBootDone) return;
    const expectedStepNumber = completedStepCount + 1;

    if (step.stepNumber === expectedStepNumber) {
      setCompletedStepCount((c) => c + 1);
      setStageScore((s) => s + 35);
      onCorrect(35);
      setFeedback({
        isCorrect: true,
        message: `Langkah ${step.stepNumber} berhasil: ${step.detail}`,
      });
    } else if (step.stepNumber <= completedStepCount) {
      setFeedback({
        isCorrect: true,
        message: `Langkah "${step.label}" sudah dijalankan. Lanjutkan ke langkah berikutnya!`,
      });
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message: `Urutan prosedur keliru! Anda menekan "${step.label}", padahal seharusnya menjalankan Langkah ${expectedStepNumber} (${K3LH_BOOT_STEPS[expectedStepNumber - 1]?.label}) terlebih dahulu.`,
      });
    }
  }

  function resetSimulation() {
    setCompletedStepCount(0);
    setFeedback(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Ruang Kendali Daya (Misi Menyalakan Komputer)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Simulasi Urutan Baku Menghidupkan (Booting) Komputer
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Langkah {completedStepCount} dari {K3LH_BOOT_STEPS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Live Hardware & OS Booting Status Console */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-4">
        <div
          className={`rounded-xl border p-3.5 text-xs ${
            completedStepCount >= 1
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <div className="flex items-center gap-1.5 font-semibold">
            <Zap className="h-4 w-4" />
            <span>1. Stabilizer</span>
          </div>
          <p className="mt-1 font-mono font-bold">
            {completedStepCount >= 1 ? 'STABILIZER: ON' : 'STABILIZER: OFF'}
          </p>
        </div>

        <div
          className={`rounded-xl border p-3.5 text-xs ${
            completedStepCount >= 2
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <div className="flex items-center gap-1.5 font-semibold">
            <Power className="h-4 w-4" />
            <span>2. CPU &amp; Booting OS</span>
          </div>
          <p className="mt-1 font-mono font-bold">
            {completedStepCount >= 2 ? 'OS TERMUAT' : 'CPU MATI'}
          </p>
        </div>

        <div
          className={`rounded-xl border p-3.5 text-xs ${
            completedStepCount >= 3
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <div className="flex items-center gap-1.5 font-semibold">
            <KeyRound className="h-4 w-4" />
            <span>3. Autentikasi Akun</span>
          </div>
          <p className="mt-1 font-mono font-bold">
            {completedStepCount >= 3 ? 'LOGIN BERHASIL' : 'MENUNGGU LOGIN'}
          </p>
        </div>

        <div
          className={`rounded-xl border p-3.5 text-xs ${
            completedStepCount >= 4
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <div className="flex items-center gap-1.5 font-semibold">
            <MonitorCheck className="h-4 w-4" />
            <span>4. Desktop &amp; Pointer</span>
          </div>
          <p className="mt-1 font-mono font-bold">
            {completedStepCount >= 4 ? 'SIAP DIGUNAKAN' : 'BELUM SIAP'}
          </p>
        </div>
      </div>

      {/* Action Panel */}
      <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-slate-900">
            Klik tombol tindakan di bawah secara berurutan dari Langkah 1 hingga Langkah 4:
          </p>
          {!isBootDone && completedStepCount > 0 && (
            <button
              type="button"
              onClick={resetSimulation}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulang Urutan
            </button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {SHUFFLED_BOOT_CARDS.map((step) => {
            const done = step.stepNumber <= completedStepCount;
            return (
              <button
                key={step.id}
                type="button"
                disabled={done || isBootDone}
                onClick={() => handleStepClick(step)}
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
                      Langkah #{step.stepNumber}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-600">{step.detail}</p>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
              feedback.isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            {feedback.isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        {isBootDone && (
          <button
            type="button"
            onClick={() => onCompleteStage(mistakes, stageScore)}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            Desktop Siap · Selesaikan Pos 2
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
