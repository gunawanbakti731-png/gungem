import { AlertCircle, ArrowRight, CheckCircle2, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { EMERGENCY_ASPECT_TASKS } from '../../data/emergencyResponseCurriculum';

interface EmergencyStage1ReadinessProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function EmergencyStage1Readiness({
  onCorrect,
  onMistake,
  onCompleteStage,
}: EmergencyStage1ReadinessProps) {
  const [taskIdx, setTaskIdx] = useState(0);
  const [picked, setPicked] = useState('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeTask = EMERGENCY_ASPECT_TASKS[taskIdx];

  function verifyAspect() {
    if (!activeTask || feedback?.isCorrect) return;
    if (!picked) {
      setFeedback({
        isCorrect: false,
        message: 'Pilih langkah penyusunan prosedur darurat yang tepat sebelum mengesahkan.',
      });
      return;
    }

    if (picked === activeTask.correctAction) {
      setFeedback({ isCorrect: true, message: activeTask.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Langkah tersebut tidak memenuhi standar kesiapsiagaan darurat K3LH. Pilih tindakan yang menjamin kesiapan sistem dan personel.',
      });
    }
  }

  function nextTask() {
    setFeedback(null);
    setPicked('');
    if (taskIdx + 1 < EMERGENCY_ASPECT_TASKS.length) {
      setTaskIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 1 · Markas Kesiapsiagaan K3LH
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Rencana Kesiapan 5 Aspek Prosedur Keadaan Darurat
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Aspek {taskIdx + 1} dari {EMERGENCY_ASPECT_TASKS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* 5-Aspect Board */}
      <div className="grid gap-2 sm:grid-cols-5">
        {EMERGENCY_ASPECT_TASKS.map((item, idx) => {
          const cleared = idx < taskIdx || (idx === taskIdx && Boolean(feedback?.isCorrect));
          const current = idx === taskIdx;
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3 text-xs ${
                cleared
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                  : current
                    ? 'border-blue-500 bg-white font-semibold text-blue-900 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p>{item.aspectTitle}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? 'Siap Terpenuhi' : current ? 'Sedang Disusun' : 'Menunggu'}
              </p>
            </div>
          );
        })}
      </div>

      {activeTask && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <ClipboardCheck className="h-4 w-4" />
              <span>{activeTask.aspectTitle}</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeTask.prompt}
            </p>
          </div>

          <div className="space-y-2.5">
            {activeTask.candidateActions.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => {
                  setFeedback(null);
                  setPicked(opt);
                }}
                className={`w-full rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                  picked === opt
                    ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {!feedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyAspect}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ShieldCheck className="h-4 w-4" />
              Sahkan Aspek Prosedur
            </button>
          ) : (
            <button
              type="button"
              onClick={nextTask}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {taskIdx + 1 < EMERGENCY_ASPECT_TASKS.length
                ? 'Lanjut ke Aspek Berikutnya'
                : 'Selesaikan Pos 1'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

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
        </div>
      )}
    </div>
  );
}
