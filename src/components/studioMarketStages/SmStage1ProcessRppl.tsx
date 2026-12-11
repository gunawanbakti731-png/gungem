import { AlertCircle, ArrowRight, CheckCircle2, Layers, RotateCcw, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import {
  POS1_COMMUNICATION_QUESTIONS,
  POS1_RPPL_ROLES,
  PROCESS_FRAMEWORK_ORDER,
} from '../../data/studioMarketCurriculum';

interface SmStage1ProcessRpplProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const SHUFFLED_PROCESS_STEPS = ['Construction', 'Communication', 'Deployment', 'Modelling', 'Planning'];
const ROLE_CHOICES = ['Project Manager', 'System Analyst', 'Developer', 'Tester'] as const;

export function SmStage1ProcessRppl({
  onCorrect,
  onMistake,
  onCompleteStage,
}: SmStage1ProcessRpplProps) {
  const [subStep, setSubStep] = useState<'ORDER' | 'ROLES' | 'CONCEPTS'>('ORDER');
  const [sequence, setSequence] = useState<string[]>([]);
  const [orderFeedback, setOrderFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [roleIdx, setRoleIdx] = useState(0);
  const [roleFeedback, setRoleFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [qIdx, setQIdx] = useState(0);
  const [qFeedback, setQFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function toggleStep(step: string) {
    if (orderFeedback?.isCorrect) return;
    setOrderFeedback(null);
    setSequence((prev) =>
      prev.includes(step) ? prev.filter((item) => item !== step) : [...prev, step]
    );
  }

  function verifyOrder() {
    if (orderFeedback?.isCorrect) return;
    if (sequence.length !== PROCESS_FRAMEWORK_ORDER.length) {
      setOrderFeedback({
        isCorrect: false,
        message:
          'Lengkapi seluruh 5 kerangka kerja proses (Communication hingga Deployment) sebelum verifikasi.',
      });
      return;
    }

    const isExact = PROCESS_FRAMEWORK_ORDER.every((step, idx) => sequence[idx] === step);
    if (isExact) {
      setOrderFeedback({
        isCorrect: true,
        message:
          'Urutan tepat! Lima kerangka proses umum (Pressman & Maxim) berjalan mulai dari Communication, Planning, Modelling, Construction, hingga Deployment.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setOrderFeedback({
        isCorrect: false,
        message:
          'Urutan belum sesuai. Proses selalu diawali Communication (gali kebutuhan), Planning (RPPL), Modelling (desain alur/data), Construction (kode & pengujian), lalu Deployment.',
      });
    }
  }

  const activeRoleTask = POS1_RPPL_ROLES[roleIdx];

  function handleRolePick(role: (typeof ROLE_CHOICES)[number]) {
    if (!activeRoleTask || roleFeedback?.isCorrect) return;
    if (role === activeRoleTask.correctRole) {
      setRoleFeedback({ isCorrect: true, message: activeRoleTask.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setRoleFeedback({
        isCorrect: false,
        message: `Peran ${role} belum sesuai untuk tugas ini. Cermati pembagian peran pada organisasi proyek RPPL.`,
      });
    }
  }

  function nextRoleTask() {
    setRoleFeedback(null);
    if (roleIdx + 1 < POS1_RPPL_ROLES.length) {
      setRoleIdx((i) => i + 1);
    } else {
      setSubStep('CONCEPTS');
    }
  }

  const activeQuestion = POS1_COMMUNICATION_QUESTIONS[qIdx];

  function handleConceptPick(optIdx: number) {
    if (!activeQuestion || qFeedback?.isCorrect) return;
    const opt = activeQuestion.options[optIdx];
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
    if (qIdx + 1 < POS1_COMMUNICATION_QUESTIONS.length) {
      setQIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 1 · Ruang Peta Jalan &amp; RPPL</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'ORDER'
              ? 'Bagian 1: Urutkan 5 Kerangka Kerja Proses RPL'
              : subStep === 'ROLES'
                ? 'Bagian 2: Penugasan Organisasi Proyek dalam RPPL'
                : 'Bagian 3: Prinsip RPL, 6 Aktivitas Communication, & Elemen RPPL'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'ORDER' ? 1 : subStep === 'ROLES' ? 2 : 3} dari 3</span>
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
              Pilih 5 kerangka proses perangkat lunak (Pressman &amp; Maxim) secara berurutan dari awal hingga distribusi:
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-5">
            {SHUFFLED_PROCESS_STEPS.map((step) => {
              const orderPos = sequence.indexOf(step);
              const selected = orderPos !== -1;
              return (
                <button
                  key={step}
                  type="button"
                  disabled={Boolean(orderFeedback?.isCorrect)}
                  onClick={() => toggleStep(step)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xs font-semibold text-blue-700 tabular-nums">
                    {selected ? `Tahap #${orderPos + 1}` : 'Klik pilih'}
                  </span>
                  <span className="mt-1 text-sm font-bold">{step}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-600">Peta Jalan Terpilih:</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900">
              {sequence.length === 0 ? (
                <span className="font-normal text-slate-500">
                  Belum ada kerangka dipilih. Mulai dari proses menggali kebutuhan pemangku kepentingan.
                </span>
              ) : (
                sequence.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="rounded-lg border border-blue-200 bg-white px-3 py-1">
                      {idx + 1}. {item}
                    </span>
                    {idx < sequence.length - 1 && <ArrowRight className="h-4 w-4 text-blue-600" />}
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
                  Verifikasi Kerangka Proses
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
                onClick={() => setSubStep('ROLES')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Lanjut ke Penugasan Tim RPPL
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

      {subStep === 'ROLES' && activeRoleTask && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Users className="h-4 w-4" />
              Penugasan {roleIdx + 1} dari {POS1_RPPL_ROLES.length}
            </span>
            <span>{activeRoleTask.context}</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-slate-500">Mandat Kerja Proyek</p>
            <p className="mt-1.5 text-base font-semibold leading-relaxed text-slate-900">
              {activeRoleTask.taskTitle}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {ROLE_CHOICES.map((role) => (
              <button
                key={role}
                type="button"
                disabled={Boolean(roleFeedback?.isCorrect)}
                onClick={() => handleRolePick(role)}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-bold text-slate-900 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {role}
              </button>
            ))}
          </div>

          {roleFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                roleFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {roleFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{roleFeedback.message}</p>
                  {roleFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextRoleTask}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {roleIdx + 1 < POS1_RPPL_ROLES.length
                        ? 'Tugas Berikutnya'
                        : 'Lanjut ke Studi Kasus RPL & RPPL'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'CONCEPTS' && activeQuestion && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Kasus {qIdx + 1} dari {POS1_COMMUNICATION_QUESTIONS.length}
            </span>
            <span>{activeQuestion.topic}</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeQuestion.prompt}
            </p>
          </div>

          <div className="space-y-3">
            {activeQuestion.options.map((opt, idx) => (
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
                      {qIdx + 1 < POS1_COMMUNICATION_QUESTIONS.length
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
