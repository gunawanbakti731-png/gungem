import { AlertCircle, ArrowRight, CheckCircle2, FolderKanban, Tag } from 'lucide-react';
import { useState } from 'react';
import { RAPI_PLACEMENT_TASKS } from '../../data/culture5rCurriculum';

interface FiveRStage2RapiProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function FiveRStage2Rapi({
  onCorrect,
  onMistake,
  onCompleteStage,
}: FiveRStage2RapiProps) {
  const [taskIdx, setTaskIdx] = useState(0);
  const [picked, setPicked] = useState('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeTask = RAPI_PLACEMENT_TASKS[taskIdx];

  function verifyPlacement() {
    if (!activeTask || feedback?.isCorrect) return;
    if (!picked) {
      setFeedback({
        isCorrect: false,
        message: 'Pilih penempatan & pelabelan alat yang sesuai dengan frekuensi serta fitur penyimpanan.',
      });
      return;
    }

    if (picked === activeTask.correctPlacement) {
      setFeedback({ isCorrect: true, message: activeTask.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Penempatan belum sesuai prinsip Rapi (Seiton). Perhatikan frekuensi pemakaian, penyimpanan terbuka/tertutup, serta kewajiban memberi label dan mengembalikan alat.',
      });
    }
  }

  function nextTask() {
    setFeedback(null);
    setPicked('');
    if (taskIdx + 1 < RAPI_PLACEMENT_TASKS.length) {
      setTaskIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 2 · Zona Rapi (Seiton)</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Penataan Rak Alat, Pelabelan, &amp; Pengembalian Presisi
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Alat {taskIdx + 1} dari {RAPI_PLACEMENT_TASKS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Placement Rack Progress */}
      <div className="grid gap-2 sm:grid-cols-3">
        {RAPI_PLACEMENT_TASKS.map((item, idx) => {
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
              <p className="truncate">{item.toolName}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? 'Tertata & Berlabel' : current ? 'Sedang Ditata' : 'Menunggu'}
              </p>
            </div>
          );
        })}
      </div>

      {activeTask && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <FolderKanban className="h-4 w-4" />
              <span>Spesifikasi Penempatan Alat</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-slate-900">{activeTask.toolName}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs font-medium text-slate-500">Frekuensi Pemakaian</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">{activeTask.frequency}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-xs font-medium text-slate-500">Fitur Penyimpanan Sesuai</p>
                <p className="mt-0.5 text-sm font-bold text-blue-800">{activeTask.featureType}</p>
              </div>
            </div>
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
              onClick={verifyPlacement}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Tag className="h-4 w-4" />
              Tempatkan &amp; Pasang Label
            </button>
          ) : (
            <button
              type="button"
              onClick={nextTask}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {taskIdx + 1 < RAPI_PLACEMENT_TASKS.length
                ? 'Lanjut ke Alat Berikutnya'
                : 'Selesaikan Pos 2'}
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
