import { AlertCircle, ArrowRight, CheckCircle2, Grid3x3, Layers } from 'lucide-react';
import { useState } from 'react';
import { SD_STAGE2_CUBE, SD_STAGE2_MATRIX } from '../../data/structureDataCurriculum';

interface SdStage2Matrix3DProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const MATRIX_CHALLENGES = [
  {
    prompt: 'Klik sel koordinat matriks[1][2] (baris indeks 1, kolom indeks 2)!',
    targetRow: 1,
    targetCol: 2,
    explanation: 'Baris indeks 1 (baris kedua) dan kolom indeks 2 (kolom ketiga) menyimpan angka 45.',
  },
  {
    prompt: 'Klik sel koordinat matriks[0][3] (baris indeks 0, kolom indeks 3)!',
    targetRow: 0,
    targetCol: 3,
    explanation: 'Baris indeks 0 (baris pertama) dan kolom indeks 3 (kolom keempat) menyimpan angka 48.',
  },
];

export function SdStage2Matrix3D({ onCorrect, onMistake, onCompleteStage }: SdStage2Matrix3DProps) {
  const [phase, setPhase] = useState<'MATRIX_2D' | 'CUBE_3D'>('MATRIX_2D');
  const [matrixTaskIdx, setMatrixTaskIdx] = useState(0);
  const [pickedCell, setPickedCell] = useState<{ r: number; c: number } | null>(null);
  const [matrixFeedback, setMatrixFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  // 3D Cube state
  const [activeRow3D, setActiveRow3D] = useState<number>(0);
  const [activeCol3D, setActiveCol3D] = useState<number>(0);
  const [cubeAnswer, setCubeAnswer] = useState<string>('');
  const [cubeCapacityAnswer, setCubeCapacityAnswer] = useState<string>('');
  const [cubeFeedback, setCubeFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeMatrixTask = MATRIX_CHALLENGES[matrixTaskIdx];

  function handleCellClick(r: number, c: number) {
    if (!activeMatrixTask || matrixFeedback?.isCorrect) return;
    setPickedCell({ r, c });

    if (r === activeMatrixTask.targetRow && c === activeMatrixTask.targetCol) {
      setMatrixFeedback({ isCorrect: true, message: activeMatrixTask.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setMatrixFeedback({
        isCorrect: false,
        message: `Anda memilih matriks[${r}][${c}] (nilai ${SD_STAGE2_MATRIX[r][c]}). Ingat urutan koordinat adalah [baris][kolom] mulai dari 0!`,
      });
    }
  }

  function handleNextMatrixTask() {
    setMatrixFeedback(null);
    setPickedCell(null);
    if (matrixTaskIdx + 1 < MATRIX_CHALLENGES.length) {
      setMatrixTaskIdx((i) => i + 1);
    } else {
      setPhase('CUBE_3D');
    }
  }

  function verifyCube3D() {
    if (cubeAnswer === 'Siti' && cubeCapacityAnswer === '10') {
      setCubeFeedback({
        isCorrect: true,
        message:
          'Tepat! Pada char nama[2][2][10], nama[1][1] merujuk elemen "Siti" dan angka [10] adalah batas jumlah karakter per kata.',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setCubeFeedback({
        isCorrect: false,
        message:
          'Periksa kembali isi kubus pada baris [1] kolom [1] menggunakan pemilih kubus, serta makna dimensi ke-3 pada char nama[2][2][10].',
      });
    }
  }

  const activeWord = SD_STAGE2_CUBE[activeRow3D][activeCol3D];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 2 · Ruang Matriks & Kubus Data</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {phase === 'MATRIX_2D'
              ? 'Bagian 1: Navigasi Koordinat Array 2 Dimensi'
              : 'Bagian 2: Inspeksi Kubus Array 3 Dimensi'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {phase === 'MATRIX_2D' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {phase === 'MATRIX_2D' && activeMatrixTask && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Grid3x3 className="h-4 w-4 text-blue-600" />
              <span>{activeMatrixTask.prompt}</span>
            </div>
            <span className="font-mono text-xs text-slate-500">int matriks[2][4];</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] border-collapse text-center">
              <thead>
                <tr>
                  <th className="p-2 text-left font-mono text-xs text-slate-400">Baris \ Kolom</th>
                  {[0, 1, 2, 3].map((col) => (
                    <th key={col} className="p-2 font-mono text-xs font-semibold text-slate-600">
                      Kolom [{col}]
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SD_STAGE2_MATRIX.map((rowArr, rIdx) => (
                  <tr key={rIdx}>
                    <th className="p-2 text-left font-mono text-xs font-semibold text-slate-600">
                      Baris [{rIdx}]
                    </th>
                    {rowArr.map((val, cIdx) => {
                      const isPicked = pickedCell?.r === rIdx && pickedCell?.c === cIdx;
                      return (
                        <td key={cIdx} className="p-1.5">
                          <button
                            type="button"
                            disabled={Boolean(matrixFeedback?.isCorrect)}
                            onClick={() => handleCellClick(rIdx, cIdx)}
                            className={`flex w-full flex-col items-center justify-center rounded-xl border py-4 transition-colors ${
                              isPicked
                                ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                                : 'border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/40'
                            }`}
                          >
                            <span className="font-mono text-[11px] text-slate-500">
                              [{rIdx}][{cIdx}]
                            </span>
                            <span className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
                              {val}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
            Catatan: Deklarasi <code className="font-mono font-semibold">int matriks[3][4];</code> memiliki
            3 baris dan 4 kolom sehingga total menampung 12 nilai integer.
          </div>

          {matrixFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                matrixFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {matrixFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{matrixFeedback.message}</p>
                  {matrixFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNextMatrixTask}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      {matrixTaskIdx + 1 < MATRIX_CHALLENGES.length
                        ? 'Koordinat Berikutnya'
                        : 'Lanjut ke Kubus Array 3D'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'CUBE_3D' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                <span>Inspektor <code className="font-mono">char nama[2][2][10]</code></span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Pilih koordinat [baris][kolom] untuk mengintip dimensi ke-3 (deretan kotak karakter):
            </p>

            <div className="grid grid-cols-2 gap-3">
              {SD_STAGE2_CUBE.map((row, r) =>
                row.map((word, c) => {
                  const selected = activeRow3D === r && activeCol3D === c;
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      onClick={() => {
                        setActiveRow3D(r);
                        setActiveCol3D(c);
                      }}
                      className={`rounded-xl border p-3.5 text-left transition-colors ${
                        selected
                          ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-mono text-xs text-slate-500">
                        nama[{r}][{c}]
                      </span>
                      <p className="mt-1 font-mono text-base font-bold text-slate-900">
                        "{word}"
                      </p>
                    </button>
                  );
                })
              )}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="font-mono text-xs font-semibold text-slate-700">
                Slot Karakter nama[{activeRow3D}][{activeCol3D}][0..9]:
              </p>
              <div className="mt-2.5 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
                {Array.from({ length: 10 }).map((_, charIdx) => {
                  const ch = activeWord[charIdx] ?? '\\0';
                  const isEmpty = charIdx >= activeWord.length;
                  return (
                    <div
                      key={charIdx}
                      className={`flex flex-col items-center rounded border py-1.5 font-mono text-xs ${
                        isEmpty
                          ? 'border-slate-200 bg-white text-slate-400'
                          : 'border-blue-300 bg-blue-100 font-bold text-blue-950'
                      }`}
                    >
                      <span className="text-[10px] opacity-70">{charIdx}</span>
                      <span>{ch}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Verifikasi Struktur Array 3 Dimensi
            </h2>

            <div className="space-y-2">
              <label htmlFor="cube-word" className="block text-xs font-semibold text-slate-800">
                1. String apakah yang tersimpan pada koordinat <code className="font-mono">nama[1][1]</code>?
              </label>
              <select
                id="cube-word"
                disabled={Boolean(cubeFeedback?.isCorrect)}
                value={cubeAnswer}
                onChange={(e) => {
                  setCubeFeedback(null);
                  setCubeAnswer(e.target.value);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
              >
                <option value="">-- Pilih Nilai String --</option>
                <option value="Raka">Raka</option>
                <option value="Dina">Dina</option>
                <option value="Budi">Budi</option>
                <option value="Siti">Siti</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="cube-cap" className="block text-xs font-semibold text-slate-800">
                2. Pada <code className="font-mono">char nama[2][2][10]</code>, berapakah batas maksimal karakter per nama?
              </label>
              <select
                id="cube-cap"
                disabled={Boolean(cubeFeedback?.isCorrect)}
                value={cubeCapacityAnswer}
                onChange={(e) => {
                  setCubeFeedback(null);
                  setCubeCapacityAnswer(e.target.value);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
              >
                <option value="">-- Pilih Kapasitas Karakter --</option>
                <option value="2">2 karakter</option>
                <option value="4">4 karakter</option>
                <option value="10">10 karakter</option>
                <option value="20">20 karakter</option>
              </select>
            </div>

            {!cubeFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={verifyCube3D}
                className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Verifikasi Kubus 3D
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onCompleteStage(mistakes, stageScore)}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Selesaikan Pos 2
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {cubeFeedback && (
              <div
                className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                  cubeFeedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {cubeFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <span>{cubeFeedback.message}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
