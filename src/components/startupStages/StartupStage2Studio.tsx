import { AlertCircle, ArrowRight, CheckCircle2, Layers, Wrench } from 'lucide-react';
import { useState } from 'react';
import { STARTUP_POS2_PIPELINE, StudioPhase } from '../../data/startupCareerCurriculum';

interface StartupStage2StudioProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const PHASES: StudioPhase[] = ['Perencanaan', 'Implementasi', 'Pengujian'];

export function StartupStage2Studio({
  onCorrect,
  onMistake,
  onCompleteStage,
}: StartupStage2StudioProps) {
  const [taskIdx, setTaskIdx] = useState(0);
  const [pickedRole, setPickedRole] = useState('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeTask = STARTUP_POS2_PIPELINE[taskIdx];

  function verifyAssignment() {
    if (!activeTask || feedback?.isCorrect) return;
    if (!pickedRole) {
      setFeedback({
        isCorrect: false,
        message: 'Pilih profesi teknis PLG yang tepat untuk mengerjakan deliverable di atas.',
      });
      return;
    }

    if (pickedRole === activeTask.correctRole) {
      setFeedback({ isCorrect: true, message: activeTask.explanation });
      setStageScore((s) => s + 20);
      onCorrect(20);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Profesi tersebut bukan penanggung jawab utama tugas ini. Tinjau kembali daftar profesi Perencanaan, Implementasi, dan Pengujian di Catatan Materi.',
      });
    }
  }

  function nextTask() {
    setFeedback(null);
    setPickedRole('');
    if (taskIdx + 1 < STARTUP_POS2_PIPELINE.length) {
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
            Pos 2 · Studio Produksi Perangkat Lunak &amp; Gim
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Penugasan Profesi Siklus Perencanaan, Implementasi, &amp; Pengujian
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Tugas {taskIdx + 1} dari {STARTUP_POS2_PIPELINE.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Phase Track */}
      <div className="grid gap-3 sm:grid-cols-3">
        {PHASES.map((phase, idx) => {
          const phaseTasks = STARTUP_POS2_PIPELINE.filter((t) => t.phase === phase);
          const doneInPhase = phaseTasks.filter((t) => {
            const globalIdx = STARTUP_POS2_PIPELINE.findIndex((item) => item.id === t.id);
            return globalIdx < taskIdx || (globalIdx === taskIdx && Boolean(feedback?.isCorrect));
          }).length;
          const isActive = activeTask?.phase === phase;

          return (
            <div
              key={phase}
              className={`rounded-xl border p-4 text-xs ${
                doneInPhase === phaseTasks.length
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : isActive
                    ? 'border-blue-500 bg-white text-blue-950 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between font-semibold">
                <span>
                  Tahap {idx + 1} · {phase}
                </span>
                <span className="font-mono tabular-nums">
                  {doneInPhase}/{phaseTasks.length}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {activeTask && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Layers className="h-4 w-4" />
              <span>Tahap {activeTask.phase}</span>
            </div>
            <h2 className="font-display mt-1.5 text-lg font-bold text-slate-900">
              {activeTask.taskTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              Target hasil kerja: <span className="font-medium text-slate-900">{activeTask.deliverable}</span>
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">
              Tugaskan profesi teknis PLG yang bertanggung jawab:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {activeTask.candidateRoles.map((role) => {
                const selected = pickedRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    disabled={Boolean(feedback?.isCorrect)}
                    onClick={() => {
                      setFeedback(null);
                      setPickedRole(role);
                    }}
                    className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                      selected
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>
          </div>

          {!feedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyAssignment}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Wrench className="h-4 w-4" />
              Tugaskan ke Lini Produksi
            </button>
          ) : (
            <button
              type="button"
              onClick={nextTask}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {taskIdx + 1 < STARTUP_POS2_PIPELINE.length
                ? 'Tugas Produksi Berikutnya'
                : 'Rilis Produk & Selesaikan Pos 2'}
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
