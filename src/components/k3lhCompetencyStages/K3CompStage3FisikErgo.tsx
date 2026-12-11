import { Activity, ArrowRight, CheckCircle2, Flame, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  K3LH_COMP_STAGE3_CHALLENGES,
  K3lhReadinessMeters,
} from '../../data/k3lhCompetencyCurriculum';
import { K3CompMeter } from './K3CompMeter';

interface K3CompStage3FisikErgoProps {
  meters: K3lhReadinessMeters;
  onUpdateMeters: (delta: K3lhReadinessMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function K3CompStage3FisikErgo({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: K3CompStage3FisikErgoProps) {
  const [selectedType, setSelectedType] = useState<'FISIK' | 'ERGONOMIS'>('FISIK');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = K3LH_COMP_STAGE3_CHALLENGES[idx];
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
    if (idx < K3LH_COMP_STAGE3_CHALLENGES.length - 1) {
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
            <Flame className="h-4 w-4 text-blue-600" />
            Pos 3 · Laboratorium Bahaya Fisik vs Ergonomis
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{K3LH_COMP_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Klasifikasi Bahaya Fisik Lingkungan &amp; Bahaya Ergonomis Postur
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Bandingkan pemicu Bahaya Fisik dengan Bahaya Ergonomis sebelum menguji skenario inspeksi laboratorium.
        </p>
      </div>

      <K3CompMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Activity className="h-4 w-4 text-amber-500" />
            Pembanding Bahaya Kerja
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setSelectedType('FISIK')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedType === 'FISIK'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Bahaya Fisik
            </button>
            <button
              type="button"
              onClick={() => setSelectedType('ERGONOMIS')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedType === 'ERGONOMIS'
                  ? 'bg-white text-amber-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Bahaya Ergonomis
            </button>
          </div>
        </div>

        {selectedType === 'FISIK' ? (
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4 text-xs text-slate-800 space-y-1">
            <p className="font-bold text-blue-900">Ciri Bahaya Fisik</p>
            <p>
              Dipicu faktor energi &amp; lingkungan fisik kerja: <span className="font-semibold">kebisingan (bising), vibrasi (getaran), suhu lingkungan ekstrem, serta paparan radiasi</span>.
            </p>
          </div>
        ) : (
          <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-4 text-xs text-amber-950 space-y-1">
            <p className="font-bold text-amber-900">Ciri Bahaya Ergonomis</p>
            <p>
              Dipicu <span className="font-semibold">gerakan berulang atau posisi kerja menetap</span> yang memicu keluhan pegal linu, nyeri sendi, hingga sakit pinggang.
            </p>
          </div>
        )}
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
              {chosenOption.isCorrect ? 'Klasifikasi Bahaya Tepat (+70 XP)' : 'Klasifikasi Kurang Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < K3LH_COMP_STAGE3_CHALLENGES.length - 1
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
