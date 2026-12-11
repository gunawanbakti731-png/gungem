import { ArrowRight, CheckCircle2, Layers, ShieldAlert, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  LOOP_BOSS_CHALLENGES,
  LoopStabilityMeters,
} from '../../data/loopCppCurriculum';
import { LoopStabilityMeter } from './LoopStabilityMeter';

interface LoopStage5BossIterationProps {
  meters: LoopStabilityMeters;
  onUpdateMeters: (delta: LoopStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function LoopStage5BossIteration({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: LoopStage5BossIterationProps) {
  const [bridgeTab, setBridgeTab] = useState<'STATIC' | 'DYNAMIC'>('STATIC');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = LOOP_BOSS_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(85);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < LOOP_BOSS_CHALLENGES.length - 1) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <ShieldAlert className="h-4 w-4 text-amber-500" />
            Pos 5 (Boss) · Sidang Arsitek Iterasi C++
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Kasus Boss {idx + 1}/{LOOP_BOSS_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Audit Tracing Output, Debugging Loop &amp; Pengantar Struktur Data
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Selesaikan studi kasus akhir pelacakan loop campuran, perbaikan bug infinite loop, dan pemetaan struktur kontrol perulangan menuju struktur data statis maupun dinamis.
        </p>
      </div>

      <LoopStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Layers className="h-4 w-4 text-blue-600" />
            Peralihan Perulangan C++ ke Struktur Data
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setBridgeTab('STATIC')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                bridgeTab === 'STATIC'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Statis: Array (FOR)
            </button>
            <button
              type="button"
              onClick={() => setBridgeTab('DYNAMIC')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                bridgeTab === 'DYNAMIC'
                  ? 'bg-white text-amber-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Dinamis: List &amp; Stack (WHILE)
            </button>
          </div>
        </div>

        {bridgeTab === 'STATIC' ? (
          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-3">
              <p className="font-bold text-blue-800">Struktur Data Statis: Array</p>
              <p className="mt-1 text-slate-700">
                Memiliki ukuran tetap sejak dideklarasikan. Karena jumlah elemen pasti (mis. indeks 0..4), pemrosesan elemen paling efisien memakai perulangan <span className="font-mono font-semibold">FOR</span>.
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-amber-200 tabular-nums">
              {[80, 85, 90, 95, 100].map((v, i) => (
                <div key={i} className="flex-1 rounded border border-slate-700 bg-slate-800 p-2 text-center">
                  <div className="text-[10px] text-slate-400">[{i}]</div>
                  <div className="font-bold text-white">{v}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-3">
              <p className="font-bold text-amber-900">Struktur Data Dinamis: List &amp; Stack</p>
              <p className="mt-1 text-amber-900/90">
                Ukurannya dapat bertambah atau berkurang saat program berjalan. Penelusuran node/tumpukan hingga kosong dikendalikan oleh perulangan <span className="font-mono font-semibold">WHILE</span> atau <span className="font-mono font-semibold">DO...WHILE</span>.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-xs text-emerald-300">
              <span className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1.5">Node A</span>
              <span className="text-amber-300">→</span>
              <span className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1.5">Node B</span>
              <span className="text-amber-300">→</span>
              <span className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1.5">NULL (Stop WHILE)</span>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.focusTag}</p>
        <p className="text-sm leading-relaxed text-slate-700">{current.scenario}</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200">
          {current.codeSnippet}
        </pre>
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
              {chosenOption.isCorrect ? 'Audit Iterasi Sempurna (+85 XP)' : 'Hasil Audit Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < LOOP_BOSS_CHALLENGES.length - 1
                  ? 'Kasus Boss Berikutnya'
                  : 'Selesaikan Misi Iterasi C++'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
