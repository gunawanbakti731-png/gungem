import { ArrowRight, CheckCircle2, Play, Repeat, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB5_STAGE3_CHALLENGES,
  Bab5MasteryMeters,
} from '../../data/bab5CompetencyCurriculum';
import { Bab5Meter } from './Bab5Meter';

interface Bab5Stage3LoopTraceProps {
  meters: Bab5MasteryMeters;
  onUpdateMeters: (delta: Bab5MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const TRACE_STATES = [
  { iter: 0, t: 0, n: 10, x: 10, check: '0 <= 100 (Mulai)', status: 'Awal' },
  { iter: 1, t: 10, n: 20, x: 15, check: '10 <= 100 (Benar)', status: 'Lanjut' },
  { iter: 2, t: 30, n: 35, x: 20, check: '30 <= 100 (Benar)', status: 'Lanjut' },
  { iter: 3, t: 65, n: 55, x: 25, check: '65 <= 100 (Benar)', status: 'Lanjut' },
  { iter: 4, t: 120, n: 80, x: 30, check: '120 <= 100 (Salah)', status: 'Berhenti · Output T = 120' },
];

export function Bab5Stage3LoopTrace({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab5Stage3LoopTraceProps) {
  const [traceStep, setTraceStep] = useState(0);
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB5_STAGE3_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;
  const activeTrace = TRACE_STATES[traceStep];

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
    if (idx < BAB5_STAGE3_CHALLENGES.length - 1) {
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
            <Repeat className="h-4 w-4 text-blue-600" />
            Pos 3 · Mesin Perulangan FOR, DO WHILE &amp; Pelacakan T, N, X
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB5_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Counter FOR, Syarat DO WHILE (1..512) &amp; Simulator Trace T, N, X
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Gunakan simulator step-by-step di bawah untuk melacak perubahan nilai <code className="font-mono">T</code>, <code className="font-mono">N</code>, dan <code className="font-mono">X</code> pada perulangan <code className="font-mono">while (T &lt;= 100)</code>.
        </p>
      </div>

      <Bab5Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Repeat className="h-4 w-4 text-blue-600" />
            Simulator Trace Variabel WHILE (<code className="font-mono">T, N, X</code>)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={traceStep >= TRACE_STATES.length - 1}
              onClick={() => setTraceStep((s) => Math.min(TRACE_STATES.length - 1, s + 1))}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              <Play className="h-3.5 w-3.5" />
              Langkah Iterasi
            </button>
            <button
              type="button"
              onClick={() => setTraceStep(0)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 text-center font-mono tabular-nums">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-[11px] font-sans font-semibold text-slate-500">Iterasi Ke</p>
            <p className="mt-1 text-lg font-bold text-slate-900">{activeTrace.iter}</p>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-3">
            <p className="text-[11px] font-sans font-semibold text-blue-700">Nilai T</p>
            <p className="mt-1 text-lg font-bold text-blue-900">{activeTrace.t}</p>
          </div>
          <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3">
            <p className="text-[11px] font-sans font-semibold text-amber-800">Nilai N</p>
            <p className="mt-1 text-lg font-bold text-amber-950">{activeTrace.n}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-[11px] font-sans font-semibold text-slate-600">Nilai X</p>
            <p className="mt-1 text-lg font-bold text-slate-900">{activeTrace.x}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
          <span className="font-mono text-slate-700">Syarat: {activeTrace.check}</span>
          <span
            className={`font-semibold ${
              traceStep === TRACE_STATES.length - 1 ? 'text-amber-700' : 'text-blue-700'
            }`}
          >
            {activeTrace.status}
          </span>
        </div>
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
                ? 'Pelacakan Perulangan Presisi (+65 XP)'
                : 'Pelacakan Belum Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB5_STAGE3_CHALLENGES.length - 1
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
