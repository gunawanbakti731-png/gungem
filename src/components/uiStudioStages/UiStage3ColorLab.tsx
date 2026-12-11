import { ArrowRight, CheckCircle2, Palette, XCircle } from 'lucide-react';
import { useState } from 'react';
import { COLOR_SYSTEM_CHALLENGES, UiUsabilityMeters } from '../../data/uiStudioCurriculum';
import { UiUsabilityMeter } from './UiUsabilityMeter';

interface UiStage3ColorLabProps {
  meters: UiUsabilityMeters;
  onUpdateMeters: (delta: UiUsabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const CONTRAST_PRESETS = [
  {
    id: 'blue-on-white',
    label: 'Latar Putih + Teks Biru Tua',
    bgHex: '#FFFFFF',
    textHex: '#1E3A8A',
    accentHex: '#F59E0B',
    safe: true,
    ratioText: 'Kontras Tinggi (~8.6:1 · Nyaman Dibaca)',
  },
  {
    id: 'white-on-navy',
    label: 'Latar Biru Gelap + Teks Putih',
    bgHex: '#0F172A',
    textHex: '#FFFFFF',
    accentHex: '#FBBF24',
    safe: true,
    ratioText: 'Kontras Tinggi (~15.4:1 · Sangat Jelas)',
  },
  {
    id: 'pastel-on-white',
    label: 'Latar Putih + Teks Kuning Pastel',
    bgHex: '#FFFFFF',
    textHex: '#FDE047',
    accentHex: '#FEF08A',
    safe: false,
    ratioText: 'Kontras Buruk (~1.3:1 · Gagal WCAG & Melelahkan Mata)',
  },
  {
    id: 'dark-on-amber',
    label: 'Latar Kuning Amber + Teks Gelap',
    bgHex: '#F59E0B',
    textHex: '#0F172A',
    accentHex: '#1D4ED8',
    safe: true,
    ratioText: 'Kontras Aman (~8.8:1 · Aksen Kuning Efektif)',
  },
];

export function UiStage3ColorLab({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: UiStage3ColorLabProps) {
  const [colorSpace, setColorSpace] = useState<'ADDITIVE' | 'SUBTRACTIVE'>('ADDITIVE');
  const [presetId, setPresetId] = useState<string>('blue-on-white');
  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const activePreset =
    CONTRAST_PRESETS.find((p) => p.id === presetId) ?? CONTRAST_PRESETS[0];
  const current = COLOR_SYSTEM_CHALLENGES[caseIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(70);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (caseIdx < COLOR_SYSTEM_CHALLENGES.length - 1) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-blue-700">
            Pos 3 · Laboratorium Warna Additive (RGB) vs Subtractive (CMYK)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Kasus {caseIdx + 1}/{COLOR_SYSTEM_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Kalibrasi Sistem Warna &amp; Kontras Teks-Latar
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Bandingkan cara kerja Additive (cahaya layar: RGB, Lab Color, HLS) melawan Subtractive (tinta cetak: CMYK), lalu uji kontras warna pada Live Preview.
        </p>
      </div>

      <UiUsabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <Palette className="h-4 w-4" />
            <span>Live Preview Warna &amp; Audit Kontras UI</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setColorSpace('ADDITIVE')}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                colorSpace === 'ADDITIVE'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Additive (Layar · RGB/Lab/HLS)
            </button>
            <button
              type="button"
              onClick={() => setColorSpace('SUBTRACTIVE')}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                colorSpace === 'SUBTRACTIVE'
                  ? 'bg-amber-500 text-slate-950'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Subtractive (Cetak · CMYK)
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
            <p className="font-bold text-slate-900">
              {colorSpace === 'ADDITIVE'
                ? 'Mode Additive: Penambahan Cahaya Layar'
                : 'Mode Subtractive: Pengurangan Pantulan Tinta'}
            </p>
            <p className="mt-1 leading-relaxed text-slate-700">
              {colorSpace === 'ADDITIVE'
                ? 'Digunakan untuk gim, web, aplikasi, & video. Model warna utama: RGB (Red, Green, Blue), Lab Color, dan HLS. Cahaya penuh menghasilkan warna putih.'
                : 'Digunakan untuk media cetak (brosur, buku, kemasan). Memakai tinta CMYK (Cyan, Magenta, Yellow, Key/Black) yang menyerap pantulan cahaya kertas.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {CONTRAST_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPresetId(preset.id)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    presetId === preset.id
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-lg border border-slate-300 p-5 transition-colors"
            style={{ backgroundColor: activePreset.bgHex, color: activePreset.textHex }}
          >
            <div>
              <p className="text-xs font-semibold">Pratinjau Komponen Antarmuka</p>
              <h3 className="font-display mt-1 text-lg font-bold">
                Judul Kartu Edukasi Informatika
              </h3>
              <p className="mt-1 text-sm">
                Teks harus mudah dibaca oleh seluruh pengguna tanpa menimbulkan kelelahan mata.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-current/20 pt-3 text-xs font-semibold">
              <span>{activePreset.ratioText}</span>
              <span
                className="rounded px-2.5 py-1 text-slate-950"
                style={{ backgroundColor: activePreset.accentHex }}
              >
                Tombol Aksi
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-semibold text-blue-700">{current.mediumTag}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-800">{current.scenario}</p>

        <div className="mt-4 space-y-2.5">
          {current.options.map((opt, idx) => {
            const selected = selectedOptIdx === idx;
            const showCorrect = selectedOptIdx !== null && opt.isCorrect;
            const showWrong = selected && !opt.isCorrect;
            return (
              <button
                key={opt.label}
                type="button"
                disabled={selectedOptIdx !== null}
                onClick={() => handleSelect(idx)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  showCorrect
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                    : showWrong
                      ? 'border-red-400 bg-red-50 text-red-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`mt-4 rounded-lg border p-4 text-sm ${
              chosenOption.isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            <div className="flex items-start gap-2">
              {chosenOption.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              )}
              <p>{chosenOption.explanation}</p>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {caseIdx < COLOR_SYSTEM_CHALLENGES.length - 1
                  ? 'Kasus Warna Berikutnya'
                  : 'Selesaikan Pos 3'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
