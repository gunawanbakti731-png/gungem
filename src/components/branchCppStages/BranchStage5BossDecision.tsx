import { ArrowRight, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BRANCH_BOSS_CHALLENGES,
  BranchLogicMeters,
} from '../../data/branchCppCurriculum';
import { BranchLogicMeter } from './BranchLogicMeter';

interface BranchStage5BossDecisionProps {
  meters: BranchLogicMeters;
  onUpdateMeters: (delta: BranchLogicMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function BranchStage5BossDecision({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: BranchStage5BossDecisionProps) {
  const [sandboxVal, setSandboxVal] = useState<number>(200000);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const traceSummary =
    sandboxVal < 0
      ? 'Masuk else luar -> Output: "Data Negatif"'
      : sandboxVal <= 200000
        ? `Masuk <= 200.000 -> jasa 10.000 + komisi 10% (${(sandboxVal * 0.1).toLocaleString('id-ID')}) = Rp ${(10000 + sandboxVal * 0.1).toLocaleString('id-ID')}`
        : sandboxVal <= 500000
          ? `Masuk <= 500.000 -> jasa 20.000 + komisi 15% (${(sandboxVal * 0.15).toLocaleString('id-ID')}) = Rp ${(20000 + sandboxVal * 0.15).toLocaleString('id-ID')}`
          : `Masuk > 500.000 -> jasa 30.000 + komisi 20% (${(sandboxVal * 0.2).toLocaleString('id-ID')}) = Rp ${(30000 + sandboxVal * 0.2).toLocaleString('id-ID')}`;

  const current = BRANCH_BOSS_CHALLENGES[challengeIdx];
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
    if (challengeIdx < BRANCH_BOSS_CHALLENGES.length - 1) {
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
            <ShieldCheck className="h-4 w-4 text-amber-600" />
            Pos 5 (Boss) · Sidang Arsitek Keputusan C++
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{BRANCH_BOSS_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Konsol Audit &amp; Prediksi Output Percabangan Terpadu C++
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Gunakan penguji cepat untuk memeriksa titik batas nilai, lalu selesaikan 4 tantangan audit percabangan C++.
        </p>
      </div>

      <BranchLogicMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-700">
            Penguji Cepat Titik Batas Nested IF (Salesman)
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {[-10000, 200000, 200001, 500000, 750000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setSandboxVal(preset)}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                  sandboxVal === preset
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {preset.toLocaleString('id-ID')}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-blue-200 bg-blue-50/60 px-4 py-3 font-mono text-xs font-semibold text-slate-900 tabular-nums">
          Input {sandboxVal.toLocaleString('id-ID')} → {traceSummary}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.focusTag}</p>
        <p className="text-sm text-slate-600">{current.scenario}</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200">
          {current.codeSnippet}
        </pre>
        <p className="text-base font-semibold leading-relaxed text-slate-900">{current.question}</p>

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
              {chosenOption.isCorrect ? 'Audit Keputusan Tepat (+90 XP)' : 'Cek Kembali Jalur Cabang'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                {challengeIdx < BRANCH_BOSS_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Sidang Akhir'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
