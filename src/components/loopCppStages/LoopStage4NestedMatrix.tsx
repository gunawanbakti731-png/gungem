import { ArrowRight, CheckCircle2, Grid, Play, RotateCcw, StepForward, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  LOOP_STAGE4_CHALLENGES,
  LoopStabilityMeters,
} from '../../data/loopCppCurriculum';
import { LoopStabilityMeter } from './LoopStabilityMeter';

interface LoopStage4NestedMatrixProps {
  meters: LoopStabilityMeters;
  onUpdateMeters: (delta: LoopStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

interface CellStep {
  x: number;
  y: number;
  char: string;
}

export function LoopStage4NestedMatrix({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: LoopStage4NestedMatrixProps) {
  const [pattern, setPattern] = useState<'MATRIX' | 'TRIANGLE'>('MATRIX');
  const [loopSyntax, setLoopSyntax] = useState<'FOR' | 'WHILE' | 'DOWHILE'>('FOR');
  const [rows, setRows] = useState<number>(3);
  const [cols, setCols] = useState<number>(4);
  const [revealedCells, setRevealedCells] = useState<number>(12);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const cells = useMemo<CellStep[]>(() => {
    const out: CellStep[] = [];
    for (let x = 1; x <= rows; x++) {
      const colLimit = pattern === 'MATRIX' ? cols : x;
      for (let y = 1; y <= colLimit; y++) {
        out.push({
          x,
          y,
          char: pattern === 'MATRIX' ? String(y) : '#',
        });
      }
    }
    return out;
  }, [pattern, rows, cols]);

  const activeCount = Math.min(revealedCells, cells.length);
  const activeCells = cells.slice(0, activeCount);
  const lastCell = activeCells[activeCells.length - 1] ?? null;

  const renderedLines = useMemo(() => {
    const lineMap = new Map<number, string>();
    for (const c of activeCells) {
      lineMap.set(c.x, (lineMap.get(c.x) ?? '') + c.char);
    }
    return Array.from({ length: rows }, (_, i) => lineMap.get(i + 1) ?? '');
  }, [activeCells, rows]);

  const codePreview = useMemo(() => {
    const innerCond = pattern === 'MATRIX' ? `y <= ${cols}` : 'y <= x';
    const printChar = pattern === 'MATRIX' ? 'y' : '"#"';
    if (loopSyntax === 'FOR') {
      return `for (int x = 1; x <= ${rows}; x++) {\n  for (int y = 1; ${innerCond}; y++) {\n    cout << ${printChar};\n  }\n  cout << endl;\n}`;
    }
    if (loopSyntax === 'WHILE') {
      return `int x = 1;\nwhile (x <= ${rows}) {\n  int y = 1;\n  while (${innerCond}) {\n    cout << ${printChar};\n    y++;\n  }\n  cout << endl;\n  x++;\n}`;
    }
    return `int x = 1;\ndo {\n  int y = 1;\n  do {\n    cout << ${printChar};\n    y++;\n  } while (${innerCond});\n  cout << endl;\n  x++;\n} while (x <= ${rows});`;
  }, [pattern, loopSyntax, rows, cols]);

  const current = LOOP_STAGE4_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handlePatternSwitch = (nextPattern: 'MATRIX' | 'TRIANGLE') => {
    setPattern(nextPattern);
    if (nextPattern === 'TRIANGLE') {
      setRows(4);
      setRevealedCells(10);
    } else {
      setRows(3);
      setCols(4);
      setRevealedCells(12);
    }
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
    if (challengeIdx < LOOP_STAGE4_CHALLENGES.length - 1) {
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
            <Grid className="h-4 w-4 text-blue-600" />
            Pos 4 · Matriks Perulangan Bersarang (Nested Loop)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{LOOP_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Nested Loop: Pelacak Baris (x) &amp; Kolom (y)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Ubah bentuk Nested FOR, Nested WHILE, maupun Nested DO WHILE dan amati bagaimana setiap 1 putaran baris x memicu putaran penuh kolom y.
        </p>
      </div>

      <LoopStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => handlePatternSwitch('MATRIX')}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  pattern === 'MATRIX'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Matriks 1234 (3×4)
              </button>
              <button
                type="button"
                onClick={() => handlePatternSwitch('TRIANGLE')}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  pattern === 'TRIANGLE'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Segitiga Simbol #
              </button>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(['FOR', 'WHILE', 'DOWHILE'] as const).map((syn) => (
                <button
                  key={syn}
                  type="button"
                  onClick={() => setLoopSyntax(syn)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    loopSyntax === syn
                      ? 'bg-white text-amber-800 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Nested {syn === 'DOWHILE' ? 'DO WHILE' : syn}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRevealedCells((c) => Math.min(cells.length, c + 1))}
              disabled={activeCount >= cells.length}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <StepForward className="h-3.5 w-3.5" />
              Sel +1
            </button>
            <button
              type="button"
              onClick={() => setRevealedCells(cells.length)}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Play className="h-3.5 w-3.5 text-blue-600" />
              Cetak Semua
            </button>
            <button
              type="button"
              onClick={() => setRevealedCells(0)}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200 lg:col-span-6">
            {codePreview}
          </pre>

          <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                <span className="text-blue-800">Keluaran Konsol Baris-demi-Baris</span>
                <span className="font-mono text-slate-700 tabular-nums">
                  {lastCell
                    ? `Posisi Terakhir: x=${lastCell.x}, y=${lastCell.y} (${activeCount}/${cells.length})`
                    : '0 sel tercetak'}
                </span>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-sm font-bold tracking-widest text-emerald-300 tabular-nums">
                {renderedLines.map((line, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-[11px] font-normal tracking-normal text-slate-500">
                      x={i + 1}:
                    </span>
                    <span>{line || '·'}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-600">
              {pattern === 'MATRIX'
                ? `Total eksekusi inner loop: ${rows} baris × ${cols} kolom = ${cells.length} karakter tercetak.`
                : `Syarat y <= x membuat tiap baris mencetak simbol # sebanyak nomor barisnya (total ${cells.length} karakter).`}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.matrixTag}</p>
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
              {chosenOption.isCorrect ? 'Matriks Terkendali (+65 XP)' : 'Koordinat Nested Loop Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < LOOP_STAGE4_CHALLENGES.length - 1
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
