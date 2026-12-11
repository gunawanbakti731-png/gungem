import { AlertCircle, ArrowRight, Cable, CheckCircle2, Monitor, Plug } from 'lucide-react';
import { useState } from 'react';
import { K3LH_POS1_PORTS, K3LH_POS1_RISKS } from '../../data/k3lhLabCurriculum';

interface K3lhStage1PortsRiskProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function K3lhStage1PortsRisk({
  onCorrect,
  onMistake,
  onCompleteStage,
}: K3lhStage1PortsRiskProps) {
  const [subStep, setSubStep] = useState<'PORTS' | 'RISKS'>('PORTS');
  const [portIdx, setPortIdx] = useState(0);
  const [pickedPort, setPickedPort] = useState('');
  const [portFeedback, setPortFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [riskIdx, setRiskIdx] = useState(0);
  const [riskFeedback, setRiskFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activePort = K3LH_POS1_PORTS[portIdx];
  const activeRisk = K3LH_POS1_RISKS[riskIdx];

  function verifyPort() {
    if (!activePort || portFeedback?.isCorrect) return;
    if (!pickedPort) {
      setPortFeedback({
        isCorrect: false,
        message: 'Pilih dudukan atau port yang sesuai untuk perangkat pendukung ini.',
      });
      return;
    }

    if (pickedPort === activePort.correctPort) {
      setPortFeedback({ isCorrect: true, message: activePort.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setPortFeedback({
        isCorrect: false,
        message:
          'Dudukan port tersebut belum tepat. Pastikan kabel dipasang di port yang sesuai agar terhindar dari hambatan praktik.',
      });
    }
  }

  function nextPort() {
    setPortFeedback(null);
    setPickedPort('');
    if (portIdx + 1 < K3LH_POS1_PORTS.length) {
      setPortIdx((i) => i + 1);
    } else {
      setSubStep('RISKS');
    }
  }

  function handleRiskAnswer(optIdx: number) {
    if (!activeRisk || riskFeedback?.isCorrect) return;
    const opt = activeRisk.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setRiskFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setRiskFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextRisk() {
    setRiskFeedback(null);
    if (riskIdx + 1 < K3LH_POS1_RISKS.length) {
      setRiskIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 1 · Inspeksi Meja &amp; Port Perangkat
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'PORTS'
              ? 'Bagian 1: Pengecekan & Penyambungan Perangkat Pendukung'
              : 'Bagian 2: Kesadaran Bahaya Radiasi Monitor & Listrik'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'PORTS' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Inspection Checklist Strip */}
      <div className="grid gap-2.5 sm:grid-cols-4">
        {K3LH_POS1_PORTS.map((item, idx) => {
          const cleared =
            subStep === 'RISKS' || idx < portIdx || (idx === portIdx && Boolean(portFeedback?.isCorrect));
          const current = subStep === 'PORTS' && idx === portIdx;
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3 text-xs ${
                cleared
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                  : current
                    ? 'border-blue-500 bg-white font-semibold text-blue-900 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p>{item.deviceName}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? 'Terpasang Tepat' : current ? 'Sedang Diperiksa' : 'Menunggu Cek'}
              </p>
            </div>
          );
        })}
      </div>

      {subStep === 'PORTS' && activePort && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Cable className="h-4 w-4" />
              <span>
                Perangkat {portIdx + 1} dari {K3LH_POS1_PORTS.length}
              </span>
            </div>
            <h2 className="font-display mt-1.5 text-lg font-bold text-slate-900">
              {activePort.deviceName}
            </h2>
            <p className="mt-1 text-sm text-slate-700">{activePort.description}</p>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">
              Pasangkan perangkat ke dudukan / port yang sesuai sebelum menyalakan komputer:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {activePort.candidatePorts.map((port) => (
                <button
                  key={port}
                  type="button"
                  disabled={Boolean(portFeedback?.isCorrect)}
                  onClick={() => {
                    setPortFeedback(null);
                    setPickedPort(port);
                  }}
                  className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                    pickedPort === port
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {port}
                </button>
              ))}
            </div>
          </div>

          {!portFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyPort}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Plug className="h-4 w-4" />
              Pasang &amp; Periksa Port
            </button>
          ) : (
            <button
              type="button"
              onClick={nextPort}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {portIdx + 1 < K3LH_POS1_PORTS.length
                ? 'Periksa Perangkat Berikutnya'
                : 'Lanjut ke Cek Risiko Lab'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {portFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                portFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {portFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{portFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'RISKS' && activeRisk && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Monitor className="h-4 w-4" />
              <span>
                Pertanyaan Risiko {riskIdx + 1} dari {K3LH_POS1_RISKS.length}
              </span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeRisk.prompt}
            </p>
          </div>

          <div className="space-y-3">
            {activeRisk.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(riskFeedback?.isCorrect)}
                onClick={() => handleRiskAnswer(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {riskFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                riskFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {riskFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{riskFeedback.message}</p>
                  {riskFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextRisk}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {riskIdx + 1 < K3LH_POS1_RISKS.length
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
