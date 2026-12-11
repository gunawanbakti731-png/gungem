import { ArrowRight, Award, CheckCircle2, Repeat, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB5_BOSS_CHALLENGES,
  Bab5MasteryMeters,
} from '../../data/bab5CompetencyCurriculum';
import { Bab5Meter } from './Bab5Meter';

interface Bab5Stage5BossExamProps {
  meters: Bab5MasteryMeters;
  onUpdateMeters: (delta: Bab5MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function Bab5Stage5BossExam({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab5Stage5BossExamProps) {
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [showWhileHint, setShowWhileHint] = useState(false);
  const [results, setResults] = useState<Array<'correct' | 'wrong' | null>>(
    Array(BAB5_BOSS_CHALLENGES.length).fill(null),
  );

  const current = BAB5_BOSS_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;
  const correctTotal = results.filter((r) => r === 'correct').length;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);
    setResults((prev) => {
      const next = [...prev];
      next[idx] = opt.isCorrect ? 'correct' : 'wrong';
      return next;
    });
    if (opt.isCorrect) {
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    setShowWhileHint(false);
    if (idx < BAB5_BOSS_CHALLENGES.length - 1) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <Award className="h-4 w-4 text-amber-500" />
            Pos 5 · Sidang Akhir Uji Kompetensi Bab 5
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Soal {idx + 1}/{BAB5_BOSS_CHALLENGES.length} · Tepat: {correctTotal}/{BAB5_BOSS_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Evaluasi Paripurna 10 Butir Uji Kompetensi Bab 5 Pemrograman Terstruktur C++
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Selesaikan seluruh 10 tantangan Uji Kompetensi Bab 5 meliputi tipe data C++, variabel, deklarasi array 1D vs multidimensi, percabangan suhu &amp; Nested IF, perulangan FOR/DO WHILE/WHILE, serta Stack Push &amp; Pop.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {BAB5_BOSS_CHALLENGES.map((item, qIdx) => {
            const st = results[qIdx];
            const isCurrent = qIdx === idx;
            let numClass = 'border-slate-200 bg-slate-50 text-slate-500';
            if (st === 'correct') {
              numClass = 'border-emerald-400 bg-emerald-50 text-emerald-800';
            } else if (st === 'wrong') {
              numClass = 'border-red-300 bg-red-50 text-red-700';
            } else if (isCurrent) {
              numClass = 'border-blue-500 bg-blue-50 text-blue-800';
            }
            return (
              <span
                key={item.id}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-md border text-xs font-bold tabular-nums ${numClass}`}
              >
                {item.examNumber}
              </span>
            );
          })}
        </div>
      </div>

      <Bab5Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-blue-700">{current.topicTag}</p>
          {current.examNumber === 9 && (
            <button
              type="button"
              onClick={() => setShowWhileHint((v) => !v)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
            >
              <Repeat className="h-3.5 w-3.5" />
              {showWhileHint ? 'Tutup Tabel Trace' : 'Cek Tabel Trace T, N, X'}
            </button>
          )}
        </div>

        {current.examNumber === 9 && showWhileHint && (
          <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-3.5 font-mono text-xs text-slate-700 space-y-1 tabular-nums">
            <p className="font-sans font-bold text-blue-900">Pelacakan Langkah Demi Langkah:</p>
            <p>Awal: T = 0, N = 10, X = 10</p>
            <p>Iterasi 1 (0 &lt;= 100): T = 10, N = 20, X = 15</p>
            <p>Iterasi 2 (10 &lt;= 100): T = 30, N = 35, X = 20</p>
            <p>Iterasi 3 (30 &lt;= 100): T = 65, N = 55, X = 25</p>
            <p>Iterasi 4 (65 &lt;= 100): T = 65 + 55 → cek kondisi ulang</p>
          </div>
        )}

        <p className="text-sm leading-relaxed text-slate-700">{current.scenario}</p>
        {current.codeSnippet && (
          <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{current.codeSnippet}</code>
          </pre>
        )}
        <p className="text-base font-semibold text-slate-900">{current.question}</p>

        <div className="space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isChosen = selectedOptIdx === optIdx;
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
                onClick={() => handleSelect(optIdx)}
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
              {chosenOption.isCorrect
                ? 'Jawaban Uji Kompetensi Tepat (+60 XP)'
                : 'Jawaban Uji Kompetensi Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400"
              >
                {idx < BAB5_BOSS_CHALLENGES.length - 1
                  ? 'Soal Berikutnya'
                  : 'Selesaikan Uji Kompetensi Bab 5'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
