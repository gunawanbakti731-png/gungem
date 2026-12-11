import { ArrowRight, CheckCircle2, Play, RotateCcw, Terminal, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  SEQ_BOSS_CHALLENGES,
  SeqIntegrityMeters,
} from '../../data/seqCppCurriculum';
import { SeqIntegrityMeter } from './SeqIntegrityMeter';

interface SeqStage5BossSequentialProps {
  meters: SeqIntegrityMeters;
  onUpdateMeters: (delta: SeqIntegrityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function SeqStage5BossSequential({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: SeqStage5BossSequentialProps) {
  const [initP, setInitP] = useState(4);
  const [stepIdx, setStepIdx] = useState(4);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const l = 2;
  const t = 3;
  const volResult = initP * l * t;
  const updatedP = initP + 1;
  const lpResult = 2 * updatedP * l + 2 * updatedP * t + 2 * l * t;

  const current = SEQ_BOSS_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(90);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < SEQ_BOSS_CHALLENGES.length - 1) {
      setChallengeIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <Terminal className="h-4 w-4 text-amber-600" />
            Pos 5 (Boss) · Sidang Arsitek Program Sekuensial
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{SEQ_BOSS_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Debugger Sekuensial Step-by-Step &amp; Audit Studi Kasus C++
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Amati perubahan nilai variabel p, vol, dan lp baris demi baris pada Debugger Sekuensial di bawah sebelum menuntaskan 4 kasus sidang akhir.
        </p>
      </div>

      <SeqIntegrityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-700">Pilih nilai awal p:</span>
            {[3, 4, 5].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setInitP(val);
                  setStepIdx(4);
                }}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                  initP === val
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                p = {val}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIdx((s) => Math.min(4, s + 1))}
              disabled={stepIdx >= 4}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300"
            >
              <Play className="h-3.5 w-3.5" />
              Eksekusi Baris Berikutnya
            </button>
            <button
              type="button"
              onClick={() => setStepIdx(1)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Step
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-1 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-200 lg:col-span-7">
            <div className={stepIdx === 1 ? 'rounded bg-blue-900/70 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              1. int p = {initP}, l = 2, t = 3;
            </div>
            <div className={stepIdx === 2 ? 'rounded bg-blue-900/70 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              2. int vol = p * l * t;  // {initP} * 2 * 3 = {volResult}
            </div>
            <div className={stepIdx === 3 ? 'rounded bg-blue-900/70 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              3. p = p + 1;  // p berubah menjadi {updatedP}
            </div>
            <div className={stepIdx === 4 ? 'rounded bg-blue-900/70 px-2 py-1 text-amber-300' : 'px-2 py-1'}>
              4. int lp = (2*p*l)+(2*p*t)+(2*l*t);  // pakai p={updatedP} → {lpResult}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 lg:col-span-5">
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-blue-700">p aktif</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {stepIdx >= 3 ? updatedP : initP}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-slate-700">vol</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {stepIdx >= 2 ? volResult : '-'}
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-3 text-center">
              <p className="font-mono text-xs font-semibold text-amber-800">lp</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {stepIdx >= 4 ? lpResult : '-'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.focusTag}</p>
        <p className="text-sm text-slate-600">{current.scenario}</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200">
          {current.codeSnippet}
        </pre>
        <p className="text-base font-semibold text-slate-900">{current.question}</p>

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
              {chosenOption.isCorrect ? 'Audit Sekuensial Tepat (+90 XP)' : 'Cek Alur Baris Sekuensial'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                {challengeIdx < SEQ_BOSS_CHALLENGES.length - 1
                  ? 'Sidang Berikutnya'
                  : 'Selesaikan Misi Jalur Sekuensial'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
