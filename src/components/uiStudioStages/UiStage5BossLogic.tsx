import { ArrowRight, Award, CheckCircle2, RefreshCw, XCircle } from 'lucide-react';
import { useState } from 'react';
import { UI_BOSS_CASES, UiUsabilityMeters } from '../../data/uiStudioCurriculum';
import { UiUsabilityMeter } from './UiUsabilityMeter';

interface UiStage5BossLogicProps {
  meters: UiUsabilityMeters;
  onUpdateMeters: (delta: UiUsabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type LiquidColor = 'MERAH' | 'BIRU' | 'KOSONG';

export function UiStage5BossLogic({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: UiStage5BossLogicProps) {
  const [glassA, setGlassA] = useState<LiquidColor>('MERAH');
  const [glassB, setGlassB] = useState<LiquidColor>('BIRU');
  const [glassC, setGlassC] = useState<LiquidColor>('KOSONG');
  const [swapStep, setSwapStep] = useState<number>(0);

  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = UI_BOSS_CASES[caseIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;
  const swapComplete = glassA === 'BIRU' && glassB === 'MERAH' && glassC === 'KOSONG';

  const runSwapStep = (stepNumber: 1 | 2 | 3) => {
    if (stepNumber === 1 && swapStep === 0) {
      setGlassC(glassA);
      setGlassA('KOSONG');
      setSwapStep(1);
    } else if (stepNumber === 2 && swapStep === 1) {
      setGlassA(glassB);
      setGlassB('KOSONG');
      setSwapStep(2);
    } else if (stepNumber === 3 && swapStep === 2) {
      setGlassB(glassC);
      setGlassC('KOSONG');
      setSwapStep(3);
    }
  };

  const resetGlasses = () => {
    setGlassA('MERAH');
    setGlassB('BIRU');
    setGlassC('KOSONG');
    setSwapStep(0);
  };

  const renderLiquidBox = (label: string, color: LiquidColor) => {
    const colorClass =
      color === 'MERAH'
        ? 'border-red-300 bg-red-100 text-red-900'
        : color === 'BIRU'
          ? 'border-blue-300 bg-blue-100 text-blue-900'
          : 'border-dashed border-slate-300 bg-slate-50 text-slate-500';
    return (
      <div className={`rounded-lg border p-3 text-center ${colorClass}`}>
        <p className="text-xs font-bold">{label}</p>
        <p className="mt-1 text-xs font-semibold">
          {color === 'MERAH' ? 'Isi: Merah' : color === 'BIRU' ? 'Isi: Biru' : 'Kosong'}
        </p>
      </div>
    );
  };

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(85);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (caseIdx < UI_BOSS_CASES.length - 1) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900">
            <Award className="h-4 w-4 text-amber-600" />
            Pos 5 (Boss Stage) · Sidang Direktur UI &amp; Logika Dasar Algoritma
          </span>
          <span className="text-xs font-medium text-amber-900 tabular-nums">
            Studi Kasus {caseIdx + 1}/{UI_BOSS_CASES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Evaluasi Lintas Perangkat &amp; Simulasi Algoritma Pemrograman
        </h2>
        <p className="mt-1 text-sm text-slate-700">
          Jalankan simulasi algoritma menukar dua gelas berwarna dengan gelas bantu, lalu pecahkan 3 studi kasus akhir arsitektur UI desktop–mobile serta logika perintah terurut.
        </p>
      </div>

      <UiUsabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-blue-700">
            Simulasi Algoritma Dasar: Menukar Isi Gelas A (Merah) &amp; Gelas B (Biru)
          </p>
          <button
            type="button"
            onClick={resetGlasses}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset Gelas
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {renderLiquidBox('Gelas A', glassA)}
          {renderLiquidBox('Gelas B', glassB)}
          {renderLiquidBox('Gelas Bantu C', glassC)}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={swapStep !== 0}
            onClick={() => runSwapStep(1)}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
              swapStep === 0
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'border border-slate-200 bg-slate-100 text-slate-400'
            }`}
          >
            Langkah 1: Tuang A → C
          </button>
          <button
            type="button"
            disabled={swapStep !== 1}
            onClick={() => runSwapStep(2)}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
              swapStep === 1
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'border border-slate-200 bg-slate-100 text-slate-400'
            }`}
          >
            Langkah 2: Tuang B → A
          </button>
          <button
            type="button"
            disabled={swapStep !== 2}
            onClick={() => runSwapStep(3)}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
              swapStep === 2
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'border border-slate-200 bg-slate-100 text-slate-400'
            }`}
          >
            Langkah 3: Tuang C → B
          </button>
          {swapComplete && (
            <span className="text-xs font-semibold text-emerald-700">
              Berhasil! Isi Gelas A kini Biru dan Gelas B kini Merah tanpa saling menimpa.
            </span>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-blue-700">{current.focusTag}</span>
          <span className="text-xs font-medium text-slate-500">{current.deviceScope}</span>
        </div>
        <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
          {current.caseBrief}
        </p>
        <p className="mt-3 text-sm font-semibold text-slate-900">{current.question}</p>

        <div className="mt-4 space-y-2.5">
          {current.options.map((opt, idx) => {
            const selected = selectedOptIdx === idx;
            const showCorrect = selectedOptIdx !== null && opt.isCorrect;
            const showWrong = selected && !opt.isCorrect;
            return (
              <button
                key={opt.label}
                type="button"
                disabled={selectedOptIdx !== null}
                onClick={() => handleSelect(idx)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  showCorrect
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                    : showWrong
                      ? 'border-red-400 bg-red-50 text-red-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`mt-4 rounded-lg border p-4 text-sm ${
              chosenOption.isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            <div className="flex items-start gap-2">
              {chosenOption.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              )}
              <p>{chosenOption.explanation}</p>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {caseIdx < UI_BOSS_CASES.length - 1
                  ? 'Kasus Sidang Berikutnya'
                  : 'Tuntaskan Misi Studio UI'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
