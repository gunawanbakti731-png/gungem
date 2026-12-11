import { AlertCircle, ArrowRight, CheckCircle2, ClipboardList, Users } from 'lucide-react';
import { useState } from 'react';
import { STRATEGY_SCENARIOS } from '../../data/qaProjectCurriculum';

interface QaStage2StrategyTeamProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function QaStage2StrategyTeam({
  onCorrect,
  onMistake,
  onCompleteStage,
}: QaStage2StrategyTeamProps) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeScenario = STRATEGY_SCENARIOS[idx];

  function verifyStrategy() {
    if (!activeScenario || feedback?.isCorrect) return;
    if (!picked) {
      setFeedback({
        isCorrect: false,
        message: 'Pilih strategi dan kebijakan tim pengujian terlebih dahulu.',
      });
      return;
    }

    if (picked === activeScenario.correctChoice) {
      setFeedback({ isCorrect: true, message: activeScenario.explanation });
      setStageScore((s) => s + 45);
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Strategi belum tepat. Pengujian harus formal/terjadwal dengan persetujuan pengembang-pelanggan, dijalankan tim independen, dan memilih pendekatan bertahap Top-Down atau Bottom-Up.',
      });
    }
  }

  function nextScenario() {
    setFeedback(null);
    setPicked('');
    if (idx + 1 < STRATEGY_SCENARIOS.length) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Laboratorium Strategi &amp; Tim Independen
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Jadwal Pengujian Formal, Tim Independen, &amp; Top-Down / Bottom-Up
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Keputusan {idx + 1} dari {STRATEGY_SCENARIOS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {STRATEGY_SCENARIOS.map((item, sIdx) => {
          const cleared = sIdx < idx || (sIdx === idx && Boolean(feedback?.isCorrect));
          const current = sIdx === idx;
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
              <p>{item.focusArea}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? 'Disetujui' : current ? 'Sedang Dirancang' : 'Menunggu'}
              </p>
            </div>
          );
        })}
      </div>

      {activeScenario && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Users className="h-4 w-4" />
              <span>{activeScenario.focusArea}</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeScenario.scenario}
            </p>
          </div>

          <div className="space-y-2.5">
            {activeScenario.options.map((opt) => (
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
              onClick={verifyStrategy}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ClipboardList className="h-4 w-4" />
              Tetapkan Strategi Pengujian
            </button>
          ) : (
            <button
              type="button"
              onClick={nextScenario}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {idx + 1 < STRATEGY_SCENARIOS.length
                ? 'Lanjut ke Strategi Berikutnya'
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
