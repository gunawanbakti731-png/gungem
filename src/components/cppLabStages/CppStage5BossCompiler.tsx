import { ArrowRight, CheckCircle2, Terminal, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CPP_BOSS_CHALLENGES,
  CppCompilerMeters,
} from '../../data/cppLabCurriculum';
import { CppCompilerMeter } from './CppCompilerMeter';

interface CppStage5BossCompilerProps {
  meters: CppCompilerMeters;
  onUpdateMeters: (delta: CppCompilerMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function CppStage5BossCompiler({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CppStage5BossCompilerProps) {
  const [simA, setSimA] = useState<number>(3);
  const [simKkm, setSimKkm] = useState<number>(75);
  const [simNilai, setSimNilai] = useState<number>(80);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const simB = simA * 2 > 8 || simA % 2 === 0 ? 1 : 0;
  const simC = (simB === 1 ? 0 : 1) + 10;
  const simLulus = simNilai >= simKkm ? 1 : 0;

  const current = CPP_BOSS_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(90);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < CPP_BOSS_CHALLENGES.length - 1) {
      setChallengeIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <Terminal className="h-4 w-4 text-amber-600" />
            Pos 5 (Boss) · Sidang Kompilator Pemula &amp; Konsol C++ Mini
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{CPP_BOSS_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Konsol Output `cout` &amp; Audit Bug Program C++
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Ubah input variabel pada Konsol C++ Mini di bawah untuk mengamati hasil memori dan output `cout`, lalu selesaikan 4 sidang kompilator akhir.
        </p>
      </div>

      <CppCompilerMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-semibold text-slate-700">Uji Input `cin` Program C++ Mini:</p>
            <div className="grid gap-2.5 sm:grid-cols-3">
              <label className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                <span className="font-mono font-semibold text-slate-700">int a = {simA}</span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={simA}
                  onChange={(e) => setSimA(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-600"
                />
              </label>
              <label className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                <span className="font-mono font-semibold text-slate-700">int nilai = {simNilai}</span>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={simNilai}
                  onChange={(e) => setSimNilai(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-600"
                />
              </label>
              <label className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                <span className="font-mono font-semibold text-slate-700">const KKM = {simKkm}</span>
                <input
                  type="range"
                  min={65}
                  max={85}
                  value={simKkm}
                  onChange={(e) => setSimKkm(Number(e.target.value))}
                  className="mt-1.5 w-full accent-amber-500"
                />
              </label>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-200">
              {`int b = (a * 2 > 8) || (a % 2 == 0);\nint c = !(b) + 10;\nbool lulus = (nilai >= KKM);\ncout << b << ":" << c << " | Lulus=" << lulus;`}
            </pre>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-100 lg:col-span-6">
            <div>
              <p className="text-slate-400">Trace Memori Variabel</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                <div className="rounded border border-slate-700 bg-slate-800 px-2.5 py-2">
                  <span className="text-slate-400">b (bool/int):</span>{' '}
                  <span className="font-bold text-amber-300">{simB}</span>
                </div>
                <div className="rounded border border-slate-700 bg-slate-800 px-2.5 py-2">
                  <span className="text-slate-400">c (int):</span>{' '}
                  <span className="font-bold text-blue-300">{simC}</span>
                </div>
                <div className="rounded border border-slate-700 bg-slate-800 px-2.5 py-2">
                  <span className="text-slate-400">lulus:</span>{' '}
                  <span className="font-bold text-emerald-300">{simLulus}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 rounded border border-blue-500/40 bg-slate-950 p-3">
              <p className="text-slate-400">Layar Output `cout`:</p>
              <p className="mt-1 text-base font-bold text-amber-300 tabular-nums">
                {simB}:{simC} | Lulus={simLulus}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.focusTag}</p>
        <p className="text-sm text-slate-600">{current.scenario}</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200">
          {current.codeSnippet}
        </pre>
        <p className="text-base font-semibold text-slate-900">{current.question}</p>

        <div className="space-y-2.5">
          {current.options.map((opt, idx) => {
            const isChosen = selectedOptIdx === idx;
            const showResult = selectedOptIdx !== null;
            let buttonStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
            if (showResult) {
              if (opt.isCorrect) {
                buttonStyle = 'border-emerald-400 bg-emerald-50 text-emerald-950';
              } else if (isChosen) {
                buttonStyle = 'border-red-400 bg-red-50 text-red-950';
              } else {
                buttonStyle = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }
            return (
              <button
                key={opt.label}
                type="button"
                disabled={selectedOptIdx !== null}
                onClick={() => handleSelect(idx)}
                className={`flex w-full items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${buttonStyle}`}
              >
                <span className="font-medium leading-relaxed">{opt.label}</span>
                {showResult && opt.isCorrect && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                )}
                {showResult && isChosen && !opt.isCorrect && (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`rounded-lg border p-4 text-sm ${
              chosenOption.isCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <p className="font-semibold">
              {chosenOption.isCorrect ? 'Lolos Audit Kompilator (+90 XP)' : 'Bug Terdeteksi pada Jawaban'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                {challengeIdx < CPP_BOSS_CHALLENGES.length - 1
                  ? 'Sidang Berikutnya'
                  : 'Selesaikan Misi Lab C++'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
