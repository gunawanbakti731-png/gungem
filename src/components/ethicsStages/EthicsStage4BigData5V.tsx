import { AlertCircle, ArrowRight, CheckCircle2, Database } from 'lucide-react';
import { useState } from 'react';
import { ETHICS_5V_CASES } from '../../data/ethicsCurriculum';

interface EthicsStage4BigData5VProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const V_OPTIONS: ('Volume' | 'Velocity' | 'Variety' | 'Veracity' | 'Value')[] = [
  'Volume',
  'Velocity',
  'Variety',
  'Veracity',
  'Value',
];

const PRO_CON_POOL = [
  { id: 'bd-pro-1', label: 'Analisis tren pasar & hemat waktu serta biaya', type: 'PRO' },
  { id: 'bd-pro-2', label: 'Deteksi kegagalan real time & anomali proses bisnis', type: 'PRO' },
  { id: 'bd-con-1', label: 'Kekhawatiran keamanan data pribadi (privasi)', type: 'CON' },
  { id: 'bd-con-2', label: 'Kebutuhan tenaga ahli & infrastruktur yang mumpuni', type: 'CON' },
];

export function EthicsStage4BigData5V({
  onCorrect,
  onMistake,
  onCompleteStage,
}: EthicsStage4BigData5VProps) {
  const [subStep, setSubStep] = useState<'FIVE_V' | 'PROCON'>('FIVE_V');
  const [caseIdx, setCaseIdx] = useState(0);
  const [vFeedback, setVFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [selectedPros, setSelectedPros] = useState<string[]>([]);
  const [proConFeedback, setProConFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCase = ETHICS_5V_CASES[caseIdx];

  function handleSelectV(v: (typeof V_OPTIONS)[number]) {
    if (!activeCase || vFeedback?.isCorrect) return;
    if (v === activeCase.correctV) {
      setVFeedback({ isCorrect: true, message: activeCase.explanation });
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setVFeedback({
        isCorrect: false,
        message:
          'Belum tepat. Ingat: Volume (ukuran), Velocity (kecepatan), Variety (keragaman), Veracity (keabsahan/akurasi), Value (manfaat).',
      });
    }
  }

  function next5V() {
    setVFeedback(null);
    if (caseIdx + 1 < ETHICS_5V_CASES.length) {
      setCaseIdx((i) => i + 1);
    } else {
      setSubStep('PROCON');
    }
  }

  function togglePro(id: string) {
    if (proConFeedback?.isCorrect) return;
    setProConFeedback(null);
    setSelectedPros((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function verifyProCon() {
    const validPros = PRO_CON_POOL.filter((item) => item.type === 'PRO').map((item) => item.id);
    const ok =
      validPros.every((id) => selectedPros.includes(id)) &&
      selectedPros.every((id) => validPros.includes(id));

    if (ok) {
      setProConFeedback({
        isCorrect: true,
        message:
          'Tepat! Kelebihan Big Data meliputi analisis tren pasar, deteksi kegagalan real time, deteksi anomali bisnis, serta hemat waktu/biaya—sementara kekurangannya adalah isu privasi data pribadi dan kebutuhan tenaga ahli serta infrastruktur memadai.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setProConFeedback({
        isCorrect: false,
        message:
          'Pilih tepat 2 pernyataan yang merupakan Kelebihan Big Data (jangan pilih poin risiko privasi atau biaya tenaga ahli/infrastruktur).',
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 4 · Pusat Kendali 5V Big Data</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'FIVE_V'
              ? 'Bagian 1: Identifikasi Karakteristik 5V Big Data'
              : 'Bagian 2: Pisahkan Kelebihan vs Kekurangan Big Data'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'FIVE_V' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'FIVE_V' && activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Database className="h-4 w-4" />
              Sinyal 5V #{caseIdx + 1} dari {ETHICS_5V_CASES.length}
            </span>
            <span>Melampaui Basis Data Konvensional</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">{activeCase.clue}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-5">
            {V_OPTIONS.map((v) => (
              <button
                key={v}
                type="button"
                disabled={Boolean(vFeedback?.isCorrect)}
                onClick={() => handleSelectV(v)}
                className="rounded-xl border border-slate-200 bg-white p-4 text-center font-mono text-sm font-bold text-slate-900 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {v}
              </button>
            ))}
          </div>

          {vFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                vFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {vFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{vFeedback.message}</p>
                  {vFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={next5V}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {caseIdx + 1 < ETHICS_5V_CASES.length
                        ? 'Sinyal 5V Berikutnya'
                        : 'Lanjut ke Evaluasi Kelebihan Big Data'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'PROCON' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-slate-900">
            Pilih 2 pernyataan yang termasuk <span className="text-blue-700">Kelebihan Big Data</span> (sisanya merupakan kekurangan/tantangan):
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {PRO_CON_POOL.map((item) => {
              const active = selectedPros.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={Boolean(proConFeedback?.isCorrect)}
                  onClick={() => togglePro(item.id)}
                  className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {!proConFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyProCon}
              className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Verifikasi Kelebihan Big Data
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onCompleteStage(mistakes, stageScore)}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Selesaikan Pos 4
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {proConFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                proConFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {proConFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{proConFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
