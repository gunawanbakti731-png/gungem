import { ArrowRight, CheckCircle2, Cpu, Shield, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  ExecutionRing,
  KERNEL_PERMISSION_ITEMS,
  OS_CORE_SCENARIOS,
  OsSystemMeters,
} from '../../data/osEcosystemCurriculum';
import { OsSystemMeter } from './OsSystemMeter';

interface OsStage1KernelUserProps {
  meters: OsSystemMeters;
  onUpdateMeters: (delta: OsSystemMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function OsStage1KernelUser({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: OsStage1KernelUserProps) {
  const [phase, setPhase] = useState<'RINGS' | 'SCENARIO'>('RINGS');
  const [itemIdx, setItemIdx] = useState(0);
  const [chosenRing, setChosenRing] = useState<ExecutionRing | null>(null);

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [chosenOptIdx, setChosenOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const currentItem = KERNEL_PERMISSION_ITEMS[itemIdx];
  const isRingCorrect = chosenRing !== null && chosenRing === currentItem.ring;

  const currentScenario = OS_CORE_SCENARIOS[scenarioIdx];
  const chosenOption =
    chosenOptIdx !== null ? currentScenario.options[chosenOptIdx] : null;

  const handlePickRing = (ring: ExecutionRing) => {
    if (chosenRing !== null) return;
    setChosenRing(ring);
    if (ring === currentItem.ring) {
      onCorrect(25);
      onUpdateMeters({ stability: 3, security: 4 });
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      onUpdateMeters({ stability: -5, security: -5 });
    }
  };

  const handleNextItem = () => {
    if (itemIdx + 1 < KERNEL_PERMISSION_ITEMS.length) {
      setItemIdx((i) => i + 1);
      setChosenRing(null);
    } else {
      setPhase('SCENARIO');
    }
  };

  const handlePickScenario = (idx: number) => {
    if (chosenOptIdx !== null) return;
    setChosenOptIdx(idx);
    const opt = currentScenario.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextScenario = () => {
    if (scenarioIdx + 1 < OS_CORE_SCENARIOS.length) {
      setScenarioIdx((i) => i + 1);
      setChosenOptIdx(null);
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
              Pos 01 · Benteng Kernel Mode vs User Mode &amp; Antarmuka
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {phase === 'RINGS'
                ? 'Bagian A: Pisahkan Hak Akses Kernel Mode vs User Mode'
                : 'Bagian B: Peran Jembatan OS & Evolusi CLI ke GUI'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {phase === 'RINGS'
              ? `Operasi ${itemIdx + 1}/${KERNEL_PERMISSION_ITEMS.length}`
              : `Kasus ${scenarioIdx + 1}/${OS_CORE_SCENARIOS.length}`}
          </span>
        </div>

        {phase === 'RINGS' ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">
                Aktivitas Sistem untuk Diperiksa:
              </p>
              <p className="mt-1 text-base font-semibold text-slate-900">
                {currentItem.taskLabel}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={chosenRing !== null}
                onClick={() => handlePickRing('KERNEL')}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                  chosenRing === 'KERNEL'
                    ? isRingCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-red-300 bg-red-50 text-red-950'
                    : 'border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40'
                }`}
              >
                <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Kernel Mode (Inti OS)</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Akses penuh perangkat keras &amp; instruksi mesin (kompleksitas tinggi, 5jt+ baris kode).
                  </p>
                </div>
              </button>

              <button
                type="button"
                disabled={chosenRing !== null}
                onClick={() => handlePickRing('USER')}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                  chosenRing === 'USER'
                    ? isRingCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-red-300 bg-red-50 text-red-950'
                    : 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40'
                }`}
              >
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">User Mode (Aplikasi)</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Ruang aplikasi pengguna; dilarang menyentuh perangkat keras / piranti I/O secara langsung.
                  </p>
                </div>
              </button>
            </div>

            {chosenRing !== null && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  isRingCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {isRingCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {isRingCorrect
                        ? 'Klasifikasi Cincin Proteksi Tepat!'
                        : `Kurang tepat — Seharusnya masuk ${
                            currentItem.ring === 'KERNEL' ? 'Kernel Mode' : 'User Mode'
                          }.`}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">{currentItem.explanation}</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextItem}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {itemIdx + 1 < KERNEL_PERMISSION_ITEMS.length
                      ? 'Operasi Berikutnya'
                      : 'Lanjut ke Uji Jembatan & Antarmuka'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-blue-700">{currentScenario.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">
                {currentScenario.prompt}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentScenario.options.map((opt, idx) => {
                const isSelected = chosenOptIdx === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={chosenOptIdx !== null}
                    onClick={() => handlePickScenario(idx)}
                    className={`w-full rounded-xl border p-4 text-left text-sm transition-colors ${
                      chosenOptIdx === null
                        ? 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                        : opt.isCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                          : isSelected
                            ? 'border-red-300 bg-red-50 text-red-950'
                            : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <span className="font-medium leading-relaxed">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {chosenOption && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  chosenOption.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {chosenOption.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {chosenOption.isCorrect ? 'Analisis Tepat!' : 'Analisis Perlu Diluruskan'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-90">{chosenOption.explanation}</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextScenario}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {scenarioIdx + 1 < OS_CORE_SCENARIOS.length
                      ? 'Kasus Berikutnya'
                      : 'Selesaikan Pos 01'}
                    <ArrowRight className="h-3.5 w-3.5" />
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
