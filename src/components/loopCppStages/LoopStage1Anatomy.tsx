import { ArrowRight, CheckCircle2, Play, Repeat, RotateCcw, StepForward, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  LOOP_STAGE1_CHALLENGES,
  LoopStabilityMeters,
} from '../../data/loopCppCurriculum';
import { LoopStabilityMeter } from './LoopStabilityMeter';

interface LoopStage1AnatomyProps {
  meters: LoopStabilityMeters;
  onUpdateMeters: (delta: LoopStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type IterationMode = 'INCREMENT' | 'MISSING' | 'WRONG_DIR';

interface TraceRow {
  step: number;
  iValue: number;
  condResult: boolean;
  outputChunk: string;
}

export function LoopStage1Anatomy({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: LoopStage1AnatomyProps) {
  const [iterMode, setIterMode] = useState<IterationMode>('INCREMENT');
  const [stepLimit, setStepLimit] = useState<number>(0);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const traceRows = useMemo<TraceRow[]>(() => {
    const rows: TraceRow[] = [];
    let i = 1;
    for (let step = 1; step <= 8; step++) {
      const cond = i <= 5;
      rows.push({
        step,
        iValue: i,
        condResult: cond,
        outputChunk: cond ? `Putaran ${i}` : 'BERHENTI (FALSE)',
      });
      if (!cond) break;
      if (iterMode === 'INCREMENT') {
        i += 1;
      } else if (iterMode === 'WRONG_DIR') {
        i -= 1;
      }
    }
    return rows;
  }, [iterMode]);

  const visibleRows = traceRows.slice(0, stepLimit);
  const isInfiniteRisk = iterMode !== 'INCREMENT';
  const current = LOOP_STAGE1_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleModeChange = (mode: IterationMode) => {
    setIterMode(mode);
    setStepLimit(1);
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
    if (challengeIdx < LOOP_STAGE1_CHALLENGES.length - 1) {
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
            Pos 1 · Ruang Anatomi Loop
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{LOOP_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Inspector 4 Bagian Perulangan &amp; Detektor Infinite Loop
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji bagaimana Inisialisasi, Proses, Iterasi, dan Terminasi bekerja sama—serta lihat apa yang terjadi bila bagian Iterasi dihilangkan atau salah arah.
        </p>
      </div>

      <LoopStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => handleModeChange('INCREMENT')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                iterMode === 'INCREMENT'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Iterasi Sehat (i++)
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('MISSING')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                iterMode === 'MISSING'
                  ? 'bg-white text-red-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tanpa Iterasi (Macet)
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('WRONG_DIR')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                iterMode === 'WRONG_DIR'
                  ? 'bg-white text-red-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Arah Terbalik (i--)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepLimit((s) => Math.min(traceRows.length, s + 1))}
              disabled={stepLimit >= traceRows.length}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
            >
              <StepForward className="h-3.5 w-3.5" />
              Langkah +1
            </button>
            <button
              type="button"
              onClick={() => setStepLimit(traceRows.length)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Play className="h-3.5 w-3.5 text-blue-600" />
              Jalankan Semua
            </button>
            <button
              type="button"
              onClick={() => setStepLimit(0)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs lg:col-span-6">
            <div className="flex items-center justify-between gap-2 rounded bg-slate-800 px-2.5 py-1.5 text-blue-200">
              <span>int i = 1;</span>
              <span className="text-[11px] font-semibold text-blue-300">1. Inisialisasi</span>
            </div>
            <div className="flex items-center justify-between gap-2 rounded bg-slate-800 px-2.5 py-1.5 text-amber-200">
              <span>while (i &lt;= 5) &#123;</span>
              <span className="text-[11px] font-semibold text-amber-300">2. Terminasi</span>
            </div>
            <div className="flex items-center justify-between gap-2 rounded bg-slate-800 px-2.5 py-1.5 text-slate-200">
              <span className="pl-3">cout &lt;&lt; &quot;Putaran &quot; &lt;&lt; i &lt;&lt; endl;</span>
              <span className="text-[11px] font-semibold text-slate-300">3. Proses</span>
            </div>
            <div
              className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                isInfiniteRisk ? 'bg-red-950 text-red-200' : 'bg-blue-950 text-blue-200'
              }`}
            >
              <span className="pl-3">
                {iterMode === 'INCREMENT'
                  ? 'i++;'
                  : iterMode === 'MISSING'
                    ? '// (tidak ada iterasi!)'
                    : 'i--; // salah arah dari i=1!'}
              </span>
              <span className="text-[11px] font-semibold">4. Iterasi</span>
            </div>
            <div className="px-2.5 py-1 text-slate-400">&#125;</div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-blue-700">Jejak Step-by-Step Variabel i</p>
                <span
                  className={`text-xs font-semibold ${
                    isInfiniteRisk ? 'text-red-700' : 'text-emerald-700'
                  }`}
                >
                  {isInfiniteRisk ? 'Bahaya Infinite Loop!' : 'Terminasi Aman'}
                </span>
              </div>
              {visibleRows.length === 0 ? (
                <p className="mt-3 text-xs text-slate-600">
                  Klik <span className="font-semibold">Langkah +1</span> atau{' '}
                  <span className="font-semibold">Jalankan Semua</span> untuk melacak perubahan nilai i pada setiap putaran.
                </p>
              ) : (
                <div className="mt-2 max-h-40 overflow-y-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full text-left text-xs tabular-nums">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                      <tr>
                        <th className="px-2.5 py-1.5">Putaran</th>
                        <th className="px-2.5 py-1.5">Nilai i</th>
                        <th className="px-2.5 py-1.5">i &lt;= 5</th>
                        <th className="px-2.5 py-1.5">Keluaran</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono">
                      {visibleRows.map((row) => (
                        <tr key={row.step} className={row.condResult ? '' : 'bg-amber-50'}>
                          <td className="px-2.5 py-1">{row.step}</td>
                          <td className="px-2.5 py-1 font-bold text-slate-900">{row.iValue}</td>
                          <td
                            className={`px-2.5 py-1 font-semibold ${
                              row.condResult ? 'text-blue-700' : 'text-amber-700'
                            }`}
                          >
                            {row.condResult ? 'TRUE' : 'FALSE'}
                          </td>
                          <td className="px-2.5 py-1 text-slate-700">{row.outputChunk}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs text-slate-600">
              {isInfiniteRisk && visibleRows.length >= 6
                ? 'Simulator memotong pratinjau di putaran ke-8 karena syarat i <= 5 terus bernilai TRUE tanpa batas (infinite loop)!'
                : 'Setiap perulangan membutuhkan Inisialisasi, Proses, Iterasi, dan Terminasi agar selesai dengan tepat.'}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.focusTag}</p>
        <p className="text-base font-semibold leading-relaxed text-slate-900">{current.question}</p>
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
              {chosenOption.isCorrect ? 'Anatomi Loop Tepat (+65 XP)' : 'Audit Anatomi Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < LOOP_STAGE1_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 1'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
