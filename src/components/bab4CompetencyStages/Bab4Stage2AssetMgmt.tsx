import { Archive, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB4_STAGE2_CHALLENGES,
  Bab4MasteryMeters,
} from '../../data/bab4CompetencyCurriculum';
import { Bab4Meter } from './Bab4Meter';

interface Bab4Stage2AssetMgmtProps {
  meters: Bab4MasteryMeters;
  onUpdateMeters: (delta: Bab4MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type AssetView = 'ALASAN' | 'PLATFORM' | 'MANUAL';

export function Bab4Stage2AssetMgmt({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab4Stage2AssetMgmtProps) {
  const [view, setView] = useState<AssetView>('ALASAN');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB4_STAGE2_CHALLENGES[idx];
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
    if (idx < BAB4_STAGE2_CHALLENGES.length - 1) {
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
            <Archive className="h-4 w-4 text-blue-600" />
            Pos 2 · Gudang Manajemen Aset Gim
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB4_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          3 Alasan Manajemen Aset &amp; Pemilahan Platform vs Alat Pembuat Manual
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Sortir perangkat lunak manajemen aset gim (Unity Asset Store, UE4 Marketplace, RPG Maker MV, ioMoVo, echo3D, GameMaker Studio) dari alat kreasi manual (Photoshop, Maya, 3DS Max Design, Audacity).
        </p>
      </div>

      <Bab4Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Archive className="h-4 w-4 text-blue-600" />
            Rak Kurasi Aset Gim Studio
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'ALASAN', label: '3 Alasan Utama' },
                { id: 'PLATFORM', label: 'Platform Manajemen (6)' },
                { id: 'MANUAL', label: 'Alat Manual (4)' },
              ] as { id: AssetView; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  view === item.id
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {view === 'ALASAN' && (
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">1. Kecepatan</p>
              <p className="mt-1 text-slate-700">
                Mempercepat pembuatan aset baru maupun pembaruan aset yang sudah ada di proyek gim.
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">2. Kenyamanan</p>
              <p className="mt-1 text-slate-700">
                Memudahkan anggota tim mengakses pustaka aset dan fitur pengelolaan kapan saja.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3.5">
              <p className="font-bold text-amber-900">3. Pengorganisasian</p>
              <p className="mt-1 text-amber-950">
                Melacak lokasi penyimpanan, versi revisi, serta riwayat penggunaan aset tanpa tumpang tindih.
              </p>
            </div>
          </div>
        )}

        {view === 'PLATFORM' && (
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            {[
              'Unity Asset Store',
              'Unreal Engine 4’s Marketplace',
              'RPG Maker MV’s File System',
              'ioMoVo',
              'echo3D',
              'GameMaker Studio',
            ].map((name) => (
              <div
                key={name}
                className="rounded-lg border border-blue-200 bg-blue-50/40 p-3 font-semibold text-blue-950"
              >
                {name}
              </div>
            ))}
          </div>
        )}

        {view === 'MANUAL' && (
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3">
              <p className="font-bold text-amber-900">Adobe Photoshop</p>
              <p className="mt-1 text-amber-950">Alat pembuat aset grafis 2D &amp; tekstur secara manual.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3">
              <p className="font-bold text-amber-900">Maya &amp; 3DS Max Design</p>
              <p className="mt-1 text-amber-950">Alat pemodelan 3D, rigging, dan animasi secara manual.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3 sm:col-span-2">
              <p className="font-bold text-amber-900">Audacity</p>
              <p className="mt-1 text-amber-950">Alat perekam dan pengolah efek suara/audio gim secara manual.</p>
            </div>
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
              {chosenOption.isCorrect
                ? 'Kurasi Aset Gim Akurat (+65 XP)'
                : 'Pemilahan Aset Belum Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB4_STAGE2_CHALLENGES.length - 1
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
