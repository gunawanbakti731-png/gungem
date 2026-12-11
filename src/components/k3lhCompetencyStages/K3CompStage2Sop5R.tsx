import { ArrowRight, CheckCircle2, ClipboardCheck, Sparkles, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  K3LH_COMP_STAGE2_CHALLENGES,
  K3lhReadinessMeters,
} from '../../data/k3lhCompetencyCurriculum';
import { K3CompMeter } from './K3CompMeter';

interface K3CompStage2Sop5RProps {
  meters: K3lhReadinessMeters;
  onUpdateMeters: (delta: K3lhReadinessMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const FIVE_R_ITEMS = [
  {
    r: 'Ringkas',
    detail: 'Mengetahui jumlah barang fisik agar tidak ada barang berlebih/tidak diperlukan.',
  },
  {
    r: 'Rapi',
    detail: 'Cara meletakkan barang dengan teratur agar mudah ditemukan kembali saat diperlukan.',
  },
  {
    r: 'Resik',
    detail: 'Menjaga kebersihan area kerja dan peralatan bebas debu serta limbah.',
  },
  {
    r: 'Rawat',
    detail: 'Mempertahankan konsistensi standar Ringkas, Rapi, dan Resik secara berkala.',
  },
  {
    r: 'Rajin',
    detail: 'Membudayakan disiplin kerja aman dan kebiasaan 5R setiap hari.',
  },
];

export function K3CompStage2Sop5R({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: K3CompStage2Sop5RProps) {
  const [activeRIdx, setActiveRIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = K3LH_COMP_STAGE2_CHALLENGES[idx];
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
    if (idx < K3LH_COMP_STAGE2_CHALLENGES.length - 1) {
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
            <ClipboardCheck className="h-4 w-4 text-blue-600" />
            Pos 2 · Pos Prosedur SOP &amp; Gudang 5R
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{K3LH_COMP_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Audit Prosedur Kerja Aman (APD &amp; SOP) serta Gudang 5R
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Periksa fungsi masing-masing pilar 5R (terutama Ringkas &amp; Rapi setelah bekerja), lalu selesaikan kasus SOP di bawah.
        </p>
      </div>

      <K3CompMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Inspektor Gudang 5R &amp; Disiplin SOP
          </span>
          <span className="text-xs text-slate-500">APD + Ergonomis + Patuh SOP + 5R Usai Kerja</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FIVE_R_ITEMS.map((item, rIdx) => (
            <button
              key={item.r}
              type="button"
              onClick={() => setActiveRIdx(rIdx)}
              className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeRIdx === rIdx
                  ? 'border-blue-500 bg-blue-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
              }`}
            >
              {item.r}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
          <span className="font-bold">{FIVE_R_ITEMS[activeRIdx].r}: </span>
          {FIVE_R_ITEMS[activeRIdx].detail}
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
              {chosenOption.isCorrect ? 'Audit SOP & 5R Tepat (+70 XP)' : 'Audit SOP & 5R Kurang Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < K3LH_COMP_STAGE2_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Pos 3'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
