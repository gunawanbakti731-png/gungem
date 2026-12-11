import { ArrowRight, Award, Calculator, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB4_BOSS_CHALLENGES,
  Bab4MasteryMeters,
} from '../../data/bab4CompetencyCurriculum';
import { Bab4Meter } from './Bab4Meter';

interface Bab4Stage5BossExamProps {
  meters: Bab4MasteryMeters;
  onUpdateMeters: (delta: Bab4MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function Bab4Stage5BossExam({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab4Stage5BossExamProps) {
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [showCalcHint, setShowCalcHint] = useState(false);
  const [results, setResults] = useState<Array<'correct' | 'wrong' | null>>(
    Array(BAB4_BOSS_CHALLENGES.length).fill(null),
  );

  const current = BAB4_BOSS_CHALLENGES[idx];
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
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    setShowCalcHint(false);
    if (idx < BAB4_BOSS_CHALLENGES.length - 1) {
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
            Pos 5 · Sidang Akhir Uji Kompetensi Bab 4
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Soal {idx + 1}/{BAB4_BOSS_CHALLENGES.length} · Tepat: {correctTotal}/{BAB4_BOSS_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Evaluasi Paripurna 15 Butir Uji Kompetensi Bab 4 PPLG
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Tuntaskan seluruh 15 soal Uji Kompetensi Bab 4 meliputi DBMS, DDL, CASE, OS, Manajemen Aset Gim, UI/Additive/Legibility, Algoritma, hingga evaluasi aritmatika <code className="font-mono font-semibold text-slate-900">C = A + B * 2 / 4</code>.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {BAB4_BOSS_CHALLENGES.map((item, qIdx) => {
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

      <Bab4Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-blue-700">{current.topicTag}</p>
          {current.examNumber === 15 && (
            <button
              type="button"
              onClick={() => setShowCalcHint((v) => !v)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
            >
              <Calculator className="h-3.5 w-3.5" />
              {showCalcHint ? 'Tutup Urutan Operator' : 'Cek Urutan Operator'}
            </button>
          )}
        </div>

        {current.examNumber === 15 && showCalcHint && (
          <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-3.5 text-xs text-slate-700 space-y-1">
            <p className="font-bold text-blue-900">Aturan Prioritas Operator Aritmatika:</p>
            <p>
              Operator perkalian (<code className="font-mono">*</code>) dan pembagian (<code className="font-mono">/</code>) memiliki prioritas lebih tinggi daripada penjumlahan (<code className="font-mono">+</code>), dievaluasi dari kiri ke kanan sebelum dijumlahkan dengan <code className="font-mono">A</code>.
            </p>
          </div>
        )}

        <p className="text-sm leading-relaxed text-slate-700">{current.scenario}</p>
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
                ? 'Jawaban Uji Kompetensi Tepat (+40 XP)'
                : 'Jawaban Uji Kompetensi Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400"
              >
                {idx < BAB4_BOSS_CHALLENGES.length - 1
                  ? 'Soal Berikutnya'
                  : 'Selesaikan Uji Kompetensi Bab 4'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
