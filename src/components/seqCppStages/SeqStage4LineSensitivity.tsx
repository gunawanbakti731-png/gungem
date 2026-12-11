import { ArrowRight, ArrowUpDown, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  SEQ_STAGE4_CHALLENGES,
  SeqIntegrityMeters,
} from '../../data/seqCppCurriculum';
import { SeqIntegrityMeter } from './SeqIntegrityMeter';

interface SeqStage4LineSensitivityProps {
  meters: SeqIntegrityMeters;
  onUpdateMeters: (delta: SeqIntegrityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const SWAP_SCENARIOS = [
  {
    id: 'indep_balok',
    title: 'Kasus A: Tukar Hitung Luas Permukaan & Volume Balok',
    originalLines: [
      '1. int p = 5, l = 3, t = 2;',
      '2. int lp = (2*p*l) + (2*p*t) + (2*l*t);',
      '3. int vol = p * l * t;',
      '4. cout << "LP=" << lp << " Vol=" << vol;',
    ],
    swappedLines: [
      '1. int p = 5, l = 3, t = 2;',
      '2. int vol = p * l * t;  // Dipindah ke atas',
      '3. int lp = (2*p*l) + (2*p*t) + (2*l*t);',
      '4. cout << "LP=" << lp << " Vol=" << vol;',
    ],
    originalOut: 'LP=62 Vol=30',
    swappedOut: 'LP=62 Vol=30',
    isSafe: true,
    note: 'Aman! Baris lp dan vol sama-sama independen setelah p, l, t terisi sehingga output identik.',
  },
  {
    id: 'sens_segitiga',
    title: 'Kasus B: Tukar Input cin dengan Rumus Luas Segitiga',
    originalLines: [
      '1. int alas = 0, tinggi = 0;',
      '2. cin >> alas >> tinggi; // Isi 6 dan 8',
      '3. float luas = alas * tinggi * 0.5;',
      '4. cout << "Luas=" << luas;',
    ],
    swappedLines: [
      '1. int alas = 0, tinggi = 0;',
      '2. float luas = alas * tinggi * 0.5; // Terlalu dini!',
      '3. cin >> alas >> tinggi; // Isi 6 dan 8',
      '4. cout << "Luas=" << luas;',
    ],
    originalOut: 'Luas=24',
    swappedOut: 'Luas=0 (Salah! Dihitung sebelum input masuk)',
    isSafe: false,
    note: 'Sensitif Urutan! Memindahkan rumus ke atas cin membuat luas dihitung saat alas & tinggi masih 0.',
  },
  {
    id: 'sens_detik',
    title: 'Kasus C: Tukar Timpa Sisa Detik ke Atas Hitung Menit',
    originalLines: [
      '1. int detik = 3728, jam = 1;',
      '2. int menit = (detik % (jam * 3600)) / 60;',
      '3. detik = detik - (3600 * jam) - (60 * menit);',
      '4. cout << jam << ":" << menit << ":" << detik;',
    ],
    swappedLines: [
      '1. int detik = 3728, jam = 1, menit = 0;',
      '2. detik = detik - (3600 * jam) - (60 * menit); // Timpa duluan!',
      '3. menit = (detik % (jam * 3600)) / 60;',
      '4. cout << jam << ":" << menit << ":" << detik;',
    ],
    originalOut: '1:2:8',
    swappedOut: '1:2:128 (Salah! Sisa detik akhir tidak dikurangi 60*menit)',
    isSafe: false,
    note: 'Sensitif Urutan! Variabel detik tertimpa lebih dulu sebelum menit selesai dihitung.',
  },
];

export function SeqStage4LineSensitivity({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: SeqStage4LineSensitivityProps) {
  const [scenarioId, setScenarioId] = useState<string>('indep_balok');
  const [isSwapped, setIsSwapped] = useState<boolean>(false);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const activeScenario =
    SWAP_SCENARIOS.find((s) => s.id === scenarioId) ?? SWAP_SCENARIOS[0];
  const displayedLines = isSwapped
    ? activeScenario.swappedLines
    : activeScenario.originalLines;
  const displayedOut = isSwapped
    ? activeScenario.swappedOut
    : activeScenario.originalOut;

  const current = SEQ_STAGE4_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(80);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < SEQ_STAGE4_CHALLENGES.length - 1) {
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
            <ArrowUpDown className="h-4 w-4 text-blue-600" />
            Pos 4 · Laboratorium Geser Baris Kode
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{SEQ_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Uji Sensitivitas Urutan Baris Kode (Mengubah Output vs Tetap Sama)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pilih kasus uji lalu klik Geser / Tukar Baris untuk melihat secara langsung apakah pertukaran posisi baris mengubah output program.
        </p>
      </div>

      <SeqIntegrityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {SWAP_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioId(sc.id);
                  setIsSwapped(false);
                }}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  scenarioId === sc.id
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsSwapped((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              isSwapped
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
            }`}
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            {isSwapped ? 'Kembalikan Urutan Asli' : 'Geser / Tukar Baris'}
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-200 lg:col-span-7">
            <p className="mb-2 text-slate-400">
              Mode: {isSwapped ? 'Setelah Baris Digeser' : 'Urutan Sekuensial Asli'}
            </p>
            <div className="space-y-1">
              {displayedLines.map((line) => (
                <div key={line} className="leading-relaxed">
                  {line}
                </div>
              ))}
            </div>
          </div>

          <div
            className={`flex flex-col justify-between rounded-lg border p-4 text-xs lg:col-span-5 ${
              !isSwapped || activeScenario.isSafe
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-red-300 bg-red-50 text-red-950'
            }`}
          >
            <div>
              <p className="font-semibold">
                {!isSwapped
                  ? 'Output Urutan Asli:'
                  : activeScenario.isSafe
                    ? 'Output Tetap Sama (Independen):'
                    : 'Output Berubah / Rusak (Sensitif Urutan):'}
              </p>
              <p className="mt-2 font-mono text-sm font-bold">{displayedOut}</p>
            </div>
            <p className="mt-3 leading-relaxed">{activeScenario.note}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.orderTag}</p>
        <p className="text-base font-semibold leading-relaxed text-slate-900">{current.scenario}</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200">
          {current.codeSnippet}
        </pre>

        <div className="space-y-2.5">
          {current.options.map((opt, idx) => {
            const isChosen = selectedOptIdx === idx;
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
                onClick={() => handleSelect(idx)}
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
              {chosenOption.isCorrect ? 'Analisis Baris Akurat (+80 XP)' : 'Perhatikan Ketergantungan Variabel'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < SEQ_STAGE4_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 4'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
