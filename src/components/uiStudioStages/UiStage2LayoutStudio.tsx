import { ArrowRight, CheckCircle2, LayoutGrid, Monitor, Smartphone, XCircle } from 'lucide-react';
import { useState } from 'react';
import { LAYOUT_MORENO_CHALLENGES, UiUsabilityMeters } from '../../data/uiStudioCurriculum';
import { UiUsabilityMeter } from './UiUsabilityMeter';

interface UiStage2LayoutStudioProps {
  meters: UiUsabilityMeters;
  onUpdateMeters: (delta: UiUsabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function UiStage2LayoutStudio({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: UiStage2LayoutStudioProps) {
  const [viewportMode, setViewportMode] = useState<'DESKTOP' | 'MOBILE'>('DESKTOP');
  const [layoutMode, setLayoutMode] = useState<'GRID' | 'ASYMMETRIC' | 'SUPERPOSITION'>('GRID');
  const [spacingMode, setSpacingMode] = useState<'WIDE' | 'CRAMPED'>('WIDE');
  const [scrimSafe, setScrimSafe] = useState<boolean>(true);

  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = LAYOUT_MORENO_CHALLENGES[caseIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const isLayoutHealthy =
    spacingMode === 'WIDE' && (layoutMode !== 'SUPERPOSITION' || scrimSafe);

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
    if (caseIdx < LAYOUT_MORENO_CHALLENGES.length - 1) {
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
            Pos 2 · Ruang Tata Letak (Moreno, 2020) &amp; Live Preview
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Kasus {caseIdx + 1}/{LAYOUT_MORENO_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Uji Tata Letak Adaptif, Hierarki &amp; Ruang Negatif
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji langsung susunan komponen pada Live Preview Desktop vs Mobile, lalu selesaikan analisis 7 kaidah tata letak menurut Moreno (2020).
        </p>
      </div>

      <UiUsabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <LayoutGrid className="h-4 w-4" />
            <span>Live Preview Tata Letak Lintas Perangkat</span>
          </div>
          <span
            className={`text-xs font-semibold ${
              isLayoutHealthy ? 'text-emerald-700' : 'text-red-700'
            }`}
          >
            {isLayoutHealthy
              ? 'Status Pratinjau: Hierarki & Ruang Negatif Aman'
              : spacingMode === 'CRAMPED'
                ? 'Peringatan: Ruang negatif terlalu sempit, tombol rentan salah sentuh'
                : 'Peringatan: Superposisi tanpa scrim kontras menyulitkan pembaca'}
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-2">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700">1. Layar Uji (Adaptif)</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewportMode('DESKTOP')}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    viewportMode === 'DESKTOP'
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('MOBILE')}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    viewportMode === 'MOBILE'
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Mobile
                </button>
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700">2. Pola Susunan</p>
              <div className="flex flex-wrap gap-1.5">
                {(['GRID', 'ASYMMETRIC', 'SUPERPOSITION'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setLayoutMode(mode)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      layoutMode === mode
                        ? 'bg-amber-500 text-slate-950'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {mode === 'GRID'
                      ? 'Grid Matematis'
                      : mode === 'ASYMMETRIC'
                        ? 'Asimetris'
                        : 'Superposisi'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700">
                3. Ruang Negatif &amp; Kontras Lapisan
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSpacingMode((s) => (s === 'WIDE' ? 'CRAMPED' : 'WIDE'))}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    spacingMode === 'WIDE'
                      ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border border-red-300 bg-red-50 text-red-900'
                  }`}
                >
                  Spasi: {spacingMode === 'WIDE' ? 'Lega (Aman)' : 'Sempit (Sesak)'}
                </button>
                {layoutMode === 'SUPERPOSITION' && (
                  <button
                    type="button"
                    onClick={() => setScrimSafe((prev) => !prev)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      scrimSafe
                        ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border border-red-300 bg-red-50 text-red-900'
                    }`}
                  >
                    Scrim: {scrimSafe ? 'Aktif (Kontras Jelas)' : 'Nonaktif'}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-3">
            <div
              className={`mx-auto rounded-lg border border-slate-300 bg-white transition-all ${
                viewportMode === 'MOBILE' ? 'max-w-[270px]' : 'w-full'
              } ${spacingMode === 'WIDE' ? 'p-4' : 'p-1.5'}`}
            >
              {layoutMode === 'SUPERPOSITION' ? (
                <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-blue-700 via-amber-400 to-slate-200 p-4">
                  <div
                    className={`rounded-md p-3 ${
                      scrimSafe ? 'bg-slate-900/85 text-white' : 'bg-transparent text-amber-100'
                    }`}
                  >
                    <p className="text-xs font-bold">Judul Utama Superposisi</p>
                    <p className="mt-1 text-xs">
                      Lapisan overlay gelap memastikan teks tetap mudah dibaca tanpa stres mata.
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  className={`grid ${spacingMode === 'WIDE' ? 'gap-3' : 'gap-0.5'} ${
                    viewportMode === 'MOBILE'
                      ? 'grid-cols-1'
                      : layoutMode === 'ASYMMETRIC'
                        ? 'grid-cols-3'
                        : 'grid-cols-2'
                  }`}
                >
                  <div
                    className={`rounded border border-blue-200 bg-blue-50 p-3 ${
                      viewportMode === 'DESKTOP' && layoutMode === 'ASYMMETRIC'
                        ? 'col-span-2'
                        : ''
                    }`}
                  >
                    <p className="text-xs font-bold text-blue-900">1. Fokus Utama (Prioritas)</p>
                    <p className="mt-1 text-xs text-slate-700">
                      Ukuran paling menonjol agar perjalanan visual dimulai dari sini.
                    </p>
                  </div>
                  <div className="rounded border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-slate-800">2. Panel Pendukung</p>
                    <p className="mt-1 text-xs text-slate-600">
                      Hierarki sekunder mengikuti arah pandang pengguna.
                    </p>
                  </div>
                </div>
              )}

              <div
                className={`mt-3 flex flex-wrap ${
                  spacingMode === 'WIDE' ? 'gap-2.5' : 'gap-0'
                }`}
              >
                <span className="rounded bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white">
                  Simpan Desain
                </span>
                <span className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700">
                  Batal
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-semibold text-blue-700">
          Audit Kaidah Moreno: {current.morenoAspect}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-800">{current.caseBrief}</p>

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
                {caseIdx < LAYOUT_MORENO_CHALLENGES.length - 1
                  ? 'Audit Tata Letak Berikutnya'
                  : 'Selesaikan Pos 2'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
