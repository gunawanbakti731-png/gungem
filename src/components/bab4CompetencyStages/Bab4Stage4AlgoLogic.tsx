import { ArrowRight, CheckCircle2, GitBranch, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB4_STAGE4_CHALLENGES,
  Bab4MasteryMeters,
} from '../../data/bab4CompetencyCurriculum';
import { Bab4Meter } from './Bab4Meter';

interface Bab4Stage4AlgoLogicProps {
  meters: Bab4MasteryMeters;
  onUpdateMeters: (delta: Bab4MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type AlgoTraceTab = 'NOTASI_STRUKTUR' | 'TRACE_OJOL' | 'TRACE_SAMPAH';

export function Bab4Stage4AlgoLogic({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab4Stage4AlgoLogicProps) {
  const [tab, setTab] = useState<AlgoTraceTab>('NOTASI_STRUKTUR');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB4_STAGE4_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);

    if (opt.isCorrect) {
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < BAB4_STAGE4_CHALLENGES.length - 1) {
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
            <GitBranch className="h-4 w-4 text-blue-600" />
            Pos 4 · Menara Notasi, Struktur Dasar &amp; Alur Logika
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB4_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          3 Notasi, 3 Struktur Dasar, Klasifikasi Proses Ojol &amp; Pemilihan Pilah Sampah
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Kuasai 3 notasi algoritma (Flowchart, Deskriptif, Pseudocode), 3 struktur dasar (Runtutan, Pemilihan, Pengulangan), serta analisis alur kasus nyata.
        </p>
      </div>

      <Bab4Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <GitBranch className="h-4 w-4 text-blue-600" />
            Trace Alur &amp; Notasi Algoritma
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'NOTASI_STRUKTUR', label: '3 Notasi & 3 Struktur' },
                { id: 'TRACE_OJOL', label: 'Trace Ojol (Proses)' },
                { id: 'TRACE_SAMPAH', label: 'Trace Sampah (Pemilihan)' },
              ] as { id: AlgoTraceTab; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === item.id
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'NOTASI_STRUKTUR' && (
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">3 Notasi Penyajian Algoritma</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                (1) <strong>Flowchart</strong> (diagram alir bersimbol), (2) <strong>Deskriptif</strong> (kalimat uraian bahasa sehari-hari), (3) <strong>Pseudocode</strong> (kode semu mirip sintaks program).
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3.5">
              <p className="font-bold text-amber-900">3 Struktur Dasar Algoritma</p>
              <p className="mt-1 leading-relaxed text-amber-950">
                (1) <strong>Runtutan (Sequence)</strong>, (2) <strong>Pemilihan (Selection)</strong>, dan (3) <strong>Pengulangan (Looping)</strong>.
              </p>
            </div>
          </div>
        )}

        {tab === 'TRACE_OJOL' && (
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-800">Input</p>
              <p className="mt-1 text-slate-600">Membuka aplikasi dan memasukkan titik jemput serta lokasi tujuan.</p>
            </div>
            <div className="rounded-lg border border-blue-300 bg-blue-50/60 p-3">
              <p className="font-bold text-blue-900">Proses (Aksi Utama)</p>
              <p className="mt-1 text-blue-950">Pengemudi menjemput lalu <strong>mengendarai ojol sampai ke tempat tujuan</strong>.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-800">Output / Selesai</p>
              <p className="mt-1 text-slate-600">Penumpang tiba di tujuan dan menerima ringkasan biaya perjalanan.</p>
            </div>
          </div>
        )}

        {tab === 'TRACE_SAMPAH' && (
          <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3.5 text-xs text-amber-950 space-y-1">
            <p className="font-bold text-amber-900">Struktur Pemilihan (Selection) Pilah Sampah:</p>
            <p>
              Jika organik → Tong Hijau · Jika bukan, cek bisa digunakan lagi → Tong Guna Ulang · Jika tidak, cek bisa didaur ulang → Tong Kuning · Bila tidak masuk kategori apa pun → Buang ke TPA.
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
              {chosenOption.isCorrect
                ? 'Logika Algoritma Tepat (+60 XP)'
                : 'Klasifikasi Logika Belum Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB4_STAGE4_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Masuk Sidang Akhir (15 Soal)'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
