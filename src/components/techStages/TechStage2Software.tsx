import { AlertCircle, ArrowRight, BrainCircuit, CheckCircle2, Cpu, AppWindow } from 'lucide-react';
import { useState } from 'react';
import { TECH_STAGE2_SOFTWARE } from '../../data/techTrendsCurriculum';

interface TechStage2SoftwareProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function TechStage2Software({
  onCorrect,
  onMistake,
  onCompleteStage,
}: TechStage2SoftwareProps) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [sortedBins, setSortedBins] = useState<{
    SISTEM: string[];
    APLIKASI: string[];
    KECERDASAN_BUATAN: string[];
  }>({
    SISTEM: [],
    APLIKASI: [],
    KECERDASAN_BUATAN: [],
  });

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const currentItem = TECH_STAGE2_SOFTWARE[idx];

  function handleRoute(category: 'SISTEM' | 'APLIKASI' | 'KECERDASAN_BUATAN') {
    if (!currentItem || feedback?.isCorrect) return;

    if (category === currentItem.category) {
      setFeedback({ isCorrect: true, message: currentItem.explanation });
      setSortedBins((prev) => ({
        ...prev,
        [category]: [...prev[category], currentItem.name],
      }));
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Jalur kurang tepat. Ingat: PL Sistem menjadi platform (OS/compiler/driver), PL Aplikasi mendukung kerja bisnis (Word/Paint 3D), sedangkan PL Kecerdasan Buatan memakai heuristik kompleks termasuk Gim!',
      });
    }
  }

  function handleNext() {
    setFeedback(null);
    if (idx + 1 < TECH_STAGE2_SOFTWARE.length) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Pabrik Klasifikasi Perangkat Lunak
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Sortir Jalur Perangkat Lunak
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Modul {idx + 1} dari {TECH_STAGE2_SOFTWARE.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {currentItem && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold text-blue-700">Paket Perangkat Lunak Masuk</p>
              <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
                {currentItem.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{currentItem.clue}</p>
            </div>

            <p className="text-sm font-medium text-slate-800">
              Arahkan paket di atas ke jalur kategori yang sesuai:
            </p>

            <div className="grid gap-3">
              <button
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handleRoute('SISTEM')}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-slate-900">
                    Perangkat Lunak Sistem
                  </span>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Melayani perangkat lunak lain & menyediakan platform (OS, compiler, driver, utilitas).
                  </p>
                </div>
              </button>

              <button
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handleRoute('APLIKASI')}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-slate-500 hover:bg-slate-100/70 disabled:opacity-60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-700">
                  <AppWindow className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-slate-900">
                    Perangkat Lunak Aplikasi
                  </span>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Mengikuti proses bisnis & menunjang pekerjaan pengguna (Word, Paint 3D).
                  </p>
                </div>
              </button>

              <button
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handleRoute('KECERDASAN_BUATAN')}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-amber-500 hover:bg-amber-50/50 disabled:opacity-60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-slate-900">
                    Perangkat Lunak Kecerdasan Buatan
                  </span>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Heuristik menyerupai berpikir manusia (robotika, pengenalan pola, ML, dan gim).
                  </p>
                </div>
              </button>
            </div>

            {feedback && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  feedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {feedback.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  )}
                  <div className="flex-1 space-y-3">
                    <p>{feedback.message}</p>
                    {feedback.isCorrect && (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                      >
                        {idx + 1 < TECH_STAGE2_SOFTWARE.length
                          ? 'Paket Berikutnya'
                          : 'Selesaikan Pos 2'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Gudang Hasil Klasifikasi
            </h3>
            {(
              [
                { key: 'SISTEM', title: 'Perangkat Lunak Sistem' },
                { key: 'APLIKASI', title: 'Perangkat Lunak Aplikasi' },
                { key: 'KECERDASAN_BUATAN', title: 'PL Kecerdasan Buatan' },
              ] as const
            ).map((bin) => (
              <div key={bin.key} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>{bin.title}</span>
                  <span className="tabular-nums text-slate-500">
                    {sortedBins[bin.key].length} modul
                  </span>
                </div>
                <ul className="mt-2 space-y-1">
                  {sortedBins[bin.key].length === 0 ? (
                    <li className="text-xs text-slate-400">Belum ada paket masuk</li>
                  ) : (
                    sortedBins[bin.key].map((item) => (
                      <li key={item} className="text-xs font-medium text-emerald-800">
                        • {item}
                      </li>
                    ))
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
