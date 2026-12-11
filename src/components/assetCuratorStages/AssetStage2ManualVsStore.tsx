import { ArrowRight, CheckCircle2, Palette, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ASSET_PLATFORM_CHALLENGES,
  AssetPipelineMeters,
  MANUAL_TOOL_PAIR_CHALLENGES,
} from '../../data/assetCuratorCurriculum';
import { AssetPipelineMeter } from './AssetPipelineMeter';

interface AssetStage2ManualVsStoreProps {
  meters: AssetPipelineMeters;
  onUpdateMeters: (delta: AssetPipelineMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function AssetStage2ManualVsStore({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AssetStage2ManualVsStoreProps) {
  const [phase, setPhase] = useState<'MANUAL' | 'PLATFORM'>('MANUAL');
  const [manualIdx, setManualIdx] = useState(0);
  const [selectedManualOptIdx, setSelectedManualOptIdx] = useState<number | null>(null);

  const [platformIdx, setPlatformIdx] = useState(0);
  const [selectedPlatformOptIdx, setSelectedPlatformOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentManual = MANUAL_TOOL_PAIR_CHALLENGES[manualIdx];
  const chosenManualOption =
    selectedManualOptIdx !== null ? currentManual.options[selectedManualOptIdx] : null;

  const currentPlatform = ASSET_PLATFORM_CHALLENGES[platformIdx];
  const chosenPlatformOption =
    selectedPlatformOptIdx !== null ? currentPlatform.options[selectedPlatformOptIdx] : null;

  const handleSelectManual = (idx: number) => {
    if (selectedManualOptIdx !== null) return;
    setSelectedManualOptIdx(idx);
    const opt = currentManual.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextManual = () => {
    if (manualIdx + 1 < MANUAL_TOOL_PAIR_CHALLENGES.length) {
      setManualIdx((i) => i + 1);
      setSelectedManualOptIdx(null);
    } else {
      setPhase('PLATFORM');
    }
  };

  const handleSelectPlatform = (idx: number) => {
    if (selectedPlatformOptIdx !== null) return;
    setSelectedPlatformOptIdx(idx);
    const opt = currentPlatform.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextPlatform = () => {
    if (platformIdx + 1 < ASSET_PLATFORM_CHALLENGES.length) {
      setPlatformIdx((i) => i + 1);
      setSelectedPlatformOptIdx(null);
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
            <p className="text-xs font-semibold text-blue-700">
              Pos 02 · Bengkel Kreator Manual vs Studio Aset
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {phase === 'MANUAL'
                ? 'Bagian A: Pasangkan Kebutuhan Aset dengan Perkakas Manual'
                : 'Bagian B: Percepatan Purwa-Rupa dengan Platform Manajemen Aset'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {phase === 'MANUAL'
              ? `Meja ${manualIdx + 1}/${MANUAL_TOOL_PAIR_CHALLENGES.length}`
              : `Strategi ${platformIdx + 1}/${ASSET_PLATFORM_CHALLENGES.length}`}
          </span>
        </div>

        {phase === 'MANUAL' ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <Palette className="h-4 w-4" />
                <span>Bidang: {currentManual.discipline}</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-900">
                {currentManual.assetNeed}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentManual.options.map((opt, idx) => {
                const isSelected = selectedManualOptIdx === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={selectedManualOptIdx !== null}
                    onClick={() => handleSelectManual(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                      selectedManualOptIdx === null
                        ? 'border-slate-200 bg-white text-slate-900 hover:border-blue-300 hover:bg-blue-50/40'
                        : opt.isCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                          : isSelected
                            ? 'border-red-300 bg-red-50 text-red-950'
                            : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {chosenManualOption && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  chosenManualOption.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {chosenManualOption.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {chosenManualOption.isCorrect ? 'Pasangan Perkakas Tepat!' : 'Belum Tepat'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">
                      {chosenManualOption.explanation}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextManual}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {manualIdx + 1 < MANUAL_TOOL_PAIR_CHALLENGES.length
                      ? 'Meja Berikutnya'
                      : 'Lanjut ke Platform Manajemen Aset'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <p className="text-xs font-semibold text-amber-900">Situasi Studio Gim</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {currentPlatform.studioSituation}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentPlatform.options.map((opt, idx) => {
                const isSelected = selectedPlatformOptIdx === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={selectedPlatformOptIdx !== null}
                    onClick={() => handleSelectPlatform(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm transition-colors ${
                      selectedPlatformOptIdx === null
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

            {chosenPlatformOption && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  chosenPlatformOption.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {chosenPlatformOption.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {chosenPlatformOption.isCorrect ? 'Strategi Studio Optimal!' : 'Strategi Kurang Tepat'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">
                      {chosenPlatformOption.explanation}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextPlatform}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {platformIdx + 1 < ASSET_PLATFORM_CHALLENGES.length
                      ? 'Strategi Berikutnya'
                      : 'Selesaikan Pos 02'}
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
