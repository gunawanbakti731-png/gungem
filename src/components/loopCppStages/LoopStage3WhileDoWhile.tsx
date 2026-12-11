import { ArrowRight, CheckCircle2, Play, Repeat, RotateCcw, StepForward, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  LOOP_STAGE3_CHALLENGES,
  LoopStabilityMeters,
} from '../../data/loopCppCurriculum';
import { LoopStabilityMeter } from './LoopStabilityMeter';

interface LoopStage3WhileDoWhileProps {
  meters: LoopStabilityMeters;
  onUpdateMeters: (delta: LoopStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

interface TnxRow {
  round: number;
  tBefore: number;
  tAfter: number;
  nAfter: number;
  xAfter: number;
}

export function LoopStage3WhileDoWhile({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: LoopStage3WhileDoWhileProps) {
  const [simTab, setSimTab] = useState<'TNX' | 'COMPARE'>('TNX');
  const [initN, setInitN] = useState<number>(25);
  const [initX, setInitX] = useState<number>(0);
  const [tnxSteps, setTnxSteps] = useState<number>(1);
  const [startI, setStartI] = useState<number>(0);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const tnxTrace = useMemo<TnxRow[]>(() => {
    const rows: TnxRow[] = [];
    let T = 0;
    let N = initN;
    let X = initX;
    for (let r = 1; r <= 12 && T <= 100; r++) {
      const tBefore = T;
      T = T + N;
      N = N + X;
      X = X + 5;
      rows.push({ round: r, tBefore, tAfter: T, nAfter: N, xAfter: X });
    }
    return rows;
  }, [initN, initX]);

  const visibleTnx = tnxTrace.slice(0, tnxSteps);
  const finalT = visibleTnx.length > 0 ? visibleTnx[visibleTnx.length - 1].tAfter : 0;

  const whileOutputs = useMemo(() => {
    const out: number[] = [];
    let i = startI;
    while (i > 0 && out.length < 12) {
      out.push(i);
      i--;
    }
    return out;
  }, [startI]);

  const doWhileOutputs = useMemo(() => {
    const out: number[] = [];
    let i = startI;
    do {
      out.push(i);
      i--;
    } while (i > 0 && out.length < 12);
    return out;
  }, [startI]);

  const current = LOOP_STAGE3_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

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
    if (challengeIdx < LOOP_STAGE3_CHALLENGES.length - 1) {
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
            Pos 3 · Ruang Evaluasi WHILE vs DO ... WHILE
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{LOOP_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Pelacak Akumulator (T, N, X) &amp; Uji Awal vs Uji Akhir
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Lacak perubahan variabel T, N, X langkah demi langkah hingga T &gt; 100 (termasuk mencapai T = 120), lalu bandingkan WHILE dan DO...WHILE saat kondisi awal FALSE.
        </p>
      </div>

      <LoopStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setSimTab('TNX')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                simTab === 'TNX'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Trace Akumulator T, N, X
            </button>
            <button
              type="button"
              onClick={() => setSimTab('COMPARE')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                simTab === 'COMPARE'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              WHILE vs DO ... WHILE (i &gt; 0)
            </button>
          </div>

          {simTab === 'TNX' ? (
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'Target T=120 (N=25, X=0)', n: 25, x: 0 },
                { label: 'Target T=120 (N=10, X=10)', n: 10, x: 10 },
                { label: 'Preset N=10, X=5', n: 10, x: 5 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setInitN(p.n);
                    setInitX(p.x);
                    setTnxSteps(1);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    initN === p.n && initX === p.x
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {p.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setTnxSteps((s) => Math.min(tnxTrace.length, s + 1))}
                disabled={tnxSteps >= tnxTrace.length}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                <StepForward className="h-3.5 w-3.5" />
                Putaran +1
              </button>
              <button
                type="button"
                onClick={() => setTnxSteps(tnxTrace.length)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Play className="h-3.5 w-3.5 text-blue-600" />
                Semua
              </button>
              <button
                type="button"
                onClick={() => setTnxSteps(1)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-700">Nilai awal i:</span>
              {[0, 3, 10].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setStartI(v)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1 text-xs font-semibold tabular-nums transition-colors ${
                    startI === v
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  i = {v}
                </button>
              ))}
            </div>
          )}
        </div>

        {simTab === 'TNX' ? (
          <div className="grid gap-4 lg:grid-cols-12">
            <pre className="rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200 lg:col-span-5">{`int T = 0, N = ${initN}, X = ${initX};
while (T <= 100) {
  T = T + N;
  N = N + X;
  X = X + 5;
}`}</pre>
            <div className="space-y-2 rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                <span className="text-blue-800">Tabel Pelacakan T, N, X</span>
                <span
                  className={`font-mono tabular-nums ${
                    finalT === 120 ? 'text-emerald-700' : 'text-slate-800'
                  }`}
                >
                  T saat ini: {finalT} {finalT > 100 ? '(> 100 · Selesai)' : '(<= 100 · Lanjut)'}
                </span>
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-2.5 py-1.5">Putaran</th>
                      <th className="px-2.5 py-1.5">T (Sebelum)</th>
                      <th className="px-2.5 py-1.5">T = T + N</th>
                      <th className="px-2.5 py-1.5">N = N + X</th>
                      <th className="px-2.5 py-1.5">X = X + 5</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {visibleTnx.map((row) => (
                      <tr key={row.round} className={row.tAfter > 100 ? 'bg-amber-50' : ''}>
                        <td className="px-2.5 py-1">{row.round}</td>
                        <td className="px-2.5 py-1 text-slate-600">{row.tBefore}</td>
                        <td className="px-2.5 py-1 font-bold text-blue-800">{row.tAfter}</td>
                        <td className="px-2.5 py-1">{row.nAfter}</td>
                        <td className="px-2.5 py-1">{row.xAfter}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4 space-y-2">
              <p className="text-xs font-semibold text-blue-800">
                WHILE (Uji Kondisi di Awal: while (i &gt; 0))
              </p>
              <pre className="rounded-lg bg-slate-900 p-3 font-mono text-xs text-blue-200">{`int i = ${startI};
while (i > 0) {
  cout << i << " ";
  i--;
}`}</pre>
              <p className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                Output ({whileOutputs.length}x):{' '}
                {whileOutputs.length > 0 ? whileOutputs.join(' ') : '(Kosong · Kondisi awal FALSE)'}
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-4 space-y-2">
              <p className="text-xs font-semibold text-amber-900">
                DO ... WHILE (Uji Kondisi di Akhir: while (i &gt; 0);)
              </p>
              <pre className="rounded-lg bg-slate-900 p-3 font-mono text-xs text-amber-200">{`int i = ${startI};
do {
  cout << i << " ";
  i--;
} while (i > 0);`}</pre>
              <p className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                Output ({doWhileOutputs.length}x): {doWhileOutputs.join(' ')}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.evalTag}</p>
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
              {chosenOption.isCorrect ? 'Evaluasi Akurat (+65 XP)' : 'Pelacakan Kondisi Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < LOOP_STAGE3_CHALLENGES.length - 1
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
