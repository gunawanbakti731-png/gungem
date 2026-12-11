import { ArrowRight, Award, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import { ASSET_BOSS_EVAL_CASES, AssetPipelineMeters } from '../../data/assetCuratorCurriculum';
import { AssetPipelineMeter } from './AssetPipelineMeter';

interface AssetStage4BossEvalProps {
  meters: AssetPipelineMeters;
  onUpdateMeters: (delta: AssetPipelineMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function AssetStage4BossEval({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AssetStage4BossEvalProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = ASSET_BOSS_EVAL_CASES[caseIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(90);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    if (caseIdx + 1 < ASSET_BOSS_EVAL_CASES.length) {
      setCaseIdx((i) => i + 1);
      setSelectedOptIdx(null);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <AssetPipelineMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold text-amber-700">
              Pos 04 · Boss Stage · Sidang Kurator Aset Gim
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              Audit Proyek Gim Petualangan &amp; Pipeline Manajemen Aset
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            Studi Kasus {caseIdx + 1}/{ASSET_BOSS_EVAL_CASES.length}
          </span>
        </div>

        <div className="mt-5 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Award className="h-4 w-4 text-amber-500" />
              <span>{current.focusTag}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{current.caseBrief}</p>
            <p className="mt-2 text-sm font-bold text-slate-900">{current.question}</p>
          </div>

          <div className="space-y-2.5">
            {current.options.map((opt, idx) => {
              const isSelected = selectedOptIdx === idx;
              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={selectedOptIdx !== null}
                  onClick={() => handleSelect(idx)}
                  className={`w-full rounded-xl border p-4 text-left text-sm transition-colors ${
                    selectedOptIdx === null
                      ? 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                      : opt.isCorrect
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : isSelected
                          ? 'border-red-300 bg-red-50 text-red-950'
                          : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  <span className="font-medium leading-relaxed">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {chosenOption && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                chosenOption.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-red-200 bg-red-50 text-red-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {chosenOption.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
                <div className="space-y-1">
                  <p className="font-semibold">
                    {chosenOption.isCorrect ? 'Audit Disetujui Dewan!' : 'Audit Ditolak'}
                  </p>
                  <p className="text-xs leading-relaxed opacity-90">{chosenOption.explanation}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  {caseIdx + 1 < ASSET_BOSS_EVAL_CASES.length
                    ? 'Kasus Sidang Berikutnya'
                    : 'Selesaikan Misi Kurator Aset'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
