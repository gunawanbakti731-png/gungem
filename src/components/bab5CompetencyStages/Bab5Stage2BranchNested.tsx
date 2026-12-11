import { ArrowRight, CheckCircle2, GitFork, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB5_STAGE2_CHALLENGES,
  Bab5MasteryMeters,
} from '../../data/bab5CompetencyCurriculum';
import { Bab5Meter } from './Bab5Meter';

interface Bab5Stage2BranchNestedProps {
  meters: Bab5MasteryMeters;
  onUpdateMeters: (delta: Bab5MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type BranchSimMode = 'SUHU' | 'NESTED_XYZ' | 'TRACE_N';

export function Bab5Stage2BranchNested({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab5Stage2BranchNestedProps) {
  const [simMode, setSimMode] = useState<BranchSimMode>('SUHU');
  const [suhuVal, setSuhuVal] = useState<number>(28);
  const [nTraceStep, setNTraceStep] = useState<number>(0);
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB5_STAGE2_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const suhuPhase = suhuVal > 100 ? 'gas' : suhuVal > 0 ? 'cair' : 'padat';
  const nSteps = [
    { label: 'Input Awal', code: 'int N = 75;', val: 75, note: 'Nilai awal N = 75' },
    { label: 'Cek & Blok if', code: 'if (N > 50) { N = N + 10; }', val: 85, note: '75 > 50 benar → N = 75 + 10 = 85' },
    { label: 'Pernyataan Lanjutan', code: 'N = N - 25; cout << N;', val: 60, note: 'Di luar blok if: N = 85 - 25 = 60' },
  ];

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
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
    if (idx < BAB5_STAGE2_CHALLENGES.length - 1) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <GitFork className="h-4 w-4 text-blue-600" />
            Pos 2 · Persimpangan if-else if &amp; Nested IF
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB5_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Klasifikasi Suhu Zat, Nested IF Terbesar (x, y, z) &amp; Trace Variabel N
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji penelusuran cabang <code className="font-mono">if - else if - else</code> serta lacak alur nilai variabel pada <code className="font-mono">Nested IF</code> langkah demi langkah.
        </p>
      </div>

      <Bab5Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <GitFork className="h-4 w-4 text-blue-600" />
            Simulator Cabang Logika C++
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'SUHU', label: 'Suhu Zat' },
                { id: 'NESTED_XYZ', label: 'Nested IF (7, 3, 5)' },
                { id: 'TRACE_N', label: 'Trace N (75 → 60)' },
              ] as { id: BranchSimMode; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSimMode(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  simMode === item.id
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {simMode === 'SUHU' && (
          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-slate-700">Uji Nilai Suhu:</span>
              {[-5, 0, 28, 120].map((temp) => (
                <button
                  key={temp}
                  type="button"
                  onClick={() => setSuhuVal(temp)}
                  className={`whitespace-nowrap shrink-0 rounded-md border px-3 py-1 font-mono font-semibold tabular-nums transition-colors ${
                    suhuVal === temp
                      ? 'border-blue-500 bg-blue-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {temp}°C
                </button>
              ))}
            </div>
            <div className="grid gap-2 sm:grid-cols-3 font-mono">
              <div
                className={`rounded-lg border p-3 ${
                  suhuPhase === 'gas'
                    ? 'border-amber-400 bg-amber-50 text-amber-950 font-bold'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                if (suhu &gt; 100) → &quot;gas&quot;
              </div>
              <div
                className={`rounded-lg border p-3 ${
                  suhuPhase === 'cair'
                    ? 'border-blue-400 bg-blue-50 text-blue-950 font-bold'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                else if (suhu &gt; 0) → &quot;cair&quot;
              </div>
              <div
                className={`rounded-lg border p-3 ${
                  suhuPhase === 'padat'
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-950 font-bold'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                else → &quot;padat&quot;
              </div>
            </div>
            <p className="text-slate-700 tabular-nums">
              Output saat <code className="font-mono font-semibold">suhu = {suhuVal}</code> adalah <strong className="text-blue-700">&quot;{suhuPhase}&quot;</strong>.
            </p>
          </div>
        )}

        {simMode === 'NESTED_XYZ' && (
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs font-mono">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3">
              <p className="font-bold text-blue-900">1. Nilai Awal</p>
              <p className="mt-1 text-slate-700">x = 7, y = 3, z = 5</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3">
              <p className="font-bold text-blue-900">2. Uji Cabang</p>
              <p className="mt-1 text-slate-700">if (7 &gt; 3) ✓ → if (7 &gt; 5) ✓</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3">
              <p className="font-bold text-amber-900">3. Nilai Terbesar</p>
              <p className="mt-1 font-bold text-amber-950">Output: 7 (x)</p>
            </div>
          </div>
        )}

        {simMode === 'TRACE_N' && (
          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              {nSteps.map((s, sIdx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setNTraceStep(sIdx)}
                  className={`whitespace-nowrap shrink-0 rounded-md border px-3 py-1.5 font-semibold transition-colors ${
                    nTraceStep === sIdx
                      ? 'border-blue-500 bg-blue-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Langkah {sIdx + 1}: {s.label}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono font-bold text-blue-900">{nSteps[nTraceStep].code}</p>
                <p className="mt-1 text-slate-700">{nSteps[nTraceStep].note}</p>
              </div>
              <div className="rounded-lg border border-amber-300 bg-white px-4 py-2 font-mono text-sm font-bold text-slate-900 tabular-nums">
                N = {nSteps[nTraceStep].val}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-blue-700">{current.topicTag}</p>
        <p className="text-sm leading-relaxed text-slate-700">{current.scenario}</p>
        {current.codeSnippet && (
          <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{current.codeSnippet}</code>
          </pre>
        )}
        <p className="text-base font-semibold text-slate-900">{current.question}</p>

        <div className="space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isChosen = selectedOptIdx === optIdx;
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
                onClick={() => handleSelect(optIdx)}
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
              {chosenOption.isCorrect
                ? 'Pelacakan Percabangan Tepat (+65 XP)'
                : 'Pelacakan Cabang Belum Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB5_STAGE2_CHALLENGES.length - 1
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
