import { ArrowRight, CheckCircle2, Layers, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CASE_PHASE_ITEMS,
  CASE_TIER_DECISIONS,
  CaseProductivityMeters,
  CaseTierGroup,
} from '../../data/caseToolkitCurriculum';
import { CaseProductivityMeter } from './CaseProductivityMeter';

interface CaseStage2PhaseMapProps {
  meters: CaseProductivityMeters;
  onUpdateMeters: (delta: CaseProductivityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const TIER_LABELS: Record<CaseTierGroup, string> = {
  UPPER: 'Upper CASE',
  LOWER: 'Lower CASE',
  INTEGRATED: 'Integrated CASE',
};

export function CaseStage2PhaseMap({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CaseStage2PhaseMapProps) {
  const [phase, setPhase] = useState<'SORT' | 'SCENARIO'>('SORT');
  const [itemIdx, setItemIdx] = useState(0);
  const [sortSelection, setSortSelection] = useState<CaseTierGroup | null>(null);

  const [decisionIdx, setDecisionIdx] = useState(0);
  const [decisionPick, setDecisionPick] = useState<CaseTierGroup | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentItem = CASE_PHASE_ITEMS[itemIdx];
  const isSortCorrect = sortSelection === currentItem.tier;

  const handleSortPick = (tier: CaseTierGroup) => {
    if (sortSelection !== null) return;
    setSortSelection(tier);
    if (tier === currentItem.tier) {
      onCorrect(25);
      onUpdateMeters({ productivity: 4, quality: 5 });
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      onUpdateMeters({ productivity: -6, quality: -6 });
    }
  };

  const handleNextSort = () => {
    if (itemIdx + 1 < CASE_PHASE_ITEMS.length) {
      setItemIdx((i) => i + 1);
      setSortSelection(null);
    } else {
      setPhase('SCENARIO');
    }
  };

  const currentDecision = CASE_TIER_DECISIONS[decisionIdx];
  const selectedOpt = currentDecision.options.find((o) => o.tier === decisionPick) ?? null;

  const handleDecisionPick = (tier: CaseTierGroup) => {
    if (decisionPick !== null) return;
    setDecisionPick(tier);
    if (tier === currentDecision.correctTier) {
      onCorrect(35);
      onUpdateMeters({ productivity: 6, quality: 6 });
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      onUpdateMeters({ productivity: -8, quality: -8 });
    }
  };

  const handleNextDecision = () => {
    if (decisionIdx + 1 < CASE_TIER_DECISIONS.length) {
      setDecisionIdx((i) => i + 1);
      setDecisionPick(null);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <CaseProductivityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              Pos 02 · Peta Fase Upper, Lower &amp; Integrated CASE
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {phase === 'SORT'
                ? 'Bagian A: Petakan Tahap Proyek ke Zona CASE'
                : 'Bagian B: Pilih Paket CASE yang Tepat untuk Tim'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {phase === 'SORT'
              ? `Aktivitas ${itemIdx + 1}/${CASE_PHASE_ITEMS.length}`
              : `Studi Kasus ${decisionIdx + 1}/${CASE_TIER_DECISIONS.length}`}
          </span>
        </div>

        {phase === 'SORT' ? (
          <div className="mt-5 space-y-5">
            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3">
                <p className="font-bold text-blue-900">Upper CASE Tools</p>
                <p className="mt-0.5 text-slate-700">Perencanaan · Analisis · Desain</p>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3">
                <p className="font-bold text-amber-950">Lower CASE Tools</p>
                <p className="mt-0.5 text-amber-900/90">Implementasi · Pengujian · Pemeliharaan</p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
                <p className="font-bold text-emerald-950">Integrated CASE Tools</p>
                <p className="mt-0.5 text-emerald-900/90">Seluruh Tahap Pengembangan</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <Layers className="h-4 w-4" />
                <span>Kartu Aktivitas Siklus Proyek</span>
              </div>
              <p className="mt-2 text-base font-bold text-slate-900">{currentItem.taskLabel}</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {(['UPPER', 'LOWER', 'INTEGRATED'] as CaseTierGroup[]).map((tier) => {
                const isSelected = sortSelection === tier;
                let cls =
                  'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40';
                if (sortSelection !== null) {
                  if (tier === currentItem.tier) {
                    cls = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                  } else if (isSelected) {
                    cls = 'border-red-300 bg-red-50 text-red-950';
                  } else {
                    cls = 'border-slate-200 bg-slate-50 opacity-70';
                  }
                }

                return (
                  <button
                    key={tier}
                    type="button"
                    disabled={sortSelection !== null}
                    onClick={() => handleSortPick(tier)}
                    className={`rounded-xl border p-4 text-center text-sm font-semibold transition-colors ${cls}`}
                  >
                    {TIER_LABELS[tier]}
                  </button>
                );
              })}
            </div>

            {sortSelection !== null && (
              <div
                className={`flex flex-col gap-3 rounded-xl border p-4 text-sm ${
                  isSortCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {isSortCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {isSortCorrect ? 'Pemetaan Tepat!' : `Seharusnya: ${TIER_LABELS[currentItem.tier]}`}
                    </p>
                    <p className="mt-1">{currentItem.explanation}</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextSort}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    {itemIdx + 1 < CASE_PHASE_ITEMS.length
                      ? 'Aktivitas Berikutnya'
                      : 'Lanjut ke Studi Kasus Tim'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold text-blue-700">Kebutuhan Tim Proyek</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-800">
                {currentDecision.teamSituation}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {currentDecision.options.map((opt) => {
                const isSelected = decisionPick === opt.tier;
                const isCorrect = opt.tier === currentDecision.correctTier;
                let cls =
                  'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40';
                if (decisionPick !== null) {
                  if (isCorrect) {
                    cls = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                  } else if (isSelected) {
                    cls = 'border-red-300 bg-red-50 text-red-950';
                  } else {
                    cls = 'border-slate-200 bg-slate-50 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt.tier}
                    type="button"
                    disabled={decisionPick !== null}
                    onClick={() => handleDecisionPick(opt.tier)}
                    className={`rounded-xl border p-4 text-center text-sm font-semibold transition-colors ${cls}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {selectedOpt && (
              <div
                className={`rounded-xl border p-4 text-sm ${
                  selectedOpt.tier === currentDecision.correctTier
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <p className="font-semibold">
                  {selectedOpt.tier === currentDecision.correctTier
                    ? 'Keputusan Tepat!'
                    : 'Kurang Tepat'}
                </p>
                <p className="mt-1 leading-relaxed">{selectedOpt.explanation}</p>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextDecision}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    {decisionIdx + 1 < CASE_TIER_DECISIONS.length
                      ? 'Studi Kasus Berikutnya'
                      : 'Selesaikan Pos 02'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
