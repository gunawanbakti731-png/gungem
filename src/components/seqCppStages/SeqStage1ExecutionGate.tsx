import { ArrowRight, CheckCircle2, ListOrdered, Play, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  SEQ_STAGE1_CHALLENGES,
  SeqIntegrityMeters,
} from '../../data/seqCppCurriculum';
import { SeqIntegrityMeter } from './SeqIntegrityMeter';

interface SeqStage1ExecutionGateProps {
  meters: SeqIntegrityMeters;
  onUpdateMeters: (delta: SeqIntegrityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const TRACE_LINES = [
  { line: 1, code: 'int alas = 6, tinggi = 8;', state: 'alas = 6, tinggi = 8, luas = (belum diisi)' },
  { line: 2, code: 'float luas;', state: 'alas = 6, tinggi = 8, luas = siap (float)' },
  { line: 3, code: 'luas = alas * tinggi * 0.5;', state: 'alas = 6, tinggi = 8, luas = 24' },
  { line: 4, code: 'cout << "Luas Segitiga : " << luas;', state: 'Layar: Luas Segitiga : 24 (Program Berhenti)' },
];

export function SeqStage1ExecutionGate({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: SeqStage1ExecutionGateProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const activeLine = TRACE_LINES[stepIdx];
  const current = SEQ_STAGE1_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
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
    if (challengeIdx < SEQ_STAGE1_CHALLENGES.length - 1) {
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
            <ListOrdered className="h-4 w-4 text-blue-600" />
            Pos 1 · Gerbang Eksekusi Satu-per-Satu
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{SEQ_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Eksekusi Berurutan Baris demi Baris (1x Jalan)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Jalankan tombol Eksekusi Baris Berikutnya untuk melihat program sekuensial mengeksekusi tiap baris tepat 1 kali hingga berhenti di baris terakhir.
        </p>
      </div>

      <SeqIntegrityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-700">
            Program Counter: Baris {activeLine.line} dari {TRACE_LINES.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.min(TRACE_LINES.length - 1, i + 1))}
              disabled={stepIdx >= TRACE_LINES.length - 1}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300"
            >
              <Play className="h-3.5 w-3.5" />
              Eksekusi Baris Berikutnya
            </button>
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs lg:col-span-7">
            {TRACE_LINES.map((row, idx) => {
              const executed = idx <= stepIdx;
              const isCurrent = idx === stepIdx;
              return (
                <div
                  key={row.line}
                  className={`flex items-center justify-between gap-2 rounded px-2.5 py-1.5 ${
                    isCurrent
                      ? 'bg-blue-600 text-white'
                      : executed
                        ? 'bg-slate-800 text-slate-200'
                        : 'text-slate-400'
                  }`}
                >
                  <span>
                    {row.line}. {row.code}
                  </span>
                  <span className="shrink-0 text-[11px] font-semibold">
                    {executed ? '1x Jalan' : 'Menunggu'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-blue-700">Status Memori &amp; Eksekusi</p>
              <p className="mt-2 font-mono text-xs font-semibold leading-relaxed text-slate-900">
                {activeLine.state}
              </p>
            </div>
            <p className="mt-4 text-xs text-slate-600">
              {stepIdx === TRACE_LINES.length - 1
                ? 'Instruksi terakhir selesai → Program berhenti otomatis tanpa mengulang.'
                : 'Setiap instruksi hanya dikerjakan tepat 1 kali sesuai urutan dari atas ke bawah.'}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.focusTag}</p>
        <p className="text-base font-semibold leading-relaxed text-slate-900">{current.question}</p>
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
              {chosenOption.isCorrect ? 'Eksekusi Tepat (+65 XP)' : 'Cek Prinsip Sekuensial'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < SEQ_STAGE1_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 1'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
