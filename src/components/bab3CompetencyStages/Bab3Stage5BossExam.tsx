import { ArrowRight, Award, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB3_BOSS_CHALLENGES,
  Bab3ProcessMeters,
  Minimarket5W1HState,
} from '../../data/bab3CompetencyCurriculum';
import { Bab3Meter } from './Bab3Meter';
import { Minimarket5W1HCanvas } from './Minimarket5W1HCanvas';

interface Bab3Stage5BossExamProps {
  meters: Bab3ProcessMeters;
  canvas: Minimarket5W1HState;
  onUpdateMeters: (delta: Bab3ProcessMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function Bab3Stage5BossExam({
  meters,
  canvas,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab3Stage5BossExamProps) {
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [results, setResults] = useState<Array<'correct' | 'wrong' | null>>(
    Array(BAB3_BOSS_CHALLENGES.length).fill(null),
  );

  const current = BAB3_BOSS_CHALLENGES[idx];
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
      onCorrect(70);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < BAB3_BOSS_CHALLENGES.length - 1) {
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
            Pos 5 · Sidang Akhir Uji Kompetensi Bab 3
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Soal {idx + 1}/{BAB3_BOSS_CHALLENGES.length} · Tepat: {correctTotal}/{BAB3_BOSS_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Evaluasi Paripurna Bab 3: 5W1H Minimarket, GDLC Ular Tangga, Mutu &amp; Proyek PLG
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Selesaikan seluruh 5 tantangan komprehensif Uji Kompetensi Bab 3 untuk menuntaskan Level 3 dan membuka Surat Keterangan serta Sertifikat Level 3.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {BAB3_BOSS_CHALLENGES.map((item, qIdx) => {
            const st = results[qIdx];
            const isCurrent = qIdx === idx;
            let pillClass = 'border-slate-200 bg-slate-50 text-slate-500';
            if (st === 'correct') {
              pillClass = 'border-emerald-400 bg-emerald-50 text-emerald-800';
            } else if (st === 'wrong') {
              pillClass = 'border-red-300 bg-red-50 text-red-700';
            } else if (isCurrent) {
              pillClass = 'border-blue-500 bg-blue-50 text-blue-800';
            }
            return (
              <span
                key={item.id}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-md border text-xs font-bold tabular-nums ${pillClass}`}
              >
                {item.examNumber}
              </span>
            );
          })}
        </div>
      </div>

      <Bab3Meter meters={meters} />

      <Minimarket5W1HCanvas
        canvas={canvas}
        defaultCollapsed
        title="Kanvas 5W1H Minimarket (Referensi Sidang Akhir)"
      />

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-blue-700">{current.topicTag}</p>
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
                ? 'Jawaban Uji Kompetensi Tepat (+70 XP)'
                : 'Jawaban Uji Kompetensi Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400"
              >
                {idx < BAB3_BOSS_CHALLENGES.length - 1
                  ? 'Soal Berikutnya'
                  : 'Selesaikan Uji Kompetensi Bab 3'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
