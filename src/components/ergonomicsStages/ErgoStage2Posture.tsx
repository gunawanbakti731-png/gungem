import { AlertCircle, ArrowRight, CheckCircle2, SlidersHorizontal, Sun } from 'lucide-react';
import { useState } from 'react';
import { POSTURE_CHECK_QUESTIONS } from '../../data/ergonomicsCurriculum';

interface ErgoStage2PostureProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function ErgoStage2Posture({
  onCorrect,
  onMistake,
  onCompleteStage,
}: ErgoStage2PostureProps) {
  const [subStep, setSubStep] = useState<'SIMULATOR' | 'QUIZ'>('SIMULATOR');

  const [lighting, setLighting] = useState<'GELAP' | 'TEPAT'>('GELAP');
  const [sitting, setSitting] = useState<'UJUNG' | 'BERSANDAR'>('UJUNG');
  const [elbowAngle, setElbowAngle] = useState<number>(75);
  const [eyeDistance, setEyeDistance] = useState<number>(30);

  const [simFeedback, setSimFeedback] = useState<{ isCorrect: boolean; message: string } | null>(
    null
  );

  const [qIdx, setQIdx] = useState(0);
  const [qFeedback, setQFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const isEyeIdeal = eyeDistance >= 45 && eyeDistance <= 60;
  const isElbowIdeal = elbowAngle > 90;
  const isAllIdeal =
    lighting === 'TEPAT' && sitting === 'BERSANDAR' && isElbowIdeal && isEyeIdeal;

  function testErgonomics() {
    if (simFeedback?.isCorrect) return;
    if (isAllIdeal) {
      setSimFeedback({
        isCorrect: true,
        message:
          'Uji Ergonomi Lolos! Pencahayaan ruang baik, pinggang tersandar dengan kaki menumpu rata, sudut siku lebih dari 90°, dan jarak mata ke monitor tepat di rentang 45–60 cm.',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      const issues: string[] = [];
      if (lighting !== 'TEPAT') issues.push('pencahayaan ruang harus baik & sesuai kebutuhan');
      if (sitting !== 'BERSANDAR')
        issues.push('hindari duduk di ujung kursi; sandarkan pinggang & ratakan telapak kaki');
      if (!isElbowIdeal) issues.push('sudut siku harus lebih besar dari 90°');
      if (!isEyeIdeal) issues.push('jarak mata ke monitor idealnya 45–60 cm');
      setSimFeedback({
        isCorrect: false,
        message: `Kalibrasi postur belum memenuhi standar: ${issues.join('; ')}.`,
      });
    }
  }

  const activeQ = POSTURE_CHECK_QUESTIONS[qIdx];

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
    if (qIdx + 1 < POSTURE_CHECK_QUESTIONS.length) {
      setQIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  const monitorX = 240 + Math.round(((eyeDistance - 25) / 55) * 90);
  const headX = sitting === 'BERSANDAR' ? 128 : 155;
  const elbowBendX = elbowAngle > 90 ? 156 : 142;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Studio Postur Ergonomis (Duduk, Siku &amp; Mata)
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'SIMULATOR'
              ? 'Simulator Interaktif Postur Duduk, Siku, & Jarak Monitor'
              : 'Audit Kebiasaan Postur & Pencahayaan Kerja'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'SIMULATOR' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'SIMULATOR' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Live Ergonomics SVG Preview */}
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-blue-700">
                Pratinjau Postur Stasiun Kerja
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Sun className={`h-4 w-4 ${lighting === 'TEPAT' ? 'text-amber-500' : 'text-slate-400'}`} />
                {lighting === 'TEPAT' ? 'Pencahayaan Optimal' : 'Ruang Gelap / Silau'}
              </span>
            </div>

            <div
              className={`overflow-hidden rounded-xl border border-slate-200 p-4 transition-colors ${
                lighting === 'TEPAT' ? 'bg-sky-50/70' : 'bg-slate-200'
              }`}
            >
              <svg viewBox="0 0 420 250" className="h-auto w-full" aria-label="Simulasi postur duduk ergonomis">
                {/* Floor */}
                <line x1="20" y1="225" x2="400" y2="225" stroke="#94a3b8" strokeWidth="2" />
                {/* Desk */}
                <rect x="200" y="145" width="180" height="10" rx="3" fill="#475569" />
                <rect x="215" y="155" width="10" height="70" fill="#64748b" />
                <rect x="355" y="155" width="10" height="70" fill="#64748b" />

                {/* Chair */}
                <rect x="82" y="92" width="12" height="70" rx="4" fill="#1e40af" />
                <rect x="84" y="158" width="68" height="10" rx="4" fill="#1e40af" />
                <rect x="114" y="168" width="8" height="52" fill="#64748b" />
                <line x1="92" y1="220" x2="144" y2="220" stroke="#475569" strokeWidth="4" />

                {/* Person Torso & Head */}
                <circle cx={headX} cy="62" r="16" fill="#f59e0b" />
                <line
                  x1={headX}
                  y1="78"
                  x2={sitting === 'BERSANDAR' ? 105 : 142}
                  y2="152"
                  stroke="#0f172a"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Thighs & Legs */}
                <line
                  x1={sitting === 'BERSANDAR' ? 105 : 142}
                  y1="152"
                  x2="176"
                  y2="152"
                  stroke="#1e293b"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <line
                  x1="176"
                  y1="152"
                  x2="176"
                  y2={sitting === 'BERSANDAR' ? 221 : 202}
                  stroke="#1e293b"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                {/* Foot flat vs dangling */}
                <line
                  x1="174"
                  y1={sitting === 'BERSANDAR' ? 222 : 204}
                  x2="196"
                  y2={sitting === 'BERSANDAR' ? 222 : 210}
                  stroke="#0f172a"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Arm & Elbow Angle */}
                <line
                  x1={headX - 4}
                  y1="96"
                  x2={elbowBendX}
                  y2="136"
                  stroke="#2563eb"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <line
                  x1={elbowBendX}
                  y1="136"
                  x2="222"
                  y2="138"
                  stroke="#2563eb"
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Monitor at dynamic distance */}
                <rect x={monitorX} y="56" width="12" height="72" rx="3" fill="#0f172a" />
                <rect x={monitorX + 4} y="128" width="6" height="17" fill="#475569" />
                <rect x={monitorX - 10} y="141" width="26" height="4" fill="#334155" />

                {/* Eye to Monitor Distance Line */}
                <line
                  x1={headX + 18}
                  y1="62"
                  x2={monitorX - 4}
                  y2="68"
                  stroke={isEyeIdeal ? '#059669' : '#dc2626'}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <text
                  x={Math.round((headX + monitorX) / 2) - 18}
                  y="48"
                  fontSize="12"
                  fontWeight="700"
                  fill={isEyeIdeal ? '#047857' : '#b91c1c'}
                >
                  {eyeDistance} cm
                </text>
                <text
                  x="130"
                  y="130"
                  fontSize="11"
                  fontWeight="700"
                  fill={isElbowIdeal ? '#1d4ed8' : '#b91c1c'}
                >
                  Siku {elbowAngle}°
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-slate-500">Jarak Mata ke Monitor</p>
                <p className={`mt-0.5 font-bold ${isEyeIdeal ? 'text-emerald-700' : 'text-red-700'}`}>
                  {eyeDistance} cm (Target: 45–60 cm)
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-slate-500">Sudut Siku Lengan</p>
                <p className={`mt-0.5 font-bold ${isElbowIdeal ? 'text-emerald-700' : 'text-red-700'}`}>
                  {elbowAngle}° (Target: &gt;90°)
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <SlidersHorizontal className="h-4 w-4 text-blue-600" />
              <span>Atur Parameter Postur &amp; Pencahayaan Lalu Uji Ergonomi:</span>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="mb-2 text-xs font-semibold text-slate-700">1. Pencahayaan Ruangan</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={Boolean(simFeedback?.isCorrect)}
                    onClick={() => {
                      setSimFeedback(null);
                      setLighting('GELAP');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      lighting === 'GELAP'
                        ? 'border-blue-600 bg-blue-50 text-blue-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Gelap / Silau Berlebih
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(simFeedback?.isCorrect)}
                    onClick={() => {
                      setSimFeedback(null);
                      setLighting('TEPAT');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      lighting === 'TEPAT'
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Baik &amp; Sesuai Kebutuhan
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-slate-700">
                  2. Posisi Duduk, Pinggang, &amp; Kaki
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={Boolean(simFeedback?.isCorrect)}
                    onClick={() => {
                      setSimFeedback(null);
                      setSitting('UJUNG');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      sitting === 'UJUNG'
                        ? 'border-blue-600 bg-blue-50 text-blue-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Ujung Kursi &amp; Kaki Menggantung
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(simFeedback?.isCorrect)}
                    onClick={() => {
                      setSimFeedback(null);
                      setSitting('BERSANDAR');
                    }}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      sitting === 'BERSANDAR'
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    Pinggang Tersandar &amp; Kaki Rata
                  </button>
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700 tabular-nums">
                  <span>3. Sudut Siku Lengan</span>
                  <span className="text-blue-700">{elbowAngle}°</span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={120}
                  step={5}
                  disabled={Boolean(simFeedback?.isCorrect)}
                  value={elbowAngle}
                  onChange={(e) => {
                    setSimFeedback(null);
                    setElbowAngle(Number(e.target.value));
                  }}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700 tabular-nums">
                  <span>4. Jarak Mata ke Monitor</span>
                  <span className="text-blue-700">{eyeDistance} cm</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={80}
                  step={5}
                  disabled={Boolean(simFeedback?.isCorrect)}
                  value={eyeDistance}
                  onChange={(e) => {
                    setSimFeedback(null);
                    setEyeDistance(Number(e.target.value));
                  }}
                  className="w-full accent-blue-600"
                />
              </div>
            </div>

            {!simFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={testErgonomics}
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
                Lanjut ke Audit Postur Kerja
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {simFeedback && (
              <div
                className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                  simFeedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {simFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <span>{simFeedback.message}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {subStep === 'QUIZ' && activeQ && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Audit {qIdx + 1} dari {POSTURE_CHECK_QUESTIONS.length}
            </span>
            <span>Detail Postur &amp; Pencahayaan</span>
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
                      {qIdx + 1 < POSTURE_CHECK_QUESTIONS.length
                        ? 'Audit Berikutnya'
                        : 'Selesaikan Pos 2'}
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
