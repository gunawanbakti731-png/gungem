import { AlertCircle, ArrowRight, CheckCircle2, ClipboardCheck, Layers, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { RINGKAS_CHECKLIST_RULES, RINGKAS_SORT_ITEMS } from '../../data/culture5rCurriculum';

interface FiveRStage1RingkasProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function FiveRStage1Ringkas({
  onCorrect,
  onMistake,
  onCompleteStage,
}: FiveRStage1RingkasProps) {
  const [subStep, setSubStep] = useState<'SORT' | 'CHECKLIST'>('SORT');
  const [buckets, setBuckets] = useState<Record<string, 'SIMPAN' | 'SINGKIRKAN'>>({});
  const [sortFeedback, setSortFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [ruleIdx, setRuleIdx] = useState(0);
  const [ruleFeedback, setRuleFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function verifySorting() {
    if (sortFeedback?.isCorrect) return;
    const allChosen = RINGKAS_SORT_ITEMS.every((item) => Boolean(buckets[item.id]));
    if (!allChosen) {
      setSortFeedback({
        isCorrect: false,
        message: 'Pilah semua 4 barang di meja praktik ke kotak Simpan/Gunakan atau Singkirkan terlebih dahulu.',
      });
      return;
    }

    const wrongItems = RINGKAS_SORT_ITEMS.filter((item) => buckets[item.id] !== item.correctBucket);
    if (wrongItems.length === 0) {
      setSortFeedback({
        isCorrect: true,
        message:
          'Pemilahan Ringkas (Seiri) sempurna! Barang layak pakai & dibutuhkan tersimpan mudah diakses, sedangkan barang rusak dan sampah disingkirkan.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSortFeedback({
        isCorrect: false,
        message: `Masih ada ${wrongItems.length} barang yang keliru dikelompokkan (contoh: ${wrongItems[0].itemName}). Periksa kembali kondisi layak pakai vs tidak terpakai.`,
      });
    }
  }

  const activeRule = RINGKAS_CHECKLIST_RULES[ruleIdx];

  function handleRulePick(optIdx: number) {
    if (!activeRule || ruleFeedback?.isCorrect) return;
    const opt = activeRule.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setRuleFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setRuleFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function finishRuleStep() {
    setRuleFeedback(null);
    if (ruleIdx + 1 < RINGKAS_CHECKLIST_RULES.length) {
      setRuleIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 1 · Zona Ringkas (Seiri)</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'SORT'
              ? 'Bagian 1: Pilah Barang Layak Pakai vs Tidak Terpakai'
              : 'Bagian 2: Ceklis Kondisi Barang & Efisiensi Pemakaian'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'SORT' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'SORT' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Layers className="h-4 w-4 text-blue-600" />
            <span>
              Periksa kondisi tiap barang di meja praktik lalu tentukan: Simpan / Gunakan atau
              Singkirkan.
            </span>
          </div>

          <div className="space-y-3">
            {RINGKAS_SORT_ITEMS.map((item) => {
              const choice = buckets[item.id];
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="max-w-xl">
                    <p className="text-sm font-bold text-slate-900">{item.itemName}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{item.conditionNote}</p>
                    {sortFeedback?.isCorrect && (
                      <p className="mt-2 text-xs font-medium text-emerald-700">
                        {item.explanation}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={Boolean(sortFeedback?.isCorrect)}
                      onClick={() => {
                        setSortFeedback(null);
                        setBuckets((prev) => ({ ...prev, [item.id]: 'SIMPAN' }));
                      }}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        choice === 'SIMPAN'
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Simpan / Gunakan
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(sortFeedback?.isCorrect)}
                      onClick={() => {
                        setSortFeedback(null);
                        setBuckets((prev) => ({ ...prev, [item.id]: 'SINGKIRKAN' }));
                      }}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        choice === 'SINGKIRKAN'
                          ? 'border-amber-600 bg-amber-500 text-slate-950'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Singkirkan
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {!sortFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifySorting}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ClipboardCheck className="h-4 w-4" />
              Verifikasi Pemilahan Ringkas
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubStep('CHECKLIST')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Lanjut ke Aturan Ceklis &amp; Efisiensi
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {sortFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                sortFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {sortFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{sortFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'CHECKLIST' && activeRule && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <ClipboardCheck className="h-4 w-4" />
              <span>Audit Ceklis Ringkas (Seiri)</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeRule.prompt}
            </p>
          </div>

          <div className="space-y-3">
            {activeRule.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(ruleFeedback?.isCorrect)}
                onClick={() => handleRulePick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {ruleFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                ruleFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {ruleFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{ruleFeedback.message}</p>
                  {ruleFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={finishRuleStep}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      Selesaikan Pos 1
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
