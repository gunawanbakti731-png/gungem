import { AlertCircle, ArrowRight, CheckCircle2, Layers, RotateCcw, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { LAYERED_TESTING_ORDER, QUALITY_CONCEPT_QUESTIONS } from '../../data/qaProjectCurriculum';

interface QaStage1QualityLayeredProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const SHUFFLED_TIERS = ['Validasi', 'Unit', 'Sistem', 'Integrasi'];

export function QaStage1QualityLayered({
  onCorrect,
  onMistake,
  onCompleteStage,
}: QaStage1QualityLayeredProps) {
  const [subStep, setSubStep] = useState<'ORDER' | 'CONCEPTS'>('ORDER');
  const [sequence, setSequence] = useState<string[]>([]);
  const [orderFeedback, setOrderFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [qIdx, setQIdx] = useState(0);
  const [qFeedback, setQFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function toggleTier(tier: string) {
    if (orderFeedback?.isCorrect) return;
    setOrderFeedback(null);
    setSequence((prev) =>
      prev.includes(tier) ? prev.filter((item) => item !== tier) : [...prev, tier]
    );
  }

  function verifyOrder() {
    if (orderFeedback?.isCorrect) return;
    if (sequence.length !== LAYERED_TESTING_ORDER.length) {
      setOrderFeedback({
        isCorrect: false,
        message:
          'Susun keempat jenjang pengujian (Unit, Integrasi, Validasi, Sistem) hingga lengkap terlebih dahulu.',
      });
      return;
    }

    const isExact = LAYERED_TESTING_ORDER.every((tier, idx) => sequence[idx] === tier);
    if (isExact) {
      setOrderFeedback({
        isCorrect: true,
        message:
          'Urutan tepat! Penjaminan kualitas dilakukan pada setiap proses secara berjenjang: Unit -> Integrasi -> Validasi -> Sistem.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setOrderFeedback({
        isCorrect: false,
        message:
          'Urutan jenjang belum tepat. Pengujian selalu dimulai dari bagian terkecil (Unit), penggabungan modul (Integrasi), kesesuaian syarat (Validasi), hingga keseluruhan (Sistem).',
      });
    }
  }

  const activeQ = QUALITY_CONCEPT_QUESTIONS[qIdx];

  function handleConceptPick(optIdx: number) {
    if (!activeQ || qFeedback?.isCorrect) return;
    const opt = activeQ.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setQFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setQFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextConcept() {
    setQFeedback(null);
    if (qIdx + 1 < QUALITY_CONCEPT_QUESTIONS.length) {
      setQIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 1 · Ruang Mutu &amp; Cacat Tersembunyi
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'ORDER'
              ? 'Bagian 1: Rangkai Urutan Pengujian Berjenjang'
              : 'Bagian 2: Produk Intangible & Definisi Kualitas (IEEE, Presman & Maxim)'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'ORDER' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'ORDER' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Layers className="h-4 w-4 text-blue-600" />
            <span>
              Klik jenjang pengujian secara berurutan dari tahap awal hingga pengujian menyeluruh:
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            {SHUFFLED_TIERS.map((tier) => {
              const orderPos = sequence.indexOf(tier);
              const selected = orderPos !== -1;
              return (
                <button
                  key={tier}
                  type="button"
                  disabled={Boolean(orderFeedback?.isCorrect)}
                  onClick={() => toggleTier(tier)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xs font-semibold text-blue-700 tabular-nums">
                    {selected ? `Langkah #${orderPos + 1}` : 'Klik untuk pilih'}
                  </span>
                  <span className="mt-1 text-base font-bold">{tier}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-600">Urutan Terpilih:</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900">
              {sequence.length === 0 ? (
                <span className="font-normal text-slate-500">
                  Belum ada jenjang dipilih. Mulai dari jenjang terkecil terlebih dahulu.
                </span>
              ) : (
                sequence.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="rounded-lg border border-blue-200 bg-white px-3 py-1">
                      {idx + 1}. {item}
                    </span>
                    {idx < sequence.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-blue-600" />
                    )}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!orderFeedback?.isCorrect ? (
              <>
                <button
                  type="button"
                  onClick={verifyOrder}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Verifikasi Urutan Pengujian
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOrderFeedback(null);
                    setSequence([]);
                  }}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Urutan
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setSubStep('CONCEPTS')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Lanjut ke Konsep Mutu PLG
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {orderFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                orderFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {orderFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{orderFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'CONCEPTS' && activeQ && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Pertanyaan {qIdx + 1} dari {QUALITY_CONCEPT_QUESTIONS.length}
            </span>
            <span>Sifat Produk &amp; Kualitas PLG</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">{activeQ.prompt}</p>
          </div>

          <div className="space-y-3">
            {activeQ.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(qFeedback?.isCorrect)}
                onClick={() => handleConceptPick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {qFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                qFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {qFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{qFeedback.message}</p>
                  {qFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextConcept}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {qIdx + 1 < QUALITY_CONCEPT_QUESTIONS.length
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
