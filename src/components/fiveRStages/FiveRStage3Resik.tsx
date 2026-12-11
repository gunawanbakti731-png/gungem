import { AlertCircle, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { RESIK_CLEAN_TASKS } from '../../data/culture5rCurriculum';

interface FiveRStage3ResikProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function FiveRStage3Resik({
  onCorrect,
  onMistake,
  onCompleteStage,
}: FiveRStage3ResikProps) {
  const [taskIdx, setTaskIdx] = useState(0);
  const [picked, setPicked] = useState('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeTask = RESIK_CLEAN_TASKS[taskIdx];

  function verifyCleaning() {
    if (!activeTask || feedback?.isCorrect) return;
    if (!picked) {
      setFeedback({
        isCorrect: false,
        message: 'Pilih tindakan pembersihan dan kebiasaan Resik (Seiso) yang tepat terlebih dahulu.',
      });
      return;
    }

    if (picked === activeTask.correctAction) {
      setFeedback({ isCorrect: true, message: activeTask.explanation });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Tindakan tersebut belum sesuai prinsip Resik (Seiso). Ingat: bebas debu/kotoran/bau, gunakan alat bersih yang aman, dan jadikan kebiasaan seluruh personel.',
      });
    }
  }

  function nextTask() {
    setFeedback(null);
    setPicked('');
    if (taskIdx + 1 < RESIK_CLEAN_TASKS.length) {
      setTaskIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 3 · Zona Resik (Seiso)</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Inspeksi Kebersihan Lab, Mesin, &amp; Kebiasaan Personel
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Inspeksi {taskIdx + 1} dari {RESIK_CLEAN_TASKS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Zone Strip */}
      <div className="grid gap-2 sm:grid-cols-2">
        {RESIK_CLEAN_TASKS.map((item, idx) => {
          const cleared = idx < taskIdx || (idx === taskIdx && Boolean(feedback?.isCorrect));
          const current = idx === taskIdx;
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3.5 text-xs ${
                cleared
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                  : current
                    ? 'border-blue-500 bg-white font-semibold text-blue-900 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p>{item.areaZone}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? 'Bebas Debu, Kotoran & Bau' : current ? 'Sedang Diinspeksi' : 'Menunggu'}
              </p>
            </div>
          );
        })}
      </div>

      {activeTask && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Sparkles className="h-4 w-4" />
              <span>{activeTask.areaZone}</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              Temuan Lapangan: {activeTask.issueFound}
            </p>
          </div>

          <div className="space-y-2.5">
            {activeTask.options.map((opt) => (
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
              onClick={verifyCleaning}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Sparkles className="h-4 w-4" />
              Terapkan Standar Resik
            </button>
          ) : (
            <button
              type="button"
              onClick={nextTask}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {taskIdx + 1 < RESIK_CLEAN_TASKS.length
                ? 'Lanjut ke Zona Berikutnya'
                : 'Selesaikan Pos 3'}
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
