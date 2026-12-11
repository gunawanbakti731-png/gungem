import { ArrowRight, CheckCircle2, Gamepad2, Sparkles, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  COMP_BAB1_STAGE3_CHALLENGES,
  CompetencyBab1Meters,
} from '../../data/competencyBab1Curriculum';
import { CompBab1Meter } from './CompBab1Meter';

interface CompStage3GameGenreImpactProps {
  meters: CompetencyBab1Meters;
  onUpdateMeters: (delta: CompetencyBab1Meters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const GENRE_CARDS = [
  { genre: 'Action', focus: 'Refleks cepat, ketangkasan, & koordinasi aksi pemain.' },
  { genre: 'Strategy', focus: 'Perencanaan taktik, logika keputusan, & kelola sumber daya.' },
  { genre: 'Simulation', focus: 'Menirukan aktivitas/sistem dunia nyata secara terukur.' },
  { genre: 'Adventure', focus: 'Penjelajahan alur cerita, misi dunia, dan teka-teki.' },
  { genre: 'RPG', focus: 'Peran tokoh, progres level, dialog, dan pengembangan karakter.' },
];

const POSITIVE_IMPACTS = [
  'Memicu aktivitas asah otak',
  'Melatih sportivitas',
  'Menambah pengetahuan baru',
  'Melatih kemampuan menyelesaikan masalah',
  'Meningkatkan kreativitas',
];

export function CompStage3GameGenreImpact({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CompStage3GameGenreImpactProps) {
  const [activeGenreIdx, setActiveGenreIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = COMP_BAB1_STAGE3_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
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
    if (idx < COMP_BAB1_STAGE3_CHALLENGES.length - 1) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Gamepad2 className="h-4 w-4 text-blue-600" />
            Pos 3 · Studio Genre &amp; Dampak Positif Gim
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{COMP_BAB1_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Klasifikasi 5 Genre Utama &amp; 5 Manfaat Positif Bermain Gim
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pelajari lima genre inti gim beserta lima dampak positif bermain gim secara sehat sebelum menyelesaikan studi kasus studio.
        </p>
      </div>

      <CompBab1Meter meters={meters} />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <p className="text-xs font-semibold text-blue-700">5 Genre Utama Gim</p>
          <div className="flex flex-wrap gap-1.5">
            {GENRE_CARDS.map((card, cIdx) => (
              <button
                key={card.genre}
                type="button"
                onClick={() => setActiveGenreIdx(cIdx)}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeGenreIdx === cIdx
                    ? 'border-blue-500 bg-blue-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                }`}
              >
                {card.genre}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3 text-xs text-slate-800">
            <span className="font-bold text-blue-800">{GENRE_CARDS[activeGenreIdx].genre}: </span>
            {GENRE_CARDS[activeGenreIdx].focus}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            5 Dampak Positif Gim
          </p>
          <ul className="space-y-1.5 text-xs text-slate-700">
            {POSITIVE_IMPACTS.map((imp, i) => (
              <li
                key={imp}
                className="flex items-center gap-2 rounded-md border border-amber-200/80 bg-amber-50/50 px-3 py-1.5 font-medium text-amber-950"
              >
                <span className="tabular-nums font-bold text-amber-700">{i + 1}.</span>
                <span>{imp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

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
              {chosenOption.isCorrect ? 'Kurasi Studio Tepat (+70 XP)' : 'Kurasi Studio Kurang Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < COMP_BAB1_STAGE3_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Pos 4'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
