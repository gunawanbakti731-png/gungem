import { ArrowRight, CheckCircle2, LayoutTemplate, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB4_STAGE3_CHALLENGES,
  Bab4MasteryMeters,
} from '../../data/bab4CompetencyCurriculum';
import { Bab4Meter } from './Bab4Meter';

interface Bab4Stage3UiColorLegibilityProps {
  meters: Bab4MasteryMeters;
  onUpdateMeters: (delta: Bab4MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type UiLabTab = 'JENIS_UI' | 'ADDITIVE_RGB' | 'LEGIBILITY';

export function Bab4Stage3UiColorLegibility({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab4Stage3UiColorLegibilityProps) {
  const [tab, setTab] = useState<UiLabTab>('JENIS_UI');
  const [highContrast, setHighContrast] = useState(true);
  const [simpleFont, setSimpleFont] = useState(true);
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB4_STAGE3_CHALLENGES[idx];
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
    if (idx < BAB4_STAGE3_CHALLENGES.length - 1) {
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
            <LayoutTemplate className="h-4 w-4 text-blue-600" />
            Pos 3 · Studio Antarmuka, Warna Additive &amp; Legibility
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB4_STAGE3_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Jenis UI vs Direct Manipulation, Warna Additive RGB &amp; Kejelasan Huruf
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji klasifikasi jenis antarmuka pengguna, sistem warna pancaran cahaya layar (Additive), dan faktor-faktor kejelasan huruf (legibility).
        </p>
      </div>

      <Bab4Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <LayoutTemplate className="h-4 w-4 text-blue-600" />
            Meja Inspeksi UI &amp; Tipografi
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'JENIS_UI', label: 'Jenis UI vs Prinsip' },
                { id: 'ADDITIVE_RGB', label: 'Warna Additive' },
                { id: 'LEGIBILITY', label: 'Simulator Legibility' },
              ] as { id: UiLabTab; label: string }[]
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

        {tab === 'JENIS_UI' && (
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">Jenis-Jenis Antarmuka Pengguna</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                Touch User Interface, Natural Language UI, Menu-Driven UI, Command Line Interface (CLI), Graphical UI (GUI), Form-Based UI, dan Voice UI (VUI).
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3.5">
              <p className="font-bold text-amber-900">Bukan Jenis UI: Direct Manipulation</p>
              <p className="mt-1 leading-relaxed text-amber-950">
                Direct Manipulation adalah salah satu prinsip desain UI menurut Deborah J. Mayhew (pengguna memanipulasi objek visual langsung), bukan kategori jenis antarmuka.
              </p>
            </div>
          </div>
        )}

        {tab === 'ADDITIVE_RGB' && (
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">Layar Digital = Sistem Warna Additive</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                Monitor, layar ponsel, web, dan gim memancarkan cahaya sehingga memakai model <strong>Additive (RGB: Red, Green, Blue)</strong>.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="font-bold text-slate-900">Media Cetak = Subtractive (CMYK)</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                Kertas/poster menyerap dan memantulkan tinta cetak sehingga memakai sistem <strong>Subtractive (CMYK)</strong>.
              </p>
            </div>
          </div>
        )}

        {tab === 'LEGIBILITY' && (
          <div className="space-y-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSimpleFont((v) => !v)}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 font-semibold transition-colors ${
                  simpleFont
                    ? 'border-blue-300 bg-blue-50 text-blue-800'
                    : 'border-amber-300 bg-amber-50 text-amber-900'
                }`}
              >
                Desain Huruf: {simpleFont ? 'Sederhana (Sans-Serif)' : 'Rumit / Dekoratif'}
              </button>
              <button
                type="button"
                onClick={() => setHighContrast((v) => !v)}
                className={`whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 font-semibold transition-colors ${
                  highContrast
                    ? 'border-blue-300 bg-blue-50 text-blue-800'
                    : 'border-amber-300 bg-amber-50 text-amber-900'
                }`}
              >
                Penggunaan Warna: {highContrast ? 'Kontras Tinggi' : 'Kontras Rendah'}
              </button>
            </div>
            <div
              className={`rounded-lg border p-4 transition-colors ${
                highContrast
                  ? 'border-slate-300 bg-white text-slate-900'
                  : 'border-amber-200 bg-amber-100 text-amber-300'
              }`}
            >
              <p
                className={`text-base ${
                  simpleFont ? 'font-sans font-semibold tracking-normal' : 'font-serif italic tracking-widest'
                }`}
              >
                Contoh Teks Antarmuka: ID Pengguna Il10O · Tekan Tombol Simpan
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Legibility dipengaruhi oleh kerumitan desain huruf, penggunaan warna/kontras, dan frekuensi kemunculan huruf sehari-hari.
              </p>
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
                ? 'Evaluasi UI & Tipografi Tepat (+65 XP)'
                : 'Evaluasi UI Belum Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB4_STAGE3_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Pos 4'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
