import { AlertCircle, ArrowRight, BookOpenCheck, CheckCircle2, Flame, HeartHandshake, Wrench } from 'lucide-react';
import { useState } from 'react';
import {
  EMERGENCY_CRISIS_SIM_STEPS,
  EMERGENCY_TRIAD_TASKS,
} from '../../data/emergencyResponseCurriculum';

interface EmergencyStage3CrisisSimProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function EmergencyStage3CrisisSim({
  onCorrect,
  onMistake,
  onCompleteStage,
}: EmergencyStage3CrisisSimProps) {
  const [subStep, setSubStep] = useState<'TRIAD' | 'SIMULATION'>('TRIAD');
  const [calmMeter, setCalmMeter] = useState(70);

  const [triadIdx, setTriadIdx] = useState(0);
  const [triadFeedback, setTriadFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [simIdx, setSimIdx] = useState(0);
  const [simFeedback, setSimFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeTriad = EMERGENCY_TRIAD_TASKS[triadIdx];
  const activeSim = EMERGENCY_CRISIS_SIM_STEPS[simIdx];

  function handleTriadPick(pillar: 'SIKAP' | 'PENGETAHUAN' | 'KETERAMPILAN') {
    if (!activeTriad || triadFeedback?.isCorrect) return;
    if (pillar === activeTriad.correctPillar) {
      setTriadFeedback({ isCorrect: true, message: activeTriad.explanation });
      setCalmMeter((c) => Math.min(100, c + 10));
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      setCalmMeter((c) => Math.max(20, c - 15));
      onMistake();
      setTriadFeedback({
        isCorrect: false,
        message:
          'Belum tepat. Bedakan apakah hal tersebut menyangkut Sikap (tenang/tanggap/cegah), Pengetahuan (rambu/orang mencurigakan/prosedur), atau Keterampilan (patuh rambu & mengoperasikan APAR/alarm/P3K).',
      });
    }
  }

  function nextTriad() {
    setTriadFeedback(null);
    if (triadIdx + 1 < EMERGENCY_TRIAD_TASKS.length) {
      setTriadIdx((i) => i + 1);
    } else {
      setSubStep('SIMULATION');
    }
  }

  function handleSimAction(opt: string) {
    if (!activeSim || simFeedback?.isCorrect) return;
    if (opt === activeSim.correctToolAction) {
      setSimFeedback({ isCorrect: true, message: activeSim.explanation });
      setCalmMeter((c) => Math.min(100, c + activeSim.calmBoost));
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      setCalmMeter((c) => Math.max(20, c - 20));
      onMistake();
      setSimFeedback({
        isCorrect: false,
        message:
          'Tindakan panik atau mengabaikan bahaya menurunkan meter Ketenangan & Kecepatan! Tetap tenang, kenali risiko, bunyikan alarm, atau operasikan APAR dan P3K.',
      });
    }
  }

  function nextSim() {
    setSimFeedback(null);
    if (simIdx + 1 < EMERGENCY_CRISIS_SIM_STEPS.length) {
      setSimIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 3 · Simulasi Situasi Kritis (Sikap, Pengetahuan &amp; Keterampilan)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'TRIAD'
              ? 'Bagian 1: Kenali 3 Pilar Kesiapan Darurat'
              : 'Bagian 2: Aksi Cepat APAR, Alarm, & P3K'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'TRIAD' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Calm & Speed Meter */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-800 tabular-nums">
          <span>Meteran Ketenangan &amp; Kecepatan Tim</span>
          <span className={calmMeter >= 70 ? 'text-emerald-700' : 'text-amber-700'}>
            {calmMeter}% ({calmMeter >= 70 ? 'Tenang & Tanggap' : 'Waspada Panik'})
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full transition-all duration-200 ${
              calmMeter >= 70 ? 'bg-blue-600' : 'bg-amber-500'
            }`}
            style={{ width: `${calmMeter}%` }}
          />
        </div>
      </div>

      {subStep === 'TRIAD' && activeTriad && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-blue-700 tabular-nums">
              Skenario {triadIdx + 1} dari {EMERGENCY_TRIAD_TASKS.length}
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeTriad.scenario}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              disabled={Boolean(triadFeedback?.isCorrect)}
              onClick={() => handleTriadPick('SIKAP')}
              className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-left transition-colors hover:bg-blue-100/70 disabled:opacity-70"
            >
              <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Sikap</p>
                <p className="mt-0.5 text-xs text-slate-700">Cepat tanggap, sadar cegah, selalu tenang</p>
              </div>
            </button>
            <button
              type="button"
              disabled={Boolean(triadFeedback?.isCorrect)}
              onClick={() => handleTriadPick('PENGETAHUAN')}
              className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-left transition-colors hover:bg-amber-100/70 disabled:opacity-70"
            >
              <BookOpenCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Pengetahuan</p>
                <p className="mt-0.5 text-xs text-slate-700">Tanda bahaya, orang mencurigakan, prosedur</p>
              </div>
            </button>
            <button
              type="button"
              disabled={Boolean(triadFeedback?.isCorrect)}
              onClick={() => handleTriadPick('KETERAMPILAN')}
              className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 text-left transition-colors hover:bg-emerald-100/70 disabled:opacity-70"
            >
              <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Keterampilan</p>
                <p className="mt-0.5 text-xs text-slate-700">Patuhi rambu &amp; operasikan APAR, alarm, P3K</p>
              </div>
            </button>
          </div>

          {triadFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                triadFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {triadFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{triadFeedback.message}</p>
                  {triadFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextTriad}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {triadIdx + 1 < EMERGENCY_TRIAD_TASKS.length
                        ? 'Skenario Berikutnya'
                        : 'Masuk ke Simulasi Krisis Langsung'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'SIMULATION' && activeSim && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
              <Flame className="h-4 w-4 text-red-600" />
              <span>
                Simulasi Lapangan {simIdx + 1} dari {EMERGENCY_CRISIS_SIM_STEPS.length}
              </span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeSim.situation}
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">
              Tentukan tindakan cepat, tenang, dan terampil yang tepat:
            </p>
            {activeSim.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(simFeedback?.isCorrect)}
                onClick={() => handleSimAction(opt)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt}
              </button>
            ))}
          </div>

          {simFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                simFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {simFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{simFeedback.message}</p>
                  {simFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextSim}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {simIdx + 1 < EMERGENCY_CRISIS_SIM_STEPS.length
                        ? 'Situasi Berikutnya'
                        : 'Selesaikan Pos 3'}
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
