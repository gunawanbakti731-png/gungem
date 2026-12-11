import { AlertCircle, ArrowRight, Building2, CheckCircle2, Flame, Globe2, Siren } from 'lucide-react';
import { useState } from 'react';
import { EMERGENCY_CATEGORY_CASES } from '../../data/emergencyResponseCurriculum';

interface EmergencyStage2CategoriesProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function EmergencyStage2Categories({
  onCorrect,
  onMistake,
  onCompleteStage,
}: EmergencyStage2CategoriesProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCase = EMERGENCY_CATEGORY_CASES[caseIdx];

  function handleSelectCategory(cat: 'KATEGORI_1' | 'KATEGORI_2' | 'KATEGORI_3') {
    if (!activeCase || feedback?.isCorrect) return;
    if (cat === activeCase.correctCategory) {
      setFeedback({ isCorrect: true, message: activeCase.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Penentuan kategori eskalasi belum tepat. Perhatikan apakah insiden dapat ditangani internal (Kategori 1), memerlukan bantuan luar (Kategori 2), atau berskala bencana dahsyat nasional/internasional (Kategori 3).',
      });
    }
  }

  function nextCase() {
    setFeedback(null);
    if (caseIdx + 1 < EMERGENCY_CATEGORY_CASES.length) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Ruang Komando Kategori Darurat
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Tentukan Tingkat Penanganan: Kategori 1, 2, atau 3
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Laporan {caseIdx + 1} dari {EMERGENCY_CATEGORY_CASES.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Category Reference Cards */}
      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <div className="rounded-xl border border-blue-200 bg-white p-4">
          <p className="font-bold text-blue-800">Kategori 1</p>
          <p className="mt-1 text-slate-600">
            Kecelakaan skala kecil &amp; tetap berpotensi mengancam nyawa; dapat ditangani tim serta perlengkapan internal.
          </p>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4">
          <p className="font-bold text-amber-900">Kategori 2</p>
          <p className="mt-1 text-amber-900/90">
            Kecelakaan besar; tim &amp; alat pencegahan internal tidak mampu mengendalikan, berisiko banyak korban, butuh bantuan luar.
          </p>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="font-bold text-red-900">Kategori 3</p>
          <p className="mt-1 text-red-800">
            Berskala bencana dahsyat yang memerlukan bantuan &amp; koordinasi tingkat nasional hingga internasional.
          </p>
        </div>
      </div>

      {activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Siren className="h-4 w-4" />
              <span>Laporan Insiden Masuk #{caseIdx + 1}</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeCase.incidentReport}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              disabled={Boolean(feedback?.isCorrect)}
              onClick={() => handleSelectCategory('KATEGORI_1')}
              className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-left transition-colors hover:bg-blue-100/70 disabled:opacity-70"
            >
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Kategori 1</p>
                <p className="mt-0.5 text-xs text-slate-700">Skala kecil · Penanganan internal</p>
              </div>
            </button>
            <button
              type="button"
              disabled={Boolean(feedback?.isCorrect)}
              onClick={() => handleSelectCategory('KATEGORI_2')}
              className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-left transition-colors hover:bg-amber-100/70 disabled:opacity-70"
            >
              <Flame className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Kategori 2</p>
                <p className="mt-0.5 text-xs text-slate-700">Skala besar · Butuh bantuan luar</p>
              </div>
            </button>
            <button
              type="button"
              disabled={Boolean(feedback?.isCorrect)}
              onClick={() => handleSelectCategory('KATEGORI_3')}
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50/70 p-4 text-left transition-colors hover:bg-red-100/70 disabled:opacity-70"
            >
              <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Kategori 3</p>
                <p className="mt-0.5 text-xs text-slate-700">Bencana dahsyat · Nasional / Internasional</p>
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
                      onClick={nextCase}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {caseIdx + 1 < EMERGENCY_CATEGORY_CASES.length
                        ? 'Analisis Laporan Berikutnya'
                        : 'Selesaikan Pos 2'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
