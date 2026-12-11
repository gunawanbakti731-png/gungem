import { ArrowRight, Calculator, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CPP_STAGE2_CHALLENGES,
  CppCompilerMeters,
} from '../../data/cppLabCurriculum';
import { CppCompilerMeter } from './CppCompilerMeter';

interface CppStage2ArithmeticProps {
  meters: CppCompilerMeters;
  onUpdateMeters: (delta: CppCompilerMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const ARITHMETIC_PRESETS = [
  {
    id: 'expr1',
    code: '10 + 4 * 2 / 4',
    result: 12,
    steps: [
      '1. Prioritas * dan / lebih tinggi dari +, evaluasi kiri ke kanan: 4 * 2 = 8',
      '2. Lanjutkan pembagian bulat: 8 / 4 = 2',
      '3. Terakhir penjumlahan: 10 + 2 = 12',
    ],
  },
  {
    id: 'expr2',
    code: '(10 + 4) * 2 / 4',
    result: 7,
    steps: [
      '1. Tanda kurung (...) diprioritaskan paling awal: (10 + 4) = 14',
      '2. Perkalian dari kiri: 14 * 2 = 28',
      '3. Pembagian bulat: 28 / 4 = 7',
    ],
  },
  {
    id: 'mod1',
    code: '20 % 3 * 2',
    result: 4,
    steps: [
      '1. Operator % dan * setingkat, kerjakan dari kiri: 20 % 3 = 2 (sisa bagi)',
      '2. Kalikan hasil sisa bagi dengan 2: 2 * 2 = 4',
    ],
  },
  {
    id: 'mod2',
    code: '20 % (3 * 2)',
    result: 2,
    steps: [
      '1. Tanda kurung (...) dievaluasi lebih dulu: (3 * 2) = 6',
      '2. Hitung sisa bagi: 20 % 6 = 2 (karena 6 * 3 = 18, sisa 2)',
    ],
  },
];

export function CppStage2Arithmetic({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CppStage2ArithmeticProps) {
  const [presetId, setPresetId] = useState<string>('expr1');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const activePreset =
    ARITHMETIC_PRESETS.find((item) => item.id === presetId) ?? ARITHMETIC_PRESETS[0];
  const current = CPP_STAGE2_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(70);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < CPP_STAGE2_CHALLENGES.length - 1) {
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
            <Calculator className="h-4 w-4 text-blue-600" />
            Pos 2 · Ruang Aritmatika &amp; Prioritas Operator C++
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{CPP_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Trace Urutan Operasi (+, -, *, /, %) &amp; Tanda Kurung
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Bandingkan perubahan hasil ekspresi int ketika tanda kurung ditambahkan pada Simulator Evaluasi di bawah.
        </p>
      </div>

      <CppCompilerMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {ARITHMETIC_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setPresetId(preset.id)}
              className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                presetId === preset.id
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-300'
              }`}
            >
              {preset.code}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-lg border border-slate-200 bg-slate-900 p-4 text-white lg:col-span-5">
            <p className="text-xs text-slate-400">Ekspresi Uji (int)</p>
            <p className="mt-1 font-mono text-lg font-bold text-amber-300">{activePreset.code}</p>
            <p className="mt-4 text-xs text-slate-400">Output Nilai Akhir</p>
            <p className="mt-1 font-mono text-3xl font-bold text-blue-300 tabular-nums">
              {activePreset.result}
            </p>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4 lg:col-span-7">
            <p className="text-xs font-semibold text-blue-700">Langkah Evaluasi Kompilator</p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {activePreset.steps.map((step) => (
                <li key={step} className="font-mono text-xs leading-relaxed sm:text-sm">
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.priorityTag}</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-sm font-semibold text-amber-200">
          {current.expressionPrompt}
        </pre>
        <p className="text-xs text-slate-500">{current.helperNote}</p>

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
              {chosenOption.isCorrect ? 'Kalkulasi Akurat (+70 XP)' : 'Urutan Prioritas Meleset'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < CPP_STAGE2_CHALLENGES.length - 1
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
