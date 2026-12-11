import { ArrowRight, CheckCircle2, Clock, Play, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  SEQ_STAGE3_CHALLENGES,
  SeqIntegrityMeters,
} from '../../data/seqCppCurriculum';
import { SeqIntegrityMeter } from './SeqIntegrityMeter';

interface SeqStage3TimeConverterProps {
  meters: SeqIntegrityMeters;
  onUpdateMeters: (delta: SeqIntegrityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const TIME_PRESETS = [3728, 7325, 5420];

export function SeqStage3TimeConverter({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: SeqStage3TimeConverterProps) {
  const [inputSeconds, setInputSeconds] = useState<number>(3728);
  const [traceStep, setTraceStep] = useState<number>(4);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const jamVal = Math.floor(inputSeconds / 3600);
  const menitVal =
    jamVal > 0
      ? Math.floor((inputSeconds % (jamVal * 3600)) / 60)
      : Math.floor(inputSeconds / 60);
  const sisaDetikVal = inputSeconds - 3600 * jamVal - 60 * menitVal;

  const shownJam = traceStep >= 2 ? jamVal : null;
  const shownMenit = traceStep >= 3 ? menitVal : null;
  const shownDetik = traceStep >= 4 ? sisaDetikVal : traceStep >= 1 ? inputSeconds : null;

  const current = SEQ_STAGE3_CHALLENGES[challengeIdx];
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
    if (challengeIdx < SEQ_STAGE3_CHALLENGES.length - 1) {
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
            <Clock className="h-4 w-4 text-blue-600" />
            Pos 3 · Mesin Konversi Waktu (3728 Detik)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{SEQ_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Trace Konversi Detik → Jam, Menit &amp; Sisa Detik
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pilih nilai awal detik (bawaan 3728) lalu tekan Langkah Berikutnya untuk melacak perubahan isi variabel jam, menit, dan detik secara berurutan.
        </p>
      </div>

      <SeqIntegrityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">Input cin &gt;&gt; detik:</span>
            {TIME_PRESETS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setInputSeconds(val);
                  setTraceStep(4);
                }}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  inputSeconds === val
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                {val} detik
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTraceStep((s) => (s < 4 ? s + 1 : 4))}
              disabled={traceStep >= 4}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300"
            >
              <Play className="h-3.5 w-3.5" />
              Langkah Berikutnya
            </button>
            <button
              type="button"
              onClick={() => setTraceStep(1)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset ke Input
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-200 lg:col-span-7">
            <div className={traceStep === 1 ? 'rounded bg-blue-900/70 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              1. cin &gt;&gt; detik;  // detik = {inputSeconds}
            </div>
            <div className={traceStep === 2 ? 'rounded bg-blue-900/70 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              2. jam = detik / 3600;  // {inputSeconds} / 3600 = {jamVal}
            </div>
            <div className={traceStep === 3 ? 'rounded bg-blue-900/70 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              3. menit = (detik % (jam * 3600)) / 60;  // ({inputSeconds} % {jamVal * 3600}) / 60 = {menitVal}
            </div>
            <div className={traceStep === 4 ? 'rounded bg-blue-900/70 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              4. detik = detik - (3600 * jam) - (60 * menit);  // sisa = {sisaDetikVal}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 lg:col-span-5">
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-blue-700">jam</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {shownJam ?? '-'}
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-amber-800">menit</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {shownMenit ?? '-'}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-slate-700">detik</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {shownDetik ?? '-'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.traceTag}</p>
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
              {chosenOption.isCorrect ? 'Konversi Waktu Akurat (+75 XP)' : 'Cek Urutan Konversi'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < SEQ_STAGE3_CHALLENGES.length - 1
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
