import { AlertCircle, ArrowRight, CheckCircle2, Clock, Cpu, Factory, Flame, Zap } from 'lucide-react';
import { useState } from 'react';
import { IND4_SECTOR1_ERAS } from '../../data/industry40Curriculum';

interface Ind4Sector1MuseumProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const ERA_ICONS = [Flame, Zap, Cpu, Factory];

export function Ind4Sector1Museum({
  onCorrect,
  onMistake,
  onCompleteStage,
}: Ind4Sector1MuseumProps) {
  const [eraIdx, setEraIdx] = useState(0);
  const [repairedIds, setRepairedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeEra = IND4_SECTOR1_ERAS[eraIdx];

  function handleSelectOption(optIndex: number) {
    if (!activeEra || feedback?.isCorrect) return;
    const option = activeEra.options[optIndex];
    if (!option) return;

    if (option.isCorrect) {
      setFeedback({ isCorrect: true, message: option.feedback });
      setRepairedIds((prev) => (prev.includes(activeEra.id) ? prev : [...prev, activeEra.id]));
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({ isCorrect: false, message: option.feedback });
    }
  }

  function handleNext() {
    setFeedback(null);
    if (eraIdx + 1 < IND4_SECTOR1_ERAS.length) {
      setEraIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Sektor 1 · Museum Mesin Waktu</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Pemulihan Generator Revolusi Industri 1.0 – 4.0
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Generator {eraIdx + 1} dari {IND4_SECTOR1_ERAS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Sektor: {stageScore}</span>
        </div>
      </div>

      {/* 4-Era Progress Bar */}
      <div className="grid gap-3 sm:grid-cols-4">
        {IND4_SECTOR1_ERAS.map((era, idx) => {
          const Icon = ERA_ICONS[idx] ?? Factory;
          const repaired = repairedIds.includes(era.id);
          const isCurrent = idx === eraIdx;
          return (
            <div
              key={era.id}
              className={`rounded-xl border p-3.5 transition-colors ${
                repaired
                  ? 'border-emerald-300 bg-emerald-50/70'
                  : isCurrent
                    ? 'border-blue-500 bg-white ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 opacity-75'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-blue-700">
                  <Icon className="h-4 w-4" />
                </span>
                <span
                  className={`text-xs font-semibold ${
                    repaired ? 'text-emerald-700' : isCurrent ? 'text-blue-700' : 'text-slate-400'
                  }`}
                >
                  {repaired ? 'Aktif' : isCurrent ? 'Perbaikan' : 'Menunggu'}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-bold text-slate-900">{era.eraLabel}</p>
              <p className="text-xs text-slate-500">{era.period}</p>
            </div>
          );
        })}
      </div>

      {activeEra && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
              <Clock className="h-4 w-4 text-amber-500" />
              {activeEra.eraLabel} ({activeEra.period})
            </span>
            <span className="text-xs text-slate-500">Pilih pemicu &amp; dampak yang akurat</span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">Laporan Kerusakan Sektor</p>
            <p className="mt-1 text-base font-medium leading-relaxed text-slate-900">
              {activeEra.brokenSymptom}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {activeEra.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handleSelectOption(idx)}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                <div>
                  <p className="text-base font-bold text-slate-900">{opt.label}</p>
                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">Pemicu Utama:</span> {opt.trigger}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Dampak Kerja:</span> {opt.impact}
                    </p>
                  </div>
                </div>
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
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {eraIdx + 1 < IND4_SECTOR1_ERAS.length
                        ? `Perbaiki Generator ${eraIdx + 2}`
                        : 'Selesaikan Sektor 1'}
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
