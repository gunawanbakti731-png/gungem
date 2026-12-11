import { ArrowRight, Archive, CheckCircle2, FolderKanban, RefreshCw, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ASSET_DEFINITION_SCENARIOS,
  AssetPipelineMeters,
  WAREHOUSE_CATALOG_ASSETS,
} from '../../data/assetCuratorCurriculum';
import { AssetPipelineMeter } from './AssetPipelineMeter';

interface AssetStage1WarehouseReuseProps {
  meters: AssetPipelineMeters;
  onUpdateMeters: (delta: AssetPipelineMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

interface AssetRackProgress {
  labeled: boolean;
  backedUp: boolean;
  reused: boolean;
}

export function AssetStage1WarehouseReuse({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AssetStage1WarehouseReuseProps) {
  const [phase, setPhase] = useState<'RACK' | 'CONCEPT'>('RACK');
  const [rackState, setRackState] = useState<Record<string, AssetRackProgress>>(() =>
    Object.fromEntries(
      WAREHOUSE_CATALOG_ASSETS.map((item) => [
        item.id,
        { labeled: false, backedUp: false, reused: false },
      ])
    )
  );
  const [rackFeedback, setRackFeedback] = useState<{
    isSuccess: boolean;
    message: string;
  } | null>(null);

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const completedAssetCount = WAREHOUSE_CATALOG_ASSETS.filter((item) => {
    const st = rackState[item.id];
    return st.labeled && st.backedUp && st.reused;
  }).length;
  const allAssetsCurated = completedAssetCount === WAREHOUSE_CATALOG_ASSETS.length;

  const handleLabelAsset = (id: string, name: string, targetFolder: string, versionTag: string) => {
    const st = rackState[id];
    if (st.labeled) return;
    setRackState((prev) => ({
      ...prev,
      [id]: { ...prev[id], labeled: true },
    }));
    onCorrect(15);
    onUpdateMeters({ accuracy: 3, speed: 2 });
    setRackFeedback({
      isSuccess: true,
      message: `${name} dipindahkan ke ${targetFolder} dengan label versi ${versionTag} sehingga bebas tumpang tindih.`,
    });
  };

  const handleBackupAsset = (id: string, name: string) => {
    const st = rackState[id];
    if (!st.labeled) {
      setMistakes((m) => m + 1);
      onMistake();
      onUpdateMeters({ accuracy: -3, speed: -2 });
      setRackFeedback({
        isSuccess: false,
        message: `Rapikan folder & label versi ${name} terlebih dahulu sebelum mencadangkan agar file salah tidak ikut tercadang.`,
      });
      return;
    }
    if (st.backedUp) return;
    setRackState((prev) => ({
      ...prev,
      [id]: { ...prev[id], backedUp: true },
    }));
    onCorrect(15);
    onUpdateMeters({ accuracy: 3, speed: 2 });
    setRackFeedback({
      isSuccess: true,
      message: `Cadangan ${name} tersimpan aman. Kini aset siap dipakai ulang ke adegan gim.`,
    });
  };

  const handleReuseAsset = (id: string, name: string, note: string) => {
    const st = rackState[id];
    if (!st.labeled || !st.backedUp) {
      setMistakes((m) => m + 1);
      onMistake();
      onUpdateMeters({ accuracy: -3, speed: -3 });
      setRackFeedback({
        isSuccess: false,
        message: `Labeli lokasi/versi dan cadangkan ${name} lebih dulu sebelum dipakai ulang ke adegan.`,
      });
      return;
    }
    if (st.reused) return;
    setRackState((prev) => ({
      ...prev,
      [id]: { ...prev[id], reused: true },
    }));
    onCorrect(20);
    onUpdateMeters({ accuracy: 2, speed: 4 });
    setRackFeedback({
      isSuccess: true,
      message: `Reuse aktif untuk ${name}! ${note}`,
    });
  };

  const currentScenario = ASSET_DEFINITION_SCENARIOS[scenarioIdx];
  const chosenOption =
    selectedOptIdx !== null ? currentScenario.options[selectedOptIdx] : null;

  const handleSelectScenario = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = currentScenario.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextScenario = () => {
    if (scenarioIdx + 1 < ASSET_DEFINITION_SCENARIOS.length) {
      setScenarioIdx((i) => i + 1);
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
            <p className="text-xs font-semibold text-blue-700">
              Pos 01 · Gudang Aset &amp; Reuse Karakter
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {phase === 'RACK'
                ? 'Bagian A: Katalog & Pakai Ulang Aset Gudang Tanpa Tumpang Tindih'
                : 'Bagian B: Uji Konsep Aset Gim & Manajemen Aset'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {phase === 'RACK'
              ? `Aset Siap Reuse: ${completedAssetCount}/${WAREHOUSE_CATALOG_ASSETS.length}`
              : `Kasus ${scenarioIdx + 1}/${ASSET_DEFINITION_SCENARIOS.length}`}
          </span>
        </div>

        {phase === 'RACK' ? (
          <div className="mt-5 space-y-5">
            <p className="text-sm leading-relaxed text-slate-600">
              Setiap aset di gudang masih tercecer di folder sementara. Untuk tiap aset, jalankan urutan:
              <strong className="text-slate-900"> 1. Label Lokasi &amp; Versi</strong> →{' '}
              <strong className="text-slate-900">2. Cadangkan</strong> →{' '}
              <strong className="text-slate-900">3. Pakai Ulang di Adegan</strong>.
            </p>

            <div className="grid gap-3 md:grid-cols-2">
              {WAREHOUSE_CATALOG_ASSETS.map((item) => {
                const st = rackState[item.id];
                const isDone = st.labeled && st.backedUp && st.reused;
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      isDone
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-slate-200 bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-blue-700">
                          {item.assetType} · {st.labeled ? item.versionTag : 'Belum berversi'}
                        </p>
                        <p className="mt-0.5 font-mono text-sm font-bold text-slate-900">
                          {item.assetName}
                        </p>
                      </div>
                      {isDone && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                    </div>

                    <p className="mt-2 font-mono text-xs text-slate-600">
                      Lokasi: {st.labeled ? item.targetFolder : `${item.currentPath} (Rentan tumpang tindih)`}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={st.labeled}
                        onClick={() =>
                          handleLabelAsset(item.id, item.assetName, item.targetFolder, item.versionTag)
                        }
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          st.labeled
                            ? 'border-emerald-300 bg-emerald-100 text-emerald-900'
                            : 'border-slate-300 bg-white text-slate-800 hover:border-blue-400 hover:text-blue-700'
                        }`}
                      >
                        <FolderKanban className="h-3.5 w-3.5" />
                        {st.labeled ? 'Folder & Versi OK' : '1. Label Lokasi/Versi'}
                      </button>

                      <button
                        type="button"
                        disabled={st.backedUp}
                        onClick={() => handleBackupAsset(item.id, item.assetName)}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          st.backedUp
                            ? 'border-emerald-300 bg-emerald-100 text-emerald-900'
                            : 'border-slate-300 bg-white text-slate-800 hover:border-blue-400 hover:text-blue-700'
                        }`}
                      >
                        <Archive className="h-3.5 w-3.5" />
                        {st.backedUp ? 'Tercadang' : '2. Cadangkan'}
                      </button>

                      <button
                        type="button"
                        disabled={st.reused}
                        onClick={() =>
                          handleReuseAsset(item.id, item.assetName, item.reusedSceneNote)
                        }
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          st.reused
                            ? 'border-blue-300 bg-blue-100 text-blue-900'
                            : 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                        }`}
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        {st.reused ? 'Dipakai Ulang' : '3. Pakai Ulang'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {rackFeedback && (
              <div
                className={`rounded-lg border p-3.5 text-xs ${
                  rackFeedback.isSuccess
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2">
                  {rackFeedback.isSuccess ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <p className="font-medium leading-relaxed">{rackFeedback.message}</p>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                disabled={!allAssetsCurated}
                onClick={() => setPhase('CONCEPT')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                Lanjut ke Uji Konsep Aset Gim
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-blue-700">{currentScenario.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">
                {currentScenario.prompt}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentScenario.options.map((opt, idx) => {
                const isSelected = selectedOptIdx === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={selectedOptIdx !== null}
                    onClick={() => handleSelectScenario(idx)}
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
                      {chosenOption.isCorrect ? 'Jawaban Tepat!' : 'Konsep Perlu Diperbaiki'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">{chosenOption.explanation}</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextScenario}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {scenarioIdx + 1 < ASSET_DEFINITION_SCENARIOS.length
                      ? 'Kasus Berikutnya'
                      : 'Selesaikan Pos 01'}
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
