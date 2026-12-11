import { ArrowRight, CheckCircle2, Layers, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ASSET_GOVERNANCE_CASES,
  GAME_ASSET_TOOL_CHALLENGES,
  OsSystemMeters,
} from '../../data/osEcosystemCurriculum';
import { OsSystemMeter } from './OsSystemMeter';

interface OsStage4AssetStudioProps {
  meters: OsSystemMeters;
  onUpdateMeters: (delta: OsSystemMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function OsStage4AssetStudio({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: OsStage4AssetStudioProps) {
  const [phase, setPhase] = useState<'TOOLS' | 'GOVERNANCE'>('TOOLS');
  const [toolIdx, setToolIdx] = useState(0);
  const [chosenToolOptIdx, setChosenToolOptIdx] = useState<number | null>(null);

  const [govIdx, setGovIdx] = useState(0);
  const [chosenGovOptIdx, setChosenGovOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentToolChallenge = GAME_ASSET_TOOL_CHALLENGES[toolIdx];
  const chosenToolOption =
    chosenToolOptIdx !== null ? currentToolChallenge.options[chosenToolOptIdx] : null;

  const currentGovCase = ASSET_GOVERNANCE_CASES[govIdx];
  const chosenGovOption =
    chosenGovOptIdx !== null ? currentGovCase.options[chosenGovOptIdx] : null;

  const handleSelectTool = (idx: number) => {
    if (chosenToolOptIdx !== null) return;
    setChosenToolOptIdx(idx);
    const opt = currentToolChallenge.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextTool = () => {
    if (toolIdx + 1 < GAME_ASSET_TOOL_CHALLENGES.length) {
      setToolIdx((i) => i + 1);
      setChosenToolOptIdx(null);
    } else {
      setPhase('GOVERNANCE');
    }
  };

  const handleSelectGov = (idx: number) => {
    if (chosenGovOptIdx !== null) return;
    setChosenGovOptIdx(idx);
    const opt = currentGovCase.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(55);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextGov = () => {
    if (govIdx + 1 < ASSET_GOVERNANCE_CASES.length) {
      setGovIdx((i) => i + 1);
      setChosenGovOptIdx(null);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <OsSystemMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              Pos 04 · Studio Pengelolaan Aset Gim
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {phase === 'TOOLS'
                ? 'Bagian A: Pasangkan Jenis Aset Gim dengan Perkakas Manual'
                : 'Bagian B: Tata Kelola Aset Bebas Tumpang Tindih'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {phase === 'TOOLS'
              ? `Aset ${toolIdx + 1}/${GAME_ASSET_TOOL_CHALLENGES.length}`
              : `Tata Kelola ${govIdx + 1}/${ASSET_GOVERNANCE_CASES.length}`}
          </span>
        </div>

        {phase === 'TOOLS' ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <Layers className="h-4 w-4" />
                <span>{currentToolChallenge.assetRole}</span>
              </div>
              <p className="mt-1.5 text-base font-bold text-slate-900">
                {currentToolChallenge.assetName}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentToolChallenge.options.map((opt, idx) => {
                const isSelected = chosenToolOptIdx === idx;
                return (
                  <button
                    key={opt.toolLabel}
                    type="button"
                    disabled={chosenToolOptIdx !== null}
                    onClick={() => handleSelectTool(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                      chosenToolOptIdx === null
                        ? 'border-slate-200 bg-white text-slate-900 hover:border-blue-300 hover:bg-blue-50/40'
                        : opt.isCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                          : isSelected
                            ? 'border-red-300 bg-red-50 text-red-950'
                            : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {opt.toolLabel}
                  </button>
                );
              })}
            </div>

            {chosenToolOption && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  chosenToolOption.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {chosenToolOption.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {chosenToolOption.isCorrect ? 'Pilihan Perkakas Tepat!' : 'Belum Tepat'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">
                      {chosenToolOption.explanation}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextTool}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {toolIdx + 1 < GAME_ASSET_TOOL_CHALLENGES.length
                      ? 'Aset Berikutnya'
                      : 'Lanjut ke Tata Kelola Aset'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <p className="text-xs font-semibold text-amber-900">
                {currentGovCase.problemTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {currentGovCase.situation}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentGovCase.options.map((opt, idx) => {
                const isSelected = chosenGovOptIdx === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={chosenGovOptIdx !== null}
                    onClick={() => handleSelectGov(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm transition-colors ${
                      chosenGovOptIdx === null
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

            {chosenGovOption && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  chosenGovOption.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {chosenGovOption.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {chosenGovOption.isCorrect ? 'Tata Kelola Studio Aman!' : 'Pipeline Masih Kacau'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">
                      {chosenGovOption.explanation}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextGov}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    Selesaikan Pos 04
                    <ArrowRight className="h-3.5 w-3.5" />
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
