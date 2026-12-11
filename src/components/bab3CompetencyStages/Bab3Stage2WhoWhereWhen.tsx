import { ArrowRight, CheckCircle2, Users, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB3_STAGE2_CHALLENGES,
  Bab3ProcessMeters,
  Canvas5W1HKey,
  MINIMARKET_5W1H_SLOTS,
  Minimarket5W1HState,
} from '../../data/bab3CompetencyCurriculum';
import { Bab3Meter } from './Bab3Meter';
import { Minimarket5W1HCanvas } from './Minimarket5W1HCanvas';

interface Bab3Stage2WhoWhereWhenProps {
  meters: Bab3ProcessMeters;
  canvas: Minimarket5W1HState;
  onUpdateCanvas: (key: Canvas5W1HKey, value: string) => void;
  onUpdateMeters: (delta: Bab3ProcessMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type StakeholderTab = 'LANGSUNG' | 'TIDAK_LANGSUNG' | 'WHERE_WHEN';

export function Bab3Stage2WhoWhereWhen({
  meters,
  canvas,
  onUpdateCanvas,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab3Stage2WhoWhereWhenProps) {
  const [tab, setTab] = useState<StakeholderTab>('LANGSUNG');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB3_STAGE2_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleCanvasSelect = (key: Canvas5W1HKey, value: string, isRecommended: boolean) => {
    if (isRecommended) {
      onUpdateCanvas(key, value);
    }
  };

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);

    if (opt.isCorrect) {
      if (current.canvasSlot) {
        const slotMeta = MINIMARKET_5W1H_SLOTS.find((s) => s.key === current.canvasSlot);
        if (slotMeta) {
          onUpdateCanvas(current.canvasSlot, slotMeta.recommendedText);
        }
      }
      onCorrect(65);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < BAB3_STAGE2_CHALLENGES.length - 1) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Users className="h-4 w-4 text-blue-600" />
            Pos 2 · Ruang Pemangku Kepentingan, Where &amp; When
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB3_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Pemetaan Pemangku Kepentingan (Who), Lokasi (Where) &amp; Jadwal Rilis (When)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Tuntaskan seluruh 6 pilar Kanvas 5W1H Minimarket dengan memetakan pihak langsung maupun tidak langsung, perangkat implementasi, serta lini masa rilis.
        </p>
      </div>

      <Bab3Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Users className="h-4 w-4 text-blue-600" />
            Peta Peran &amp; Lingkungan Implementasi Minimarket
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'LANGSUNG', label: 'Pihak Langsung' },
                { id: 'TIDAK_LANGSUNG', label: 'Tidak Langsung' },
                { id: 'WHERE_WHEN', label: 'Where & When' },
              ] as { id: StakeholderTab; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === item.id
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'LANGSUNG' && (
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3">
              <p className="font-bold text-blue-900">Kasir Minimarket</p>
              <p className="mt-1 text-slate-700">
                Tugas: pindai barcode, terima pembayaran, cetak struk. Kebutuhan: antarmuka cepat &amp; minim salah hitung.
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3">
              <p className="font-bold text-blue-900">Admin / Gudang</p>
              <p className="mt-1 text-slate-700">
                Tugas: catat stok masuk, retur, &amp; harga barang. Kebutuhan: peringatan stok menipis real-time.
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3">
              <p className="font-bold text-blue-900">Pemilik / Pengelola</p>
              <p className="mt-1 text-slate-700">
                Tugas: evaluasi omzet &amp; laba rugi. Kebutuhan: laporan harian/bulanan akurat tanpa hitung ulang manual.
              </p>
            </div>
          </div>
        )}

        {tab === 'TIDAK_LANGSUNG' && (
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3">
              <p className="font-bold text-amber-900">Pelanggan Minimarket</p>
              <p className="mt-1 text-amber-950">
                Tidak mengoperasikan layar POS, namun membutuhkan antrean singkat, harga tepat, dan struk belanja transparan.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-900">Tim Pengembang &amp; Teknisi</p>
              <p className="mt-1 text-slate-700">
                Bertanggung jawab membangun, menguji Whitebox/Blackbox, melatih kasir, dan memelihara sistem pascarilis.
              </p>
            </div>
          </div>
        )}

        {tab === 'WHERE_WHEN' && (
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3">
              <p className="font-bold text-blue-900">WHERE · Meja Kasir &amp; Toko</p>
              <p className="mt-1 text-slate-700">
                Komputer kasir/POS, barcode scanner USB, printer struk termal 58/80mm, dan jaringan lokal minimarket.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3">
              <p className="font-bold text-amber-900">WHEN · Estimasi Rilis Realistis</p>
              <p className="mt-1 text-amber-950">
                Tahap berurutan: Analisis &amp; Desain (Mg 1–2) → Coding (Mg 3–5) → Pengujian Mutu (Mg 6–7) → Pelatihan &amp; Serah Terima (Mg 8).
              </p>
            </div>
          </div>
        )}
      </div>

      <Minimarket5W1HCanvas
        canvas={canvas}
        editableKeys={['who', 'where', 'when']}
        onSelectSlotValue={handleCanvasSelect}
      />

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-blue-700">{current.topicTag}</p>
        <p className="text-sm leading-relaxed text-slate-700">{current.scenario}</p>
        <p className="text-base font-semibold text-slate-900">{current.question}</p>

        <div className="space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isChosen = selectedOptIdx === optIdx;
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
                onClick={() => handleSelect(optIdx)}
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
              {chosenOption.isCorrect
                ? 'Pemetaan 5W1H Lengkap (+65 XP)'
                : 'Pemetaan Belum Akurat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB3_STAGE2_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Pos 3'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
