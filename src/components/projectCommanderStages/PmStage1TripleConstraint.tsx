import { AlertCircle, ArrowRight, CheckCircle2, Compass, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECT_CHARACTERISTICS_CARDS,
  TRIPLE_CONSTRAINT_SCENARIOS,
  TripleBalance,
} from '../../data/projectCommanderCurriculum';
import { PmBalanceMeter } from './PmBalanceMeter';

interface PmStage1TripleConstraintProps {
  balance: TripleBalance;
  onUpdateBalance: (delta: TripleBalance) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function PmStage1TripleConstraint({
  balance,
  onUpdateBalance,
  onCorrect,
  onMistake,
  onCompleteStage,
}: PmStage1TripleConstraintProps) {
  const [subStep, setSubStep] = useState<'PMI_CONCEPT' | 'TRIPLE_CONTROL'>('PMI_CONCEPT');
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFeedback, setCardFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [scenarioFeedback, setScenarioFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCard = PROJECT_CHARACTERISTICS_CARDS[cardIdx];
  const activeScenario = TRIPLE_CONSTRAINT_SCENARIOS[scenarioIdx];

  function handleClassify(choice: 'PROYEK_PMI' | 'OPERASI_RUTIN') {
    if (!activeCard || cardFeedback?.isCorrect) return;
    if (choice === activeCard.category) {
      setCardFeedback({ isCorrect: true, message: activeCard.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setCardFeedback({
        isCorrect: false,
        message:
          'Belum tepat. Ingat definisi PMI: proyek bersifat sementara (punya awal & akhir pasti) untuk hasil yang unik, sedangkan rutinitas berulang tanpa batas akhir adalah operasi rutin.',
      });
    }
  }

  function handleNextCard() {
    setCardFeedback(null);
    if (cardIdx + 1 < PROJECT_CHARACTERISTICS_CARDS.length) {
      setCardIdx((i) => i + 1);
    } else {
      setSubStep('TRIPLE_CONTROL');
    }
  }

  function handleScenarioPick(optIdx: number) {
    if (!activeScenario || scenarioFeedback?.isCorrect) return;
    const opt = activeScenario.options[optIdx];
    if (!opt) return;

    onUpdateBalance(opt.delta);
    if (opt.isCorrect) {
      setScenarioFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setScenarioFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function handleNextScenario() {
    setScenarioFeedback(null);
    if (scenarioIdx + 1 < TRIPLE_CONSTRAINT_SCENARIOS.length) {
      setScenarioIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 1 · Ruang Kendali Batasan Rangkap Tiga
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'PMI_CONCEPT'
              ? 'Bagian 1: Identifikasi Sifat Proyek PMI (Sementara & Unik)'
              : 'Bagian 2: Kendali Perubahan & Keseimbangan Scope, Time, Cost'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'PMI_CONCEPT' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <PmBalanceMeter balance={balance} />

      {subStep === 'PMI_CONCEPT' && activeCard && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Compass className="h-4 w-4" />
              Kartu Studi {cardIdx + 1} dari {PROJECT_CHARACTERISTICS_CARDS.length}
            </span>
            <span>Konsep Proyek PMI / PMBOK</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeCard.statement}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(cardFeedback?.isCorrect)}
              onClick={() => handleClassify('PROYEK_PMI')}
              className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-blue-900">Proyek (Menurut PMI)</p>
              <p className="mt-1 text-xs text-slate-600">
                Usaha sementara (awal &amp; akhir pasti) untuk produk/hasil yang unik
              </p>
            </button>
            <button
              type="button"
              disabled={Boolean(cardFeedback?.isCorrect)}
              onClick={() => handleClassify('OPERASI_RUTIN')}
              className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-left transition-colors hover:border-amber-500 hover:bg-amber-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-amber-950">Operasi Rutin Berulang</p>
              <p className="mt-1 text-xs text-slate-600">
                Aktivitas harian tetap tanpa tanggal berakhir &amp; hasil identik berulang
              </p>
            </button>
          </div>

          {cardFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                cardFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {cardFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{cardFeedback.message}</p>
                  {cardFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNextCard}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {cardIdx + 1 < PROJECT_CHARACTERISTICS_CARDS.length
                        ? 'Kartu Berikutnya'
                        : 'Lanjut ke Kendali Triple Constraint'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'TRIPLE_CONTROL' && activeScenario && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <SlidersHorizontal className="h-4 w-4" />
              Skenario Perubahan {scenarioIdx + 1} dari {TRIPLE_CONSTRAINT_SCENARIOS.length}
            </span>
            <span>Keseimbangan Scope · Time · Cost</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
            <p className="text-xs font-semibold text-amber-700">Permintaan Klien / Sponsor</p>
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeScenario.clientRequest}
            </p>
            <p className="text-sm font-semibold text-blue-800">{activeScenario.context}</p>
          </div>

          <div className="space-y-3">
            {activeScenario.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(scenarioFeedback?.isCorrect)}
                onClick={() => handleScenarioPick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {scenarioFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                scenarioFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {scenarioFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{scenarioFeedback.message}</p>
                  {scenarioFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNextScenario}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {scenarioIdx + 1 < TRIPLE_CONSTRAINT_SCENARIOS.length
                        ? 'Skenario Berikutnya'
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
