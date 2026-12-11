import { AlertTriangle, ArrowDownToLine, ArrowRight, ArrowUpFromLine, CheckCircle2, Layers } from 'lucide-react';
import { useState } from 'react';

interface SdStage4StackProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const BOX_POOL = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export function SdStage4Stack({ onCorrect, onMistake, onCompleteStage }: SdStage4StackProps) {
  const [stack, setStack] = useState<string[]>(['A', 'B']);
  const [nextBox, setNextBox] = useState<string>('C');
  const [missionStep, setMissionStep] = useState<0 | 1 | 2>(0);
  // Mission 0: Push C and D so stack becomes [A, B, C, D] (Top = D)
  // Mission 1: Pop once to take D (Top becomes C), then Push E and F (Top becomes F)
  // Mission 2: Pop all boxes until StackKosong == true, and see what happens if Pop is attempted on empty stack
  const [observedEmptyGuard, setObservedEmptyGuard] = useState(false);
  const [lastPopped, setLastPopped] = useState<string | null>(null);
  const [log, setLog] = useState<{
    type: 'info' | 'success' | 'error';
    message: string;
  }>({
    type: 'info',
    message: 'Tumpukan awal berisi kotak A (bawah) dan B (Top). Ikuti misi LIFO di atas!',
  });

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const isEmpty = stack.length === 0;
  const topBox = isEmpty ? 'KOSONG' : stack[stack.length - 1];

