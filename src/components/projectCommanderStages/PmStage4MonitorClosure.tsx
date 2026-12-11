import { AlertCircle, ArrowRight, CheckCircle2, LockKeyhole, Radar } from 'lucide-react';
import { useState } from 'react';
import {
  CLOSURE_CHECKLIST_ITEMS,
  MONITORING_DEVIATION_CASES,
  TripleBalance,
} from '../../data/projectCommanderCurriculum';
import { PmBalanceMeter } from './PmBalanceMeter';

interface PmStage4MonitorClosureProps {
  balance: TripleBalance;
  onUpdateBalance: (delta: TripleBalance) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function PmStage4MonitorClosure({
  balance,
  onUpdateBalance,
  onCorrect,
  onMistake,
  onCompleteStage,
}: PmStage4MonitorClosureProps) {
  const [subStep, setSubStep] = useState<'MONITOR' | 'CLOSE'>('MONITOR');
  const [alertIdx, setAlertIdx] = useState(0);
  const [alertFeedback, setAlertFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [selectedClosureIds, setSelectedClosureIds] = useState<string[]>([]);
  const [closureFeedback, setClosureFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeAlert = MONITORING_DEVIATION_CASES[alertIdx];

  function handleAlertPick(optIdx: number) {
    if (!activeAlert || alertFeedback?.isCorrect) return;
    const opt = activeAlert.options[optIdx];
    if (!opt) return;

    onUpdateBalance(opt.delta);
    if (opt.isCorrect) {
      setAlertFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setAlertFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function handleNextAlert() {
    setAlertFeedback(null);
    if (alertIdx + 1 < MONITORING_DEVIATION_CASES.length) {
      setAlertIdx((i) => i + 1);
    } else {
      setSubStep('CLOSE');
    }
  }

  function toggleClosureItem(id: string) {
    if (closureFeedback?.isCorrect) return;
    setClosureFeedback(null);
    setSelectedClosureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function verifyClosure() {
    if (closureFeedback?.isCorrect) return;
    const requiredIds = CLOSURE_CHECKLIST_ITEMS.filter((i) => i.isRequiredInClosure).map(
      (i) => i.id
    );
    const hasTrap = selectedClosureIds.some(
      (id) => !CLOSURE_CHECKLIST_ITEMS.find((i) => i.id === id)?.isRequiredInClosure
    );
    const missing = requiredIds.some((id) => !selectedClosureIds.includes(id));

    if (!hasTrap && !missing) {
      setClosureFeedback({
        isCorrect: true,
        message:
          'Penutupan tuntas! Fase Penutupan meliputi menutup proyek secara resmi dan menutup pengadaan beserta seluruh kontrak vendor.',
      });
      setStageScore((s) => s + 50);
      onUpdateBalance({ scope: 5, time: 5, cost: 5 });
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setClosureFeedback({
        isCorrect: false,
        message: hasTrap
          ? 'Ada tindakan yang melanggar prosedur penutupan proyek. Pilih hanya tindakan menutup proyek & menutup pengadaan.'
          : 'Pastikan kedua aktivitas utama fase Penutupan (menutup proyek & menutup pengadaan) terpilih.',
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 4 · Menara Pemantauan, Pengendalian &amp; Penutupan
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'MONITOR'
              ? 'Bagian 1: Deteksi Penyimpangan & Pengendalian Proyek'
              : 'Bagian 2: Eksekusi Fase Penutupan (Proyek & Pengadaan)'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'MONITOR' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <PmBalanceMeter balance={balance} />

      {subStep === 'MONITOR' && activeAlert && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Radar className="h-4 w-4" />
              {activeAlert.alertTitle}
            </span>
            <span>
              Radar {alertIdx + 1} dari {MONITORING_DEVIATION_CASES.length} · {activeAlert.domain}
            </span>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeAlert.symptom}
            </p>
          </div>

          <div className="space-y-3">
            {activeAlert.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(alertFeedback?.isCorrect)}
                onClick={() => handleAlertPick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {alertFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                alertFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {alertFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{alertFeedback.message}</p>
                  {alertFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNextAlert}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {alertIdx + 1 < MONITORING_DEVIATION_CASES.length
                        ? 'Peringatan Radar Berikutnya'
                        : 'Lanjut ke Fase Penutupan'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'CLOSE' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <LockKeyhole className="h-4 w-4 text-blue-600" />
            <span>Pilih 2 prosedur wajib pada Fase 5: Penutupan Proyek (Closing):</span>
          </div>

          <div className="space-y-3">
            {CLOSURE_CHECKLIST_ITEMS.map((item) => {
              const checked = selectedClosureIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={Boolean(closureFeedback?.isCorrect)}
                  onClick={() => toggleClosureItem(item.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                    checked
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span>{item.action}</span>
                  <span className="whitespace-nowrap shrink-0 text-xs font-medium text-blue-700">
                    {checked ? 'Dipilih' : 'Pilih'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!closureFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={verifyClosure}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Sahkan Penutupan Proyek &amp; Pengadaan
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onCompleteStage(mistakes, stageScore)}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Selesaikan Pos 4
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {closureFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                closureFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {closureFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{closureFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
