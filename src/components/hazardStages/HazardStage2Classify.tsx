import { AlertCircle, ArrowRight, CheckCircle2, ClipboardList, Layers, Shield } from 'lucide-react';
import { useState } from 'react';
import {
  HAZARD_ACCIDENT_MATCHES,
  HAZARD_SPECIAL_GENERAL_CASES,
} from '../../data/hazardDetectiveCurriculum';

interface HazardStage2ClassifyProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function HazardStage2Classify({
  onCorrect,
  onMistake,
  onCompleteStage,
}: HazardStage2ClassifyProps) {
  const [subStep, setSubStep] = useState<'SPECIAL_GENERAL' | 'ACCIDENT_MATRIX'>('SPECIAL_GENERAL');
  const [sgIdx, setSgIdx] = useState(0);
  const [sgFeedback, setSgFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [accIdx, setAccIdx] = useState(0);
  const [accFeedback, setAccFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeSg = HAZARD_SPECIAL_GENERAL_CASES[sgIdx];
  const activeAcc = HAZARD_ACCIDENT_MATCHES[accIdx];

  function handleSgPick(kind: 'KHUSUS' | 'UMUM') {
    if (!activeSg || sgFeedback?.isCorrect) return;
    if (kind === activeSg.correctKind) {
      setSgFeedback({ isCorrect: true, message: activeSg.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSgFeedback({
        isCorrect: false,
        message:
          kind === 'KHUSUS'
            ? 'Keliru. Bahaya Khusus menyangkut kerugian materil pada sarana dan prasarana, sedangkan kasus ini berdampak non-materil pada proses kerja.'
            : 'Keliru. Kasus ini berkaitan dengan kerugian materil pada sarana dan prasarana (ketiadaan alat keamanan/pelindung), sehingga termasuk Bahaya Khusus.',
      });
    }
  }

  function nextSg() {
    setSgFeedback(null);
    if (sgIdx + 1 < HAZARD_SPECIAL_GENERAL_CASES.length) {
      setSgIdx((i) => i + 1);
    } else {
      setSubStep('ACCIDENT_MATRIX');
    }
  }

  function handleAccPick(option: string) {
    if (!activeAcc || accFeedback?.isCorrect) return;
    if (option === activeAcc.correctLabel) {
      setAccFeedback({ isCorrect: true, message: activeAcc.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setAccFeedback({
        isCorrect: false,
        message:
          'Belum tepat. Perhatikan apakah yang ditanyakan termasuk jenis kecelakaan, penyebab (mesin/alat), atau sifat luka/kelainan (patah tulang, keseleo, luka bakar, amputasi).',
      });
    }
  }

  function nextAcc() {
    setAccFeedback(null);
    if (accIdx + 1 < HAZARD_ACCIDENT_MATCHES.length) {
      setAccIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Laboratorium Klasifikasi Bahaya
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'SPECIAL_GENERAL'
              ? 'Bagian 1: Bahaya Khusus (Materil) vs Bahaya Umum (Non-Materil)'
              : 'Bagian 2: Klasifikasi Kecelakaan, Penyebab, & Sifat Luka'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'SPECIAL_GENERAL' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'SPECIAL_GENERAL' && activeSg && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Layers className="h-4 w-4" />
              <span>
                Berkas Kasus {sgIdx + 1} dari {HAZARD_SPECIAL_GENERAL_CASES.length}
              </span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeSg.caseText}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(sgFeedback?.isCorrect)}
              onClick={() => handleSgPick('KHUSUS')}
              className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-left transition-colors hover:bg-blue-100/70 disabled:opacity-70"
            >
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Bahaya Khusus</p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Kerugian materil pada sarana dan prasarana (misal tidak tersedia alat keamanan/pelindung)
                </p>
              </div>
            </button>
            <button
              type="button"
              disabled={Boolean(sgFeedback?.isCorrect)}
              onClick={() => handleSgPick('UMUM')}
              className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-left transition-colors hover:bg-amber-100/70 disabled:opacity-70"
            >
              <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Bahaya Umum</p>
                <p className="mt-0.5 text-xs text-slate-700">
                  Kerugian non-materil dalam proses kerja (kurang istirahat atau prosedur tidak diterapkan)
                </p>
              </div>
            </button>
          </div>

          {sgFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                sgFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {sgFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{sgFeedback.message}</p>
                  {sgFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextSg}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {sgIdx + 1 < HAZARD_SPECIAL_GENERAL_CASES.length
                        ? 'Kasus Berikutnya'
                        : 'Lanjut ke Klasifikasi Kecelakaan & Luka'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'ACCIDENT_MATRIX' && activeAcc && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-900">Menurut Kecelakaan</p>
              <p className="mt-0.5 text-slate-600">
                Terjatuh · Tertimpa benda jatuh · Terjepit benda · Tertumbuk/terkena benda · Pengaruh suhu tinggi
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-900">Menurut Penyebab</p>
              <p className="mt-0.5 text-slate-600">
                Mesin · Alat angkut · Peralatan lainnya
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-900">Menurut Sifat Luka / Kelainan</p>
              <p className="mt-0.5 text-slate-600">
                Patah tulang · Keseleo · Luka bakar · Amputasi
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-blue-700 tabular-nums">
              Insiden {accIdx + 1} dari {HAZARD_ACCIDENT_MATCHES.length} · Fokus:{' '}
              {activeAcc.dimension === 'KECELAKAAN'
                ? 'Jenis Kecelakaan'
                : activeAcc.dimension === 'PENYEBAB'
                  ? 'Penyebab Utama'
                  : 'Sifat Luka / Kelainan'}
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeAcc.incidentCase}
            </p>
          </div>

          <div className="space-y-2.5">
            {activeAcc.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(accFeedback?.isCorrect)}
                onClick={() => handleAccPick(opt)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt}
              </button>
            ))}
          </div>

          {accFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                accFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {accFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{accFeedback.message}</p>
                  {accFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextAcc}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {accIdx + 1 < HAZARD_ACCIDENT_MATCHES.length
                        ? 'Insiden Berikutnya'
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