  function handlePush() {
    if (stack.includes(nextBox)) {
      setLog({
        type: 'error',
        message: `Kotak ${nextBox} sudah ada di dalam menara! Pilih huruf kotak lain yang belum masuk.`,
      });
      return;
    }

    const updated = [...stack, nextBox];
    setStack(updated);
    setLog({
      type: 'success',
      message: `Push('${nextBox}'): Kotak ${nextBox} masuk ke ujung paling atas (Top).`,
    });

    // Advance next suggested box letter automatically for smooth UX
    const nextCandidate = BOX_POOL.find((b) => !updated.includes(b));
    if (nextCandidate) setNextBox(nextCandidate);

    if (
      missionStep === 0 &&
      updated.includes('A') &&
      updated.includes('B') &&
      updated.includes('C') &&
      updated.includes('D') &&
      updated[updated.length - 1] === 'D'
    ) {
      setMissionStep(1);
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else if (
      missionStep === 1 &&
      lastPopped === 'D' &&
      updated.includes('E') &&
      updated.includes('F') &&
      updated[updated.length - 1] === 'F'
    ) {
      setMissionStep(2);
      setStageScore((s) => s + 60);
      onCorrect(60);
    }
  }

  function handlePop() {
    if (isEmpty) {
      if (missionStep === 2 && !observedEmptyGuard) {
        setObservedEmptyGuard(true);
        setStageScore((s) => s + 50);
        onCorrect(50);
      }
      setLog({
        type: 'error',
        message:
          'Pengecekan !StackKosong gagal: Tumpukan sudah kosong! Operasi Pop dibatalkan agar tidak terjadi underflow.',
      });
      return;
    }

    const popped = stack[stack.length - 1];
    const updated = stack.slice(0, -1);
    setStack(updated);
    setLastPopped(popped);

    if (missionStep === 0 && popped !== 'D') {
      // Allowed, just inform user
      setLog({
        type: 'info',
        message: `Pop(): Kotak teratas '${popped}' keluar terlebih dahulu (LIFO). Untuk Misi 1, susun hingga D berada di Top.`,
      });
      return;
    }

    setLog({
      type: 'success',
      message: `Pop(): Elemen paling atas ('${popped}') diambil dan dihapus. Top sekarang: ${
        updated.length > 0 ? updated[updated.length - 1] : 'KOSONG'
      }.`,
    });

    if (missionStep === 2 && updated.length === 0 && !observedEmptyGuard) {
      // Wait for user to either click Pop again or mark empty guard observed; let's hint them!
      setLog({
        type: 'info',
        message:
          'Seluruh kotak sudah keluar! Sekarang coba tekan tombol Pop() sekali lagi saat tumpukan kosong untuk menguji penjaga !StackKosong.',
      });
    }
  }

  function handleMistakeGuardReset() {
    setMistakes((m) => m + 1);
    onMistake();
  }

  const allDone = missionStep === 2 && observedEmptyGuard;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 4 · Menara Kotak Bertumpuk</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Simulator Stack (LIFO): Operasi Push & Pop
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Misi {Math.min(3, missionStep + 1)} dari 3</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Active Mission Prompt */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
        <p className="font-semibold">
          {allDone
            ? 'Semua Misi Menara Stack Tuntas!'
            : missionStep === 0
              ? 'Misi 1: Masukkan kotak C lalu D dengan tombol Push hingga D berada di posisi Top.'
              : missionStep === 1
                ? 'Misi 2: Ambil kotak D menggunakan Pop(), lalu masukkan kotak E dan F dengan Push().'
                : 'Misi 3: Kosongkan seluruh kotak dengan Pop(), lalu tekan Pop() sekali lagi untuk menguji penjaga !StackKosong.'}
        </p>
        <p className="mt-1 text-xs text-blue-800">
          Catatan LIFO (Last-In, First-Out): kotak hanya bisa ditambah dan diambil lewat ujung atas (Top).
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Visual Stack Tower */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display flex items-center gap-2 text-base font-semibold text-slate-900">
              <Layers className="h-4 w-4 text-blue-600" />
              Wadah Tumpukan (Stack A–F)
            </h2>
            <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
              StackKosong: {isEmpty ? 'true' : 'false'} · Top: {topBox}
            </span>
          </div>

          <div className="mt-5 flex min-h-[290px] flex-col-reverse items-center justify-start gap-2 rounded-xl border-2 border-t-0 border-slate-300 bg-slate-50 p-5">
            {isEmpty ? (
              <div className="my-auto text-center text-xs font-medium text-slate-400">
                Wadah Stack Kosong (Top = -1)
              </div>
            ) : (
              stack.map((item, idx) => {
                const isTop = idx === stack.length - 1;
                return (
                  <div
                    key={item}
                    className={`flex w-full max-w-[260px] items-center justify-between rounded-lg border px-4 py-2.5 font-mono text-sm font-bold transition-transform ${
                      isTop
                        ? 'border-amber-500 bg-amber-100 text-amber-950 shadow-xs'
                        : 'border-blue-300 bg-white text-slate-900'
                    }`}
                  >
                    <span>Kotak {item}</span>
                    <span className="text-xs font-semibold">
                      {isTop ? '← TOP' : `posisi [${idx}]`}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Push & Pop Controls */}
        <div className="flex flex-col justify-between space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="space-y-4">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Panel Operasi Stack
            </h2>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="push-box" className="text-xs font-semibold text-slate-800">
                  Pilih Kotak untuk Push:
                </label>
                <div className="flex items-center gap-1.5">
                  {BOX_POOL.map((letter) => (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => setNextBox(letter)}
                      className={`h-8 w-8 rounded border font-mono text-xs font-bold transition-colors ${
                        nextBox === letter
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : stack.includes(letter)
                            ? 'border-slate-200 bg-slate-200 text-slate-400'
                            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      {letter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handlePush}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  Push('{nextBox}')
                </button>
                <button
                  type="button"
                  onClick={handlePop}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-amber-500 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950 transition-colors hover:bg-amber-100"
                >
                  <ArrowUpFromLine className="h-4 w-4" />
                  Pop()
                </button>
              </div>
            </div>

            {/* Concept check inline */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
              <p className="font-semibold text-slate-900">Ringkasan Logika:</p>
              <p className="mt-1">
                1. <code className="font-mono font-semibold">Push</code> menambah data ke posisi paling atas (Top).
              </p>
              <p>
                2. <code className="font-mono font-semibold">Pop</code> memeriksa <code className="font-mono font-semibold">!StackKosong</code> terlebih dahulu sebelum mengambil elemen Top.
              </p>
            </div>

            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-xs leading-relaxed ${
                log.type === 'error'
                  ? 'border-red-200 bg-red-50 text-red-900'
                  : log.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-slate-50 text-slate-800'
              }`}
            >
              {log.type === 'error' ? (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              )}
              <span>{log.message}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setStack(['A', 'B']);
                setNextBox('C');
                setMissionStep(0);
                setLastPopped(null);
                setObservedEmptyGuard(false);
                handleMistakeGuardReset();
                setLog({
                  type: 'info',
                  message: 'Menara direset ke kondisi awal [A, B].',
                });
              }}
              className="text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              Reset Ulang Menara
            </button>

            <button
              type="button"
              disabled={!allDone}
              onClick={() => onCompleteStage(mistakes, stageScore)}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              Selesaikan Pos 4
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
