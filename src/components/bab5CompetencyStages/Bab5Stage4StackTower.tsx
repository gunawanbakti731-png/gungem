import { ArrowDown, ArrowRight, ArrowUp, CheckCircle2, Layers, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB5_STAGE4_CHALLENGES,
  Bab5MasteryMeters,
} from '../../data/bab5CompetencyCurriculum';
import { Bab5Meter } from './Bab5Meter';

interface Bab5Stage4StackTowerProps {
  meters: Bab5MasteryMeters;
  onUpdateMeters: (delta: Bab5MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function Bab5Stage4StackTower({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab5Stage4StackTowerProps) {
  const [stack, setStack] = useState<number[]>([10, 20]);
  const [nextNum, setNextNum] = useState<number>(30);
  const [lastOpMsg, setLastOpMsg] = useState<string>('Siap uji operasi Push dan Pop di puncak Stack.');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB5_STAGE4_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handlePush = () => {
    if (stack.length >= 5) {
      setLastOpMsg('Stack penuh (maksimum 5 elemen pada simulator). Lakukan Pop terlebih dahulu.');
      return;
    }
    setStack((prev) => [...prev, nextNum]);
    setLastOpMsg(`Push(${nextNum}) menambahkan ${nextNum} ke puncak (Top) Stack.`);
    setNextNum((n) => n + 10);
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setLastOpMsg('Stack kosong! Tidak ada elemen yang bisa di-Pop.');
      return;
    }
    const popped = stack[stack.length - 1];
    setStack((prev) => prev.slice(0, -1));
    setLastOpMsg(`Pop() menghapus & mengambil elemen teratas (${popped}) dari puncak Stack.`);
  };

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);

    if (opt.isCorrect) {
      onCorrect(85);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < BAB5_STAGE4_CHALLENGES.length - 1) {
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
            <Layers className="h-4 w-4 text-blue-600" />
            Pos 4 · Menara Push &amp; Pop Stack
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB5_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulasi Operasi Dasar Stack LIFO: Push &amp; Pop
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji secara langsung bagaimana elemen baru ditambahkan ke puncak (<code className="font-mono">Push</code>) dan dihapus dari puncak (<code className="font-mono">Pop</code>) pada struktur tumpukan LIFO.
        </p>
      </div>

      <Bab5Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Layers className="h-4 w-4 text-blue-600" />
            Menara Interaktif Stack (Kapasitas 5)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePush}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ArrowDown className="h-3.5 w-3.5" />
              Push({nextNum})
            </button>
            <button
              type="button"
              onClick={handlePop}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Pop()
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 items-center">
          <div className="flex flex-col-reverse gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3 min-h-[150px] justify-start font-mono text-xs tabular-nums">
            {stack.length === 0 ? (
              <p className="my-auto text-center text-slate-400">Stack kosong (Top = -1)</p>
            ) : (
              stack.map((item, sIdx) => {
                const isTop = sIdx === stack.length - 1;
                return (
                  <div
                    key={`${item}-${sIdx}`}
                    className={`flex items-center justify-between rounded-md border px-3 py-1.5 ${
                      isTop
                        ? 'border-amber-400 bg-amber-100 font-bold text-amber-950'
                        : 'border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    <span>Elemen: {item}</span>
                    {isTop && <span>← TOP</span>}
                  </div>
                );
              })
            )}
          </div>
          <div className="space-y-2 text-xs text-slate-700">
            <p className="font-semibold text-slate-900">Status Menara Stack:</p>
            <p className="rounded-lg border border-blue-200 bg-blue-50/50 p-3 leading-relaxed text-blue-950">
              {lastOpMsg}
            </p>
            <p className="text-slate-500 tabular-nums">
              Jumlah elemen: {stack.length}/5 · Prinsip: Last-In First-Out (LIFO)
            </p>
          </div>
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
              {chosenOption.isCorrect
                ? 'Operasi Stack LIFO Tepat (+85 XP)'
                : 'Operasi Stack Belum Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB5_STAGE4_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Masuk Sidang Akhir (10 Soal)'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
