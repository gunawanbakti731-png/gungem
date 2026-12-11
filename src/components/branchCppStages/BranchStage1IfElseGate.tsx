import { ArrowRight, CheckCircle2, GitFork, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BRANCH_STAGE1_CHALLENGES,
  BranchLogicMeters,
} from '../../data/branchCppCurriculum';
import { BranchLogicMeter } from './BranchLogicMeter';

interface BranchStage1IfElseGateProps {
  meters: BranchLogicMeters;
  onUpdateMeters: (delta: BranchLogicMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function BranchStage1IfElseGate({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: BranchStage1IfElseGateProps) {
  const [simMode, setSimMode] = useState<'KELULUSAN' | 'DISKON'>('KELULUSAN');
  const [nilaiUji, setNilaiUji] = useState<number>(70);
  const [nominalBelanja, setNominalBelanja] = useState<number>(1000000);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const isLulus = nilaiUji > 70;
  const diskonPayungAktif = nominalBelanja > 10000;
  const diskonBesar = nominalBelanja >= 1000000 ? 0.2 : nominalBelanja >= 100000 ? 0.1 : 0;
  const nilaiDiskon = Math.round(nominalBelanja * diskonBesar);
  const totalBayar = nominalBelanja - nilaiDiskon;

  const current = BRANCH_STAGE1_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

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
    if (challengeIdx < BRANCH_STAGE1_CHALLENGES.length - 1) {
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
            <GitFork className="h-4 w-4 text-blue-600" />
            Pos 1 · Gerbang Satu &amp; Dua Kondisi (if / if-else)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{BRANCH_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Branch Tracer: Kasus Batas Nilai &amp; Diskon Majemuk
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Masukkan atau pilih nilai uji di bawah untuk melihat cabang mana yang bernilai true atau false saat dieksekusi C++.
        </p>
      </div>

      <BranchLogicMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setSimMode('KELULUSAN')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                simMode === 'KELULUSAN'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Uji Batas Kelulusan (nilai &gt; 70)
            </button>
            <button
              type="button"
              onClick={() => setSimMode('DISKON')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                simMode === 'DISKON'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Uji Diskon &amp; Bonus Payung
            </button>
          </div>

          {simMode === 'KELULUSAN' ? (
            <div className="flex flex-wrap items-center gap-2">
              <label className="text-xs font-semibold text-slate-700" htmlFor="nilai-uji-input">
                Input nilai:
              </label>
              <input
                id="nilai-uji-input"
                type="number"
                value={nilaiUji}
                onChange={(e) => setNilaiUji(Number(e.target.value) || 0)}
                className="w-20 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-mono font-semibold text-slate-900 tabular-nums"
              />
              {[65, 70, 71, 85].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setNilaiUji(preset)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                    nilaiUji === preset
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <label className="text-xs font-semibold text-slate-700" htmlFor="nominal-uji-input">
                Nominal (Rp):
              </label>
              <input
                id="nominal-uji-input"
                type="number"
                step={5000}
                value={nominalBelanja}
                onChange={(e) => setNominalBelanja(Math.max(0, Number(e.target.value) || 0))}
                className="w-28 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-mono font-semibold text-slate-900 tabular-nums"
              />
              {[8500, 15000, 100000, 1000000, 2000000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setNominalBelanja(preset)}
                  className={`whitespace-nowrap shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                    nominalBelanja === preset
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {preset.toLocaleString('id-ID')}
                </button>
              ))}
            </div>
          )}
        </div>

        {simMode === 'KELULUSAN' ? (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs lg:col-span-7">
              <div className="rounded px-2.5 py-1 text-slate-300">
                1. int nilai = {nilaiUji};
              </div>
              <div
                className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                  isLulus ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                <span>2. if (nilai &gt; 70) &#123; cout &lt;&lt; &quot;Lulus&quot;; &#125;</span>
                <span className="shrink-0 text-[11px] font-semibold">
                  {isLulus ? 'TRUE · Jalan' : 'FALSE · Lewat'}
                </span>
              </div>
              <div
                className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                  !isLulus ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                }`}
              >
                <span>3. else &#123; cout &lt;&lt; &quot;Tidak Lulus&quot;; &#125;</span>
                <span className="shrink-0 text-[11px] font-semibold">
                  {!isLulus ? 'AKTIF · Jalan' : 'Dilewati'}
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-blue-700">Hasil Trace Eksekusi</p>
                <p className="mt-2 font-mono text-sm font-bold text-slate-900 tabular-nums">
                  ({nilaiUji} &gt; 70) bernilai {isLulus ? 'TRUE' : 'FALSE'}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-800">
                  Output Layar: &quot;{isLulus ? 'Lulus' : 'Tidak Lulus'}&quot;
                </p>
              </div>
              <p className="mt-3 text-xs text-slate-600">
                {nilaiUji === 70
                  ? 'Perhatikan kasus batas 70: karena operatornya >, 70 > 70 bernilai false sehingga masuk ke cabang else!'
                  : 'Blok if dan else tidak pernah berjalan bersamaan dalam satu eksekusi.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs lg:col-span-7">
              <div className="rounded px-2.5 py-1 text-slate-300">
                1. long belanja = {nominalBelanja.toLocaleString('id-ID')};
              </div>
              <div
                className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                  diskonPayungAktif ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                <span>2. if (belanja &gt; 10000) &#123; bonus = &quot;Payung&quot;; &#125;</span>
                <span className="shrink-0 text-[11px] font-semibold">
                  {diskonPayungAktif ? 'TRUE · Dapat' : 'FALSE · Lewat'}
                </span>
              </div>
              <div
                className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                  nominalBelanja >= 100000 ? 'bg-blue-600 text-white' : 'bg-amber-500 text-slate-950'
                }`}
              >
                <span>
                  3. {nominalBelanja >= 1000000
                    ? 'if (belanja >= 1000000) diskon = 20%;'
                    : nominalBelanja >= 100000
                      ? 'else if (belanja >= 100000) diskon = 10%;'
                      : 'else diskon = 0%;'}
                </span>
                <span className="shrink-0 text-[11px] font-semibold">
                  {Math.round(diskonBesar * 100)}% Aktif
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-5">
              <div className="space-y-1 text-xs">
                <p className="font-semibold text-blue-700">Hasil Variabel Memori</p>
                <p className="font-mono font-semibold text-slate-900 tabular-nums">
                  Bonus: {diskonPayungAktif ? '"Payung"' : '"Tidak Ada"'}
                </p>
                <p className="font-mono font-semibold text-slate-900 tabular-nums">
                  Diskon: Rp {nilaiDiskon.toLocaleString('id-ID')} ({Math.round(diskonBesar * 100)}%)
                </p>
                <p className="font-mono font-bold text-blue-800 tabular-nums">
                  Total Bayar: Rp {totalBayar.toLocaleString('id-ID')}
                </p>
              </div>
              <p className="mt-3 text-xs text-slate-600">
                Pernyataan majemuk di dalam &#123; ... &#125; dijalankan serentak jika syarat bernilai true.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.focusTag}</p>
        <p className="text-base font-semibold leading-relaxed text-slate-900">{current.question}</p>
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
              {chosenOption.isCorrect ? 'Jalur Tepat (+65 XP)' : 'Evaluasi Cabang Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < BRANCH_STAGE1_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 1'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
