import { AlertCircle, ArrowRight, CheckCircle2, Globe2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { TECH_STAGE1_CASES } from '../../data/techTrendsCurriculum';

interface TechStage1TrendsProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const DIGITAL_ACCELERATORS = [
  { id: 'acc-1', label: 'Belanja Online & Pembayaran Digital', valid: true },
  { id: 'acc-2', label: 'Kerja Jarak Jauh (Teleworking)', valid: true },
  { id: 'acc-3', label: 'Pembelajaran Daring & Medis Digital', valid: true },
  { id: 'acc-4', label: 'Penghapusan Seluruh Jaringan Internet', valid: false },
];

export function TechStage1Trends({
  onCorrect,
  onMistake,
  onCompleteStage,
}: TechStage1TrendsProps) {
  const [subStep, setSubStep] = useState<'ACCELERATION' | 'TRENDS'>('ACCELERATION');
  const [pickedAcc, setPickedAcc] = useState<string[]>([]);
  const [accFeedback, setAccFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [caseIdx, setCaseIdx] = useState(0);
  const [caseFeedback, setCaseFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function toggleAcc(id: string) {
    if (accFeedback?.isCorrect) return;
    setAccFeedback(null);
    setPickedAcc((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function verifyAcceleration() {
    const validIds = DIGITAL_ACCELERATORS.filter((a) => a.valid).map((a) => a.id);
    const hasAll = validIds.every((id) => pickedAcc.includes(id));
    const hasInvalid = pickedAcc.some((id) => !validIds.includes(id));

    if (hasAll && !hasInvalid) {
      setAccFeedback({
        isCorrect: true,
        message:
          'Tepat! Sejak pandemi Covid-19, transformasi digital melesat di sektor belanja online, pembayaran digital, kerja jarak jauh (teleworking), pendidikan, dan medis.',
      });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setAccFeedback({
        isCorrect: false,
        message:
          'Pilih tepat 3 pendorong percepatan transformasi digital pasca pandemi dan abaikan opsi pengecoh.',
      });
    }
  }

  const activeCase = TECH_STAGE1_CASES[caseIdx];

  function handleSelectTrend(option: string) {
    if (!activeCase || caseFeedback?.isCorrect) return;

    if (option === activeCase.correctAnswer) {
      setCaseFeedback({ isCorrect: true, message: activeCase.explanation });
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setCaseFeedback({
        isCorrect: false,
        message: 'Belum sesuai. Cermati fungsi teknologi (IoT sensor, VR simulasi, ML pola data, Cyber Security).',
      });
    }
  }

  function nextCase() {
    setCaseFeedback(null);
    if (caseIdx + 1 < TECH_STAGE1_CASES.length) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 1 · Portal Tren Masa Depan</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'ACCELERATION'
              ? 'Bagian 1: Percepatan Transformasi Digital'
              : 'Bagian 2: Pasangkan Tren Teknologi Modern'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'ACCELERATION' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'ACCELERATION' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Globe2 className="h-4 w-4 text-blue-600" />
            <span>
              Pilih 3 bukti percepatan transformasi digital di masyarakat sejak pandemi Covid-19:
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {DIGITAL_ACCELERATORS.map((item) => {
              const active = pickedAcc.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleAcc(item.id)}
                  className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {!accFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyAcceleration}
              className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Verifikasi Transformasi Digital
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubStep('TRENDS')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Lanjut ke Pemetaan 8 Tren Teknologi
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {accFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                accFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {accFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{accFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'TRENDS' && activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Sektor: {activeCase.domain}
            </span>
            <span>
              Kasus {caseIdx + 1} dari {TECH_STAGE1_CASES.length}
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeCase.scenario}
            </p>
          </div>

          <p className="text-sm font-medium text-slate-800">
            Solusi tren teknologi modern manakah yang paling tepat diterapkan?
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {activeCase.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(caseFeedback?.isCorrect)}
                onClick={() => handleSelectTrend(opt)}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-60"
              >
                {opt}
              </button>
            ))}
          </div>

          {caseFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                caseFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {caseFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{caseFeedback.message}</p>
                  {caseFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextCase}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {caseIdx + 1 < TECH_STAGE1_CASES.length
                        ? 'Kasus Berikutnya'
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
