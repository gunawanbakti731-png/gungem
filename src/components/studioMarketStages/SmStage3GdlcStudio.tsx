import { AlertCircle, ArrowRight, CheckCircle2, Gamepad2, RotateCcw, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { GDLC_PHASE_ORDER, POS3_GDLC_GATE_CASES } from '../../data/studioMarketCurriculum';

interface SmStage3GdlcStudioProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const SHUFFLED_GDLC = ['Testing', 'Initiation', 'Release', 'Pre-production', 'Beta', 'Production'];

export function SmStage3GdlcStudio({
  onCorrect,
  onMistake,
  onCompleteStage,
}: SmStage3GdlcStudioProps) {
  const [subStep, setSubStep] = useState<'CYCLE' | 'GATES'>('CYCLE');
  const [sequence, setSequence] = useState<string[]>([]);
  const [cycleFeedback, setCycleFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [caseIdx, setCaseIdx] = useState(0);
  const [caseFeedback, setCaseFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function togglePhase(phase: string) {
    if (cycleFeedback?.isCorrect) return;
    setCycleFeedback(null);
    setSequence((prev) =>
      prev.includes(phase) ? prev.filter((item) => item !== phase) : [...prev, phase]
    );
  }

  function verifyCycle() {
    if (cycleFeedback?.isCorrect) return;
    if (sequence.length !== GDLC_PHASE_ORDER.length) {
      setCycleFeedback({
        isCorrect: false,
        message: 'Pilih keenam fase GDLC (Initiation hingga Release) hingga lengkap terlebih dahulu.',
      });
      return;
    }

    const isExact = GDLC_PHASE_ORDER.every((phase, idx) => sequence[idx] === phase);
    if (isExact) {
      setCycleFeedback({
        isCorrect: true,
        message:
          'Siklus GDLC tepat! Pengembangan gim bergerak dari Initiation, Pre-production, Production, Testing, Beta, hingga Release.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setCycleFeedback({
        isCorrect: false,
        message:
          'Urutan siklus GDLC belum benar. Mulai dari brainstorming (Initiation), konsep & purwa rupa awal (Pre-production), aset & kode (Production), uji internal (Testing), uji pihak ketiga (Beta), lalu Release.',
      });
    }
  }

  const activeCase = POS3_GDLC_GATE_CASES[caseIdx];

  function handleCasePick(optIdx: number) {
    if (!activeCase || caseFeedback?.isCorrect) return;
    const opt = activeCase.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setCaseFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setCaseFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextCase() {
    setCaseFeedback(null);
    if (caseIdx + 1 < POS3_GDLC_GATE_CASES.length) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 3 · Studio GDLC (Inisiasi hingga Rilis)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'CYCLE'
              ? 'Bagian 1: Rangkai 6 Fase Game Development Life Cycle (GDLC)'
              : 'Bagian 2: Kendali Build, Tambal Bug, & Pengujian Beta'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'CYCLE' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'CYCLE' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Gamepad2 className="h-4 w-4 text-blue-600" />
            <span>Susun 6 fase pengembangan gim secara berurutan dari tahap inisiasi sampai peluncuran:</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SHUFFLED_GDLC.map((phase) => {
              const orderPos = sequence.indexOf(phase);
              const selected = orderPos !== -1;
              return (
                <button
                  key={phase}
                  type="button"
                  disabled={Boolean(cycleFeedback?.isCorrect)}
                  onClick={() => togglePhase(phase)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xs font-semibold text-blue-700 tabular-nums">
                    {selected ? `Fase #${orderPos + 1}` : 'Klik pilih'}
                  </span>
                  <span className="mt-1 text-sm font-bold">{phase}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-600">Urutan Siklus GDLC Terpilih:</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900">
              {sequence.length === 0 ? (
                <span className="font-normal text-slate-500">
                  Belum ada fase dipilih. Mulai dari fase brainstorming ide dan platform.
                </span>
              ) : (
                sequence.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="rounded-lg border border-blue-200 bg-white px-3 py-1">
                      {idx + 1}. {item}
                    </span>
                    {idx < sequence.length - 1 && <ArrowRight className="h-4 w-4 text-blue-600" />}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!cycleFeedback?.isCorrect ? (
              <>
                <button
                  type="button"
                  onClick={verifyCycle}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Verifikasi Siklus GDLC
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCycleFeedback(null);
                    setSequence([]);
                  }}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Urutan
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setSubStep('GATES')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Lanjut ke Gerbang Produksi &amp; Uji Gim
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {cycleFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                cycleFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {cycleFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{cycleFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'GATES' && activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Gerbang {caseIdx + 1} dari {POS3_GDLC_GATE_CASES.length}
            </span>
            <span>{activeCase.phaseFocus}</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
            <p className="text-xs font-semibold text-slate-500">Kondisi Build Studio:</p>
            <p className="text-sm leading-relaxed text-slate-700">{activeCase.buildCondition}</p>
            <p className="pt-1 text-base font-semibold text-slate-900">{activeCase.question}</p>
          </div>

          <div className="space-y-3">
            {activeCase.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(caseFeedback?.isCorrect)}
                onClick={() => handleCasePick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {caseFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                caseFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {caseFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{caseFeedback.message}</p>
                  {caseFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextCase}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {caseIdx + 1 < POS3_GDLC_GATE_CASES.length
                        ? 'Gerbang Berikutnya'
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
