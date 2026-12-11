import { AlertCircle, ArrowRight, CheckCircle2, Clock, Gamepad2, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { ETHICS_GAME_IMPACTS } from '../../data/ethicsCurriculum';

interface EthicsStage1GameBalanceProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function EthicsStage1GameBalance({
  onCorrect,
  onMistake,
  onCompleteStage,
}: EthicsStage1GameBalanceProps) {
  const [dailyHours, setDailyHours] = useState(6);
  const [hasAgreement, setHasAgreement] = useState(false);
  const [hasAlternativeHobby, setHasAlternativeHobby] = useState(false);
  const [balanceVerified, setBalanceVerified] = useState(false);
  const [balanceFeedback, setBalanceFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [itemIdx, setItemIdx] = useState(0);
  const [itemFeedback, setItemFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function verifySchedule() {
    if (balanceVerified) return;
    if (dailyHours <= 2 && hasAgreement && hasAlternativeHobby) {
      setBalanceVerified(true);
      setBalanceFeedback({
        isCorrect: true,
        message:
          'Jadwal seimbang! Membatasi waktu main <= 2 jam/hari, menyepakati aturan beserta konsekuensi, dan menyediakan aktivitas kreatif alternatif menjaga manfaat positif gim.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setBalanceFeedback({
        isCorrect: false,
        message:
          'Jadwal belum sehat. Turunkan batas bermain harian maksimal 2 jam, aktifkan kesepakatan aturan & konsekuensi, serta siapkan kegiatan kreatif alternatif.',
      });
    }
  }

  const activeItem = ETHICS_GAME_IMPACTS[itemIdx];

  function handleClassify(cat: 'POSITIF' | 'NEGATIF' | 'PENCEGAHAN') {
    if (!activeItem || itemFeedback?.isCorrect) return;
    if (cat === activeItem.category) {
      setItemFeedback({ isCorrect: true, message: activeItem.explanation });
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setItemFeedback({
        isCorrect: false,
        message:
          'Belum tepat. Bedakan dampak positif (otak, sportivitas, problem solving, kreativitas), dampak negatif (mata, fokus, motorik, komunikasi, agresif), dan pencegahan kecanduan.',
      });
    }
  }

  function handleNextItem() {
    setItemFeedback(null);
    if (itemIdx + 1 < ETHICS_GAME_IMPACTS.length) {
      setItemIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 1 · Arena Keseimbangan Gim</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {!balanceVerified
              ? 'Bagian 1: Simulasi Pengaturan Waktu & Aturan Bermain'
              : 'Bagian 2: Pilah Dampak Positif, Negatif, & Pencegahan Kecanduan'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {balanceVerified ? 2 : 1} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {!balanceVerified ? (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Gamepad2 className="h-4 w-4 text-blue-600" />
                <span>Kondisi Karakter: Pemain Bermain {dailyHours} Jam/Hari Tanpa Jeda</span>
              </div>
              <p className="text-xs text-slate-600">
                {dailyHours > 2
                  ? 'Peringatan Risiko: Mata cepat lelah, daya konsentrasi belajar menurun, dan waktu istirahat terganggu.'
                  : 'Kondisi Sehat: Durasi bermain terkontrol sesuai ketentuan dan usia.'}
              </p>
            </div>
            <span className="font-mono text-sm font-bold text-blue-700 tabular-nums">
              {dailyHours} jam
            </span>
          </div>

          <div className="space-y-2">
            <label htmlFor="daily-hours-slider" className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Clock className="h-4 w-4 text-blue-600" />
              Atur Batas Durasi Bermain Harian: {dailyHours} Jam/Hari
            </label>
            <input
              id="daily-hours-slider"
              type="range"
              min={1}
              max={8}
              value={dailyHours}
              onChange={(e) => {
                setBalanceFeedback(null);
                setDailyHours(Number(e.target.value));
              }}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-xs text-slate-500 tabular-nums">
              <span>1 jam (Sehat)</span>
              <span>2 jam (Batas Ideal)</span>
              <span>5–8 jam (Berlebihan)</span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setBalanceFeedback(null);
                setHasAgreement((v) => !v);
              }}
              className={`rounded-xl border p-4 text-left text-sm transition-colors ${
                hasAgreement
                  ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <p className="font-bold">Aturan Bersama &amp; Konsekuensi</p>
              <p className="mt-1 text-xs text-slate-600">
                Menyepakati jadwal wajib belajar &amp; pendampingan beserta konsekuensinya bila dilanggar.
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                setBalanceFeedback(null);
                setHasAlternativeHobby((v) => !v);
              }}
              className={`rounded-xl border p-4 text-left text-sm transition-colors ${
                hasAlternativeHobby
                  ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <p className="font-bold">Kegiatan Kreatif Alternatif</p>
              <p className="mt-1 text-xs text-slate-600">
                Menyiapkan aktivitas menyenangkan non-layar (olahraga, musik, merakit karya kreatif).
              </p>
            </button>
          </div>

          <button
            type="button"
            onClick={verifySchedule}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <ShieldCheck className="h-4 w-4" />
            Terapkan Keseimbangan Bermain
          </button>

          {balanceFeedback && !balanceFeedback.isCorrect && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <span>{balanceFeedback.message}</span>
            </div>
          )}
        </div>
      ) : (
        activeItem && (
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
              <span className="font-semibold text-blue-700">
                Pernyataan {itemIdx + 1} dari {ETHICS_GAME_IMPACTS.length}
              </span>
              <span>Klasifikasi Dampak Gim</span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-base font-medium leading-relaxed text-slate-900">
                {activeItem.statement}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { key: 'POSITIF' as const, label: 'Dampak Positif (Sesuai Usia)' },
                { key: 'NEGATIF' as const, label: 'Dampak Negatif (Berlebihan)' },
                { key: 'PENCEGAHAN' as const, label: 'Pencegahan Kecanduan' },
              ].map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  disabled={Boolean(itemFeedback?.isCorrect)}
                  onClick={() => handleClassify(btn.key)}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {itemFeedback && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  itemFeedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {itemFeedback.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  )}
                  <div className="flex-1 space-y-3">
                    <p>{itemFeedback.message}</p>
                    {itemFeedback.isCorrect && (
                      <button
                        type="button"
                        onClick={handleNextItem}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                      >
                        {itemIdx + 1 < ETHICS_GAME_IMPACTS.length
                          ? 'Pernyataan Berikutnya'
                          : 'Selesaikan Pos 1'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}
