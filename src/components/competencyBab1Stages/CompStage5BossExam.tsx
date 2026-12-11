import { ArrowRight, Award, CheckCircle2, ShieldAlert, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  COMP_BAB1_BOSS_CHALLENGES,
  CompetencyBab1Meters,
} from '../../data/competencyBab1Curriculum';
import { CompBab1Meter } from './CompBab1Meter';

interface CompStage5BossExamProps {
  meters: CompetencyBab1Meters;
  onUpdateMeters: (delta: CompetencyBab1Meters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function CompStage5BossExam({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CompStage5BossExamProps) {
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [mistakes, setMistakes] = useState(0);

  const current = COMP_BAB1_BOSS_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;
  const correctCount = Object.values(results).filter(Boolean).length;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);
    setResults((prev) => ({ ...prev, [idx]: opt.isCorrect }));
    if (opt.isCorrect) {
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < COMP_BAB1_BOSS_CHALLENGES.length - 1) {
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
            <ShieldAlert className="h-4 w-4 text-amber-500" />
            Pos 5 (Boss) · Sidang Agung Uji Kompetensi Bab 1
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Soal {idx + 1}/{COMP_BAB1_BOSS_CHALLENGES.length} · Skor Tepat: {correctCount}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Evaluasi 10 Tantangan Uji Kompetensi Bab 1 Perkembangan Dunia Kerja PLG
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Selesaikan seluruh 10 tantangan menyeluruh mulai dari Passion, Vision, Personal Branding, IoT Cloud, Big Data 5V, Industri 4.0, Genre &amp; Dampak Gim, Hak Cipta, Profesi PLG, hingga Malware.
        </p>

        <div className="mt-4 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
          {COMP_BAB1_BOSS_CHALLENGES.map((item, qIdx) => {
            const status = results[qIdx];
            let cellStyle = 'border-slate-200 bg-slate-50 text-slate-600';
            if (qIdx === idx) {
              cellStyle = 'border-blue-500 bg-blue-600 text-white';
            } else if (status === true) {
              cellStyle = 'border-emerald-300 bg-emerald-50 text-emerald-800';
            } else if (status === false) {
              cellStyle = 'border-red-300 bg-red-50 text-red-800';
            }
            return (
              <div
                key={item.id}
                className={`rounded-md border py-1.5 text-center text-xs font-semibold tabular-nums ${cellStyle}`}
              >
                {item.examNumber}
              </div>
            );
          })}
        </div>
      </div>

      <CompBab1Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-amber-700">{current.topicTag}</p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Award className="h-3.5 w-3.5 text-amber-500" />
            +60 XP per jawaban tepat
          </span>
        </div>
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
                ? 'Jawaban Uji Kompetensi Tepat (+60 XP)'
                : 'Jawaban Uji Kompetensi Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                {idx < COMP_BAB1_BOSS_CHALLENGES.length - 1
                  ? `Lanjut ke Soal ${idx + 2}`
                  : 'Selesaikan Uji Kompetensi Bab 1'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
