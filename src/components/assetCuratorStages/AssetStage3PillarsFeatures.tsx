import { ArrowRight, CheckCircle2, Settings2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  AssetPipelineMeters,
  CONSIDERATION_FEATURE_CONFIGS,
  REASON_PILLAR_CHALLENGES,
} from '../../data/assetCuratorCurriculum';
import { AssetPipelineMeter } from './AssetPipelineMeter';

interface AssetStage3PillarsFeaturesProps {
  meters: AssetPipelineMeters;
  onUpdateMeters: (delta: AssetPipelineMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function AssetStage3PillarsFeatures({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AssetStage3PillarsFeaturesProps) {
  const [phase, setPhase] = useState<'PILLARS' | 'FEATURES'>('PILLARS');
  const [pillarIdx, setPillarIdx] = useState(0);
  const [selectedPillarOptIdx, setSelectedPillarOptIdx] = useState<number | null>(null);

  const [featureIdx, setFeatureIdx] = useState(0);
  const [selectedFeatureOptIdx, setSelectedFeatureOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentPillar = REASON_PILLAR_CHALLENGES[pillarIdx];
  const chosenPillarOption =
    selectedPillarOptIdx !== null ? currentPillar.options[selectedPillarOptIdx] : null;
  const isPillarCorrect =
    chosenPillarOption !== null && chosenPillarOption.pillar === currentPillar.correctPillar;

  const currentFeature = CONSIDERATION_FEATURE_CONFIGS[featureIdx];
  const chosenFeatureOption =
    selectedFeatureOptIdx !== null ? currentFeature.options[selectedFeatureOptIdx] : null;

  const handleSelectPillar = (idx: number) => {
    if (selectedPillarOptIdx !== null) return;
    setSelectedPillarOptIdx(idx);
    const opt = currentPillar.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.pillar === currentPillar.correctPillar) {
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextPillar = () => {
    if (pillarIdx + 1 < REASON_PILLAR_CHALLENGES.length) {
      setPillarIdx((i) => i + 1);
      setSelectedPillarOptIdx(null);
    } else {
      setPhase('FEATURES');
    }
  };

  const handleSelectFeature = (idx: number) => {
    if (selectedFeatureOptIdx !== null) return;
    setSelectedFeatureOptIdx(idx);
    const opt = currentFeature.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextFeature = () => {
    if (featureIdx + 1 < CONSIDERATION_FEATURE_CONFIGS.length) {
      setFeatureIdx((i) => i + 1);
      setSelectedFeatureOptIdx(null);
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
              Pos 03 · Ruang Pilar Kecepatan, Kenyamanan &amp; Pengorganisasian
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {phase === 'PILLARS'
                ? 'Bagian A: Terapkan 3 Alasan Utama (I/O Software Inc., 2022)'
                : 'Bagian B: Konfigurasi Fitur Penting Manajemen Aset'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {phase === 'PILLARS'
              ? `Pilar ${pillarIdx + 1}/${REASON_PILLAR_CHALLENGES.length}`
              : `Fitur ${featureIdx + 1}/${CONSIDERATION_FEATURE_CONFIGS.length}`}
          </span>
        </div>

        {phase === 'PILLARS' ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-blue-700">Skenario Kebutuhan Tim</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {currentPillar.studioCase}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentPillar.options.map((opt, idx) => {
                const isSelected = selectedPillarOptIdx === idx;
                const optionMatches = opt.pillar === currentPillar.correctPillar;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={selectedPillarOptIdx !== null}
                    onClick={() => handleSelectPillar(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm transition-colors ${
                      selectedPillarOptIdx === null
                        ? 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                        : optionMatches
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

            {chosenPillarOption && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  isPillarCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {isPillarCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {isPillarCorrect ? 'Alasan Utama Tepat!' : 'Belum Tepat'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">
                      {chosenPillarOption.explanation}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextPillar}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {pillarIdx + 1 < REASON_PILLAR_CHALLENGES.length
                      ? 'Pilar Berikutnya'
                      : 'Lanjut ke Konfigurasi Fitur'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <Settings2 className="h-4 w-4" />
                <span>{currentFeature.featureName}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {currentFeature.problemPrompt}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentFeature.options.map((opt, idx) => {
                const isSelected = selectedFeatureOptIdx === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={selectedFeatureOptIdx !== null}
                    onClick={() => handleSelectFeature(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm transition-colors ${
                      selectedFeatureOptIdx === null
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

            {chosenFeatureOption && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  chosenFeatureOption.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {chosenFeatureOption.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {chosenFeatureOption.isCorrect ? 'Konfigurasi Aman!' : 'Risiko Kesalahan Tinggi'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">
                      {chosenFeatureOption.explanation}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextFeature}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {featureIdx + 1 < CONSIDERATION_FEATURE_CONFIGS.length
                      ? 'Fitur Berikutnya'
                      : 'Selesaikan Pos 03'}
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
