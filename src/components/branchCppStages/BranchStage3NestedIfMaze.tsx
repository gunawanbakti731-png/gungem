import { ArrowRight, CheckCircle2, Layers, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BRANCH_STAGE3_CHALLENGES,
  BranchLogicMeters,
} from '../../data/branchCppCurriculum';
import { BranchLogicMeter } from './BranchLogicMeter';

interface BranchStage3NestedIfMazeProps {
  meters: BranchLogicMeters;
  onUpdateMeters: (delta: BranchLogicMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function BranchStage3NestedIfMaze({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: BranchStage3NestedIfMazeProps) {
  const [pendapatan, setPendapatan] = useState<number>(350000);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const isValid = pendapatan >= 0;
  const tier = !isValid
    ? 'INVALID'
    : pendapatan <= 200000
      ? 'LOW'
      : pendapatan <= 500000
        ? 'MID'
        : 'HIGH';
  const jasa =
    tier === 'LOW' ? 10000 : tier === 'MID' ? 20000 : tier === 'HIGH' ? 30000 : 0;
  const rate = tier === 'LOW' ? 0.1 : tier === 'MID' ? 0.15 : tier === 'HIGH' ? 0.2 : 0;
  const komisi = Math.round(pendapatan * rate);
  const total = isValid ? jasa + komisi : 0;

  const current = BRANCH_STAGE3_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(75);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < BRANCH_STAGE3_CHALLENGES.length - 1) {
      setChallengeIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Layers className="h-4 w-4 text-blue-600" />
            Pos 3 · Labirin Percabangan Bersarang (Nested IF)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{BRANCH_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Nested IF: Validasi Pendapatan &amp; Komisi Salesman
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji nominal pendapatan negatif maupun rentang penjualan untuk melihat bagaimana if luar mengunci if dalam dan menghitung total = komisi + jasa.
        </p>
      </div>

      <BranchLogicMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-700" htmlFor="sales-pendapatan-input">
              Input Pendapatan (Rp):
            </label>
            <input
              id="sales-pendapatan-input"
              type="number"
              step={10000}
              value={pendapatan}
              onChange={(e) => setPendapatan(Number(e.target.value) || 0)}
              className="w-32 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-mono font-semibold text-slate-900 tabular-nums"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {[-50000, 150000, 200000, 350000, 500000, 600000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setPendapatan(preset)}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                  pendapatan === preset
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {preset.toLocaleString('id-ID')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs lg:col-span-7">
            <div
              className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                isValid ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              <span>1. if (pendapatan &gt;= 0) &#123; // Validasi Luar</span>
              <span className="shrink-0 text-[11px] font-semibold">
                {isValid ? 'LOLOS' : 'GAGAL'}
              </span>
            </div>
            <div
              className={`ml-4 flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                tier === 'LOW' ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              <span>2a. if (pendapatan &lt;= 200000) jasa=10rb; komisi=10%;</span>
              <span className="shrink-0 text-[11px] font-semibold">
                {tier === 'LOW' ? 'AKTIF' : isValid ? 'FALSE' : 'Terkunci'}
              </span>
            </div>
            <div
              className={`ml-4 flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                tier === 'MID' ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              <span>2b. else if (pendapatan &lt;= 500000) jasa=20rb; komisi=15%;</span>
              <span className="shrink-0 text-[11px] font-semibold">
                {tier === 'MID' ? 'AKTIF' : tier === 'HIGH' ? 'FALSE' : 'Lewat'}
              </span>
            </div>
            <div
              className={`ml-4 flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                tier === 'HIGH' ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'
              }`}
            >
              <span>2c. else jasa=30rb; komisi=20%;</span>
              <span className="shrink-0 text-[11px] font-semibold">
                {tier === 'HIGH' ? 'AKTIF' : 'Lewat'}
              </span>
            </div>
            <div
              className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                !isValid ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              <span>3. &#125; else &#123; cout &lt;&lt; &quot;Pendapatan tidak valid&quot;; &#125;</span>
              <span className="shrink-0 text-[11px] font-semibold">
                {!isValid ? 'AKTIF' : 'Lewat'}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-5">
            {isValid ? (
              <div className="space-y-1.5 text-xs">
                <p className="font-semibold text-blue-700">Kalkulasi Salesman (Nested IF)</p>
                <p className="font-mono text-slate-800 tabular-nums">
                  Uang Jasa: Rp {jasa.toLocaleString('id-ID')}
                </p>
                <p className="font-mono text-slate-800 tabular-nums">
                  Komisi ({Math.round(rate * 100)}%): Rp {komisi.toLocaleString('id-ID')}
                </p>
                <p className="font-mono text-sm font-bold text-blue-900 tabular-nums">
                  total = komisi + jasa = Rp {total.toLocaleString('id-ID')}
                </p>
              </div>
            ) : (
              <div className="space-y-1.5 text-xs">
                <p className="font-semibold text-red-700">Cabang Validasi Luar Menolak Input</p>
                <p className="font-mono font-bold text-slate-900">
                  Output: &quot;Pendapatan tidak valid&quot;
                </p>
                <p className="text-slate-600">
                  Seluruh blok if dalam (jasa, komisi, total) dilewati karena pendapatan &lt; 0.
                </p>
              </div>
            )}
            <p className="mt-3 text-xs text-slate-600">
              Batas &lt;= 200000 dan &lt;= 500000 memastikan nilai tepat di 200.000 maupun 500.000 masuk ke tingkat yang sesuai.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.nestTag}</p>
        <p className="text-base font-semibold leading-relaxed text-slate-900">{current.scenario}</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200">
          {current.codeSnippet}
        </pre>

        <div className="space-y-2.5">
          {current.options.map((opt, idx) => {
            const isChosen = selectedOptIdx === idx;
            const showResult = selectedOptIdx !== null;
            let buttonStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
            if (showResult) {
              if (opt.isCorrect) {
                buttonStyle = 'border-emerald-400 bg-emerald-50 text-emerald-950';
              } else if (isChosen) {
                buttonStyle = 'border-red-400 bg-red-50 text-red-950';
              } else {
                buttonStyle = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }
            return (
              <button
                key={opt.label}
                type="button"
                disabled={selectedOptIdx !== null}
                onClick={() => handleSelect(idx)}
                className={`flex w-full items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${buttonStyle}`}
              >
                <span className="font-medium leading-relaxed">{opt.label}</span>
                {showResult && opt.isCorrect && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                )}
                {showResult && isChosen && !opt.isCorrect && (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`rounded-lg border p-4 text-sm ${
              chosenOption.isCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <p className="font-semibold">
              {chosenOption.isCorrect ? 'Labirin Nested IF Terpecahkan (+75 XP)' : 'Cek Cabang Dalam'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < BRANCH_STAGE3_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 3'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
