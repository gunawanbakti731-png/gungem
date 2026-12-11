import { AlertCircle, ArrowRight, CheckCircle2, Globe, Megaphone } from 'lucide-react';
import { useState } from 'react';
import { POS4_MARKETING_4P_SCENARIOS } from '../../data/studioMarketCurriculum';

interface SmStage4Marketing4pProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function SmStage4Marketing4p({
  onCorrect,
  onMistake,
  onCompleteStage,
}: SmStage4Marketing4pProps) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const scenario = POS4_MARKETING_4P_SCENARIOS[idx];

  function handlePick(optIdx: number) {
    if (!scenario || feedback?.isCorrect) return;
    const opt = scenario.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function handleNext() {
    setFeedback(null);
    if (idx + 1 < POS4_MARKETING_4P_SCENARIOS.length) {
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
            Pos 4 · Arena Riset &amp; Strategi 4P
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Riset Pasar, Bauran 4P + 4C Konsumen, &amp; Teknik Pemasaran PLG
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Misi Pasar {idx + 1} dari {POS4_MARKETING_4P_SCENARIOS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-4 text-xs">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="font-bold text-blue-800">Product ↔ Needs &amp; Wants</p>
          <p className="mt-0.5 text-slate-600">Solusi bermutu sesuai kebutuhan nyata konsumen</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="font-bold text-amber-800">Price ↔ Cost to Customer</p>
          <p className="mt-0.5 text-slate-600">Harga kompetitif sesuai kualitas &amp; nilai produk</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="font-bold text-blue-800">Place ↔ Convenience</p>
          <p className="mt-0.5 text-slate-600">Akses mudah lewat landing page, web, &amp; toko aplikasi</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="font-bold text-emerald-800">Promotion ↔ Communication</p>
          <p className="mt-0.5 text-slate-600">Pameran luring, medsos, branding, insentif, &amp; diskon</p>
        </div>
      </div>

      {scenario && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              {idx === 2 ? <Globe className="h-4 w-4" /> : <Megaphone className="h-4 w-4" />}
              {scenario.pillarFocus}
            </span>
            <span>Jangkauan Pasar Studio</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
            <p className="text-sm leading-relaxed text-slate-700">{scenario.marketBrief}</p>
            <p className="pt-1 text-base font-semibold text-slate-900">{scenario.question}</p>
          </div>

          <div className="space-y-3">
            {scenario.options.map((opt, optIdx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handlePick(optIdx)}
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
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {idx + 1 < POS4_MARKETING_4P_SCENARIOS.length
                        ? 'Strategi Berikutnya'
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
