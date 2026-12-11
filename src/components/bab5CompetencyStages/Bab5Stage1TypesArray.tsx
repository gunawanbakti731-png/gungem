import { ArrowRight, CheckCircle2, Grid3X3, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB5_STAGE1_CHALLENGES,
  Bab5MasteryMeters,
} from '../../data/bab5CompetencyCurriculum';
import { Bab5Meter } from './Bab5Meter';

interface Bab5Stage1TypesArrayProps {
  meters: Bab5MasteryMeters;
  onUpdateMeters: (delta: Bab5MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type SimTab = 'TIPE_VAR' | 'ARRAY_1D' | 'ARRAY_2D';

const UMUR_SISWA = [18, 19, 20, 21, 22];
const MATRIKS_2D = [
  [12, 24, 36, 48],
  [15, 30, 45, 60],
];

export function Bab5Stage1TypesArray({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab5Stage1TypesArrayProps) {
  const [simTab, setSimTab] = useState<SimTab>('TIPE_VAR');
  const [selected1DIdx, setSelected1DIdx] = useState<number>(0);
  const [selected2DCoord, setSelected2DCoord] = useState<[number, number]>([0, 0]);
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB5_STAGE1_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);

    if (opt.isCorrect) {
      onCorrect(55);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < BAB5_STAGE1_CHALLENGES.length - 1) {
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
            <Grid3X3 className="h-4 w-4 text-blue-600" />
            Pos 1 · Ruang Tipe Data, Variabel &amp; Array
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB5_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Inspeksi Tipe Data C++, Variabel &amp; Array 1D vs Multidimensi
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Bedakan tipe data C++ (<code className="font-mono">int, float, char, double</code>), makna variabel, sintaks deklarasi array, serta array 1 dimensi vs multidimensi.
        </p>
      </div>

      <Bab5Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Grid3X3 className="h-4 w-4 text-blue-600" />
            Simulator Memori Tipe Data &amp; Indeks Array C++
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'TIPE_VAR', label: 'Tipe & Variabel' },
                { id: 'ARRAY_1D', label: 'Array 1D' },
                { id: 'ARRAY_2D', label: 'Array Multidimensi' },
              ] as { id: SimTab; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSimTab(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  simTab === item.id
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {simTab === 'TIPE_VAR' && (
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">Tipe Data Primitif C++</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                <code className="font-mono font-semibold text-blue-800">int, float, char, double</code> dipakai mendeklarasikan tipe nilai. Kata kunci seperti <code className="font-mono">const, main, void, define</code> bukan tipe data nilai.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3.5">
              <p className="font-bold text-amber-900">Variabel (Nilai Dapat Berubah)</p>
              <p className="mt-1 leading-relaxed text-amber-950">
                Variabel adalah wadah memori bernama untuk menampung data yang nilainya dapat berubah-ubah selama program berjalan, berbeda dari konstanta yang tetap.
              </p>
            </div>
          </div>
        )}

        {simTab === 'ARRAY_1D' && (
          <div className="space-y-3 text-xs">
            <p className="font-mono text-slate-700">
              int umursiswa[] = &#123;18, 19, 20, 21, 22&#125;;
            </p>
            <div className="grid grid-cols-5 gap-2">
              {UMUR_SISWA.map((val, cellIdx) => {
                const isSelected = selected1DIdx === cellIdx;
                return (
                  <button
                    key={cellIdx}
                    type="button"
                    onClick={() => setSelected1DIdx(cellIdx)}
                    className={`rounded-lg border p-2.5 text-center transition-colors ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                    }`}
                  >
                    <div className="font-mono text-[11px] text-slate-500">[{cellIdx}]</div>
                    <div className="mt-0.5 font-mono text-sm font-bold tabular-nums">{val}</div>
                  </button>
                );
              })}
            </div>
            <p className="text-slate-600 tabular-nums">
              Inspeksi aktif: <code className="font-mono font-semibold text-blue-700">umursiswa[{selected1DIdx}]</code> bernilai <strong className="text-slate-900">{UMUR_SISWA[selected1DIdx]}</strong> (1 indeks = Array 1 Dimensi).
            </p>
          </div>
        )}

        {simTab === 'ARRAY_2D' && (
          <div className="space-y-3 text-xs">
            <p className="font-mono text-slate-700">
              int matriks[2][4]; · Contoh lain: int tabel[3][5]; · char nama[100][100];
            </p>
            <div className="grid grid-cols-4 gap-2">
              {MATRIKS_2D.map((row, r) =>
                row.map((val, c) => {
                  const isSelected = selected2DCoord[0] === r && selected2DCoord[1] === c;
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      onClick={() => setSelected2DCoord([r, c])}
                      className={`rounded-lg border p-2 text-center font-mono transition-colors ${
                        isSelected
                          ? 'border-amber-500 bg-amber-50 text-amber-950'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      <div className="text-[11px] text-slate-500">
                        [{r}][{c}]
                      </div>
                      <div className="font-bold tabular-nums">{val}</div>
                    </button>
                  );
                }),
              )}
            </div>
            <p className="text-slate-600 tabular-nums">
              Sel terpilih: <code className="font-mono font-semibold text-amber-800">matriks[{selected2DCoord[0]}][{selected2DCoord[1]}]</code> = <strong className="text-slate-900">{MATRIKS_2D[selected2DCoord[0]][selected2DCoord[1]]}</strong> (2 pasangan kurung siku = Multidimensi).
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
                ? 'Inspeksi Tipe Data & Array Tepat (+55 XP)'
                : 'Inspeksi Belum Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB5_STAGE1_CHALLENGES.length - 1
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
