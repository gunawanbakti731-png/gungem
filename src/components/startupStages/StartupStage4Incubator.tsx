import { AlertCircle, ArrowRight, CheckCircle2, Compass, Flame, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import {
  STARTUP_POS4_IDEATION,
  STARTUP_POS4_PASSION_VISION,
} from '../../data/startupCareerCurriculum';

interface StartupStage4IncubatorProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const IDEA_SOURCES: ('Hobi' | 'Malas' | 'Sulit')[] = ['Hobi', 'Malas', 'Sulit'];

export function StartupStage4Incubator({
  onCorrect,
  onMistake,
  onCompleteStage,
}: StartupStage4IncubatorProps) {
  const [subStep, setSubStep] = useState<'IDEATION' | 'PASSION_VISION'>('IDEATION');
  const [ideaIdx, setIdeaIdx] = useState(0);
  const [pickedSource, setPickedSource] = useState<string>('');
  const [pickedModel, setPickedModel] = useState<string>('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [pvSelections, setPvSelections] = useState<Record<string, string>>({});
  const [pvFeedback, setPvFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeIdea = STARTUP_POS4_IDEATION[ideaIdx];

  function verifyIdea() {
    if (!activeIdea || feedback?.isCorrect) return;
    if (!pickedSource || !pickedModel) {
      setFeedback({
        isCorrect: false,
        message: 'Pilih sumber ide bisnis (Hobi/Malas/Sulit) beserta model bisnis PLG yang tepat.',
      });
      return;
    }

    if (pickedSource === activeIdea.correctSource && pickedModel === activeIdea.correctModel) {
      setFeedback({ isCorrect: true, message: activeIdea.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Sumber ide atau model bisnis PLG belum pas. Perhatikan apakah masalah berawal dari Hobi, keengganan bergerak (Malas), atau kerumitan proses (Sulit).',
      });
    }
  }

  function nextIdea() {
    setFeedback(null);
    setPickedSource('');
    setPickedModel('');
    if (ideaIdx + 1 < STARTUP_POS4_IDEATION.length) {
      setIdeaIdx((i) => i + 1);
    } else {
      setSubStep('PASSION_VISION');
    }
  }

  function verifyPassionVision() {
    const allPicked = STARTUP_POS4_PASSION_VISION.every((item) => Boolean(pvSelections[item.id]));
    if (!allPicked) {
      setPvFeedback({
        isCorrect: false,
        message: 'Klasifikasikan kedua pernyataan (Passion atau Vision) terlebih dahulu.',
      });
      return;
    }

    const allRight = STARTUP_POS4_PASSION_VISION.every(
      (item) => pvSelections[item.id] === item.correctType
    );
    if (allRight) {
      setPvFeedback({
        isCorrect: true,
        message:
          'Tepat! Passion adalah antusiasme berkarya dengan senang hati memberi manfaat meski tanpa imbalan, sedangkan Vision adalah gambaran realistis tujuan jangka pendek dan jangka panjang.',
      });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setPvFeedback({
        isCorrect: false,
        message:
          'Masih ada yang tertukar antara Passion (semangat tanpa imbalan) dan Vision (target realistis jangka pendek/panjang).',
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 4 · Inkubator Ide Bisnis PLG</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'IDEATION'
              ? 'Bagian 1: Sumber Ide (Hobi, Malas, Sulit) & Model Usaha PLG'
              : 'Bagian 2: Menyelaraskan Passion & Vision Pengusaha'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'IDEATION' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'IDEATION' && activeIdea && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">
              Inkubasi {ideaIdx + 1} dari {STARTUP_POS4_IDEATION.length}
            </span>
            <span>Pengamatan Lingkungan: Ekonomi · Pasar · Teknologi · Geografi · Persaingan</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Lightbulb className="h-4 w-4" />
              <span>Masalah &amp; Peluang di Lapangan</span>
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeIdea.problem}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              Solusi yang diusulkan: <span className="font-semibold text-slate-900">{activeIdea.businessIdea}</span>
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-slate-900">1. Identifikasi Sumber Ide Bisnis:</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {IDEA_SOURCES.map((src) => (
                  <button
                    key={src}
                    type="button"
                    disabled={Boolean(feedback?.isCorrect)}
                    onClick={() => {
                      setFeedback(null);
                      setPickedSource(src);
                    }}
                    className={`rounded-xl border p-3.5 text-center text-sm font-semibold transition-colors ${
                      pickedSource === src
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {src}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-slate-900">2. Pilih Model Peluang Bisnis PLG:</p>
              <div className="grid gap-2">
                {activeIdea.candidateModels.map((model) => (
                  <button
                    key={model}
                    type="button"
                    disabled={Boolean(feedback?.isCorrect)}
                    onClick={() => {
                      setFeedback(null);
                      setPickedModel(model);
                    }}
                    className={`rounded-xl border p-3 text-left text-xs font-semibold transition-colors ${
                      pickedModel === model
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {!feedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyIdea}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Validasi Model Bisnis
            </button>
          ) : (
            <button
              type="button"
              onClick={nextIdea}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {ideaIdx + 1 < STARTUP_POS4_IDEATION.length
                ? 'Inkubasi Peluang Berikutnya'
                : 'Lanjut ke Passion vs Vision'}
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

      {subStep === 'PASSION_VISION' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            Sebelum melangkah ke Demo Day, bedakan pernyataan <span className="font-semibold text-slate-900">Passion</span> dan{' '}
            <span className="font-semibold text-slate-900">Vision</span> berikut dengan tepat:
          </div>

          <div className="space-y-3">
            {STARTUP_POS4_PASSION_VISION.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="max-w-xl text-sm font-medium text-slate-800">{item.statement}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={Boolean(pvFeedback?.isCorrect)}
                    onClick={() => {
                      setPvFeedback(null);
                      setPvSelections((prev) => ({ ...prev, [item.id]: 'Passion' }));
                    }}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                      pvSelections[item.id] === 'Passion'
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Flame className="h-3.5 w-3.5" />
                    Passion
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(pvFeedback?.isCorrect)}
                    onClick={() => {
                      setPvFeedback(null);
                      setPvSelections((prev) => ({ ...prev, [item.id]: 'Vision' }));
                    }}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                      pvSelections[item.id] === 'Vision'
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Vision
                  </button>
                </div>
              </div>
            ))}
          </div>

          {!pvFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyPassionVision}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Konfirmasi Passion &amp; Vision
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onCompleteStage(mistakes, stageScore)}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Selesaikan Pos 4
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {pvFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                pvFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {pvFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{pvFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
