import { AlertCircle, ArrowRight, CheckCircle2, Cpu, Radio, RotateCcw, Smartphone, Wifi } from 'lucide-react';
import { useState } from 'react';
import { IND4_IOT_STARTUPS } from '../../data/industry40Curriculum';

interface Ind4Sector2IotProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const IOT_COMPONENTS_POOL = [
  { id: 'ui', label: 'Antarmuka Pengguna', role: 'Dasbor / aplikasi pemantauan bagi pengguna' },
  { id: 'conn', label: 'Konektivitas', role: 'Mengirimkan data sensor lewat jaringan internet' },
  { id: 'proc', label: 'Pemrosesan Data', role: 'Mengolah data mentah di server menjadi informasi' },
  { id: 'sensor', label: 'Perangkat Sensor', role: 'Menangkap suhu, gerak, air, atau lokasi fisik' },
];

const EXPECTED_SEQUENCE = ['sensor', 'conn', 'proc', 'ui'];

export function Ind4Sector2Iot({
  onCorrect,
  onMistake,
  onCompleteStage,
}: Ind4Sector2IotProps) {
  const [subStep, setSubStep] = useState<'PIPELINE' | 'STARTUPS'>('PIPELINE');
  const [slots, setSlots] = useState<string[]>([]);
  const [pipelineFeedback, setPipelineFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [startupIdx, setStartupIdx] = useState(0);
  const [startupFeedback, setStartupFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function addComponent(id: string) {
    if (pipelineFeedback?.isCorrect) return;
    if (slots.includes(id) || slots.length >= 4) return;
    setPipelineFeedback(null);
    setSlots((prev) => [...prev, id]);
  }

  function removeAt(idx: number) {
    if (pipelineFeedback?.isCorrect) return;
    setPipelineFeedback(null);
    setSlots((prev) => prev.filter((_, i) => i !== idx));
  }

  function resetSlots() {
    if (pipelineFeedback?.isCorrect) return;
    setPipelineFeedback(null);
    setSlots([]);
  }

  function verifyPipeline() {
    if (slots.length < 4) {
      setPipelineFeedback({
        isCorrect: false,
        message: 'Pasang keempat komponen IoT ke dalam jalur alur terlebih dahulu.',
      });
      return;
    }

    const isExact = EXPECTED_SEQUENCE.every((id, idx) => slots[idx] === id);
    if (isExact) {
      setPipelineFeedback({
        isCorrect: true,
        message:
          'Alur IoT aktif sempurna! Perangkat Sensor menangkap kondisi lapangan -> Konektivitas mengirim ke jaringan -> Pemrosesan Data menganalisis informasi -> Antarmuka Pengguna menampilkan aksi ke layar.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setPipelineFeedback({
        isCorrect: false,
        message:
          'Urutan aliran IoT belum tepat. Mulailah dari penangkapan fisik di lapangan (Sensor), pengiriman jaringan (Konektivitas), pengolahan di server (Pemrosesan Data), hingga tampilan ke pengguna.',
      });
    }
  }

  const activeStartup = IND4_IOT_STARTUPS[startupIdx];

  function handleSelectStartupTarget(opt: string) {
    if (!activeStartup || startupFeedback?.isCorrect) return;

    if (opt === activeStartup.correctTarget) {
      setStartupFeedback({ isCorrect: true, message: activeStartup.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setStartupFeedback({
        isCorrect: false,
        message: `Belum tepat untuk ${activeStartup.name}. Cermati petunjuk alat sensor & layanannya.`,
      });
    }
  }

  function nextStartup() {
    setStartupFeedback(null);
    if (startupIdx + 1 < IND4_IOT_STARTUPS.length) {
      setStartupIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Sektor 2 · Distrik IoT Nusantara</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'PIPELINE'
              ? 'Bagian 1: Rangkai 4 Komponen Internet of Things'
              : 'Bagian 2: Aktifkan Studi Kasus IoT Indonesia'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'PIPELINE' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Sektor: {stageScore}</span>
        </div>
      </div>

      {subStep === 'PIPELINE' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-700">
              Susun urutan 4 komponen utama IoT dari hulu (lapangan) ke hilir (pengguna):
            </p>
            <button
              type="button"
              disabled={Boolean(pipelineFeedback?.isCorrect)}
              onClick={resetSlots}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Kosongkan Jalur
            </button>
          </div>

          {/* 4 Ordered Pipeline Slots */}
          <div className="grid gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((slotIdx) => {
              const compId = slots[slotIdx];
              const comp = IOT_COMPONENTS_POOL.find((c) => c.id === compId);
              const SlotIcon =
                slotIdx === 0 ? Radio : slotIdx === 1 ? Wifi : slotIdx === 2 ? Cpu : Smartphone;
              return (
                <div
                  key={slotIdx}
                  className={`flex min-h-[116px] flex-col justify-between rounded-xl border p-4 ${
                    comp
                      ? 'border-blue-500 bg-blue-50/60'
                      : 'border-dashed border-slate-300 bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>Tahap {slotIdx + 1}</span>
                    <SlotIcon className="h-4 w-4 text-blue-600" />
                  </div>

                  {comp ? (
                    <div className="mt-2 space-y-1">
                      <p className="text-sm font-bold text-slate-900">{comp.label}</p>
                      <p className="text-xs text-slate-600">{comp.role}</p>
                      {!pipelineFeedback?.isCorrect && (
                        <button
                          type="button"
                          onClick={() => removeAt(slotIdx)}
                          className="mt-1 text-xs font-semibold text-red-600 hover:underline"
                        >
                          Lepas
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-slate-400">Pilih modul di bawah</p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Component Picker */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {IOT_COMPONENTS_POOL.map((comp) => {
              const alreadyUsed = slots.includes(comp.id);
              return (
                <button
                  key={comp.id}
                  type="button"
                  disabled={alreadyUsed || Boolean(pipelineFeedback?.isCorrect)}
                  onClick={() => addComponent(comp.id)}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-50"
                >
                  <p className="text-sm font-bold text-slate-900">{comp.label}</p>
                  <p className="mt-1 text-xs text-slate-600">{comp.role}</p>
                </button>
              );
            })}
          </div>

          {!pipelineFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyPipeline}
              className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Uji Koneksi Jalur IoT
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubStep('STARTUPS')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Aktifkan 4 Inovasi IoT Nusantara
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {pipelineFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                pipelineFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {pipelineFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{pipelineFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {subStep === 'STARTUPS' && activeStartup && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Inovasi Lokal {startupIdx + 1} dari {IND4_IOT_STARTUPS.length}
            </span>
            <span>Studi Kasus Indonesia</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-amber-700">Perangkat / Platform Lokal</p>
            <h2 className="font-display mt-1 text-2xl font-bold text-slate-900">
              {activeStartup.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {activeStartup.sectorHint}
            </p>
          </div>

          <p className="text-sm font-medium text-slate-800">
            Hubungkan <span className="font-bold text-slate-900">{activeStartup.name}</span> ke
            sektor penerapannya di Indonesia:
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {activeStartup.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(startupFeedback?.isCorrect)}
                onClick={() => handleSelectStartupTarget(opt)}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt}
              </button>
            ))}
          </div>

          {startupFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                startupFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {startupFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{startupFeedback.message}</p>
                  {startupFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextStartup}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {startupIdx + 1 < IND4_IOT_STARTUPS.length
                        ? 'Aktifkan Inovasi Berikutnya'
                        : 'Selesaikan Sektor 2'}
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
