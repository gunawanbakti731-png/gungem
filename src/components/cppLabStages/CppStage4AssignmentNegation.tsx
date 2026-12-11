import { ArrowLeft, ArrowRight, CheckCircle2, Play, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CPP_STAGE4_CHALLENGES,
  CppCompilerMeters,
} from '../../data/cppLabCurriculum';
import { CppCompilerMeter } from './CppCompilerMeter';

interface CppStage4AssignmentNegationProps {
  meters: CppCompilerMeters;
  onUpdateMeters: (delta: CppCompilerMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function CppStage4AssignmentNegation({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CppStage4AssignmentNegationProps) {
  const [inputA, setInputA] = useState<number>(2);
  const [traceStep, setTraceStep] = useState<number>(3);
  const [prosesSelesai, setProsesSelesai] = useState<boolean>(false);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const valA = traceStep >= 1 ? inputA : null;
  const valB = traceStep >= 2 ? (inputA + 8 < 12 ? 1 : 0) : null;
  const valC = traceStep >= 3 && valB !== null ? (valB === 1 ? 0 : 1) : null;

  const current = CPP_STAGE4_CHALLENGES[challengeIdx];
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
    if (challengeIdx < CPP_STAGE4_CHALLENGES.length - 1) {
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
            <ArrowLeft className="h-4 w-4 text-blue-600" />
            Pos 4 · Ruang Penugasan Kanan-ke-Kiri &amp; Negasi (!)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{CPP_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Pelacak Operator Penugasan (=) Kanan → Kiri &amp; Penanda Status Bool
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Ubah nilai awal variabel a lalu jalankan langkah eksekusi untuk melihat cara sisi kanan dievaluasi sebelum disalin ke sisi kiri.
        </p>
      </div>

      <CppCompilerMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">Pilih nilai awal a:</span>
            {[2, 4, 6].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setInputA(val);
                  setTraceStep(3);
                }}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  inputA === val
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                a = {val}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTraceStep((s) => (s < 3 ? s + 1 : 3))}
              disabled={traceStep >= 3}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300"
            >
              <Play className="h-3.5 w-3.5" />
              Langkah Berikutnya
            </button>
            <button
              type="button"
              onClick={() => setTraceStep(0)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Trace
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-200 lg:col-span-6">
            <div className={traceStep === 1 ? 'rounded bg-blue-900/60 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              1. a = {inputA};  // {inputA} disalin ke a (kanan → kiri)
            </div>
            <div className={traceStep === 2 ? 'rounded bg-blue-900/60 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              2. b = (a + 8 &lt; 12);  // ({inputA} + 8 = {inputA + 8} &lt; 12) → {inputA + 8 < 12 ? 1 : 0}
            </div>
            <div className={traceStep === 3 ? 'rounded bg-blue-900/60 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              3. c = !(b);  // negasi dari {inputA + 8 < 12 ? 1 : 0}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 lg:col-span-6">
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-blue-700">Memori a</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {valA ?? '-'}
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-amber-800">Memori b</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {valB ?? '-'}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-slate-700">Memori c</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {valC ?? '-'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
          <div>
            <span className="font-mono font-semibold text-slate-800">
              bool prosesSelesai = {prosesSelesai ? 'true (1)' : 'false (0)'};
            </span>
            <span className="ml-2 text-slate-600">
              → !prosesSelesai = {prosesSelesai ? '0 (Sudah selesai)' : '1 (Masih berjalan)'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setProsesSelesai((prev) => !prev)}
            className="whitespace-nowrap shrink-0 rounded-lg border border-blue-200 bg-white px-3 py-1.5 font-semibold text-blue-700 transition-colors hover:bg-blue-50"
          >
            Ubah Status Bool
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.assignTag}</p>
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
              {chosenOption.isCorrect ? 'Trace Assignment Benar (+80 XP)' : 'Perhatikan Arah Assignment'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < CPP_STAGE4_CHALLENGES.length - 1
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
