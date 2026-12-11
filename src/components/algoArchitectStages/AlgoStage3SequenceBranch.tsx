import { ArrowRight, CheckCircle2, GitBranch, RefreshCw, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ALGO_STAGE3_CHALLENGES,
  AlgoStabilityMeters,
} from '../../data/algoArchitectCurriculum';
import { AlgoStabilityMeter } from './AlgoStabilityMeter';

interface AlgoStage3SequenceBranchProps {
  meters: AlgoStabilityMeters;
  onUpdateMeters: (delta: AlgoStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function AlgoStage3SequenceBranch({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AlgoStage3SequenceBranchProps) {
  const [varA, setVarA] = useState<number | null>(10);
  const [varB, setVarB] = useState<number | null>(25);
  const [varC, setVarC] = useState<number | null>(null);
  const [swapStep, setSwapStep] = useState(0);

  const [coordX, setCoordX] = useState(3);
  const [coordY, setCoordY] = useState(-2);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = ALGO_STAGE3_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const runSwap = (step: 1 | 2 | 3) => {
    if (step === 1 && swapStep === 0) {
      setVarC(varA);
      setVarA(null);
      setSwapStep(1);
    } else if (step === 2 && swapStep === 1) {
      setVarA(varB);
      setVarB(null);
      setSwapStep(2);
    } else if (step === 3 && swapStep === 2) {
      setVarB(varC);
      setVarC(null);
      setSwapStep(3);
    }
  };

  const resetSwap = () => {
    setVarA(10);
    setVarB(25);
    setVarC(null);
    setSwapStep(0);
  };

  const getQuadrantLabel = (x: number, y: number) => {
    if (x > 0 && y > 0) return 'Kuadran I (x > 0 AND y > 0)';
    if (x < 0 && y > 0) return 'Kuadran II (x < 0 AND y > 0)';
    if (x < 0 && y < 0) return 'Kuadran III (x < 0 AND y < 0)';
    if (x > 0 && y < 0) return 'Kuadran IV (x > 0 AND y < 0)';
    return 'Berada di Sumbu Koordinat (x = 0 atau y = 0)';
  };

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(65);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < ALGO_STAGE3_CHALLENGES.length - 1) {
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
            <GitBranch className="h-4 w-4 text-blue-600" />
            Pos 3 · Laboratorium Runtutan &amp; Percabangan
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{ALGO_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Runtutan Pertukaran Nilai (Gelas C) &amp; Pemilihan 1–3+ Kasus / Case
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Jalankan trace pertukaran nilai sekuensial A &amp; B serta uji logika percabangan kuadran `(x,y)` di bawah.
        </p>
      </div>

      <AlgoStabilityMeter meters={meters} />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-blue-700">
              Trace Runtutan: Tukar A (10) &amp; B (25)
            </p>
            <button
              type="button"
              onClick={resetSwap}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-3 w-3" />
              Reset
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
              <p className="text-slate-500">Var A</p>
              <p className="mt-1 text-sm font-bold text-blue-900 tabular-nums">
                {varA ?? 'kosong'}
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="text-amber-800">Var B</p>
              <p className="mt-1 text-sm font-bold text-amber-950 tabular-nums">
                {varB ?? 'kosong'}
              </p>
            </div>
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3">
              <p className="text-slate-500">Bantu C</p>
              <p className="mt-1 text-sm font-bold text-slate-800 tabular-nums">
                {varC ?? 'kosong'}
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={swapStep !== 0}
              onClick={() => runSwap(1)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
                swapStep === 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'
              }`}
            >
              1. C ← A
            </button>
            <button
              type="button"
              disabled={swapStep !== 1}
              onClick={() => runSwap(2)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
                swapStep === 1 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'
              }`}
            >
              2. A ← B
            </button>
            <button
              type="button"
              disabled={swapStep !== 2}
              onClick={() => runSwap(3)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
                swapStep === 2 ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 text-slate-400'
              }`}
            >
              3. B ← C
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Uji Percabangan 3+ Kasus: Detektor Kuadran Titik (x, y)
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <label className="flex items-center gap-2">
              <span>x :</span>
              <input
                type="number"
                min={-10}
                max={10}
                value={coordX}
                onChange={(e) => setCoordX(Number(e.target.value) || 0)}
                className="w-16 rounded border border-slate-300 bg-white px-2 py-1 text-slate-900 tabular-nums"
              />
            </label>
            <label className="flex items-center gap-2">
              <span>y :</span>
              <input
                type="number"
                min={-10}
                max={10}
                value={coordY}
                onChange={(e) => setCoordY(Number(e.target.value) || 0)}
                className="w-16 rounded border border-slate-300 bg-white px-2 py-1 text-slate-900 tabular-nums"
              />
            </label>
          </div>
          <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50/70 p-3 text-xs">
            <p className="text-slate-600">Hasil evaluasi cabang `if ... else if ... else`:</p>
            <p className="mt-1 font-semibold text-blue-900">{getQuadrantLabel(coordX, coordY)}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <span className="text-xs font-semibold text-amber-700">{current.constructTag}</span>
        <p className="mt-2 text-base font-semibold text-slate-900">{current.scenario}</p>

        <div className="mt-4 space-y-2.5">
          {current.options.map((opt, idx) => {
            const selected = selectedOptIdx === idx;
            const showCorrect = selectedOptIdx !== null && opt.isCorrect;
            const showWrong = selected && !opt.isCorrect;
            return (
              <button
                key={opt.label}
                type="button"
                disabled={selectedOptIdx !== null}
                onClick={() => handleSelect(idx)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  showCorrect
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                    : showWrong
                      ? 'border-red-400 bg-red-50 text-red-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`mt-4 rounded-lg border p-4 text-sm ${
              chosenOption.isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            <div className="flex items-start gap-2">
              {chosenOption.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              )}
              <p>{chosenOption.explanation}</p>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < ALGO_STAGE3_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Pos 4'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
