import { ArrowRight, CheckCircle2, Droplets, ShieldCheck, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  K3LH_COMP_STAGE1_CHALLENGES,
  K3lhReadinessMeters,
} from '../../data/k3lhCompetencyCurriculum';
import { K3CompMeter } from './K3CompMeter';

interface K3CompStage1SasaranSanitasiProps {
  meters: K3lhReadinessMeters;
  onUpdateMeters: (delta: K3lhReadinessMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type FocusTab = 'SASARAN' | 'SANITASI' | 'DARURAT';

export function K3CompStage1SasaranSanitasi({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: K3CompStage1SasaranSanitasiProps) {
  const [focusTab, setFocusTab] = useState<FocusTab>('SASARAN');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = K3LH_COMP_STAGE1_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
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
    if (idx < K3LH_COMP_STAGE1_CHALLENGES.length - 1) {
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
            <ShieldCheck className="h-4 w-4 text-blue-600" />
            Pos 1 · Ruang Sasaran K3 &amp; Sanitasi
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{K3LH_COMP_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Inspeksi Sasaran K3, Budaya Sanitasi &amp; 4 Prinsip Dasar Keadaan Darurat
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pelajari tiga fokus utama Ruang Sasaran K3 &amp; Sanitasi di bawah, lalu jawab tiga tantangan inspeksi laboratorium.
        </p>
      </div>

      <K3CompMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Droplets className="h-4 w-4 text-blue-600" />
            Panel Kendali Sasaran K3 &amp; Darurat
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['SASARAN', 'SANITASI', 'DARURAT'] as FocusTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFocusTab(tab)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  focusTab === tab
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'SASARAN'
                  ? '3 Sasaran K3'
                  : tab === 'SANITASI'
                    ? 'Sanitasi'
                    : '4 Prinsip Darurat'}
              </button>
            ))}
          </div>
        </div>

        {focusTab === 'SASARAN' && (
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4 text-xs space-y-1.5 text-slate-700">
            <p className="font-bold text-blue-900">Sasaran Nyata Penerapan K3</p>
            <p>1. Menjamin keselamatan operator dan orang lain di area kerja.</p>
            <p>2. Menjamin penggunaan peralatan aman dioperasikan.</p>
            <p>3. Menjamin proses produksi berjalan aman dan lancar.</p>
            <p className="rounded bg-amber-50 px-2.5 py-1.5 font-medium text-amber-900">
              Catatan: K3 bukan sekadar formalitas memenuhi perintah UU semata.
            </p>
          </div>
        )}

        {focusTab === 'SANITASI' && (
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4 text-xs space-y-1.5 text-slate-700">
            <p className="font-bold text-blue-900">Pengertian Sanitasi Lingkungan Kerja</p>
            <p>
              Sanitasi adalah perilaku disengaja untuk membudayakan hidup bersih guna mencegah kontak langsung manusia dengan kotoran dan bahan buangan berbahaya demi menjaga serta meningkatkan kesehatan.
            </p>
          </div>
        )}

        {focusTab === 'DARURAT' && (
          <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-4 text-xs space-y-1 text-amber-950">
            <p className="font-bold text-amber-900">4 Prinsip Dasar Menangani Keadaan Darurat</p>
            <p>1. Memastikan penolong tidak menjadi korban berikutnya.</p>
            <p>2. Menggunakan metode pertolongan cepat, mudah, dan efisien.</p>
            <p>3. Memeriksa pernapasan dan denyut jantung korban.</p>
            <p>4. Mencatat usaha pertolongan yang dilakukan.</p>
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
              {chosenOption.isCorrect ? 'Verifikasi K3 Tepat (+65 XP)' : 'Verifikasi K3 Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < K3LH_COMP_STAGE1_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Pos 2'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
