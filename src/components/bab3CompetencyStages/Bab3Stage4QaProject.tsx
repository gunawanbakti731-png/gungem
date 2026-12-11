import { ArrowRight, CheckCircle2, ClipboardCheck, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB3_STAGE4_CHALLENGES,
  Bab3ProcessMeters,
} from '../../data/bab3CompetencyCurriculum';
import { Bab3Meter } from './Bab3Meter';

interface Bab3Stage4QaProjectProps {
  meters: Bab3ProcessMeters;
  onUpdateMeters: (delta: Bab3ProcessMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type LabTab = 'WHITEBOX' | 'BLACKBOX' | 'PROJECT_MGMT';

export function Bab3Stage4QaProject({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab3Stage4QaProjectProps) {
  const [labTab, setLabTab] = useState<LabTab>('WHITEBOX');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB3_STAGE4_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(65);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < BAB3_STAGE4_CHALLENGES.length - 1) {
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
            <ClipboardCheck className="h-4 w-4 text-blue-600" />
            Pos 4 · Laboratorium Pengujian &amp; Manajemen Proyek
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB3_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Budaya Mutu (Whitebox vs Blackbox) &amp; Manajemen Proyek PLG Terencana
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Bandingkan teknik pengujian Whitebox dan Blackbox beserta kelebihannya, lalu terapkan prinsip pengelolaan proyek terencana yang seimbang.
        </p>
      </div>

      <Bab3Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <ClipboardCheck className="h-4 w-4 text-blue-600" />
            Referensi Lab Pengujian &amp; Tata Kelola Proyek
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'WHITEBOX', label: 'Whitebox Testing' },
                { id: 'BLACKBOX', label: 'Blackbox Testing' },
                { id: 'PROJECT_MGMT', label: 'Manajemen Proyek' },
              ] as { id: LabTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setLabTab(t.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  labTab === t.id
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {labTab === 'WHITEBOX' && (
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4 text-xs space-y-1.5 text-slate-700">
            <p className="font-bold text-blue-900">Whitebox Testing (Kotak Putih / Struktur Kode)</p>
            <p>
              Memeriksa jalur independen, kondisi percabangan true/false, batas perulangan (loop boundary), dan struktur data internal di dalam source code.
            </p>
            <p className="font-medium text-blue-800">
              Kelebihan: menemukan celah logika tersembunyi, kode mati, atau kesalahan rumus sedini mungkin.
            </p>
          </div>
        )}

        {labTab === 'BLACKBOX' && (
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4 text-xs space-y-1.5 text-slate-700">
            <p className="font-bold text-blue-900">Blackbox Testing (Kotak Hitam / Fungsional)</p>
            <p>
              Menguji aplikasi dari luar menggunakan input valid maupun invalid untuk mendeteksi fungsi hilang/salah, kesalahan antarmuka, akses basis data, kinerja, dan inisialisasi/terminasi.
            </p>
            <p className="font-medium text-blue-800">
              Kelebihan: memastikan fitur bekerja tepat sesuai kebutuhan pengguna tanpa bergantung pada cara kode ditulis.
            </p>
          </div>
        )}

        {labTab === 'PROJECT_MGMT' && (
          <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-4 text-xs space-y-1.5 text-amber-950">
            <p className="font-bold text-amber-900">Pengelolaan Proyek PLG Terencana (Bukan Asal-Asalan)</p>
            <p>
              Menyeimbangkan <strong>Ruang Lingkup (Scope)</strong>, <strong>Waktu (Time)</strong>, dan <strong>Biaya (Cost)</strong> bersama komunikasi pemangku kepentingan, mitigasi risiko, standar kualitas, serta pemantauan dan pengendalian sepanjang siklus proyek.
            </p>
          </div>
        )}
      </div>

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
              {chosenOption.isCorrect ? 'Evaluasi Mutu & Proyek Tepat (+65 XP)' : 'Evaluasi Kurang Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB3_STAGE4_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Menuju Sidang Akhir (Pos 5)'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
