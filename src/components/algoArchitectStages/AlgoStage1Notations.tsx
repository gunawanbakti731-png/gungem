import { ArrowRight, CheckCircle2, Compass, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ALGO_STAGE1_CHALLENGES,
  AlgoStabilityMeters,
} from '../../data/algoArchitectCurriculum';
import { AlgoStabilityMeter } from './AlgoStabilityMeter';

interface AlgoStage1NotationsProps {
  meters: AlgoStabilityMeters;
  onUpdateMeters: (delta: AlgoStabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const FLOWCHART_SYMBOLS = [
  {
    id: 'TERMINAL',
    name: 'Terminal',
    shape: 'Kapsul / Oval',
    role: 'Menandai awal (Mulai) dan akhir (Selesai) sebuah bagan alir.',
  },
  {
    id: 'DATA',
    name: 'Data (Input/Output)',
    shape: 'Jajar Genjang',
    role: 'Membaca masukan (read) atau menampilkan keluaran (write).',
  },
  {
    id: 'PROSES',
    name: 'Proses',
    shape: 'Persegi Panjang',
    role: 'Menjalankan operasi perhitungan, penugasan (←), atau manipulasi data.',
  },
  {
    id: 'DECISION',
    name: 'Decision',
    shape: 'Belah Ketupat',
    role: 'Percabangan syarat benar/salah dengan garis aliran keluar ke bawah atau samping.',
  },
  {
    id: 'PREDEFINED',
    name: 'Predefined Process',
    shape: 'Persegi Panjang Bergaris Ganda',
    role: 'Memanggil sub-program (Procedure atau Function) yang telah didefinisikan.',
  },
  {
    id: 'CONNECTOR',
    name: 'Konektor & Off-Page',
    shape: 'Lingkaran / Segi Lima',
    role: 'Konektor menyambung aliran di halaman sama; Off-page menyambung ke halaman berbeda.',
  },
];

export function AlgoStage1Notations({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: AlgoStage1NotationsProps) {
  const [selectedSymbolId, setSelectedSymbolId] = useState<string>('TERMINAL');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const activeSymbol =
    FLOWCHART_SYMBOLS.find((s) => s.id === selectedSymbolId) ?? FLOWCHART_SYMBOLS[0];
  const current = ALGO_STAGE1_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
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
    if (challengeIdx < ALGO_STAGE1_CHALLENGES.length - 1) {
      setChallengeIdx((i) => i + 1);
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
            Pos 1 · Menara Prinsip &amp; Notasi Algoritma
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{ALGO_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          5 Fitur Knuth, Struktur Pseudocode &amp; Simbol Flowchart
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Inspeksi fungsi simbol bagan alir di bawah, lalu selesaikan seluruh kasus prinsip algoritma, kode semu, dan flowchart.
        </p>
      </div>

      <AlgoStabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="mb-3 text-xs font-semibold text-blue-700">
          Inspektor Simbol Bagan Alir (Flowchart) — Klik simbol untuk melihat perannya
        </p>
        <div className="flex flex-wrap gap-2">
          {FLOWCHART_SYMBOLS.map((sym) => {
            const active = sym.id === selectedSymbolId;
            return (
              <button
                key={sym.id}
                type="button"
                onClick={() => setSelectedSymbolId(sym.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {sym.name}
              </button>
            );
          })}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
          <div>
            <p className="text-slate-500">Nama Simbol</p>
            <p className="mt-0.5 font-bold text-slate-900">{activeSymbol.name}</p>
          </div>
          <div>
            <p className="text-slate-500">Bentuk Grafis</p>
            <p className="mt-0.5 font-semibold text-blue-800">{activeSymbol.shape}</p>
          </div>
          <div>
            <p className="text-slate-500">Fungsi dalam Alur</p>
            <p className="mt-0.5 text-slate-700">{activeSymbol.role}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <span className="text-xs font-semibold text-amber-700">{current.focusTag}</span>
        <p className="mt-2 text-base font-semibold text-slate-900">{current.question}</p>

        {current.codePreview && (
          <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{current.codePreview}</code>
          </pre>
        )}

        <div className="mt-4 space-y-2.5">
          {current.options.map((opt, idx) => {
            const selected = selectedOptIdx === idx;
            const showCorrect = selectedOptIdx !== null && opt.isCorrect;
            const showWrong = selected && !opt.isCorrect;
            return (
              <button
                key={opt.label}
                type="button"
                disabled={selectedOptIdx !== null}
                onClick={() => handleSelect(idx)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  showCorrect
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                    : showWrong
                      ? 'border-red-400 bg-red-50 text-red-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`mt-4 rounded-lg border p-4 text-sm ${
              chosenOption.isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            <div className="flex items-start gap-2">
              {chosenOption.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              )}
              <p>{chosenOption.explanation}</p>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < ALGO_STAGE1_CHALLENGES.length - 1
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
