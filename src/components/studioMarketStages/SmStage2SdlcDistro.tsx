import { AlertCircle, ArrowRight, CheckCircle2, CloudUpload, Cpu } from 'lucide-react';
import { useState } from 'react';
import { POS2_SDLC_DISTRO_SCENARIOS } from '../../data/studioMarketCurriculum';

interface SmStage2SdlcDistroProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function SmStage2SdlcDistro({
  onCorrect,
  onMistake,
  onCompleteStage,
}: SmStage2SdlcDistroProps) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const scenario = POS2_SDLC_DISTRO_SCENARIOS[idx];

  function handlePick(choice: string) {
    if (!scenario || feedback?.isCorrect) return;
    if (choice === scenario.correctChoice) {
      setFeedback({ isCorrect: true, message: scenario.explanation });
      setStageScore((s) => s + 45);
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message: `Pilihan "${choice}" kurang sesuai untuk kebutuhan skenario ini. Cermati sifat stabilitas kebutuhan, pemodelan desain vs analisis, atau saluran distribusi yang diminta.`,
      });
    }
  }

  function handleNext() {
    setFeedback(null);
    if (idx + 1 < POS2_SDLC_DISTRO_SCENARIOS.length) {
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
            Pos 2 · Laboratorium SDLC &amp; Distribusi
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Tentukan Model SDLC, Pemodelan, &amp; Jalur Distribusi Produk
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Skenario {idx + 1} dari {POS2_SDLC_DISTRO_SCENARIOS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="font-semibold text-blue-700">Waterfall vs Inkremental vs Reuse</p>
          <p className="mt-1 text-slate-600">
            Sekuensial linier, purwa rupa bertahap (cikal bakal Agile), atau integrasi komponen ulang.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="font-semibold text-amber-700">Pemodelan Analisis &amp; Desain</p>
          <p className="mt-1 text-slate-600">
            Analisis (skenario, kelas, perilaku, data, aliran) → Desain (data/kelas, arsitektur, antarmuka, komponen).
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="font-semibold text-emerald-700">Jalur Distribusi (Deployment)</p>
          <p className="mt-1 text-slate-600">
            Distro biner/installer, komputasi awan, serta toko aplikasi resmi.
          </p>
        </div>
      </div>

      {scenario && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              {scenario.category === 'Jalur Distribusi' ? (
                <CloudUpload className="h-4 w-4" />
              ) : (
                <Cpu className="h-4 w-4" />
              )}
              {scenario.category}
            </span>
            <span>Konsultasi Klien Studio</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {scenario.clientBrief}
            </p>
          </div>

          <div className="space-y-3">
            {scenario.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handlePick(opt)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt}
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
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {idx + 1 < POS2_SDLC_DISTRO_SCENARIOS.length
                        ? 'Skenario Berikutnya'
                        : 'Selesaikan Pos 2'}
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
