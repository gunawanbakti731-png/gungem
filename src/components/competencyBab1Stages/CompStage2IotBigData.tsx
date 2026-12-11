import { ArrowRight, CheckCircle2, Cloud, Cpu, Database, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  COMP_BAB1_STAGE2_CHALLENGES,
  CompetencyBab1Meters,
} from '../../data/competencyBab1Curriculum';
import { CompBab1Meter } from './CompBab1Meter';

interface CompStage2IotBigDataProps {
  meters: CompetencyBab1Meters;
  onUpdateMeters: (delta: CompetencyBab1Meters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type RadarView = 'IOT' | 'BIGDATA' | 'IND4';

const IOT_NODES = [
  { name: 'Sensor', role: 'Membaca besaran fisik (suhu, gerak, kelembapan).' },
  { name: 'Microcontroller', role: 'Mengolah sinyal awal dan mengendalikan perangkat.' },
  { name: 'Internet', role: 'Menghubungkan perangkat lapangan ke server jarak jauh.' },
  { name: 'Cloud', role: 'Menyimpan dan mengelola data berbasis awan secara terpusat.' },
  { name: 'Artificial Intelligence', role: 'Menganalisis pola dan memberi keputusan cerdas.' },
];

const BIG_DATA_5V = [
  { v: 'Volume', detail: 'Ukuran data masif dari jutaan interaksi.' },
  { v: 'Velocity', detail: 'Kecepatan aliran & pemrosesan data real-time.' },
  { v: 'Variety', detail: 'Keragaman format (teks, gambar, audio, telemetri).' },
  { v: 'Veracity', detail: 'Keakuratan, kevalidan, dan kebersihan data.' },
  { v: 'Value', detail: 'Nilai manfaat nyata untuk keputusan bisnis/teknis.' },
];

export function CompStage2IotBigData({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CompStage2IotBigDataProps) {
  const [view, setView] = useState<RadarView>('IOT');
  const [selectedIotIdx, setSelectedIotIdx] = useState<number>(3);
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = COMP_BAB1_STAGE2_CHALLENGES[idx];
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
    if (idx < COMP_BAB1_STAGE2_CHALLENGES.length - 1) {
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
            <Cloud className="h-4 w-4 text-blue-600" />
            Pos 2 · Radar IoT, Big Data 5V &amp; Industri 4.0
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{COMP_BAB1_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Inspeksi Arsitektur IoT Cloud, 5V Big Data &amp; Penggabungan Siber-Otomatisasi
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Klik panel radar ekosistem teknologi masa kini dan mendatang di bawah untuk memetakan peran Cloud, 5V Big Data, dan Revolusi Industri 4.0.
        </p>
      </div>

      <CompBab1Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Cpu className="h-4 w-4 text-blue-600" />
            Radar Ekosistem Teknologi 4.0
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setView('IOT')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                view === 'IOT' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              5 Komponen IoT
            </button>
            <button
              type="button"
              onClick={() => setView('BIGDATA')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                view === 'BIGDATA'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Big Data 5V
            </button>
            <button
              type="button"
              onClick={() => setView('IND4')}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                view === 'IND4'
                  ? 'bg-white text-amber-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Industri 4.0 &amp; Tren
            </button>
          </div>
        </div>

        {view === 'IOT' && (
          <div className="space-y-3">
            <div className="grid gap-2 sm:grid-cols-5">
              {IOT_NODES.map((node, nodeIdx) => (
                <button
                  key={node.name}
                  type="button"
                  onClick={() => setSelectedIotIdx(nodeIdx)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    selectedIotIdx === nodeIdx
                      ? 'border-blue-500 bg-blue-50 text-blue-800'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                  }`}
                >
                  {node.name}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              <span className="font-bold">{IOT_NODES[selectedIotIdx].name}: </span>
              {IOT_NODES[selectedIotIdx].role}
            </div>
          </div>
        )}

        {view === 'BIGDATA' && (
          <div className="grid gap-2 sm:grid-cols-5 text-xs">
            {BIG_DATA_5V.map((item) => (
              <div key={item.v} className="rounded-lg border border-blue-200 bg-blue-50/40 p-3">
                <p className="font-bold text-blue-800">{item.v}</p>
                <p className="mt-1 text-slate-700 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        )}

        {view === 'IND4' && (
          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-3.5">
              <p className="font-bold text-amber-900">Inti Revolusi Industri 4.0</p>
              <p className="mt-1 text-amber-950 leading-relaxed">
                Ditandai oleh penggabungan teknologi siber (<span className="font-semibold">cyber</span>) dan teknologi otomatisasi (<span className="font-semibold">automation</span>) sehingga mesin dan sistem digital saling terhubung cerdas.
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-800 flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5" />
                Tren Teknologi Masa Kini &amp; Mendatang
              </p>
              <p className="mt-1 text-slate-700 leading-relaxed">
                Artificial Intelligence (AI), Metaverse, Virtual Reality (VR), Internet of Things (IoT), Big Data, dan Cloud Computing.
              </p>
            </div>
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
              {chosenOption.isCorrect ? 'Pemetaan Radar Akurat (+70 XP)' : 'Pembacaan Radar Kurang Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < COMP_BAB1_STAGE2_CHALLENGES.length - 1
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
