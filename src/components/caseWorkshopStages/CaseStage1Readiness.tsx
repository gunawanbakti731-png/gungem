import { ArrowRight, CheckCircle2, ClipboardList, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CASE_PREP_STEPS,
  CASE_TRADEOFF_SCENARIOS,
  CaseProductivityMeters,
} from '../../data/caseToolkitCurriculum';
import { CaseProductivityMeter } from './CaseProductivityMeter';

interface CaseStage1ReadinessProps {
  meters: CaseProductivityMeters;
  onUpdateMeters: (delta: CaseProductivityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function CaseStage1Readiness({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CaseStage1ReadinessProps) {
  const [phase, setPhase] = useState<'PREP' | 'TRADEOFF'>('PREP');
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [prepFeedback, setPrepFeedback] = useState<{
    isSuccess: boolean;
    message: string;
  } | null>(null);

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const expectedNextOrder = selectedOrderIds.length + 1;
  const prepDone = selectedOrderIds.length === CASE_PREP_STEPS.length;

  const handleSelectPrepStep = (stepId: string, orderNumber: number) => {
    if (selectedOrderIds.includes(stepId)) return;

    if (orderNumber === expectedNextOrder) {
      const next = [...selectedOrderIds, stepId];
      setSelectedOrderIds(next);
      onCorrect(25);
      onUpdateMeters({ productivity: 4, quality: 4 });
      setPrepFeedback({
        isSuccess: true,
        message:
          next.length === CASE_PREP_STEPS.length
            ? 'Lengkap! Ke-4 langkah persiapan sebelum memilih CASE Tools tersusun tepat.'
            : `Langkah ke-${orderNumber} tepat! Pilih langkah ke-${orderNumber + 1}.`,
      });
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      onUpdateMeters({ productivity: -4, quality: -4 });
      setPrepFeedback({
        isSuccess: false,
        message: `Belum tepat. Saat ini Anda perlu memilih Langkah ke-${expectedNextOrder} terlebih dahulu.`,
      });
    }
  };

  const handleResetPrep = () => {
    setSelectedOrderIds([]);
    setPrepFeedback(null);
  };

  const currentScenario = CASE_TRADEOFF_SCENARIOS[scenarioIdx];
  const chosenOption =
    selectedOptIdx !== null ? currentScenario.options[selectedOptIdx] : null;

  const handlePickScenario = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = currentScenario.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextScenario = () => {
    if (scenarioIdx + 1 < CASE_TRADEOFF_SCENARIOS.length) {
      setScenarioIdx((i) => i + 1);
      setSelectedOptIdx(null);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <CaseProductivityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              Pos 01 · Ruang Kesiapan &amp; Strategi CASE
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {phase === 'PREP'
                ? 'Bagian A: Urutkan 4 Langkah Sebelum Memakai CASE Tools'
                : 'Bagian B: Seimbangkan Keuntungan vs Potensi Kerugian CASE'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {phase === 'PREP'
              ? `Urutan: ${selectedOrderIds.length}/${CASE_PREP_STEPS.length}`
              : `Kasus ${scenarioIdx + 1}/${CASE_TRADEOFF_SCENARIOS.length}`}
          </span>
        </div>

        {phase === 'PREP' ? (
          <div className="mt-5 space-y-5">
            <p className="text-sm leading-relaxed text-slate-700">
              Klik kartu langkah persiapan di bawah ini secara berurutan dari{' '}
              <span className="font-semibold text-slate-900">Langkah 1 hingga Langkah 4</span>{' '}
              sebelum bengkel memutuskan membeli CASE Tools.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {CASE_PREP_STEPS.map((step) => {
                const chosenPos = selectedOrderIds.indexOf(step.id);
                const isPicked = chosenPos !== -1;

                return (
                  <button
                    key={step.id}
                    type="button"
                    disabled={isPicked}
                    onClick={() => handleSelectPrepStep(step.id, step.orderNumber)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      isPicked
                        ? 'border-blue-300 bg-blue-50/70'
                        : 'border-slate-200 bg-slate-50 hover:border-blue-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{step.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {step.detail}
                        </p>
                      </div>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${
                          isPicked
                            ? 'bg-blue-600 text-white'
                            : 'border border-slate-300 bg-white text-slate-500'
                        }`}
                      >
                        {isPicked ? chosenPos + 1 : '?'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {prepFeedback && (
              <div
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  prepFeedback.isSuccess
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-900'
                }`}
              >
                {prepFeedback.isSuccess ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                )}
                <p>{prepFeedback.message}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={handleResetPrep}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Ulangi Urutan
              </button>

              {prepDone && (
                <button
                  type="button"
                  onClick={() => setPhase('TRADEOFF')}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Lanjut ke Analisis Keuntungan &amp; Risiko
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <ClipboardList className="h-4 w-4" />
                <span>{currentScenario.title}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-800">
                {currentScenario.situation}
              </p>
            </div>

            <div className="space-y-3">
              {currentScenario.options.map((opt, idx) => {
                const isSelected = selectedOptIdx === idx;
                let styleClass =
                  'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40';
                if (selectedOptIdx !== null) {
                  if (opt.isCorrect) {
                    styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                  } else if (isSelected) {
                    styleClass = 'border-red-300 bg-red-50 text-red-950';
                  } else {
                    styleClass = 'border-slate-200 bg-slate-50 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={selectedOptIdx !== null}
                    onClick={() => handlePickScenario(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm transition-colors ${styleClass}`}
                  >
                    <span className="font-medium leading-relaxed">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {chosenOption && (
              <div
                className={`rounded-xl border p-4 text-sm ${
                  chosenOption.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <p className="font-semibold">
                  {chosenOption.isCorrect ? 'Analisis Strategi Tepat!' : 'Perlu Penyesuaian Strategi'}
                </p>
                <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextScenario}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    {scenarioIdx + 1 < CASE_TRADEOFF_SCENARIOS.length
                      ? 'Kasus Berikutnya'
                      : 'Selesaikan Pos 01'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
