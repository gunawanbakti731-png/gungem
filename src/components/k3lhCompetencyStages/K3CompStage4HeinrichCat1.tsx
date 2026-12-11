import { AlertTriangle, ArrowRight, CheckCircle2, FileWarning, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  K3LH_COMP_STAGE4_CHALLENGES,
  K3lhReadinessMeters,
} from '../../data/k3lhCompetencyCurriculum';
import { K3CompMeter } from './K3CompMeter';

interface K3CompStage4HeinrichCat1Props {
  meters: K3lhReadinessMeters;
  onUpdateMeters: (delta: K3lhReadinessMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function K3CompStage4HeinrichCat1({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: K3CompStage4HeinrichCat1Props) {
  const [auditTab, setAuditTab] = useState<'HEINRICH' | 'CAT1'>('HEINRICH');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = K3LH_COMP_STAGE4_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(75);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < K3LH_COMP_STAGE4_CHALLENGES.length - 1) {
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
            <FileWarning className="h-4 w-4 text-blue-600" />
            Pos 4 · Analisis Kerugian Heinrich &amp; Darurat Kategori I
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{K3LH_COMP_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Audit Kerugian Tersembunyi (Heinrich 1959 / ILO) &amp; Keadaan Darurat Kategori I
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Bedakan kerugian tersembunyi operasional versi Heinrich/ILO dari dampak manusiawi langsung, serta pahami ciri Darurat Kategori I.
        </p>
      </div>

      <K3CompMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Referensi Audit Kecelakaan &amp; Krisis
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setAuditTab('HEINRICH')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                auditTab === 'HEINRICH'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Heinrich (1959) / ILO
            </button>
            <button
              type="button"
              onClick={() => setAuditTab('CAT1')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                auditTab === 'CAT1'
                  ? 'bg-white text-amber-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Darurat Kategori I
            </button>
          </div>
        </div>

        {auditTab === 'HEINRICH' ? (
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4 text-xs text-slate-700 space-y-1">
            <p className="font-bold text-blue-900">Kerugian Tersembunyi (Heinrich 1959 dalam ILO 1989:11)</p>
            <p>· Hilangnya waktu karyawan luka, penolong, dan pimpinan.</p>
            <p>· Rusaknya mesin, perkakas, dan peralatan; serta bahan baku tercemar.</p>
            <p>· Kerugian insidental: produksi terganggu, gagal memenuhi pesanan tepat waktu, hilang bonus/denda.</p>
            <p className="text-amber-900 font-medium pt-1">
              Catatan: Keluhan, kesedihan, dan cacat termasuk dampak manusiawi langsung, bukan daftar kerugian tersembunyi operasional tersebut.
            </p>
          </div>
        ) : (
          <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-4 text-xs text-amber-950 space-y-1">
            <p className="font-bold text-amber-900">Ciri Keadaan Darurat Kategori I</p>
            <p>· Berpotensi mengancam nyawa manusia dan hilangnya aset akibat kecelakaan kerja.</p>
            <p>· Berskala kecil dan ditimbulkan oleh satu sumber saja.</p>
            <p>· Menimbulkan kerusakan terhadap korban maupun benda yang masih terbatas.</p>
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
              {chosenOption.isCorrect ? 'Audit Kerugian & Darurat Tepat (+75 XP)' : 'Audit Kurang Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < K3LH_COMP_STAGE4_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Masuk Sidang Akhir (Pos 5)'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
