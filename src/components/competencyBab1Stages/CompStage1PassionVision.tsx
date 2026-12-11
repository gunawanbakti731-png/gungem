import { ArrowRight, CheckCircle2, Compass, Sparkles, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  COMP_BAB1_STAGE1_CHALLENGES,
  CompetencyBab1Meters,
} from '../../data/competencyBab1Curriculum';
import { CompBab1Meter } from './CompBab1Meter';

interface CompStage1PassionVisionProps {
  meters: CompetencyBab1Meters;
  onUpdateMeters: (delta: CompetencyBab1Meters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type PillarTab = 'PASSION' | 'VISION' | 'BRANDING';

const PILLAR_CONTENT: Record<
  PillarTab,
  {
    title: string;
    subtitle: string;
    points: string[];
    example: string;
  }
> = {
  PASSION: {
    title: 'Passion · Semangat & Kebahagiaan Berkarya',
    subtitle: 'Dorongan batin yang membuat seseorang bersemangat dan selaras dengan kekuatannya',
    points: [
      'Membuatmu merasa bahagia dan berenergi saat mengerjakannya.',
      'Senang membicarakannya serta mempelajarinya berulang kali tanpa terpaksa.',
      'Selaras dengan kekuatan diri serta impian/cita-cita jangka panjang.',
    ],
    example: 'Contoh: Antusias merancang logika gim atau UI aplikasi hingga lupa waktu.',
  },
  VISION: {
    title: 'Vision (Visi) · Peta Tujuan Realistis',
    subtitle: 'Gambaran jelas arah dan cara mewujudkan impian jangka pendek maupun panjang',
    points: [
      'Dapat divisualisasikan secara konkret langkah demi langkah.',
      'Bersifat realistis sesuai kemampuan, sumber daya, dan waktu belajar.',
      'Membagi target menjadi jangka pendek (semester/tahun) dan jangka panjang (karier).',
    ],
    example: 'Contoh: Tahun ke-1 kuasai C++ & UI dasar, tahun ke-3 bangun portofolio aplikasi tim.',
  },
  BRANDING: {
    title: 'Personal Branding · Strategi Citra Diri Industri',
    subtitle: 'Bagaimana keahlian, karya, dan etika kerjamu dikenal secara profesional',
    points: [
      'Menampilkan portofolio proyek perangkat lunak atau aset gim yang autentik.',
      'Menunjukkan konsistensi kualitas, kejujuran karya, dan komunikasi tim.',
      'Membangun kepercayaan calon mitra, klien, maupun perusahaan industri PLG.',
    ],
    example: 'Contoh: Menyusun dokumentasi proyek rapi serta memamerkan demo aplikasi fungsional.',
  },
};

export function CompStage1PassionVision({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CompStage1PassionVisionProps) {
  const [activeTab, setActiveTab] = useState<PillarTab>('PASSION');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const pillar = PILLAR_CONTENT[activeTab];
  const current = COMP_BAB1_STAGE1_CHALLENGES[idx];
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
    if (idx < COMP_BAB1_STAGE1_CHALLENGES.length - 1) {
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
            <Compass className="h-4 w-4 text-blue-600" />
            Pos 1 · Kompas Passion &amp; Visi
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{COMP_BAB1_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Kalibrasi Kompas Passion, Vision Realistis &amp; Personal Branding
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Eksplorasi tiga pilar kesiapan karier PLG terlebih dahulu, lalu uji pemahamanmu pada tiga skenario kasus di bawah.
        </p>
      </div>

      <CompBab1Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Simulator Kompas Karier PLG
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['PASSION', 'VISION', 'BRANDING'] as PillarTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeTab === tab
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'PASSION' ? 'Passion' : tab === 'VISION' ? 'Vision (Visi)' : 'Personal Branding'}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4 space-y-2">
          <p className="text-sm font-bold text-slate-900">{pillar.title}</p>
          <p className="text-xs font-medium text-blue-800">{pillar.subtitle}</p>
          <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
            {pillar.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
            {pillar.example}
          </p>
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
              {chosenOption.isCorrect ? 'Kalibrasi Kompas Tepat (+65 XP)' : 'Perlu Penyelarasan Kompas'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < COMP_BAB1_STAGE1_CHALLENGES.length - 1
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
