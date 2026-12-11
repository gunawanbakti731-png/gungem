import { ArrowRight, CheckCircle2, Play, Repeat, RotateCcw, StepForward, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  LOOP_STAGE2_CHALLENGES,
  LoopStabilityMeters,
} from '../../data/loopCppCurriculum';
import { LoopStabilityMeter } from './LoopStabilityMeter';

interface LoopStage2ForTrackProps {
  meters: LoopStabilityMeters;
  onUpdateMeters: (delta: LoopStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

interface ForTraceStep {
  step: number;
  n: number;
  passed: boolean;
}

export function LoopStage2ForTrack({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: LoopStage2ForTrackProps) {
  const [direction, setDirection] = useState<'ASC' | 'DESC'>('ASC');
  const [inclusive, setInclusive] = useState<boolean>(true);
  const [endVal, setEndVal] = useState<number>(10);
  const [stepCount, setStepCount] = useState<number>(0);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const trace = useMemo<ForTraceStep[]>(() => {
    const steps: ForTraceStep[] = [];
    if (direction === 'ASC') {
      let n = 1;
      for (let guard = 1; guard <= 20; guard++) {
        const ok = inclusive ? n <= endVal : n < endVal;
        steps.push({ step: guard, n, passed: ok });
        if (!ok) break;
        n += 1;
      }
    } else {
      let n = endVal;
      for (let guard = 1; guard <= 20; guard++) {
        const ok = inclusive ? n >= 1 : n > 1;
        steps.push({ step: guard, n, passed: ok });
        if (!ok) break;
        n -= 1;
      }
    }
    return steps;
  }, [direction, inclusive, endVal]);

  const visibleTrace = trace.slice(0, stepCount);
  const printedOutputs = visibleTrace.filter((t) => t.passed).map((t) => t.n);
  const latestRow = visibleTrace[visibleTrace.length - 1] ?? null;

  const current = LOOP_STAGE2_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleModeChange = (nextDir: 'ASC' | 'DESC') => {
    setDirection(nextDir);
    setStepCount(trace.length);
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
    if (challengeIdx < LOOP_STAGE2_CHALLENGES.length - 1) {
      setChallengeIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  const headerCode =
    direction === 'ASC'
      ? `for (int n = 1; n ${inclusive ? '<=' : '<'} ${endVal}; n++)`
      : `for (int n = ${endVal}; n ${inclusive ? '>=' : '>'} 1; n--)`;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Repeat className="h-4 w-4 text-blue-600" />
            Pos 2 · Lintasan FOR Menaik &amp; Menurun
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{LOOP_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Lintasan FOR: Arah Iterasi &amp; Kondisi Batas (&lt;= vs &lt;)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Atur mode FOR Menaik (n++) atau FOR Menurun (n--), pilih operator batas, lalu telusuri setiap nilai indeks n hingga loop berhenti.
        </p>
      </div>

      <LoopStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => handleModeChange('ASC')}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  direction === 'ASC'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                FOR Menaik (n++)
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('DESC')}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  direction === 'DESC'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                FOR Menurun (n--)
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setInclusive((v) => !v);
                setStepCount(0);
              }}
              className="whitespace-nowrap shrink-0 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100"
            >
              Batas: {direction === 'ASC' ? (inclusive ? '<=' : '<') : inclusive ? '>=' : '>'}
            </button>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600">Batas:</span>
              {[5, 10].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setEndVal(v);
                    setStepCount(0);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                    endVal === v
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepCount((s) => Math.min(trace.length, s + 1))}
              disabled={stepCount >= trace.length}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
            >
              <StepForward className="h-3.5 w-3.5" />
              Langkah +1
            </button>
            <button
              type="button"
              onClick={() => setStepCount(trace.length)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Play className="h-3.5 w-3.5 text-blue-600" />
              Selesaikan
            </button>
            <button
              type="button"
              onClick={() => setStepCount(0)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-200 lg:col-span-5">
            <p className="text-amber-200">{headerCode} &#123;</p>
            <p className="pl-4 text-blue-200">cout &lt;&lt; n &lt;&lt; &quot; &quot;;</p>
            <p className="text-amber-200">&#125;</p>
            <div className="mt-3 rounded border border-slate-700 bg-slate-950 p-3">
              <p className="text-[11px] font-semibold text-slate-400">Output Konsol C++</p>
              <p className="mt-1 font-mono text-sm font-bold text-emerald-300 tabular-nums">
                {printedOutputs.length > 0 ? printedOutputs.join(' ') : '(belum ada output)'}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span className="text-blue-800">
                Jumlah Angka Tercetak: <span className="tabular-nums">{printedOutputs.length}</span>
              </span>
              {latestRow && (
                <span className="font-mono text-slate-700 tabular-nums">
                  Nilai n saat cek: {latestRow.n} ({latestRow.passed ? 'TRUE' : 'FALSE · Selesai'})
                </span>
              )}
            </div>
            {visibleTrace.length === 0 ? (
              <p className="mt-3 text-xs text-slate-600">
                Tekan <span className="font-semibold">Langkah +1</span> untuk melacak setiap nilai n sebelum dan sesudah pengecekan syarat batas.
              </p>
            ) : (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {visibleTrace.map((t) => (
                  <div
                    key={t.step}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums ${
                      t.passed
                        ? 'border-blue-200 bg-white text-blue-900'
                        : 'border-amber-300 bg-amber-100 text-amber-950'
                    }`}
                  >
                    n={t.n} · {t.passed ? 'Cetak' : 'Stop'}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.trackTag}</p>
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
              {chosenOption.isCorrect ? 'Lintasan FOR Presisi (+65 XP)' : 'Evaluasi Lintasan Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < LOOP_STAGE2_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 2'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
