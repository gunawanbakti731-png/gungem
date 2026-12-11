import { ArrowRight, CheckCircle2, GitCompare, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CPP_STAGE3_CHALLENGES,
  CppCompilerMeters,
} from '../../data/cppLabCurriculum';
import { CppCompilerMeter } from './CppCompilerMeter';

interface CppStage3RelationalLogicProps {
  meters: CppCompilerMeters;
  onUpdateMeters: (delta: CppCompilerMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type RelOp = '>' | '<' | '>=' | '<=' | '==' | '!=';

export function CppStage3RelationalLogic({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CppStage3RelationalLogicProps) {
  const [valX, setValX] = useState(10);
  const [valY, setValY] = useState(15);
  const [relOp, setRelOp] = useState<RelOp>('<');
  const [condB, setCondB] = useState<boolean>(true);
  const [logicGate, setLogicGate] = useState<'&&' | '||'>('&&');

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const relResultBool =
    relOp === '>'
      ? valX > valY
      : relOp === '<'
        ? valX < valY
        : relOp === '>='
          ? valX >= valY
          : relOp === '<='
            ? valX <= valY
            : relOp === '=='
              ? valX === valY
              : valX !== valY;

  const relBit = relResultBool ? 1 : 0;
  const condBBit = condB ? 1 : 0;
  const combinedBit =
    logicGate === '&&' ? (relResultBool && condB ? 1 : 0) : relResultBool || condB ? 1 : 0;

  const current = CPP_STAGE3_CHALLENGES[challengeIdx];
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
    if (challengeIdx < CPP_STAGE3_CHALLENGES.length - 1) {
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
            <GitCompare className="h-4 w-4 text-blue-600" />
            Pos 3 · Gerbang Relasi &amp; Ekspresi Logika (&& / ||)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{CPP_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Uji Operator Relasi (&gt;, &lt;, ==, !=) &amp; Gerbang AND / OR
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Atur nilai input x, y, operator relasi, dan kondisi kedua untuk melihat output boolean C++ (1 = true, 0 = false).
        </p>
      </div>

      <CppCompilerMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Nilai x</span>
                  <span className="font-mono text-blue-700 tabular-nums">{valX}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={25}
                  value={valX}
                  onChange={(e) => setValX(Number(e.target.value))}
                  aria-label="Nilai x"
                  className="mt-2 w-full accent-blue-600"
                />
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Nilai y</span>
                  <span className="font-mono text-blue-700 tabular-nums">{valY}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={25}
                  value={valY}
                  onChange={(e) => setValY(Number(e.target.value))}
                  aria-label="Nilai y"
                  className="mt-2 w-full accent-blue-600"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">Operator Relasi:</span>
              {(['>', '<', '>=', '<=', '==', '!='] as RelOp[]).map((op) => (
                <button
                  key={op}
                  type="button"
                  onClick={() => setRelOp(op)}
                  className={`whitespace-nowrap shrink-0 rounded-md border px-2.5 py-1 font-mono text-xs font-bold transition-colors ${
                    relOp === op
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                {(['&&', '||'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setLogicGate(g)}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1 font-mono text-xs font-bold transition-colors ${
                      logicGate === g
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    {g} ({g === '&&' ? 'AND' : 'OR'})
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCondB((prev) => !prev)}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  condB
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-slate-300 bg-slate-100 text-slate-700'
                }`}
              >
                aksesAdmin = {condBBit} ({condB ? 'true' : 'false'})
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-100 lg:col-span-5">
            <p className="text-slate-400">Output Konsol C++ (cout)</p>
            <p className="mt-2 text-amber-200">
              ({valX} {relOp} {valY}) → <span className="font-bold text-white">{relBit}</span>
            </p>
            <p className="mt-1 text-blue-200">
              ({valX} {relOp} {valY}) {logicGate} ({condBBit}) →{' '}
              <span className="text-lg font-bold text-amber-300">{combinedBit}</span>
            </p>
            <p className="mt-3 text-slate-400">
              Status Akhir: {combinedBit === 1 ? 'TRUE (1 · Memenuhi Syarat)' : 'FALSE (0 · Tidak Memenuhi)'}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.gateTag}</p>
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
              {chosenOption.isCorrect ? 'Evaluasi Logika Benar (+75 XP)' : 'Cek Gerbang Relasi'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < CPP_STAGE3_CHALLENGES.length - 1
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
