import { AlertCircle, ArrowRight, CheckCircle2, Cloud, Cpu, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import {
  ETHICS_CLOUD_ASPECTS,
  ETHICS_IT_COMPONENTS,
  ETHICS_IT_FUNCTIONS,
} from '../../data/ethicsCurriculum';

interface EthicsStage3CloudItProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const EXPECTED_FN_ORDER = ['capture', 'processing', 'generating', 'storage', 'retrieval', 'transmission'];

export function EthicsStage3CloudIt({
  onCorrect,
  onMistake,
  onCompleteStage,
}: EthicsStage3CloudItProps) {
  const [subStep, setSubStep] = useState<'CLOUD' | 'IT'>('CLOUD');
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  // Cloud sorting
  const [cloudIdx, setCloudIdx] = useState(0);
  const [cloudFeedback, setCloudFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  // IT Functions & Components
  const [fnSlots, setFnSlots] = useState<string[]>([]);
  const [pickedComponents, setPickedComponents] = useState<string[]>([]);
  const [itFeedback, setItFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const activeCloud = ETHICS_CLOUD_ASPECTS[cloudIdx];

  function handleCloudPick(kind: 'KELEBIHAN' | 'TANTANGAN') {
    if (!activeCloud || cloudFeedback?.isCorrect) return;
    if (kind === activeCloud.kind) {
      setCloudFeedback({ isCorrect: true, message: activeCloud.explanation });
      setStageScore((s) => s + 20);
      onCorrect(20);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setCloudFeedback({
        isCorrect: false,
        message: 'Belum tepat. Bedakan keuntungan operasional Cloud dengan tantangan keamanan/downtime/bandwidth.',
      });
    }
  }

  function nextCloudItem() {
    setCloudFeedback(null);
    if (cloudIdx + 1 < ETHICS_CLOUD_ASPECTS.length) {
      setCloudIdx((i) => i + 1);
    } else {
      setSubStep('IT');
    }
  }

  function addFn(id: string) {
    if (itFeedback?.isCorrect || fnSlots.includes(id) || fnSlots.length >= 6) return;
    setItFeedback(null);
    setFnSlots((prev) => [...prev, id]);
  }

  function removeFn(idx: number) {
    if (itFeedback?.isCorrect) return;
    setItFeedback(null);
    setFnSlots((prev) => prev.filter((_, i) => i !== idx));
  }

  function toggleComp(id: string) {
    if (itFeedback?.isCorrect) return;
    setItFeedback(null);
    setPickedComponents((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function verifyIt() {
    const fnValid =
      fnSlots.length === 6 && EXPECTED_FN_ORDER.every((id, idx) => fnSlots[idx] === id);
    const validCompIds = ETHICS_IT_COMPONENTS.filter((c) => c.valid).map((c) => c.id);
    const compValid =
      validCompIds.every((id) => pickedComponents.includes(id)) &&
      pickedComponents.every((id) => validCompIds.includes(id));

    if (fnValid && compValid) {
      setItFeedback({
        isCorrect: true,
        message:
          'Sempurna! 6 fungsi TI (Capture, Processing, Generating, Storage, Retrieval, Transmisi) dan 5 komponen TI (Hardware, Software, Infoware, Fireware, Brainware) terhubung rapi.',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setItFeedback({
        isCorrect: false,
        message:
          'Susun 6 fungsi TI berurutan (Capture -> Processing -> Generating -> Storage -> Retrieval -> Transmisi) dan pilih tepat 5 komponen TI (tanpa Stoneware).',
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 3 · Menara Awan &amp; Arsip TI</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'CLOUD'
              ? 'Bagian 1: Evaluasi Kelebihan & Tantangan Cloud Computing'
              : 'Bagian 2: Susun 6 Fungsi & 5 Komponen Information Technology'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'CLOUD' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'CLOUD' && activeCloud && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Cloud className="h-4 w-4" />
              Aspek Cloud {cloudIdx + 1} dari {ETHICS_CLOUD_ASPECTS.length}
            </span>
            <span>Konfigurasi Layanan Awan</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">{activeCloud.text}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(cloudFeedback?.isCorrect)}
              onClick={() => handleCloudPick('KELEBIHAN')}
              className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
            >
              Kelebihan Cloud Computing
            </button>
            <button
              type="button"
              disabled={Boolean(cloudFeedback?.isCorrect)}
              onClick={() => handleCloudPick('TANTANGAN')}
              className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
            >
              Tantangan / Risiko Cloud Computing
            </button>
          </div>

          {cloudFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                cloudFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {cloudFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{cloudFeedback.message}</p>
                  {cloudFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextCloudItem}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {cloudIdx + 1 < ETHICS_CLOUD_ASPECTS.length
                        ? 'Aspek Cloud Berikutnya'
                        : 'Lanjut ke Arsitektur Information Technology'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'IT' && (
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Cpu className="h-4 w-4 text-blue-600" />
                <span>1. Urutkan 6 Fungsi Utama Information Technology (TI):</span>
              </div>
              <button
                type="button"
                disabled={Boolean(itFeedback?.isCorrect)}
                onClick={() => {
                  setItFeedback(null);
                  setFnSlots([]);
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Urutan
              </button>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {[0, 1, 2, 3, 4, 5].map((slotIdx) => {
                const fnId = fnSlots[slotIdx];
                const fn = ETHICS_IT_FUNCTIONS.find((f) => f.id === fnId);
                return (
                  <div
                    key={slotIdx}
                    className={`min-h-[96px] rounded-xl border p-3 text-xs ${
                      fn ? 'border-blue-500 bg-blue-50/70' : 'border-dashed border-slate-300 bg-slate-50'
                    }`}
                  >
                    <p className="font-semibold text-slate-500">Langkah {slotIdx + 1}</p>
                    {fn ? (
                      <div className="mt-1 space-y-1">
                        <p className="font-bold text-slate-900">{fn.label}</p>
                        {!itFeedback?.isCorrect && (
                          <button
                            type="button"
                            onClick={() => removeFn(slotIdx)}
                            className="text-xs font-semibold text-red-600 hover:underline"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    ) : (
                      <p className="mt-1 text-slate-400">Kosong</p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {[...ETHICS_IT_FUNCTIONS].reverse().map((fn) => {
                const used = fnSlots.includes(fn.id);
                return (
                  <button
                    key={fn.id}
                    type="button"
                    disabled={used || Boolean(itFeedback?.isCorrect)}
                    onClick={() => addFn(fn.id)}
                    className="rounded-xl border border-slate-200 bg-white p-3 text-left text-xs transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:bg-slate-100 disabled:opacity-50"
                  >
                    <p className="font-bold text-slate-900">{fn.label}</p>
                    <p className="mt-0.5 text-slate-600">{fn.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-5">
            <p className="text-sm font-semibold text-slate-900">
              2. Pilih 5 Komponen Penyusun Sistem Information Technology (TI):
            </p>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {ETHICS_IT_COMPONENTS.map((comp) => {
                const picked = pickedComponents.includes(comp.id);
                return (
                  <button
                    key={comp.id}
                    type="button"
                    disabled={Boolean(itFeedback?.isCorrect)}
                    onClick={() => toggleComp(comp.id)}
                    className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition-colors ${
                      picked
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {comp.label}
                  </button>
                );
              })}
            </div>
          </div>

          {!itFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyIt}
              className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Verifikasi Fungsi &amp; Komponen TI
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onCompleteStage(mistakes, stageScore)}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Selesaikan Pos 3
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {itFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                itFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {itFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{itFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
