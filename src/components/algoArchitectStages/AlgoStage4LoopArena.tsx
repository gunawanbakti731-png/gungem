import { ArrowRight, CheckCircle2, Play, Repeat, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ALGO_STAGE4_CHALLENGES,
  AlgoStabilityMeters,
} from '../../data/algoArchitectCurriculum';
import { AlgoStabilityMeter } from './AlgoStabilityMeter';

interface AlgoStage4LoopArenaProps {
  meters: AlgoStabilityMeters;
  onUpdateMeters: (delta: AlgoStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type LoopMode = 'FOR' | 'WHILE' | 'REPEAT_MENU';

export function AlgoStage4LoopArena({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AlgoStage4LoopArenaProps) {
  const [loopMode, setLoopMode] = useState<LoopMode>('FOR');
  const [limitN, setLimitN] = useState(4);
  const [traceI, setTraceI] = useState(1);
  const [traceJml, setTraceJml] = useState(0);
  const [traceStepCount, setTraceStepCount] = useState(0);
  const [traceLogs, setTraceLogs] = useState<string[]>([
    'Awal: jml ← 0, i ← 1 (siap jalankan langkah iterasi).',
  ]);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = ALGO_STAGE4_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;
  const loopFinished = traceI > limitN;

  const resetTrace = (nextLimit = limitN, mode = loopMode) => {
    setTraceI(1);
    setTraceJml(0);
    setTraceStepCount(0);
    setTraceLogs([
      mode === 'REPEAT_MENU'
        ? 'Awal Repeat-Until: menu tampil minimal 1x sebelum cek kondisi berhenti (pilih = 0).'
        : `Awal ${mode}: jml ← 0, i ← 1, batas n = ${nextLimit}.`,
    ]);
  };

  const stepTrace = () => {
    if (loopMode === 'REPEAT_MENU') {
      const nextStep = traceStepCount + 1;
      const simulatedChoice = nextStep >= 2 ? 0 : 1;
      setTraceStepCount(nextStep);
      setTraceLogs((prev) => [
        ...prev,
        `Iterasi ${nextStep}: tampilkanMenu() → read(pilih = ${simulatedChoice}) → until (pilih = 0) bernilai ${simulatedChoice === 0 ? 'TRUE (Berhenti)' : 'FALSE (Ulangi)'}.`,
      ]);
      return;
    }

    if (loopFinished) return;
    const nextJml = traceJml + traceI;
    const nextI = traceI + 1;
    const nextStep = traceStepCount + 1;
    setTraceJml(nextJml);
    setTraceI(nextI);
    setTraceStepCount(nextStep);
    setTraceLogs((prev) => [
      ...prev,
      `Langkah ${nextStep}: i = ${traceI} ≤ ${limitN} → jml ← ${traceJml} + ${traceI} = ${nextJml}, lalu i ← ${nextI}.`,
    ]);
  };

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(70);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < ALGO_STAGE4_CHALLENGES.length - 1) {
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
            <Repeat className="h-4 w-4 text-blue-600" />
            Pos 4 · Arena Pengulangan (For, While &amp; Repeat-Until)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{ALGO_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Trace Pencacah (`i`) &amp; Akumulator (`jml`) Langkah demi Langkah
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pilih mode pengulangan lalu tekan Langkah Eksekusi untuk mengamati perubahan nilai variabel dari iterasi ke iterasi.
        </p>
      </div>

      <AlgoStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
            {(
              [
                ['FOR', 'For (1..n)'],
                ['WHILE', 'While (i ≤ n)'],
                ['REPEAT_MENU', 'Repeat-Until (Menu)'],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setLoopMode(mode);
                  resetTrace(limitN, mode);
                }}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  loopMode === mode
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {loopMode !== 'REPEAT_MENU' && (
              <label className="flex items-center gap-2 text-xs font-mono text-slate-700">
                <span>Batas n:</span>
                <input
                  type="number"
                  min={2}
                  max={6}
                  value={limitN}
                  onChange={(e) => {
                    const next = Math.max(2, Math.min(6, Number(e.target.value) || 4));
                    setLimitN(next);
                    resetTrace(next, loopMode);
                  }}
                  className="w-14 rounded border border-slate-300 bg-white px-2 py-1 tabular-nums"
                />
              </label>
            )}
            <button
              type="button"
              onClick={stepTrace}
              disabled={loopMode !== 'REPEAT_MENU' && loopFinished}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                loopMode !== 'REPEAT_MENU' && loopFinished
                  ? 'bg-slate-200 text-slate-500'
                  : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
              }`}
            >
              <Play className="h-3.5 w-3.5" />
              Langkah Trace (+1)
            </button>
            <button
              type="button"
              onClick={() => resetTrace(limitN, loopMode)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-12">
          <div className="space-y-2 md:col-span-4">
            <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3 font-mono text-xs">
              <p className="text-slate-600">Pencacah i</p>
              <p className="mt-1 text-lg font-bold text-blue-900 tabular-nums">
                {loopMode === 'REPEAT_MENU' ? `iterasi #${traceStepCount}` : traceI}
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 font-mono text-xs">
              <p className="text-amber-900">Akumulator jml</p>
              <p className="mt-1 text-lg font-bold text-amber-950 tabular-nums">
                {loopMode === 'REPEAT_MENU' ? 'Menu aktif' : traceJml}
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100 md:col-span-8">
            <p className="mb-2 text-amber-300">Log Eksekusi Trace:</p>
            <ul className="space-y-1">
              {traceLogs.map((log, i) => (
                <li key={i}>{log}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <span className="text-xs font-semibold text-amber-700">{current.loopTypeTag}</span>
        <p className="mt-2 text-base font-semibold text-slate-900">{current.scenario}</p>

        <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
          <code>{current.pseudoSnippet}</code>
        </pre>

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
                {challengeIdx < ALGO_STAGE4_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Sidang Akhir (Pos 5)'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
