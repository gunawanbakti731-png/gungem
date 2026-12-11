import { ArrowRight, CheckCircle2, Type, XCircle } from 'lucide-react';
import { useState } from 'react';
import { TYPOGRAPHY_CHALLENGES, UiUsabilityMeters } from '../../data/uiStudioCurriculum';
import { UiUsabilityMeter } from './UiUsabilityMeter';

interface UiStage4TypographyLabProps {
  meters: UiUsabilityMeters;
  onUpdateMeters: (delta: UiUsabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function UiStage4TypographyLab({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: UiStage4TypographyLabProps) {
  const [fontRole, setFontRole] = useState<'TEXT' | 'DISPLAY'>('TEXT');
  const [fontSizePx, setFontSizePx] = useState<12 | 15 | 18>(15);
  const [kerningMode, setKerningMode] = useState<'TIGHT' | 'NORMAL' | 'WIDE'>('NORMAL');
  const [alignMode, setAlignMode] = useState<'LEFT' | 'CENTER'>('LEFT');
  const [captchaTest, setCaptchaTest] = useState<boolean>(false);

  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = TYPOGRAPHY_CHALLENGES[caseIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const isReadabilityOptimal =
    fontRole === 'TEXT' && fontSizePx >= 15 && kerningMode === 'NORMAL' && alignMode === 'LEFT';

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(75);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (caseIdx < TYPOGRAPHY_CHALLENGES.length - 1) {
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
            Pos 4 · Tipografi: Text Type, Display Type, Readability &amp; Legibility
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Kasus {caseIdx + 1}/{TYPOGRAPHY_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Setel Keterbacaan Naskah &amp; Uji Legibility CAPTCHA
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Uji pengaruh ukuran huruf, kerning, spasi, dan perataan terhadap Readability pada Live Preview, serta bandingkan karakter normal melawan CAPTCHA.
        </p>
      </div>

      <UiUsabilityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <Type className="h-4 w-4" />
            <span>Live Preview Tipografi &amp; Uji CAPTCHA</span>
          </div>
          <span
            className={`text-xs font-semibold ${
              isReadabilityOptimal ? 'text-emerald-700' : 'text-amber-800'
            }`}
          >
            {isReadabilityOptimal
              ? 'Readability Naskah Optimal (Text Type 15–18px · Kerning Normal · Rata Kiri)'
              : 'Tip: Untuk paragraf panjang, gunakan Text Type ≥15px, kerning normal, & rata kiri'}
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-2">
            <div>
              <p className="mb-1 text-xs font-semibold text-slate-700">1. Kategori Huruf</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setFontRole('TEXT')}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    fontRole === 'TEXT'
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Text Type (Bodi)
                </button>
                <button
                  type="button"
                  onClick={() => setFontRole('DISPLAY')}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    fontRole === 'DISPLAY'
                      ? 'bg-amber-500 text-slate-950'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  Display Type (Judul)
                </button>
              </div>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold text-slate-700">2. Ukuran &amp; Kerning</p>
              <div className="flex flex-wrap gap-1.5">
                {([12, 15, 18] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontSizePx(sz)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                      fontSizePx === sz
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {sz}px
                  </button>
                ))}
                {(['TIGHT', 'NORMAL', 'WIDE'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKerningMode(k)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      kerningMode === k
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {k === 'TIGHT' ? 'Rapat' : k === 'NORMAL' ? 'Normal' : 'Lebar'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold text-slate-700">
                3. Perataan &amp; Simulasi Legibility
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setAlignMode((a) => (a === 'LEFT' ? 'CENTER' : 'LEFT'))}
                  className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Perataan: {alignMode === 'LEFT' ? 'Rata Kiri' : 'Rata Tengah'}
                </button>
                <button
                  type="button"
                  onClick={() => setCaptchaTest((c) => !c)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    captchaTest
                      ? 'bg-amber-500 text-slate-950'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {captchaTest ? 'Mode: CAPTCHA' : 'Mode: Teks Normal'}
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 lg:col-span-3">
            {captchaTest ? (
              <div className="space-y-3 rounded-lg border border-slate-300 bg-white p-4">
                <p className="text-xs font-semibold text-blue-700">
                  Simulasi Keamanan Legibility: CAPTCHA
                </p>
                <div className="relative flex h-20 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-100 select-none">
                  <div className="h-0.5 w-full rotate-3 bg-slate-400/70 absolute" />
                  <div className="h-0.5 w-full -rotate-3 bg-blue-500/40 absolute" />
                  <span className="font-mono text-2xl font-bold tracking-[0.35em] text-slate-800 italic -skew-x-12">
                    7K9pQ2
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  Legibility huruf sengaja ditantang (miring &amp; bergaris gangguan) agar bot otomatis tidak bisa membacanya, sementara mata manusia tetap mampu mengenali bentuk karakter.
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="mb-2 text-xs font-semibold text-slate-500">
                  Spesimen Paragraf ({fontRole === 'TEXT' ? 'Text Type' : 'Display Type'})
                </p>
                <p
                  className={`text-slate-800 ${
                    fontRole === 'DISPLAY'
                      ? 'font-serif font-bold italic'
                      : 'font-sans font-normal'
                  } ${
                    kerningMode === 'TIGHT'
                      ? '-tracking-wider'
                      : kerningMode === 'WIDE'
                        ? 'tracking-widest'
                        : 'tracking-normal'
                  } ${alignMode === 'CENTER' ? 'text-center' : 'text-left'}`}
                  style={{
                    fontSize: `${fontSizePx}px`,
                    lineHeight: fontSizePx === 12 ? 1.35 : 1.65,
                  }}
                >
                  Tipografi yang baik membedakan huruf judul (Display Type) dan huruf naskah (Text Type) agar pesan dapat dipahami cepat dengan Readability tinggi tanpa membuat mata pembaca cepat lelah.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-semibold text-blue-700">{current.topicTag}</p>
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
                {caseIdx < TYPOGRAPHY_CHALLENGES.length - 1
                  ? 'Kasus Tipografi Berikutnya'
                  : 'Selesaikan Pos 4'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
