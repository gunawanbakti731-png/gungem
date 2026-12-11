import { ArrowRight, CheckCircle2, SlidersHorizontal, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BRANCH_STAGE4_CHALLENGES,
  BranchLogicMeters,
} from '../../data/branchCppCurriculum';
import { BranchLogicMeter } from './BranchLogicMeter';

interface BranchStage4SwitchControlProps {
  meters: BranchLogicMeters;
  onUpdateMeters: (delta: BranchLogicMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function BranchStage4SwitchControl({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: BranchStage4SwitchControlProps) {
  const [menuChoice, setMenuChoice] = useState<number>(2);
  const [useBreak, setUseBreak] = useState<boolean>(true);
  const [logicOp, setLogicOp] = useState<'AND' | 'OR'>('AND');
  const [statusVal, setStatusVal] = useState<number>(0);
  const [poinVal, setPoinVal] = useState<number>(90);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const getSwitchOutput = () => {
    if (useBreak) {
      if (menuChoice === 1) return 'Baru ';
      if (menuChoice === 2) return 'Simpan ';
      if (menuChoice === 3) return 'Keluar ';
      return 'Menu Tak Dikenal';
    }
    if (menuChoice === 1) return 'Baru Simpan Keluar Menu Tak Dikenal';
    if (menuChoice === 2) return 'Simpan Keluar Menu Tak Dikenal';
    if (menuChoice === 3) return 'Keluar Menu Tak Dikenal';
    return 'Menu Tak Dikenal';
  };

  const cond1 = statusVal === 1;
  const cond2 = poinVal >= 80;
  const gateResult = logicOp === 'AND' ? cond1 && cond2 : cond1 || cond2;

  const current = BRANCH_STAGE4_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(80);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < BRANCH_STAGE4_CHALLENGES.length - 1) {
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
            <SlidersHorizontal className="h-4 w-4 text-blue-600" />
            Pos 4 · Panel Kendali switch-case, break, default &amp; Operator
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{BRANCH_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator switch-case &amp; Gerbang Operator (&amp;&amp;, ||, == vs =)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji pilihan menu switch dengan atau tanpa kata kunci break, serta bandingkan hasil operator AND (&amp;&amp;) vs OR (||).
        </p>
      </div>

      <BranchLogicMeter meters={meters} />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">Panel switch (menu)</span>
            <button
              type="button"
              onClick={() => setUseBreak((b) => !b)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                useBreak
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
              }`}
            >
              {useBreak ? 'break: AKTIF' : 'break: DIHAPUS (Fall-through)'}
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[1, 2, 3, 9].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMenuChoice(m)}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                  menuChoice === m
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                menu = {m}
              </button>
            ))}
          </div>
          <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-xs text-slate-200">
            {`switch (${menuChoice}) {\n  case 1: cout << "Baru "; ${useBreak ? 'break;' : '// tanpa break!'}\n  case 2: cout << "Simpan "; ${useBreak ? 'break;' : '// tanpa break!'}\n  case 3: cout << "Keluar "; ${useBreak ? 'break;' : '// tanpa break!'}\n  default: cout << "Menu Tak Dikenal";\n}`}
          </pre>
          <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-xs">
            <span className="font-semibold text-blue-800">Output Layar: </span>
            <span className="font-mono font-bold text-slate-900">&quot;{getSwitchOutput()}&quot;</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">Gerbang Logika &amp;&amp; vs ||</span>
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(['AND', 'OR'] as const).map((op) => (
                <button
                  key={op}
                  type="button"
                  onClick={() => setLogicOp(op)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    logicOp === op
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {op === 'AND' ? 'AND (&&)' : 'OR (||)'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setStatusVal((s) => (s === 0 ? 1 : 0))}
              className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono font-semibold text-slate-800 hover:bg-slate-100"
            >
              status == 1? (kini {statusVal})
            </button>
            <button
              type="button"
              onClick={() => setPoinVal((p) => (p === 90 ? 60 : 90))}
              className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono font-semibold text-slate-800 hover:bg-slate-100"
            >
              poin &gt;= 80? (kini {poinVal})
            </button>
          </div>
          <div className="rounded-lg bg-slate-900 p-3 font-mono text-xs text-amber-200 space-y-1">
            <div>
              Syarat 1 (status == 1) → {cond1 ? 'TRUE' : 'FALSE'}
            </div>
            <div>
              Syarat 2 (poin &gt;= 80) → {cond2 ? 'TRUE' : 'FALSE'}
            </div>
            <div className="pt-1 font-bold text-white">
              Hasil ({logicOp === 'AND' ? '&&' : '||'}) → {gateResult ? 'TRUE (Blok if Jalan)' : 'FALSE (Blok if Lewat)'}
            </div>
          </div>
          <p className="text-xs text-slate-600">
            Ingat: pakai <span className="font-mono font-semibold text-slate-900">==</span> untuk membandingkan kesamaan, jangan tertukar dengan <span className="font-mono font-semibold text-slate-900">=</span> (penugasan).
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.controlTag}</p>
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
              {chosenOption.isCorrect ? 'Kendali Tepat (+80 XP)' : 'Cek Aturan Switch & Operator'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < BRANCH_STAGE4_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 4'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
