import { ArrowRight, CheckCircle2, Dices, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB3_STAGE3_CHALLENGES,
  Bab3ProcessMeters,
  Minimarket5W1HState,
} from '../../data/bab3CompetencyCurriculum';
import { Bab3Meter } from './Bab3Meter';
import { Minimarket5W1HCanvas } from './Minimarket5W1HCanvas';

interface Bab3Stage3GdlcSnakeLadderProps {
  meters: Bab3ProcessMeters;
  canvas: Minimarket5W1HState;
  onUpdateMeters: (delta: Bab3ProcessMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const GDLC_PHASES = [
  {
    id: 'initiation',
    title: '1. Initiation',
    keyActivity: 'Menetapkan konsep inti Gim Ular Tangga (papan 100 petak, 2–4 pemain, target edukasi), platform, & lingkup.',
    keyChallenge: 'Ide terlalu melebar tanpa batas ruang lingkup atau tidak sesuai target pemain.',
  },
  {
    id: 'preprod',
    title: '2. Pre-production',
    keyActivity: 'Merancang aturan dadu, koordinat ular (turun) & tangga (naik), sketsa UI papan, serta purwa rupa awal.',
    keyChallenge: 'Ketidakjelasan aturan lompatan petak atau posisi tangga/ular yang membingungkan pemain.',
  },
  {
    id: 'production',
    title: '3. Production',
    keyActivity: 'Menulis kode logika giliran pemain, pergerakan bidak langkah demi langkah, animasi papan, dan integrasi aset audio-visual.',
    keyChallenge: 'Konflik logika saat bidak mendarat di pangkal tangga/kepala ular atau animasi tidak sinkron.',
  },
  {
    id: 'testing',
    title: '4. Testing',
    keyActivity: 'Menguji kondisi batas (mis. petak 98 + dadu 5), memburu bug logika secara iteratif, dan menyeimbangkan peluang menang.',
    keyChallenge: 'Bug tersembunyi di kondisi ekstrem terlewat jika tim langsung rilis tanpa uji internal.',
  },
  {
    id: 'beta',
    title: '5. Beta',
    keyActivity: 'Uji coba pemain/penguji eksternal untuk menilai kejelasan aturan, kenyamanan kontrol, dan keseruan bermain.',
    keyChallenge: 'Umpan balik pemain bahwa permainan terasa lambat atau sulit dipahami tanpa tutorial.',
  },
  {
    id: 'release',
    title: '6. Release',
    keyActivity: 'Peluncuran versi final Gim Ular Tangga, dokumentasi portofolio tim, serta pemeliharaan pascarilis.',
    keyChallenge: 'Menjaga stabilitas build produksi dan menyiapkan perbaikan cepat jika muncul masukan pengguna.',
  },
];

export function Bab3Stage3GdlcSnakeLadder({
  meters,
  canvas,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab3Stage3GdlcSnakeLadderProps) {
  const [selectedPhaseId, setSelectedPhaseId] = useState('preprod');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const activePhase = GDLC_PHASES.find((p) => p.id === selectedPhaseId) ?? GDLC_PHASES[0];
  const current = BAB3_STAGE3_CHALLENGES[idx];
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
    if (idx < BAB3_STAGE3_CHALLENGES.length - 1) {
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
            <Dices className="h-4 w-4 text-blue-600" />
            Pos 3 · Studio Alur Proses &amp; Gim Ular Tangga
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB3_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Siklus Berurutan &amp; Iteratif · Studi Kasus GDLC Gim Ular Tangga
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Eksplorasi 6 fase GDLC pada perancangan Gim Ular Tangga, pahami pentingnya proses berurutan-iteratif, lalu selesaikan 3 evaluasi kasus.
        </p>
      </div>

      <Bab3Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Dices className="h-4 w-4 text-blue-600" />
            Papan Inspeksi 6 Fase GDLC Gim Ular Tangga
          </span>
          <span className="text-xs text-slate-500">Klik fase untuk melihat aktivitas &amp; tantangan kunci</span>
        </div>

        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {GDLC_PHASES.map((phase) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => setSelectedPhaseId(phase.id)}
              className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                selectedPhaseId === phase.id
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
              }`}
            >
              {phase.title}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
            <p className="font-bold text-blue-900">Aktivitas Paling Menentukan ({activePhase.title})</p>
            <p className="mt-1 leading-relaxed text-slate-700">{activePhase.keyActivity}</p>
          </div>
          <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3.5">
            <p className="font-bold text-amber-900">Tantangan &amp; Risiko Utama</p>
            <p className="mt-1 leading-relaxed text-amber-950">{activePhase.keyChallenge}</p>
          </div>
        </div>
      </div>

      <Minimarket5W1HCanvas
        canvas={canvas}
        defaultCollapsed
        title="Arsip Kanvas 5W1H Minimarket (Tinjauan)"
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
              {chosenOption.isCorrect ? 'Analisis Siklus Tepat (+65 XP)' : 'Analisis Siklus Keliru'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB3_STAGE3_CHALLENGES.length - 1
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
