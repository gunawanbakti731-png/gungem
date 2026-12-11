import { AlertCircle, ArrowRight, CheckCircle2, Scale } from 'lucide-react';
import { useState } from 'react';
import { IND4_ETHICS_CASES } from '../../data/industry40Curriculum';

interface Ind4Sector4EthicsProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function Ind4Sector4Ethics({
  onCorrect,
  onMistake,
  onCompleteStage,
}: Ind4Sector4EthicsProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCase = IND4_ETHICS_CASES[caseIdx];

  function handleSelectPolicy(optIdx: number) {
    if (!activeCase || feedback?.isCorrect) return;
    const opt = activeCase.options[optIdx];
    if (!opt) return;

    if (opt.balanced) {
      setFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 45);
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function handleNext() {
    setFeedback(null);
    if (caseIdx + 1 < IND4_ETHICS_CASES.length) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Sektor 4 (Final) · Dewan Etika &amp; Isu PLG
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Sidang Kebijakan Isu Penting Pengembangan Perangkat Lunak &amp; Gim
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Dilema {caseIdx + 1} dari {IND4_ETHICS_CASES.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Sektor: {stageScore}</span>
        </div>
      </div>

      {/* Domain Progress Strip */}
      <div className="grid gap-2.5 sm:grid-cols-5">
        {IND4_ETHICS_CASES.map((item, idx) => {
          const done = idx < caseIdx || (idx === caseIdx && Boolean(feedback?.isCorrect));
          const active = idx === caseIdx;
          return (
            <div
              key={item.id}
              className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                done
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-800'
                  : active
                    ? 'border-blue-500 bg-white font-semibold text-blue-800 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p className="truncate">{item.domain}</p>
              <p className="mt-0.5 text-[11px] font-normal">
                {done ? 'Terselesaikan' : active ? 'Sidang Aktif' : 'Menunggu'}
              </p>
            </div>
          );
        })}
      </div>

      {activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Scale className="h-4 w-4 text-amber-500" />
              Bidang Isu: {activeCase.domain}
            </span>
            <span className="text-xs text-slate-500">Seimbangkan manfaat inovasi &amp; mitigasi risiko</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeCase.dilemma}
            </p>
          </div>

          <p className="text-sm font-medium text-slate-800">
            Keputusan kebijakan Komandan Pabrik 4.0 manakah yang paling tepat?
          </p>

          <div className="space-y-3">
            {activeCase.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(feedback?.isCorrect)}
                onClick={() => handleSelectPolicy(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {feedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                feedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {feedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{feedback.message}</p>
                  {feedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {caseIdx + 1 < IND4_ETHICS_CASES.length
                        ? 'Ke Dilema Berikutnya'
                        : 'Sahkan Kebijakan & Pulihkan Kota Siber'}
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
