import { ArrowRight, Award, CheckCircle2, Gavel, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CASE_BOSS_EVAL_CASES,
  CaseProductivityMeters,
} from '../../data/caseToolkitCurriculum';
import { CaseProductivityMeter } from './CaseProductivityMeter';

interface CaseStage5BossEvalProps {
  meters: CaseProductivityMeters;
  onUpdateMeters: (delta: CaseProductivityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function CaseStage5BossEval({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CaseStage5BossEvalProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentCase = CASE_BOSS_EVAL_CASES[caseIdx];
  const chosen = selectedIdx !== null ? currentCase.options[selectedIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    const opt = currentCase.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    if (caseIdx + 1 < CASE_BOSS_EVAL_CASES.length) {
      setCaseIdx((i) => i + 1);
      setSelectedIdx(null);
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
            <p className="text-xs font-semibold text-amber-700">
              Pos 05 (Boss Stage) · Sidang Kepala Piranti Pengembangan
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              Audit Terpadu Pemilihan CASE Tools &amp; Sistem Operasi
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            Sidang {caseIdx + 1}/{CASE_BOSS_EVAL_CASES.length}
          </span>
        </div>

        <div className="mt-5 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Gavel className="h-4 w-4" />
              <span>Fokus Uji: {currentCase.focusTag}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{currentCase.caseBrief}</p>
            <p className="mt-3 text-base font-bold text-slate-900">{currentCase.question}</p>
          </div>

          <div className="space-y-3">
            {currentCase.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              let cls =
                'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40';
              if (selectedIdx !== null) {
                if (opt.isCorrect) {
                  cls = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                } else if (isSelected) {
                  cls = 'border-red-300 bg-red-50 text-red-950';
                } else {
                  cls = 'border-slate-200 bg-slate-50 opacity-70';
                }
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={selectedIdx !== null}
                  onClick={() => handleSelect(idx)}
                  className={`w-full rounded-xl border p-4 text-left text-sm leading-relaxed transition-colors ${cls}`}
                >
                  <span className="font-medium">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {chosen && (
            <div
              className={`rounded-xl border p-4 text-sm ${
                chosen.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {chosen.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div>
                  <p className="font-semibold">
                    {chosen.isCorrect ? 'Putusan Dewan Sah!' : 'Catatan Koreksi Dewan'}
                  </p>
                  <p className="mt-1 leading-relaxed">{chosen.explanation}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {caseIdx + 1 < CASE_BOSS_EVAL_CASES.length ? (
                    <>
                      Lanjut ke Sidang Berikutnya
                      <ArrowRight className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <Award className="h-4 w-4" />
                      Tuntaskan Sidang Kepala Piranti
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
