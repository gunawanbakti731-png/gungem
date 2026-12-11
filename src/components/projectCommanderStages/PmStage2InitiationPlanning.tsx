import { AlertCircle, ArrowRight, CheckCircle2, ClipboardList, Users } from 'lucide-react';
import { useState } from 'react';
import {
  INITIATION_PLANNING_ITEMS,
  PLANNING_REQUIREMENTS_CASES,
  TripleBalance,
} from '../../data/projectCommanderCurriculum';
import { PmBalanceMeter } from './PmBalanceMeter';

interface PmStage2InitiationPlanningProps {
  balance: TripleBalance;
  onUpdateBalance: (delta: TripleBalance) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const PLAN_ITEMS_POOL = [
  { id: 'kebutuhan', label: 'Mengumpulkan kebutuhan', required: true },
  { id: 'jadwal', label: 'Jadwal proyek', required: true },
  { id: 'lingkup', label: 'Ruang lingkup', required: true },
  { id: 'biaya', label: 'Estimasi biaya', required: true },
  { id: 'kualitas', label: 'Standar kualitas', required: true },
  { id: 'sdm', label: 'Sumber daya manusia (SDM)', required: true },
  { id: 'risiko', label: 'Risiko proyek', required: true },
  { id: 'pengadaan', label: 'Rencana manajemen pengadaan', required: true },
  { id: 'jebakan1', label: 'Menghapus dokumentasi uji mutu', required: false },
  { id: 'jebakan2', label: 'Menjual produk sebelum dibangun', required: false },
];

export function PmStage2InitiationPlanning({
  balance,
  onUpdateBalance,
  onCorrect,
  onMistake,
  onCompleteStage,
}: PmStage2InitiationPlanningProps) {
  const [subStep, setSubStep] = useState<'SORT' | 'PLAN_8' | 'REQUIREMENTS'>('SORT');
  const [sortIdx, setSortIdx] = useState(0);
  const [sortFeedback, setSortFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [selectedPlanIds, setSelectedPlanIds] = useState<string[]>([]);
  const [planFeedback, setPlanFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [reqIdx, setReqIdx] = useState(0);
  const [reqFeedback, setReqFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeSort = INITIATION_PLANNING_ITEMS[sortIdx];
  const activeReq = PLANNING_REQUIREMENTS_CASES[reqIdx];

  function handleSortPick(phase: 'INISIASI' | 'PERENCANAAN') {
    if (!activeSort || sortFeedback?.isCorrect) return;
    if (phase === activeSort.phase) {
      setSortFeedback({ isCorrect: true, message: activeSort.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSortFeedback({
        isCorrect: false,
        message:
          'Belum tepat. Inisiasi fokus pada penentuan lingkup awal, memulai/menyewa proyek, & identifikasi pemangku kepentingan; sedangkan Perencanaan menyusun detail rencana kerja.',
      });
    }
  }

  function handleNextSort() {
    setSortFeedback(null);
    if (sortIdx + 1 < INITIATION_PLANNING_ITEMS.length) {
      setSortIdx((i) => i + 1);
    } else {
      setSubStep('PLAN_8');
    }
  }

  function togglePlanItem(id: string) {
    if (planFeedback?.isCorrect) return;
    setPlanFeedback(null);
    setSelectedPlanIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function verifyPlanItems() {
    if (planFeedback?.isCorrect) return;
    const requiredIds = PLAN_ITEMS_POOL.filter((item) => item.required).map((i) => i.id);
    const hasWrong = selectedPlanIds.some(
      (id) => !PLAN_ITEMS_POOL.find((i) => i.id === id)?.required
    );
    const missingCount = requiredIds.filter((id) => !selectedPlanIds.includes(id)).length;

    if (!hasWrong && missingCount === 0) {
      setPlanFeedback({
        isCorrect: true,
        message:
          'Lengkap! Rencana proyek terdiri dari 8 komponen: kebutuhan, jadwal, ruang lingkup, estimasi biaya, standar kualitas, SDM, risiko, dan rencana manajemen pengadaan.',
      });
      setStageScore((s) => s + 50);
      onUpdateBalance({ scope: 5, time: 5, cost: 5 });
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setPlanFeedback({
        isCorrect: false,
        message: hasWrong
          ? 'Terdapat opsi pengganggu yang bukan bagian dari rencana proyek. Pilih tepat 8 komponen rencana proyek.'
          : `Masih ada ${missingCount} komponen rencana proyek yang belum dipilih.`,
      });
    }
  }

  function handleReqPick(optIdx: number) {
    if (!activeReq || reqFeedback?.isCorrect) return;
    const opt = activeReq.options[optIdx];
    if (!opt) return;

    onUpdateBalance(opt.delta);
    if (opt.isCorrect) {
      setReqFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setReqFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function handleNextReq() {
    setReqFeedback(null);
    if (reqIdx + 1 < PLANNING_REQUIREMENTS_CASES.length) {
      setReqIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Meja Inisiasi &amp; Perencanaan
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'SORT'
              ? 'Bagian 1: Pemetaan Aktivitas Inisiasi vs Perencanaan'
              : subStep === 'PLAN_8'
                ? 'Bagian 2: Susun 8 Komponen Rencana Proyek'
                : 'Bagian 3: Pengantar Rekayasa Kebutuhan Pelanggan'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'SORT' ? 1 : subStep === 'PLAN_8' ? 2 : 3} dari 3</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <PmBalanceMeter balance={balance} />

      {subStep === 'SORT' && activeSort && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Users className="h-4 w-4" />
              Aktivitas {sortIdx + 1} dari {INITIATION_PLANNING_ITEMS.length}
            </span>
            <span>Fase 1 &amp; Fase 2 Siklus Hidup</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeSort.activity}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(sortFeedback?.isCorrect)}
              onClick={() => handleSortPick('INISIASI')}
              className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-blue-900">Fase 1 · Inisiasi</p>
              <p className="mt-1 text-xs text-slate-600">
                Tentukan lingkup, sewa/mulai proyek, &amp; identifikasi pemangku kepentingan
              </p>
            </button>
            <button
              type="button"
              disabled={Boolean(sortFeedback?.isCorrect)}
              onClick={() => handleSortPick('PERENCANAAN')}
              className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-left transition-colors hover:border-amber-500 hover:bg-amber-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-amber-950">Fase 2 · Perencanaan</p>
              <p className="mt-1 text-xs text-slate-600">
                Kembangkan rencana proyek (kebutuhan, jadwal, biaya, kualitas, SDM, risiko, pengadaan)
              </p>
            </button>
          </div>

          {sortFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                sortFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {sortFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{sortFeedback.message}</p>
                  {sortFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNextSort}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {sortIdx + 1 < INITIATION_PLANNING_ITEMS.length
                        ? 'Aktivitas Berikutnya'
                        : 'Lanjut Susun 8 Komponen Rencana'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'PLAN_8' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <ClipboardList className="h-4 w-4" />
              Checklist Dokumen Perencanaan Proyek
            </span>
            <span>Terpilih: {selectedPlanIds.length}/8 item valid</span>
          </div>

          <p className="text-sm text-slate-700">
            Pilih tepat <strong>8 komponen penyusun rencana proyek</strong> di fase Perencanaan dan hindari opsi pengganggu:
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {PLAN_ITEMS_POOL.map((item) => {
              const checked = selectedPlanIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={Boolean(planFeedback?.isCorrect)}
                  onClick={() => togglePlanItem(item.id)}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-left text-sm font-semibold transition-colors ${
                    checked
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-medium text-blue-700">
                    {checked ? 'Dipilih' : 'Pilih'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!planFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={verifyPlanItems}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Verifikasi 8 Komponen Rencana
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSubStep('REQUIREMENTS')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Lanjut ke Rekayasa Kebutuhan
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {planFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                planFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {planFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{planFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'REQUIREMENTS' && activeReq && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Studi Kasus {reqIdx + 1} dari {PLANNING_REQUIREMENTS_CASES.length} · {activeReq.focusElement}
            </span>
            <span>Rekayasa Kebutuhan Pelanggan</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">{activeReq.scenario}</p>
          </div>

          <div className="space-y-3">
            {activeReq.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(reqFeedback?.isCorrect)}
                onClick={() => handleReqPick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {reqFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                reqFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {reqFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{reqFeedback.message}</p>
                  {reqFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNextReq}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {reqIdx + 1 < PLANNING_REQUIREMENTS_CASES.length
                        ? 'Kasus Berikutnya'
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
