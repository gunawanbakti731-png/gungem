import { ArrowRight, CheckCircle2, Cpu, GitBranch, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CaseProductivityMeters,
  LOWER_TOOL_LINE_CHALLENGES,
  OS_BRIDGE_CHALLENGES,
} from '../../data/caseToolkitCurriculum';
import { CaseProductivityMeter } from './CaseProductivityMeter';

interface CaseStage4LowerOsLineProps {
  meters: CaseProductivityMeters;
  onUpdateMeters: (delta: CaseProductivityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function CaseStage4LowerOsLine({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CaseStage4LowerOsLineProps) {
  const [phase, setPhase] = useState<'TOOLS' | 'OS'>('TOOLS');
  const [lineIdx, setLineIdx] = useState(0);
  const [selectedToolIdx, setSelectedToolIdx] = useState<number | null>(null);

  const [osOptIdx, setOsOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentLine = LOWER_TOOL_LINE_CHALLENGES[lineIdx];
  const chosenTool =
    selectedToolIdx !== null ? currentLine.options[selectedToolIdx] : null;

  const handleSelectTool = (idx: number) => {
    if (selectedToolIdx !== null) return;
    setSelectedToolIdx(idx);
    const opt = currentLine.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextLine = () => {
    if (lineIdx + 1 < LOWER_TOOL_LINE_CHALLENGES.length) {
      setLineIdx((i) => i + 1);
      setSelectedToolIdx(null);
    } else {
      setPhase('OS');
    }
  };

  const osChallenge = OS_BRIDGE_CHALLENGES[0];
  const chosenOs = osOptIdx !== null ? osChallenge.options[osOptIdx] : null;

  const handlePickOs = (idx: number) => {
    if (osOptIdx !== null) return;
    setOsOptIdx(idx);
    const opt = osChallenge.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  return (
    <div className="space-y-6">
      <CaseProductivityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              Pos 04 · Lini Perakitan Kode, Web, QA &amp; Jembatan OS
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {phase === 'TOOLS'
                ? 'Bagian A: Pasang Perkakas Konfigurasi, IDE, Web, QA & Pemeliharaan'
                : 'Bagian B: Aktifkan Jembatan Sistem Operasi (OS)'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {phase === 'TOOLS'
              ? `Lini ${lineIdx + 1}/${LOWER_TOOL_LINE_CHALLENGES.length}`
              : 'Lapisan Sistem Operasi'}
          </span>
        </div>

        {phase === 'TOOLS' ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <GitBranch className="h-4 w-4" />
                <span>{currentLine.categoryName}</span>
              </div>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-900">
                {currentLine.missionTask}
              </p>
            </div>

            <div className="space-y-3">
              {currentLine.options.map((opt, idx) => {
                const isSelected = selectedToolIdx === idx;
                let cls =
                  'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40';
                if (selectedToolIdx !== null) {
                  if (opt.isCorrect) {
                    cls = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                  } else if (isSelected) {
                    cls = 'border-red-300 bg-red-50 text-red-950';
                  } else {
                    cls = 'border-slate-200 bg-slate-50 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt.toolLabel}
                    type="button"
                    disabled={selectedToolIdx !== null}
                    onClick={() => handleSelectTool(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${cls}`}
                  >
                    {opt.toolLabel}
                  </button>
                );
              })}
            </div>

            {chosenTool && (
              <div
                className={`rounded-xl border p-4 text-sm ${
                  chosenTool.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {chosenTool.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {chosenTool.isCorrect ? 'Lini Perakitan Aktif!' : 'Perlu Perkakas Hilir yang Tepat'}
                    </p>
                    <p className="mt-1 leading-relaxed">{chosenTool.explanation}</p>
                    <p className="mt-1.5 text-xs font-medium opacity-90">
                      Contoh resmi modul: {currentLine.exampleTools}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextLine}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    {lineIdx + 1 < LOWER_TOOL_LINE_CHALLENGES.length
                      ? 'Lini Berikutnya'
                      : 'Aktifkan Jembatan Sistem Operasi'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <Cpu className="h-4 w-4" />
                <span>Arsitektur Lapisan Pengantar Sistem Operasi (OS)</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-800">
                  1. Pengguna
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                <span className="rounded border border-blue-200 bg-white px-3 py-1.5 font-semibold text-blue-900">
                  2. Perangkat Lunak &amp; CASE Tools
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                <span className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 font-semibold text-amber-950">
                  3. Sistem Operasi (Penghubung &amp; Pengelola Sumber Daya)
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                <span className="rounded border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-800">
                  4. Perangkat Keras (Sinyal Analog/Digital)
                </span>
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-900">{osChallenge.prompt}</p>
            </div>

            <div className="space-y-3">
              {osChallenge.options.map((opt, idx) => {
                const isSelected = osOptIdx === idx;
                let cls =
                  'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40';
                if (osOptIdx !== null) {
                  if (opt.isCorrect) {
                    cls = 'border-emerald-300 bg-emerald-50 text-emerald-950';
                  } else if (isSelected) {
                    cls = 'border-red-300 bg-red-50 text-red-950';
                  } else {
                    cls = 'border-slate-200 bg-slate-50 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={osOptIdx !== null}
                    onClick={() => handlePickOs(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm leading-relaxed transition-colors ${cls}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {chosenOs && (
              <div
                className={`rounded-xl border p-4 text-sm ${
                  chosenOs.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <p className="font-semibold">
                  {chosenOs.isCorrect ? 'Jembatan OS Terhubung!' : 'Perlu Pemahaman Lapisan OS'}
                </p>
                <p className="mt-1 leading-relaxed">{chosenOs.explanation}</p>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onCompleteStage(mistakes)}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Selesaikan Pos 04
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
