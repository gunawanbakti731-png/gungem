import { AlertCircle, ArrowRight, CheckCircle2, Monitor, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { DEVICE_CHECK_QUESTIONS } from '../../data/ergonomicsCurriculum';

interface ErgoStage3DevicesProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function ErgoStage3Devices({
  onCorrect,
  onMistake,
  onCompleteStage,
}: ErgoStage3DevicesProps) {
  const [subStep, setSubStep] = useState<'CALIBRATE' | 'QUIZ'>('CALIBRATE');

  const [monitorOffsetCm, setMonitorOffsetCm] = useState<number>(15);
  const [monitorFilterClean, setMonitorFilterClean] = useState<'SILAU' | 'BERSIH_FILTER'>('SILAU');
  const [keyboardWrist, setKeyboardWrist] = useState<'MENEKUK' | 'LURUS'>('MENEKUK');
  const [mousePlacement, setMousePlacement] = useState<'JAUH_BERTUMPU' | 'DEKAT_BEBAS'>(
    'JAUH_BERTUMPU'
  );

  const [calFeedback, setCalFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [qIdx, setQIdx] = useState(0);
  const [qFeedback, setQFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const isTopEdgeIdeal = monitorOffsetCm >= 5 && monitorOffsetCm <= 6;
  const isAllDeviceIdeal =
    isTopEdgeIdeal &&
    monitorFilterClean === 'BERSIH_FILTER' &&
    keyboardWrist === 'LURUS' &&
    mousePlacement === 'DEKAT_BEBAS';

  function testDeviceErgonomics() {
    if (calFeedback?.isCorrect) return;
    if (isAllDeviceIdeal) {
      setCalFeedback({
        isCorrect: true,
        message:
          'Kalibrasi Perangkat Tuntas! Tepi atas monitor sejajar 5–6 cm dengan mata, layar bersih berfilter anti-silau, pergelangan lurus di keyboard, dan mouse dekat keyboard tanpa bertumpu tepi meja.',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      const issues: string[] = [];
      if (!isTopEdgeIdeal)
        issues.push('sejajarkan mata dengan tepi atas monitor sekitar 5–6 cm (tidak terlalu rendah)');
      if (monitorFilterClean !== 'BERSIH_FILTER')
        issues.push('pasang filter pengurang radiasi, hilangkan silau, & bersihkan layar');
      if (keyboardWrist !== 'LURUS')
        issues.push('posisikan keyboard searah monitor dengan pergelangan tangan lurus');
      if (mousePlacement !== 'DEKAT_BEBAS')
        issues.push('letakkan mouse dekat keyboard dan jangan menumpukan pergelangan di tepi meja');
      setCalFeedback({
        isCorrect: false,
        message: `Kalibrasi perangkat belum ergonomis: ${issues.join('; ')}.`,
      });
    }
  }

  const activeQ = DEVICE_CHECK_QUESTIONS[qIdx];

  function handleQuizPick(optIdx: number) {
    if (!activeQ || qFeedback?.isCorrect) return;
    const opt = activeQ.options[optIdx];
    if (!opt) return;

    if (opt.isCorrect) {
      setQFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setQFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextQuestion() {
    setQFeedback(null);
    if (qIdx + 1 < DEVICE_CHECK_QUESTIONS.length) {
      setQIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  const monitorTopY = 38 + monitorOffsetCm * 3;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 3 · Kalibrasi Perangkat (Monitor, Keyboard &amp; Mouse)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'CALIBRATE'
              ? 'Simulator Kalibrasi Monitor, Keyboard, & Posisi Mouse'
              : 'Uji Pengetahuan Ergonomi Periferal Komputer'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'CALIBRATE' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'CALIBRATE' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Peripheral Visual Schematic */}
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-blue-700">
                Skema Kalibrasi Monitor &amp; Pergelangan Tangan
              </span>
              <span className="text-xs font-semibold text-slate-600 tabular-nums">
                Tepi Atas: {monitorOffsetCm} cm
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4">
              <svg viewBox="0 0 420 245" className="h-auto w-full" aria-label="Skema kalibrasi monitor keyboard dan mouse">
                {/* Eye line */}
                <circle cx="52" cy="54" r="10" fill="#f59e0b" />
                <line
                  x1="65"
                  y1="54"
                  x2="255"
                  y2="54"
                  stroke="#0284c7"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text x="68" y="46" fontSize="10" fontWeight="600" fill="#0369a1">
                  Garis Mata
                </text>

                {/* Monitor shifted dynamically */}
                <rect
                  x="255"
                  y={monitorTopY}
                  width="110"
                  height="68"
                  rx="4"
                  fill={monitorFilterClean === 'BERSIH_FILTER' ? '#1e3a8a' : '#94a3b8'}
                  stroke="#0f172a"
                  strokeWidth="3"
                />
                {monitorFilterClean === 'SILAU' && (
                  <line x1="265" y1={monitorTopY + 10} x2="355" y2={monitorTopY + 55} stroke="#fef08a" strokeWidth="6" />
                )}
                <text x="275" y={monitorTopY + 38} fontSize="10" fontWeight="700" fill="#ffffff">
                  {monitorFilterClean === 'BERSIH_FILTER' ? 'Filter & Bersih' : 'Silau / Buram'}
                </text>

                {/* Vertical offset indicator */}
                <text
                  x="200"
                  y={Math.min(125, monitorTopY + 12)}
                  fontSize="11"
                  fontWeight="700"
                  fill={isTopEdgeIdeal ? '#047857' : '#b91c1c'}
                >
                  {monitorOffsetCm} cm
                </text>

                {/* Desk Top View Zone below */}
                <rect x="30" y="155" width="360" height="72" rx="8" fill="#e2e8f0" stroke="#94a3b8" />
                {/* Keyboard */}
                <rect x="75" y="172" width="135" height="32" rx="4" fill="#334155" />
                <text x="115" y="192" fontSize="10" fontWeight="700" fill="#ffffff">
                  Keyboard
                </text>
                {/* Wrist posture line */}
                <line
                  x1="142"
                  y1="226"
                  x2="142"
                  y2={keyboardWrist === 'LURUS' ? 204 : 212}
                  stroke={keyboardWrist === 'LURUS' ? '#059669' : '#dc2626'}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {keyboardWrist === 'MENEKUK' && (
                  <text x="88" y="222" fontSize="9" fontWeight="700" fill="#b91c1c">
                    Pergelangan Menekuk!
                  </text>
                )}

                {/* Mouse position */}
                <rect
                  x={mousePlacement === 'DEKAT_BEBAS' ? 232 : 332}
                  y={mousePlacement === 'DEKAT_BEBAS' ? 176 : 206}
                  width="32"
                  height="22"
                  rx="8"
                  fill={mousePlacement === 'DEKAT_BEBAS' ? '#2563eb' : '#dc2626'}
                />
                <text
                  x={mousePlacement === 'DEKAT_BEBAS' ? 225 : 292}
                  y="170"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={mousePlacement === 'DEKAT_BEBAS' ? '#1d4ed8' : '#b91c1c'}
                >
                  {mousePlacement === 'DEKAT_BEBAS' ? 'Mouse Dekat & Bebas' : 'Jauh / Bertumpu Tepi!'}
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-slate-500">Sejajar Tepi Atas Monitor</p>
                <p className={`mt-0.5 font-bold ${isTopEdgeIdeal ? 'text-emerald-700' : 'text-red-700'}`}>
                  {monitorOffsetCm} cm (Target: 5–6 cm)
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-slate-500">Pergelangan &amp; Mouse</p>
                <p
                  className={`mt-0.5 font-bold ${
                    keyboardWrist === 'LURUS' && mousePlacement === 'DEKAT_BEBAS'
                      ? 'text-emerald-700'
                      : 'text-red-700'
                  }`}
                >
                  {keyboardWrist === 'LURUS' && mousePlacement === 'DEKAT_BEBAS'
                    ? 'Lurus & Rileks'
                    : 'Masih Tegang'}
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Monitor className="h-4 w-4 text-blue-600" />
              <span>Sesuaikan Monitor, Keyboard, &amp; Mouse Lalu Tekan Uji Ergonomi:</span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700 tabular-nums">
                  <span>1. Jarak Vertikal Tepi Atas Monitor dari Garis Mata</span>
                  <span className="text-blue-700">{monitorOffsetCm} cm</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={18}
                  step={1}
                  disabled={Boolean(calFeedback?.isCorrect)}
                  value={monitorOffsetCm}
                  onChange={(e) => {
                    setCalFeedback(null);
                    setMonitorOffsetCm(Number(e.target.value));
                  }}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-slate-700">
                  2. Filter Radiasi, Silau, &amp; Kebersihan Layar Monitor
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={Boolean(calFeedback?.isCorrect)}
                    onClick={() => {
                      setCalFeedback(null);
                      setMonitorFilterClean('SILAU');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      monitorFilterClean === 'SILAU'
                        ? 'border-blue-600 bg-blue-50 text-blue-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Ada Pantulan Silau / Buram
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(calFeedback?.isCorrect)}
                    onClick={() => {
                      setCalFeedback(null);
                      setMonitorFilterClean('BERSIH_FILTER');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      monitorFilterClean === 'BERSIH_FILTER'
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Filter Monitor &amp; Layar Bersih
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-slate-700">
                  3. Posisi Keyboard &amp; Pergelangan Tangan
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={Boolean(calFeedback?.isCorrect)}
                    onClick={() => {
                      setCalFeedback(null);
                      setKeyboardWrist('MENEKUK');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      keyboardWrist === 'MENEKUK'
                        ? 'border-blue-600 bg-blue-50 text-blue-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Menekuk ke Atas/Bawah &amp; Keras
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(calFeedback?.isCorrect)}
                    onClick={() => {
                      setCalFeedback(null);
                      setKeyboardWrist('LURUS');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      keyboardWrist === 'LURUS'
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Searah Monitor, Lurus &amp; Halus
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-slate-700">
                  4. Posisi Mouse &amp; Tumpuan Pergelangan
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={Boolean(calFeedback?.isCorrect)}
                    onClick={() => {
                      setCalFeedback(null);
                      setMousePlacement('JAUH_BERTUMPU');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      mousePlacement === 'JAUH_BERTUMPU'
                        ? 'border-blue-600 bg-blue-50 text-blue-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Jauh &amp; Bertumpu di Tepi Meja
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(calFeedback?.isCorrect)}
                    onClick={() => {
                      setCalFeedback(null);
                      setMousePlacement('DEKAT_BEBAS');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      mousePlacement === 'DEKAT_BEBAS'
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Dekat Keyboard &amp; Tidak Bertumpu Tepi
                  </button>
                </div>
              </div>
            </div>

            {!calFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={testDeviceErgonomics}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Uji Ergonomi
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSubStep('QUIZ')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Lanjut ke Uji Perangkat Kerja
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {calFeedback && (
              <div
                className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                  calFeedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {calFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <span>{calFeedback.message}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {subStep === 'QUIZ' && activeQ && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Perangkat {qIdx + 1} dari {DEVICE_CHECK_QUESTIONS.length} · {activeQ.device}
            </span>
            <span>Ergonomi Periferal</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">{activeQ.prompt}</p>
          </div>

          <div className="space-y-3">
            {activeQ.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(qFeedback?.isCorrect)}
                onClick={() => handleQuizPick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {qFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                qFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {qFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{qFeedback.message}</p>
                  {qFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextQuestion}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {qIdx + 1 < DEVICE_CHECK_QUESTIONS.length
                        ? 'Lanjut ke Perangkat Berikutnya'
                        : 'Selesaikan Pos 3'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
