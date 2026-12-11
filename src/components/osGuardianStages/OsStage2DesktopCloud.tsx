import { ArrowRight, CheckCircle2, Monitor, XCircle } from 'lucide-react';
import { useState } from 'react';
import { DESKTOP_OS_CHALLENGES, OsSystemMeters } from '../../data/osEcosystemCurriculum';
import { OsSystemMeter } from './OsSystemMeter';

interface OsStage2DesktopCloudProps {
  meters: OsSystemMeters;
  onUpdateMeters: (delta: OsSystemMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function OsStage2DesktopCloud({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: OsStage2DesktopCloudProps) {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = DESKTOP_OS_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;
  const isCorrect = chosenOption !== null && chosenOption.osId === current.correctOs;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.osId === current.correctOs) {
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    if (challengeIdx + 1 < DESKTOP_OS_CHALLENGES.length) {
      setChallengeIdx((i) => i + 1);
      setSelectedOptIdx(null);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <OsSystemMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              Pos 02 · Galeri OS Desktop, Server &amp; Cloud
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              Identifikasi Ciri Arsitektur Windows, Unix, Linux, MacOS &amp; Chrome OS
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            Terminal {challengeIdx + 1}/{DESKTOP_OS_CHALLENGES.length}
          </span>
        </div>

        <div className="mt-5 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Monitor className="h-4 w-4" />
              <span>{current.clueTitle}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">{current.clueDetail}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {current.options.map((opt, idx) => {
              const isSelected = selectedOptIdx === idx;
              const optionMatches = opt.osId === current.correctOs;
              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={selectedOptIdx !== null}
                  onClick={() => handleSelect(idx)}
                  className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                    selectedOptIdx === null
                      ? 'border-slate-200 bg-white text-slate-900 hover:border-blue-300 hover:bg-blue-50/40'
                      : optionMatches
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : isSelected
                          ? 'border-red-300 bg-red-50 text-red-950'
                          : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {chosenOption && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-red-200 bg-red-50 text-red-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
                <div className="space-y-1">
                  <p className="font-semibold">
                    {isCorrect ? 'Identifikasi Sistem Operasi Tepat!' : 'Belum Tepat'}
                  </p>
                  <p className="text-xs leading-relaxed opacity-90">{chosenOption.explanation}</p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  {challengeIdx + 1 < DESKTOP_OS_CHALLENGES.length
                    ? 'Terminal Berikutnya'
                    : 'Selesaikan Pos 02'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
