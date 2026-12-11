import { ArrowRight, CheckCircle2, Split, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BRANCH_STAGE2_CHALLENGES,
  BranchLogicMeters,
} from '../../data/branchCppCurriculum';
import { BranchLogicMeter } from './BranchLogicMeter';

interface BranchStage2ElseIfChainProps {
  meters: BranchLogicMeters;
  onUpdateMeters: (delta: BranchLogicMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function BranchStage2ElseIfChain({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: BranchStage2ElseIfChainProps) {
  const [traceMode, setTraceMode] = useState<'BILANGAN' | 'BANDING_IF'>('BILANGAN');
  const [inputX, setInputX] = useState<number>(0);
  const [nilaiGrade, setNilaiGrade] = useState<number>(90);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const labelBilangan =
    inputX > 0 ? 'Bilangan Positif' : inputX < 0 ? 'Bilangan Negatif' : 'Bilangan Nol';
  const gradeElseIf = nilaiGrade >= 85 ? 'A' : nilaiGrade >= 75 ? 'B' : nilaiGrade >= 60 ? 'C' : 'D';
  let gradeMultiIf = 'D';
  if (nilaiGrade >= 85) gradeMultiIf = 'A';
  if (nilaiGrade >= 75) gradeMultiIf = 'B';
  if (nilaiGrade >= 60) gradeMultiIf = 'C';

  const current = BRANCH_STAGE2_CHALLENGES[challengeIdx];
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
    if (challengeIdx < BRANCH_STAGE2_CHALLENGES.length - 1) {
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
            <Split className="h-4 w-4 text-blue-600" />
            Pos 2 · Persimpangan Banyak Kondisi (else if)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{BRANCH_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Rantai else if: Klasifikasi Bilangan x &amp; Perbandingan if Terpisah
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji nilai x (positif, negatif, nol) dan amati mengapa rantai else if mencegah penimpaan hasil dibanding if tunggal.
        </p>
      </div>

      <BranchLogicMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setTraceMode('BILANGAN')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                traceMode === 'BILANGAN'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Klasifikasi Bilangan x
            </button>
            <button
              type="button"
              onClick={() => setTraceMode('BANDING_IF')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                traceMode === 'BANDING_IF'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              else if vs 3 if Terpisah
            </button>
          </div>

          {traceMode === 'BILANGAN' ? (
            <div className="flex flex-wrap items-center gap-2">
              <label className="text-xs font-semibold text-slate-700" htmlFor="input-x-branch">
                Nilai x:
              </label>
              <input
                id="input-x-branch"
                type="number"
                value={inputX}
                onChange={(e) => setInputX(Number(e.target.value) || 0)}
                className="w-20 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-mono font-semibold text-slate-900 tabular-nums"
              />
              {[15, 0, -14].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInputX(preset)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                    inputX === preset
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  x = {preset}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-700">Nilai Uji:</span>
              {[90, 78, 62, 50].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setNilaiGrade(preset)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                    nilaiGrade === preset
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          )}
        </div>

        {traceMode === 'BILANGAN' ? (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs lg:col-span-7">
              <div
                className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                  inputX > 0 ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                <span>1. if (x &gt; 0) cout &lt;&lt; &quot;Bilangan Positif&quot;;</span>
                <span className="shrink-0 text-[11px] font-semibold">
                  {inputX > 0 ? 'TRUE · Jalan' : 'FALSE'}
                </span>
              </div>
              <div
                className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                  inputX < 0
                    ? 'bg-blue-600 text-white'
                    : inputX > 0
                      ? 'bg-slate-800 text-slate-500'
                      : 'bg-slate-800 text-slate-300'
                }`}
              >
                <span>2. else if (x &lt; 0) cout &lt;&lt; &quot;Bilangan Negatif&quot;;</span>
                <span className="shrink-0 text-[11px] font-semibold">
                  {inputX > 0 ? 'Dilewati' : inputX < 0 ? 'TRUE · Jalan' : 'FALSE'}
                </span>
              </div>
              <div
                className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                  inputX === 0 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-500'
                }`}
              >
                <span>3. else cout &lt;&lt; &quot;Bilangan Nol&quot;;</span>
                <span className="shrink-0 text-[11px] font-semibold">
                  {inputX === 0 ? 'AKTIF · Jalan' : 'Dilewati'}
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-blue-700">Output Klasifikasi</p>
                <p className="mt-2 font-mono text-sm font-bold text-slate-900">
                  x = {inputX} → &quot;{labelBilangan}&quot;
                </p>
              </div>
              <p className="mt-3 text-xs text-slate-600">
                {inputX > 0
                  ? 'Hanya 1 syarat diuji (x > 0 benar); else if dan else di bawahnya otomatis dilewati.'
                  : inputX < 0
                    ? 'Syarat 1 salah, syarat 2 (x < 0) benar; blok else dilewati.'
                    : 'Kedua syarat di atas salah sehingga alur jatuh ke blok penutup else.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4 space-y-2">
              <p className="font-bold text-blue-800">Rantai if ... else if ... else (Tepat)</p>
              <p className="font-mono text-slate-800">
                if (nilai &gt;= 85) &apos;A&apos; else if (&gt;= 75) &apos;B&apos; else if (&gt;= 60) &apos;C&apos;
              </p>
              <p className="font-mono text-sm font-bold text-blue-900 tabular-nums">
                Hasil untuk nilai {nilaiGrade}: Grade {gradeElseIf}
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 space-y-2">
              <p className="font-bold text-amber-900">3 Perintah if Terpisah (Rentan Bug)</p>
              <p className="font-mono text-amber-950">
                if (&gt;= 85) g=&apos;A&apos;; if (&gt;= 75) g=&apos;B&apos;; if (&gt;= 60) g=&apos;C&apos;;
              </p>
              <p className="font-mono text-sm font-bold text-red-700 tabular-nums">
                Hasil akhir tertimpa: Grade {gradeMultiIf}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.branchTag}</p>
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
              {chosenOption.isCorrect ? 'Rantai Tepat (+70 XP)' : 'Cek Alur Banyak Kondisi'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < BRANCH_STAGE2_CHALLENGES.length - 1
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
