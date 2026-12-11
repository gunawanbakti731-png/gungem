import { AlertCircle, ArrowRight, Boxes, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { SD_STAGE1_ARRAY_VALUES, SD_STAGE1_CLASSIFY } from '../../data/structureDataCurriculum';

interface SdStage1Array1DProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function SdStage1Array1D({ onCorrect, onMistake, onCompleteStage }: SdStage1Array1DProps) {
  const [subStep, setSubStep] = useState<'CLASSIFY' | 'ARRAY_LAB'>('CLASSIFY');
  const [cardIdx, setCardIdx] = useState(0);
  const [classifyFeedback, setClassifyFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  // Sub-step 2: Syntax completion + interactive array boxes + loop runner
  const [syntaxBlank1, setSyntaxBlank1] = useState('');
  const [syntaxBlank2, setSyntaxBlank2] = useState('');
  const [syntaxSolved, setSyntaxSolved] = useState(false);
  const [syntaxError, setSyntaxError] = useState<string | null>(null);

  const [arrayTaskStep, setArrayTaskStep] = useState<0 | 1 | 2>(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [arrayFeedback, setArrayFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [loopStep, setLoopStep] = useState<number>(-1);
  const [loopSum, setLoopSum] = useState<number>(0);
  const [loopFinished, setLoopFinished] = useState(false);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCard = SD_STAGE1_CLASSIFY[cardIdx];

  function handleClassify(choice: 'STATIS' | 'DINAMIS') {
    if (!activeCard || classifyFeedback?.isCorrect) return;
    if (choice === activeCard.answer) {
      setClassifyFeedback({ isCorrect: true, message: activeCard.explanation });
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setClassifyFeedback({
        isCorrect: false,
        message: `Belum tepat. ${activeCard.explanation}`,
      });
    }
  }

  function handleNextCard() {
    setClassifyFeedback(null);
    if (cardIdx + 1 < SD_STAGE1_CLASSIFY.length) {
      setCardIdx((i) => i + 1);
    } else {
      setSubStep('ARRAY_LAB');
    }
  }

  function verifySyntax() {
    if (syntaxBlank1 === '[]' && syntaxBlank2 === '0') {
      setSyntaxSolved(true);
      setSyntaxError(null);
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSyntaxError(
        'Periksa lagi tanda kurung siku deklarasi array (umursiswa[]) serta indeks awal array pada perulangan C++ (dimulai dari 0).'
      );
    }
  }

  function handleClickArrayBox(idx: number) {
    if (!syntaxSolved || arrayFeedback?.isCorrect) return;
    setSelectedIndex(idx);

    if (arrayTaskStep === 0) {
      if (idx === 2) {
        setArrayFeedback({
          isCorrect: true,
          message:
            'Benar! Karena indeks dimulai dari 0, umursiswa[2] menunjuk kotak ke-3 yang bernilai 20.',
        });
        setStageScore((s) => s + 25);
        onCorrect(25);
      } else {
        setMistakes((m) => m + 1);
        onMistake();
        setArrayFeedback({
          isCorrect: false,
          message: `Anda mengklik indeks [${idx}] (nilai ${SD_STAGE1_ARRAY_VALUES[idx]}). Ingat: hitungan indeks dimulai dari 0!`,
        });
      }
    } else if (arrayTaskStep === 1) {
      if (idx === 4) {
        setArrayFeedback({
          isCorrect: true,
          message:
            'Tepat! Nilai 22 berada di indeks terakhir [4] (yaitu n - 1 = 5 - 1 = 4).',
        });
        setStageScore((s) => s + 25);
        onCorrect(25);
      } else {
        setMistakes((m) => m + 1);
        onMistake();
        setArrayFeedback({
          isCorrect: false,
          message: `Kotak indeks [${idx}] bernilai ${SD_STAGE1_ARRAY_VALUES[idx]}. Cari kotak bernilai 22.`,
        });
      }
    }
  }

  function stepLoop() {
    if (loopStep + 1 < SD_STAGE1_ARRAY_VALUES.length) {
      const next = loopStep + 1;
      setLoopStep(next);
      setLoopSum((prev) => prev + SD_STAGE1_ARRAY_VALUES[next]);
      if (next === SD_STAGE1_ARRAY_VALUES.length - 1) {
        setLoopFinished(true);
        setStageScore((s) => s + 30);
        onCorrect(30);
      }
    }
  }

  function resetLoop() {
    setLoopStep(-1);
    setLoopSum(0);
    setLoopFinished(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 1 · Gudang Rak Bernomor</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'CLASSIFY'
              ? 'Bagian 1: Struktur Data Statis vs Dinamis'
              : 'Bagian 2: Deklarasi Array 1D, Indeks 0..n-1 & Loop'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'CLASSIFY' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'CLASSIFY' && activeCard && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-700">
              <Boxes className="h-4 w-4" />
              Kasus {cardIdx + 1} dari {SD_STAGE1_CLASSIFY.length}
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <p className="font-mono text-base font-bold text-slate-900">{activeCard.statement}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeCard.detail}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(classifyFeedback?.isCorrect)}
              onClick={() => handleClassify('STATIS')}
              className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50/50 disabled:opacity-60"
            >
              <span className="text-sm font-semibold text-slate-900">Struktur Data Statis</span>
              <p className="mt-1 text-xs text-slate-600">
                Ukuran memori tetap sejak awal (contoh: Array berindeks).
              </p>
            </button>

            <button
              type="button"
              disabled={Boolean(classifyFeedback?.isCorrect)}
              onClick={() => handleClassify('DINAMIS')}
              className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-amber-500 hover:bg-amber-50/50 disabled:opacity-60"
            >
              <span className="text-sm font-semibold text-slate-900">Struktur Data Dinamis</span>
              <p className="mt-1 text-xs text-slate-600">
                Ukuran dapat bertambah atau berkurang saat berjalan (contoh: List & Stack).
              </p>
            </button>
          </div>

          {classifyFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                classifyFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {classifyFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{classifyFeedback.message}</p>
                  {classifyFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNextCard}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      {cardIdx + 1 < SD_STAGE1_CLASSIFY.length
                        ? 'Kasus Berikutnya'
                        : 'Masuk ke Rak Array 1D'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'ARRAY_LAB' && (
        <div className="space-y-6">
          {/* Step 2A: Complete C++ Array Syntax */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-base font-semibold text-slate-900">
              1. Lengkapi Sintaks Deklarasi & Perulangan Array C++
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Alih-alih membuat variabel terpisah <code className="font-mono">x1..x5</code>, simpan
              seluruh data umur siswa ke dalam satu array dan telusuri mulai dari indeks awal.
            </p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-900 p-5 font-mono text-sm leading-loose text-slate-100">
              <div>
                <span className="text-blue-400">int</span> umursiswa
                <select
                  aria-label="Pilih kurung deklarasi array"
                  disabled={syntaxSolved}
                  value={syntaxBlank1}
                  onChange={(e) => {
                    setSyntaxError(null);
                    setSyntaxBlank1(e.target.value);
                  }}
                  className="mx-1.5 rounded border border-slate-600 bg-slate-800 px-2 py-0.5 text-amber-300"
                >
                  <option value="">[?]</option>
                  <option value="[]">[]</option>
                  <option value="()">()</option>
                  <option value="{}">{'{}'}</option>
                </select>{' '}
                = {'{'}18, 19, 20, 21, 22{'}'};
              </div>
              <div className="mt-1">
                <span className="text-blue-400">int</span> total = 0;
              </div>
              <div className="mt-1">
                <span className="text-blue-400">for</span> (
                <span className="text-blue-400">int</span> i =
                <select
                  aria-label="Pilih indeks awal loop"
                  disabled={syntaxSolved}
                  value={syntaxBlank2}
                  onChange={(e) => {
                    setSyntaxError(null);
                    setSyntaxBlank2(e.target.value);
                  }}
                  className="mx-1.5 rounded border border-slate-600 bg-slate-800 px-2 py-0.5 text-amber-300"
                >
                  <option value="">?</option>
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="5">5</option>
                </select>
                ; i &lt; 5; i++) {'{'} total += umursiswa[i]; {'}'}
              </div>
            </div>

            {!syntaxSolved ? (
              <button
                type="button"
                onClick={verifySyntax}
                className="mt-4 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Kompilasi & Buka Rak Array
              </button>
            ) : (
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Sintaks terverifikasi! Kini klik kotak rak array di bawah.
              </p>
            )}

            {syntaxError && (
              <div className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-900">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{syntaxError}</span>
              </div>
            )}
          </div>

          {/* Step 2B: Interactive Clickable Array Boxes + Loop Simulator */}
          <div className={`rounded-xl border border-slate-200 bg-white p-6 ${!syntaxSolved ? 'opacity-60' : ''}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-semibold text-slate-900">
                2. Visualisasi Kotak Indeks Array <code className="font-mono text-sm">umursiswa</code>
              </h2>
              <span className="text-xs font-medium text-blue-700">
                {arrayTaskStep === 0
                  ? 'Tugas A: Klik kotak pada indeks ke-2 (umursiswa[2])'
                  : arrayTaskStep === 1
                    ? 'Tugas B: Klik kotak yang menyimpan nilai 22'
                    : 'Tugas C: Jalankan perulangan for hingga indeks ke-4'}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {SD_STAGE1_ARRAY_VALUES.map((val, idx) => {
                const isLoopActive = loopStep === idx;
                const isLoopVisited = loopStep > idx;
                const isSelected = selectedIndex === idx;

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!syntaxSolved || arrayTaskStep === 2}
                    onClick={() => handleClickArrayBox(idx)}
                    className={`flex flex-col items-center justify-center rounded-xl border p-4 transition-colors ${
                      isLoopActive
                        ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-300'
                        : isLoopVisited
                          ? 'border-emerald-400 bg-emerald-50'
                          : isSelected
                            ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                            : 'border-slate-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/40'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      indeks [{idx}]
                    </span>
                    <span className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {val}
                    </span>
                  </button>
                );
              })}
            </div>

            {arrayFeedback && arrayTaskStep < 2 && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                  arrayFeedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {arrayFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-2.5">
                  <p>{arrayFeedback.message}</p>
                  {arrayFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={() => {
                        setArrayFeedback(null);
                        setSelectedIndex(null);
                        setArrayTaskStep((s) => (s === 0 ? 1 : 2));
                      }}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      Lanjut Tugas Berikutnya
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {arrayTaskStep === 2 && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-slate-900">
                    Simulator Penelusuran Loop <code className="font-mono">for (i = 0; i &lt; 5; i++)</code>
                  </p>
                  <p className="font-mono text-slate-700 tabular-nums">
                    Iterasi aktif: {loopStep >= 0 ? `i = ${loopStep} (umursiswa[${loopStep}] = ${SD_STAGE1_ARRAY_VALUES[loopStep]})` : 'Belum dimulai'} · Total Akumulasi = {loopSum}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={loopFinished}
                    onClick={stepLoop}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {loopStep < 0 ? 'Mulai Iterasi i = 0' : loopFinished ? 'Loop Selesai' : `Lanjut Iterasi i = ${loopStep + 1}`}
                  </button>
                  <button
                    type="button"
                    onClick={resetLoop}
                    className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>
            )}

            {loopFinished && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <span className="font-medium">
                  Seluruh 5 elemen (indeks 0 sampai 4) berhasil dijumlahkan: Total = {loopSum}.
                </span>
                <button
                  type="button"
                  onClick={() => onCompleteStage(mistakes, stageScore)}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                >
                  Selesaikan Pos 1
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
