import { ArrowRight, Award, CheckCircle2, Code2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ALGO_BOSS_CHALLENGES,
  AlgoStabilityMeters,
} from '../../data/algoArchitectCurriculum';
import { AlgoStabilityMeter } from './AlgoStabilityMeter';

interface AlgoStage5BossSubprogramProps {
  meters: AlgoStabilityMeters;
  onUpdateMeters: (delta: AlgoStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function AlgoStage5BossSubprogram({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AlgoStage5BossSubprogramProps) {
  const [subMode, setSubMode] = useState<'FUNCTION' | 'PROCEDURE'>('FUNCTION');
  const [argAlas, setArgAlas] = useState(8);
  const [argTinggi, setArgTinggi] = useState(5);

  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = ALGO_BOSS_CHALLENGES[caseIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;
  const computedArea = (0.5 * argAlas * argTinggi).toFixed(1);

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
    if (caseIdx < ALGO_BOSS_CHALLENGES.length - 1) {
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
            Pos 5 (Boss Stage) · Sidang Arsitek Sub-Program
          </span>
          <span className="text-xs font-medium text-amber-900 tabular-nums">
            Sidang {caseIdx + 1}/{ALGO_BOSS_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Procedure vs Function, Variabel Global vs Lokal &amp; Evaluasi Terpadu
        </h2>
        <p className="mt-1 text-sm text-slate-700">
          Bandingkan eksekusi sub-program Function (`return`) vs Procedure (`void`) beserta ruang lingkup variabelnya, lalu selesaikan 3 kasus sidang akhir.
        </p>
      </div>

      <AlgoStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Code2 className="h-4 w-4 text-blue-600" />
            Simulator Sub-Program &amp; Parameter
          </span>
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setSubMode('FUNCTION')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold ${
                subMode === 'FUNCTION' ? 'bg-blue-600 text-white' : 'text-slate-700'
              }`}
            >
              Function (Return Nilai)
            </button>
            <button
              type="button"
              onClick={() => setSubMode('PROCEDURE')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold ${
                subMode === 'PROCEDURE' ? 'bg-amber-500 text-slate-950' : 'text-slate-700'
              }`}
            >
              Procedure (Tanpa Return)
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 text-xs">
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-semibold text-slate-800">Argumen Masukan Parameter:</p>
            <div className="flex flex-wrap gap-3 font-mono">
              <label className="flex items-center gap-2">
                <span>alas :</span>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={argAlas}
                  onChange={(e) => setArgAlas(Math.max(1, Number(e.target.value) || 1))}
                  className="w-16 rounded border border-slate-300 bg-white px-2 py-1 tabular-nums"
                />
              </label>
              <label className="flex items-center gap-2">
                <span>tinggi :</span>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={argTinggi}
                  onChange={(e) => setArgTinggi(Math.max(1, Number(e.target.value) || 1))}
                  className="w-16 rounded border border-slate-300 bg-white px-2 py-1 tabular-nums"
                />
              </label>
            </div>
            <div className="rounded border border-blue-200 bg-white p-3 font-mono">
              {subMode === 'FUNCTION' ? (
                <p className="text-blue-900">
                  Hasil <span className="font-bold">return</span> = {computedArea} (bisa disimpan ke variabel global `luas ← LuasSegitiga({argAlas}, {argTinggi})`)
                </p>
              ) : (
                <p className="text-amber-900">
                  Procedure `CetakLuas({argAlas}, {argTinggi})` langsung mencetak `{computedArea}` ke layar, TIDAK mengembalikan nilai ke ekspresi.
                </p>
              )}
            </div>
          </div>

          <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>
              {subMode === 'FUNCTION'
                ? `function LuasSegitiga(alas, tinggi : real) : real
  Deklarasi: hasil : real  // Variabel Lokal
begin
  hasil ← 0.5 * alas * tinggi
  return hasil
end`
                : `procedure CetakLuas(alas, tinggi : real)
  Deklarasi: hasil : real  // Variabel Lokal
begin
  hasil ← 0.5 * alas * tinggi
  write(hasil)  // Tanpa return
end`}
            </code>
          </pre>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <span className="text-xs font-semibold text-blue-700">{current.focusTag}</span>
        <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
          {current.scenario}
        </p>

        <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
          <code>{current.pseudoSnippet}</code>
        </pre>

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
                {caseIdx < ALGO_BOSS_CHALLENGES.length - 1
                  ? 'Sidang Berikutnya'
                  : 'Tuntaskan Misi Arsitek Logika'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
