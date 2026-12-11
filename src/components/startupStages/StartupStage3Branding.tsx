import { AlertCircle, ArrowRight, Award, CheckCircle2, Sparkles, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { STARTUP_POS3_BRANDING } from '../../data/startupCareerCurriculum';

interface StartupStage3BrandingProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function StartupStage3Branding({
  onCorrect,
  onMistake,
  onCompleteStage,
}: StartupStage3BrandingProps) {
  const [idx, setIdx] = useState(0);
  const [kesan, setKesan] = useState(25);
  const [reputasi, setReputasi] = useState(25);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const active = STARTUP_POS3_BRANDING[idx];
  const brandValue = Math.round((kesan + reputasi) / 2);

  function chooseOption(optIdx: number) {
    if (!active || feedback?.isCorrect) return;
    const opt = active.options[optIdx];
    if (!opt) return;

    setKesan((k) => Math.max(0, Math.min(100, k + opt.kesanDelta)));
    setReputasi((r) => Math.max(0, Math.min(100, r + opt.reputasiDelta)));

    if (opt.isCorrect) {
      setFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextScenario() {
    setFeedback(null);
    if (idx + 1 < STARTUP_POS3_BRANDING.length) {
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
            Pos 3 · Panggung Citra &amp; Portofolio
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Membangun Brand Value dari Kesan, Reputasi, &amp; Janji Keahlian
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Skenario {idx + 1} dari {STARTUP_POS3_BRANDING.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Live Brand Value Dashboard */}
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="h-4 w-4 text-blue-600" />
              Kesan (Ucapan &amp; Sikap)
            </span>
            <span className="font-mono tabular-nums text-blue-700">{kesan}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${kesan}%` }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-amber-500" />
              Reputasi (Skill &amp; Pengalaman)
            </span>
            <span className="font-mono tabular-nums text-amber-700">{reputasi}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-amber-500 transition-all duration-300"
              style={{ width: `${reputasi}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5">
          <div className="text-xs">
            <p className="font-semibold text-slate-900">Brand Value Total</p>
            <p className="text-slate-600">Kesan + Reputasi</p>
          </div>
          <span className="font-mono text-xl font-bold tabular-nums text-emerald-700">
            {brandValue}%
          </span>
        </div>
      </div>

      {active && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Sparkles className="h-4 w-4" />
              <span>Fokus Pilar: {active.category}</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {active.prompt}
            </p>
          </div>

          <div className="space-y-3">
            {active.options.map((opt, oIdx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => chooseOption(oIdx)}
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
                      onClick={nextScenario}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {idx + 1 < STARTUP_POS3_BRANDING.length
                        ? 'Skenario Branding Berikutnya'
                        : 'Selesaikan Pos 3'}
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
