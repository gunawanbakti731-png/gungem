import { AlertCircle, ArrowRight, CheckCircle2, ClipboardCheck, ShieldAlert, Wrench } from 'lucide-react';
import { useState } from 'react';
import { ACCIDENT_FACTOR_ITEMS, ACCIDENT_LOSS_QUIZZES } from '../../data/ergonomicsCurriculum';

interface ErgoStage1AccidentAnalysisProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function ErgoStage1AccidentAnalysis({
  onCorrect,
  onMistake,
  onCompleteStage,
}: ErgoStage1AccidentAnalysisProps) {
  const [subStep, setSubStep] = useState<'FACTORS' | 'LOSSES'>('FACTORS');
  const [picks, setPicks] = useState<
    Record<string, 'KECEROBOHAN' | 'KONDISI_ALAT_LINGKUNGAN'>
  >({});
  const [factorFeedback, setFactorFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [quizIdx, setQuizIdx] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function verifyFactors() {
    if (factorFeedback?.isCorrect) return;
    const allChosen = ACCIDENT_FACTOR_ITEMS.every((item) => Boolean(picks[item.id]));
    if (!allChosen) {
      setFactorFeedback({
        isCorrect: false,
        message:
          'Klasifikasikan semua 4 insiden terlebih dahulu: Tindakan Pekerja Ceroboh vs Kondisi Alat/Tempat Kerja Rusak.',
      });
      return;
    }

    const wrong = ACCIDENT_FACTOR_ITEMS.filter((item) => picks[item.id] !== item.correctFactor);
    if (wrong.length === 0) {
      setFactorFeedback({
        isCorrect: true,
        message:
          'Tepat! Anda berhasil membedakan dua faktor utama kecelakaan kerja: kecerobohan pekerja (bercanda berlebihan/abaikan prosedur) dan kondisi alat/lingkungan kerja yang rusak atau tidak aman.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFactorFeedback({
        isCorrect: false,
        message: `Masih ada ${wrong.length} insiden yang tertukar (contoh: "${wrong[0].incidentTitle}"). Cek apakah pemicunya perilaku pekerja atau alat/lingkungan rusak.`,
      });
    }
  }

  const activeQuiz = ACCIDENT_LOSS_QUIZZES[quizIdx];

  function handleQuizPick(optIdx: number) {
    if (!activeQuiz || quizFeedback?.isCorrect) return;
    const opt = activeQuiz.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setQuizFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setQuizFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextQuiz() {
    setQuizFeedback(null);
    if (quizIdx + 1 < ACCIDENT_LOSS_QUIZZES.length) {
      setQuizIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 1 · Ruang Analisis Kecelakaan Kerja
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'FACTORS'
              ? 'Bagian 1: Kecerobohan Pekerja vs Kondisi Alat & Tempat Kerja'
              : 'Bagian 2: Jenis Kecelakaan & Kerugian Material vs Moril'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'FACTORS' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'FACTORS' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <ShieldAlert className="h-4 w-4 text-blue-600" />
            <span>
              Identifikasi penyebab utama tiap insiden laboratorium: Tindakan Ceroboh atau Kondisi
              Alat/Tempat Kerja Tidak Aman.
            </span>
          </div>

          <div className="space-y-3">
            {ACCIDENT_FACTOR_ITEMS.map((item) => {
              const choice = picks[item.id];
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="max-w-xl">
                    <p className="text-sm font-bold text-slate-900">{item.incidentTitle}</p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {item.detail} · <span className="font-semibold text-blue-800">Jenis: {item.accidentType}</span>
                    </p>
                    {factorFeedback?.isCorrect && (
                      <p className="mt-2 text-xs font-medium text-emerald-700">
                        {item.explanation}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={Boolean(factorFeedback?.isCorrect)}
                      onClick={() => {
                        setFactorFeedback(null);
                        setPicks((prev) => ({ ...prev, [item.id]: 'KECEROBOHAN' }));
                      }}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        choice === 'KECEROBOHAN'
                          ? 'border-amber-600 bg-amber-500 text-slate-950'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <ShieldAlert className="h-3.5 w-3.5" />
                      Tindakan Ceroboh
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(factorFeedback?.isCorrect)}
                      onClick={() => {
                        setFactorFeedback(null);
                        setPicks((prev) => ({
                          ...prev,
                          [item.id]: 'KONDISI_ALAT_LINGKUNGAN',
                        }));
                      }}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        choice === 'KONDISI_ALAT_LINGKUNGAN'
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Wrench className="h-3.5 w-3.5" />
                      Alat / Ruang Tidak Aman
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {!factorFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyFactors}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ClipboardCheck className="h-4 w-4" />
              Verifikasi Analisis Penyebab
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubStep('LOSSES')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Lanjut ke Jenis &amp; Kerugian Kecelakaan
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {factorFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                factorFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {factorFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{factorFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'LOSSES' && activeQuiz && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Pertanyaan {quizIdx + 1} dari {ACCIDENT_LOSS_QUIZZES.length}
            </span>
            <span>Jenis Kecelakaan &amp; Kerugian</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeQuiz.prompt}
            </p>
          </div>

          <div className="space-y-3">
            {activeQuiz.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(quizFeedback?.isCorrect)}
                onClick={() => handleQuizPick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {quizFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                quizFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {quizFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{quizFeedback.message}</p>
                  {quizFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextQuiz}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {quizIdx + 1 < ACCIDENT_LOSS_QUIZZES.length
                        ? 'Pertanyaan Berikutnya'
                        : 'Selesaikan Pos 1'}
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
