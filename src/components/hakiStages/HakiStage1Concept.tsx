import { AlertCircle, ArrowRight, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { HAKI_POS1_QUESTIONS } from '../../data/hakiLicenseCurriculum';

interface HakiStage1ConceptProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const TERM_DEFINITIONS = [
  {
    id: 'copyright',
    label: 'Copyright (Hak Cipta)',
    desc: 'Hak eksklusif pencipta untuk melindungi dan mengatur penggunaan karya ciptanya.',
  },
  {
    id: 'ki',
    label: 'Kekayaan Intelektual (KI)',
    desc: 'Hasil olah pikir manusia berupa produk atau proses yang dimanfaatkan secara ekonomis.',
  },
  {
    id: 'haki',
    label: 'HAKI',
    desc: 'Hak hukum atas kekayaan yang timbul dari kemampuan intelektual manusia.',
  },
];

export function HakiStage1Concept({
  onCorrect,
  onMistake,
  onCompleteStage,
}: HakiStage1ConceptProps) {
  const [subStep, setSubStep] = useState<'TERMS' | 'QUESTIONS'>('TERMS');
  const [selectedTerms, setSelectedTerms] = useState<Record<string, string>>({});
  const [termFeedback, setTermFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [qIdx, setQIdx] = useState(0);
  const [qFeedback, setQFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function verifyTerms() {
    const allSelected = TERM_DEFINITIONS.every((t) => Boolean(selectedTerms[t.id]));
    if (!allSelected) {
      setTermFeedback({
        isCorrect: false,
        message: 'Pasangkan ketiga istilah (Copyright, Kekayaan Intelektual, dan HAKI) terlebih dahulu.',
      });
      return;
    }

    const allRight = TERM_DEFINITIONS.every((t) => selectedTerms[t.id] === t.id);
    if (allRight) {
      setTermFeedback({
        isCorrect: true,
        message:
          'Tepat! Copyright adalah hak eksklusif pencipta, KI adalah hasil olah pikir bernilai ekonomis, dan HAKI adalah hak hukum atas kemampuan intelektual manusia.',
      });
      setStageScore((s) => s + 45);
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setTermFeedback({
        isCorrect: false,
        message: 'Masih ada definisi yang tertukar. Periksa perbedaan antara hasil olah pikir (KI) dan hak hukumnya (HAKI).',
      });
    }
  }

  const activeQ = HAKI_POS1_QUESTIONS[qIdx];

  function handleAnswer(optIdx: number) {
    if (!activeQ || qFeedback?.isCorrect) return;
    const opt = activeQ.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setQFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setQFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextQuestion() {
    setQFeedback(null);
    if (qIdx + 1 < HAKI_POS1_QUESTIONS.length) {
      setQIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 1 · Balai Kekayaan Intelektual</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'TERMS'
              ? 'Bagian 1: Konsep Copyright, Kekayaan Intelektual, & HAKI'
              : 'Bagian 2: Manfaat HAKI bagi Usaha, Individu, & Pemerintah'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'TERMS' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'TERMS' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <BookOpen className="h-4 w-4 text-blue-600" />
            <span>Pasangkan setiap definisi dengan istilah hukum yang tepat:</span>
          </div>

          <div className="space-y-3">
            {[...TERM_DEFINITIONS].reverse().map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="max-w-xl text-sm font-medium text-slate-800">{item.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {TERM_DEFINITIONS.map((choice) => {
                    const active = selectedTerms[item.id] === choice.id;
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        disabled={Boolean(termFeedback?.isCorrect)}
                        onClick={() => {
                          setTermFeedback(null);
                          setSelectedTerms((prev) => ({ ...prev, [item.id]: choice.id }));
                        }}
                        className={`whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {choice.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {!termFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyTerms}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ShieldCheck className="h-4 w-4" />
              Verifikasi Konsep HAKI
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubStep('QUESTIONS')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Lanjut ke Manfaat HAKI (WTO &amp; Devisa)
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {termFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                termFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {termFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{termFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'QUESTIONS' && activeQ && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Pertanyaan {qIdx + 1} dari {HAKI_POS1_QUESTIONS.length}
            </span>
            <span>Manfaat Hukum HAKI</span>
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
                onClick={() => handleAnswer(idx)}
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
                      onClick={nextQuestion}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {qIdx + 1 < HAKI_POS1_QUESTIONS.length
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
