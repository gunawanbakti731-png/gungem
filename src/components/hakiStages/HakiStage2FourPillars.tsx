import { AlertCircle, ArrowRight, CheckCircle2, Landmark, Scale } from 'lucide-react';
import { useState } from 'react';
import { HAKI_POS2_PILLARS } from '../../data/hakiLicenseCurriculum';

interface HakiStage2FourPillarsProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const KI_TYPES = ['Hak Cipta', 'Merek', 'Desain Industri', 'Paten'] as const;
const LAW_NUMBERS = [
  'UU No. 28 Tahun 2014',
  'UU No. 20 Tahun 2016',
  'UU No. 31 Tahun 2000',
  'UU No. 13 Tahun 2016',
] as const;

export function HakiStage2FourPillars({
  onCorrect,
  onMistake,
  onCompleteStage,
}: HakiStage2FourPillarsProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [pickedType, setPickedType] = useState<string>('');
  const [pickedLaw, setPickedLaw] = useState<string>('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCase = HAKI_POS2_PILLARS[caseIdx];

  function verifyPillar() {
    if (!activeCase || feedback?.isCorrect) return;
    if (!pickedType || !pickedLaw) {
      setFeedback({
        isCorrect: false,
        message: 'Pilih jenis Kekayaan Intelektual beserta nomor Undang-Undangnya terlebih dahulu.',
      });
      return;
    }

    if (pickedType === activeCase.correctType && pickedLaw === activeCase.law) {
      setFeedback({ isCorrect: true, message: activeCase.explanation });
      setStageScore((s) => s + 45);
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Pasangan jenis KI atau nomor UU belum tepat. Cek Catatan Materi: Hak Cipta (28/2014), Merek (20/2016), Desain Industri (31/2000), Paten (13/2016).',
      });
    }
  }

  function nextCase() {
    setFeedback(null);
    setPickedType('');
    setPickedLaw('');
    if (caseIdx + 1 < HAKI_POS2_PILLARS.length) {
      setCaseIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Ruang Regulasi &amp; Empat Pilar KI
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Klasifikasi Jenis Kekayaan Intelektual &amp; Dasar Hukum UU
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Pilar {caseIdx + 1} dari {HAKI_POS2_PILLARS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* 4-Pillar Status Strip */}
      <div className="grid gap-2.5 sm:grid-cols-4">
        {HAKI_POS2_PILLARS.map((item, idx) => {
          const cleared = idx < caseIdx || (idx === caseIdx && Boolean(feedback?.isCorrect));
          const current = idx === caseIdx;
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3 text-xs ${
                cleared
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-800'
                  : current
                    ? 'border-blue-500 bg-white font-semibold text-blue-800 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p>Berkas #{idx + 1}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? `${item.correctType} (${item.law})` : current ? 'Menunggu Verifikasi' : 'Belum Diperiksa'}
              </p>
            </div>
          );
        })}
      </div>

      {activeCase && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Landmark className="h-4 w-4" />
              <span>Objek Kekayaan Intelektual yang Didaftarkan</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeCase.item}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-slate-900">1. Pilih Jenis Kekayaan Intelektual:</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {KI_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    disabled={Boolean(feedback?.isCorrect)}
                    onClick={() => {
                      setFeedback(null);
                      setPickedType(t);
                    }}
                    className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition-colors ${
                      pickedType === t
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-slate-900">2. Pasangkan Undang-Undang Pelindungnya:</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {LAW_NUMBERS.map((law) => (
                  <button
                    key={law}
                    type="button"
                    disabled={Boolean(feedback?.isCorrect)}
                    onClick={() => {
                      setFeedback(null);
                      setPickedLaw(law);
                    }}
                    className={`rounded-xl border p-3.5 text-left font-mono text-xs font-bold transition-colors ${
                      pickedLaw === law
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {law}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {!feedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyPillar}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Scale className="h-4 w-4" />
              Kunci Pilar &amp; Regulasi
            </button>
          ) : (
            <button
              type="button"
              onClick={nextCase}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {caseIdx + 1 < HAKI_POS2_PILLARS.length ? 'Berkas KI Berikutnya' : 'Selesaikan Pos 2'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {feedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                feedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {feedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
