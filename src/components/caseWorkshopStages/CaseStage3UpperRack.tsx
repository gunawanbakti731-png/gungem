import { ArrowRight, CheckCircle2, FolderCog, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CaseProductivityMeters,
  UPPER_TOOL_RACK_CHALLENGES,
} from '../../data/caseToolkitCurriculum';
import { CaseProductivityMeter } from './CaseProductivityMeter';

interface CaseStage3UpperRackProps {
  meters: CaseProductivityMeters;
  onUpdateMeters: (delta: CaseProductivityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function CaseStage3UpperRack({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CaseStage3UpperRackProps) {
  const [rackIdx, setRackIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentRack = UPPER_TOOL_RACK_CHALLENGES[rackIdx];
  const chosen = selectedIdx !== null ? currentRack.options[selectedIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    const opt = currentRack.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    if (rackIdx + 1 < UPPER_TOOL_RACK_CHALLENGES.length) {
      setRackIdx((i) => i + 1);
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
            <p className="text-xs font-semibold text-blue-700">
              Pos 03 · Rak Perkakas Analisis, Desain &amp; Manajemen
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              Pilih Piranti yang Tepat untuk Tiap Rak Hulu
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            Rak {rackIdx + 1}/{UPPER_TOOL_RACK_CHALLENGES.length}
          </span>
        </div>

        <div className="mt-5 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <FolderCog className="h-4 w-4" />
              <span>Kategori: {currentRack.categoryName}</span>
            </div>
            <p className="mt-2 text-base font-bold text-slate-900">{currentRack.missionTask}</p>
          </div>

          <div className="space-y-3">
            {currentRack.options.map((opt, idx) => {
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
                  key={opt.toolLabel}
                  type="button"
                  disabled={selectedIdx !== null}
                  onClick={() => handleSelect(idx)}
                  className={`w-full rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${cls}`}
                >
                  {opt.toolLabel}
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
                    {chosen.isCorrect ? 'Perkakas Rak Terpasang Tepat!' : 'Salah Ambil Perkakas'}
                  </p>
                  <p className="mt-1 leading-relaxed">{chosen.explanation}</p>
                  <p className="mt-1.5 text-xs font-medium opacity-90">
                    Daftar contoh lengkap: {currentRack.exampleTools}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {rackIdx + 1 < UPPER_TOOL_RACK_CHALLENGES.length
                    ? 'Rak Berikutnya'
                    : 'Selesaikan Pos 03'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
