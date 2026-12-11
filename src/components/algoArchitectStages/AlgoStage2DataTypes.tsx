import { ArrowRight, Calculator, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ALGO_STAGE2_CHALLENGES,
  AlgoStabilityMeters,
} from '../../data/algoArchitectCurriculum';
import { AlgoStabilityMeter } from './AlgoStabilityMeter';

interface AlgoStage2DataTypesProps {
  meters: AlgoStabilityMeters;
  onUpdateMeters: (delta: AlgoStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function AlgoStage2DataTypes({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AlgoStage2DataTypesProps) {
  const [numA, setNumA] = useState(17);
  const [numB, setNumB] = useState(5);
  const [boolP, setBoolP] = useState(true);
  const [boolQ, setBoolQ] = useState(false);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = ALGO_STAGE2_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const divResult = Math.trunc(numA / numB);
  const modResult = numA % numB;
  const realResult = (numA / numB).toFixed(2);
  const stringConcat = `"${numA}" + "${numB}" = "${numA}${numB}"`;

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
    if (challengeIdx < ALGO_STAGE2_CHALLENGES.length - 1) {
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
            <Calculator className="h-4 w-4 text-blue-600" />
            Pos 2 · Gudang Tipe Data, Variabel &amp; Operator
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{ALGO_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Operator (div, mod, /, Logika, String) &amp; Validasi Memori
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Ubah nilai operand integer dan boolean pada simulator trace di bawah untuk mengamati perbedaan hasil antar tipe data.
        </p>
      </div>

      <AlgoStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="mb-3 text-xs font-semibold text-blue-700">
          Simulator Trace Tipe Data &amp; Operator Interaktif
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-semibold text-slate-800">Ubah Nilai Integer &amp; Bandingkan String:</p>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 font-mono">
                <span>x :</span>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={numA}
                  onChange={(e) => setNumA(Math.max(1, Number(e.target.value) || 1))}
                  className="w-16 rounded border border-slate-300 bg-white px-2 py-1 text-slate-900 tabular-nums"
                />
              </label>
              <label className="flex items-center gap-2 font-mono">
                <span>y :</span>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={numB}
                  onChange={(e) => setNumB(Math.max(1, Number(e.target.value) || 1))}
                  className="w-16 rounded border border-slate-300 bg-white px-2 py-1 text-slate-900 tabular-nums"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono">
              <div className="rounded border border-blue-200 bg-white p-2">
                <p className="text-slate-500">x div y (integer)</p>
                <p className="font-bold text-blue-800 tabular-nums">{divResult}</p>
              </div>
              <div className="rounded border border-amber-300 bg-amber-50 p-2">
                <p className="text-amber-800">x mod y (sisa)</p>
                <p className="font-bold text-amber-950 tabular-nums">{modResult}</p>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <p className="text-slate-500">x / y (real)</p>
                <p className="font-bold text-slate-900 tabular-nums">{realResult}</p>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <p className="text-slate-500">Concat String</p>
                <p className="font-bold text-slate-900 tabular-nums">{stringConcat}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-semibold text-slate-800">Uji Gerbang Logika Boolean (p &amp; q):</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setBoolP((v) => !v)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  boolP ? 'bg-blue-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
                }`}
              >
                p = {String(boolP)}
              </button>
              <button
                type="button"
                onClick={() => setBoolQ((v) => !v)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  boolQ ? 'bg-amber-500 text-slate-950' : 'border border-slate-300 bg-white text-slate-700'
                }`}
              >
                q = {String(boolQ)}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono">
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="text-slate-500">p AND q: </span>
                <span className="font-bold text-slate-900">{String(boolP && boolQ)}</span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="text-slate-500">p OR q: </span>
                <span className="font-bold text-slate-900">{String(boolP || boolQ)}</span>
              </div>
              <div className="rounded border border-blue-200 bg-white p-2">
                <span className="text-slate-500">p XOR q: </span>
                <span className="font-bold text-blue-800">{String(boolP !== boolQ)}</span>
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="text-slate-500">NOT p: </span>
                <span className="font-bold text-slate-900">{String(!boolP)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <span className="text-xs font-semibold text-amber-700">{current.categoryTag}</span>
        <p className="mt-2 text-base font-semibold text-slate-900">{current.expressionPrompt}</p>
        <p className="mt-1 text-xs text-slate-500">{current.helperNote}</p>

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
                {challengeIdx < ALGO_STAGE2_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Pos 3'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
