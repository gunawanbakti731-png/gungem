import { AlertCircle, ArrowRight, CheckCircle2, FileOutput, Search } from 'lucide-react';
import { useState } from 'react';
import {
  FOUNDATION_SCENARIOS,
  OUTPUT_DISCOVERY_CARDS,
  ReqClarityMeters,
} from '../../data/requirementsDetectiveCurriculum';
import { ReqClarityMeter } from './ReqClarityMeter';

interface ReqStage1FoundationProps {
  meters: ReqClarityMeters;
  onUpdateMeters: (delta: ReqClarityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function ReqStage1Foundation({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: ReqStage1FoundationProps) {
  const [subStep, setSubStep] = useState<'FOUNDATION' | 'OUTPUT_START'>('FOUNDATION');
  const [fIdx, setFIdx] = useState(0);
  const [fFeedback, setFFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [oIdx, setOIdx] = useState(0);
  const [oFeedback, setOFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeFoundation = FOUNDATION_SCENARIOS[fIdx];
  const activeOutput = OUTPUT_DISCOVERY_CARDS[oIdx];

  function handleFoundationPick(optIdx: number) {
    if (!activeFoundation || fFeedback?.isCorrect) return;
    const opt = activeFoundation.options[optIdx];
    if (!opt) return;

    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      setFFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextFoundation() {
    setFFeedback(null);
    if (fIdx + 1 < FOUNDATION_SCENARIOS.length) {
      setFIdx((i) => i + 1);
    } else {
      setSubStep('OUTPUT_START');
    }
  }

  function handleOutputPick(acceptAsStart: boolean) {
    if (!activeOutput || oFeedback?.isCorrect) return;
    if (acceptAsStart === activeOutput.isValidOutputStart) {
      onUpdateMeters({ clarity: 6, alignment: 6 });
      setOFeedback({ isCorrect: true, message: activeOutput.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      onUpdateMeters({ clarity: -10, alignment: -10 });
      setMistakes((m) => m + 1);
      onMistake();
      setOFeedback({
        isCorrect: false,
        message:
          'Belum tepat. Rekayasa Kebutuhan harus dimulai dari keluaran (output informasi) yang dibutuhkan pengguna/pemangku kepentingan untuk menemukan kebutuhan fungsional dan non-fungsional.',
      });
    }
  }

  function nextOutput() {
    setOFeedback(null);
    if (oIdx + 1 < OUTPUT_DISCOVERY_CARDS.length) {
      setOIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 1 · Toko Komputer &amp; Ruang Fondasi Kebutuhan
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'FOUNDATION'
              ? 'Bagian 1: Makna Kebutuhan (Young, 2004) & Bahaya Buru-Buru Coding'
              : 'Bagian 2: Titik Awal Rekayasa Kebutuhan dari Output Pemangku Kepentingan'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'FOUNDATION' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <ReqClarityMeter meters={meters} />

      {subStep === 'FOUNDATION' && activeFoundation && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Search className="h-4 w-4" />
              Kasus {fIdx + 1} dari {FOUNDATION_SCENARIOS.length} · {activeFoundation.title}
            </span>
            <span>Fondasi Sebelum Coding</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeFoundation.situation}
            </p>
          </div>

          <div className="space-y-3">
            {activeFoundation.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(fFeedback?.isCorrect)}
                onClick={() => handleFoundationPick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {fFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                fFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {fFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{fFeedback.message}</p>
                  {fFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextFoundation}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {fIdx + 1 < FOUNDATION_SCENARIOS.length
                        ? 'Kasus Berikutnya'
                        : 'Lanjut ke Investigasi Output'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'OUTPUT_START' && activeOutput && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <FileOutput className="h-4 w-4" />
              Petunjuk Output {oIdx + 1} dari {OUTPUT_DISCOVERY_CARDS.length}
            </span>
            <span>Pemangku Kepentingan: {activeOutput.stakeholder}</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
            <p className="text-xs font-semibold text-blue-700">
              Usulan Titik Awal ({activeOutput.stakeholder})
            </p>
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeOutput.neededOutput}
            </p>
            <p className="text-xs text-slate-600">
              Dampak ke Kebutuhan: {activeOutput.derivedRequirement}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(oFeedback?.isCorrect)}
              onClick={() => handleOutputPick(true)}
              className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-blue-900">
                Terima sebagai Titik Awal Rekayasa Kebutuhan
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Berangkat dari output informasi yang dibutuhkan pengguna/pemangku kepentingan
              </p>
            </button>
            <button
              type="button"
              disabled={Boolean(oFeedback?.isCorrect)}
              onClick={() => handleOutputPick(false)}
              className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-left transition-colors hover:border-amber-500 hover:bg-amber-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-amber-950">
                Tolak (Bukan Output Kebutuhan Pengguna)
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Tidak mewakili informasi/hasil yang dibutuhkan pengguna untuk sistem
              </p>
            </button>
          </div>

          {oFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                oFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {oFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{oFeedback.message}</p>
                  {oFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextOutput}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {oIdx + 1 < OUTPUT_DISCOVERY_CARDS.length
                        ? 'Petunjuk Berikutnya'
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
