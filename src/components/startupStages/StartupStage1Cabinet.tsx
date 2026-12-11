import { AlertCircle, ArrowRight, Briefcase, CheckCircle2, Users } from 'lucide-react';
import { useState } from 'react';
import {
  ExecutiveRole,
  STARTUP_POS1_CRISES,
  STARTUP_POS1_TECHNO_DECISIONS,
} from '../../data/startupCareerCurriculum';

interface StartupStage1CabinetProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const EXECUTIVE_ROLES: { role: ExecutiveRole; label: string }[] = [
  { role: 'CEO', label: 'Pimpinan & Wakil Perusahaan' },
  { role: 'CTO', label: 'Kualitas Teknis & Tim Tech' },
  { role: 'CFO', label: 'Keuangan & Penganggaran Dana' },
  { role: 'CMO', label: 'Strategi Pemasaran' },
  { role: 'COO', label: 'Organisasi, SDM & Operasional' },
];

export function StartupStage1Cabinet({
  onCorrect,
  onMistake,
  onCompleteStage,
}: StartupStage1CabinetProps) {
  const [subStep, setSubStep] = useState<'CABINET' | 'TECHNO'>('CABINET');
  const [crisisIdx, setCrisisIdx] = useState(0);
  const [selectedRole, setSelectedRole] = useState<ExecutiveRole | ''>('');
  const [filledSeats, setFilledSeats] = useState<Partial<Record<ExecutiveRole, string>>>({});
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [decIdx, setDecIdx] = useState(0);
  const [decFeedback, setDecFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCrisis = STARTUP_POS1_CRISES[crisisIdx];
  const activeDecision = STARTUP_POS1_TECHNO_DECISIONS[decIdx];

  function assignRole() {
    if (!activeCrisis || feedback?.isCorrect) return;
    if (!selectedRole) {
      setFeedback({
        isCorrect: false,
        message: 'Pilih salah satu jabatan C-Level (CEO, CTO, CFO, CMO, atau COO) terlebih dahulu.',
      });
      return;
    }

    if (selectedRole === activeCrisis.correctRole) {
      setFilledSeats((prev) => ({
        ...prev,
        [activeCrisis.correctRole]: activeCrisis.crisisTitle,
      }));
      setFeedback({ isCorrect: true, message: activeCrisis.explanation });
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Tugas jabatan tersebut kurang sesuai dengan krisis ini. Cek pembagian peran C-Level pada Catatan Materi.',
      });
    }
  }

  function nextCrisis() {
    setFeedback(null);
    setSelectedRole('');
    if (crisisIdx + 1 < STARTUP_POS1_CRISES.length) {
      setCrisisIdx((i) => i + 1);
    } else {
      setSubStep('TECHNO');
    }
  }

  function handleDecision(optIdx: number) {
    if (!activeDecision || decFeedback?.isCorrect) return;
    const opt = activeDecision.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setDecFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setDecFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextDecision() {
    setDecFeedback(null);
    if (decIdx + 1 < STARTUP_POS1_TECHNO_DECISIONS.length) {
      setDecIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 1 · Ruang Rapat Pendiri Startup
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'CABINET'
              ? 'Bagian 1: Menyusun Kabinet C-Level Startup'
              : 'Bagian 2: Sikap & Pengambilan Keputusan Technopreneur'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'CABINET' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Kabinet C-Level Visual Strip */}
      <div className="grid gap-2.5 sm:grid-cols-5">
        {EXECUTIVE_ROLES.map((item) => {
          const clearedTitle = filledSeats[item.role];
          return (
            <div
              key={item.role}
              className={`rounded-xl border p-3 text-xs ${
                clearedTitle
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              <p className="font-mono font-bold text-slate-900">{item.role}</p>
              <p className="mt-0.5 text-[11px] leading-snug">
                {clearedTitle ? `Menangani: ${clearedTitle}` : 'Kursi belum teruji'}
              </p>
            </div>
          );
        })}
      </div>

      {subStep === 'CABINET' && activeCrisis && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Krisis Rapat {crisisIdx + 1} dari {STARTUP_POS1_CRISES.length}
            </span>
            <span>Penugasan Eksekutif</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Briefcase className="h-4 w-4" />
              <span>{activeCrisis.crisisTitle}</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeCrisis.scenario}
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">
              Pilih pimpinan C-Level yang paling tepat menangani krisis ini:
            </p>
            <div className="grid gap-2.5 sm:grid-cols-5">
              {EXECUTIVE_ROLES.map((item) => {
                const active = selectedRole === item.role;
                return (
                  <button
                    key={item.role}
                    type="button"
                    disabled={Boolean(feedback?.isCorrect)}
                    onClick={() => {
                      setFeedback(null);
                      setSelectedRole(item.role);
                    }}
                    className={`rounded-xl border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className="block font-mono text-sm font-bold">{item.role}</span>
                    <span className="mt-1 block text-xs text-slate-600">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {!feedback?.isCorrect ? (
            <button
              type="button"
              onClick={assignRole}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Users className="h-4 w-4" />
              Tugaskan Eksekutif
            </button>
          ) : (
            <button
              type="button"
              onClick={nextCrisis}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {crisisIdx + 1 < STARTUP_POS1_CRISES.length
                ? 'Krisis Berikutnya'
                : 'Lanjut ke Keputusan Technopreneur'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {feedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                feedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {feedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'TECHNO' && activeDecision && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Keputusan {decIdx + 1} dari {STARTUP_POS1_TECHNO_DECISIONS.length}
            </span>
            <span>Sikap Technopreneurship</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeDecision.prompt}
            </p>
          </div>

          <div className="space-y-3">
            {activeDecision.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(decFeedback?.isCorrect)}
                onClick={() => handleDecision(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {decFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                decFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {decFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{decFeedback.message}</p>
                  {decFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextDecision}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {decIdx + 1 < STARTUP_POS1_TECHNO_DECISIONS.length
                        ? 'Keputusan Berikutnya'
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
