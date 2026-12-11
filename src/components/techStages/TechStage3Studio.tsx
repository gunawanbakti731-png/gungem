import { AlertCircle, ArrowRight, CheckCircle2, Code2, Gamepad2, Wrench } from 'lucide-react';
import { useState } from 'react';
import {
  TECH_STAGE3_GENRES,
  TECH_STAGE3_LANGS,
  TECH_STAGE3_TOOLS,
} from '../../data/techTrendsCurriculum';

interface TechStage3StudioProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function TechStage3Studio({
  onCorrect,
  onMistake,
  onCompleteStage,
}: TechStage3StudioProps) {
  const [phase, setPhase] = useState<'TOOLKIT' | 'GENRES'>('TOOLKIT');
  const [pickedTools, setPickedTools] = useState<string[]>([]);
  const [pickedLangs, setPickedLangs] = useState<string[]>([]);
  const [toolkitFeedback, setToolkitFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [genreIdx, setGenreIdx] = useState(0);
  const [genreFeedback, setGenreFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function toggleTool(id: string) {
    if (toolkitFeedback?.isCorrect) return;
    setToolkitFeedback(null);
    setPickedTools((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function toggleLang(id: string) {
    if (toolkitFeedback?.isCorrect) return;
    setToolkitFeedback(null);
    setPickedLangs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function verifyToolkit() {
    const validTools = TECH_STAGE3_TOOLS.filter((t) => t.valid).map((t) => t.id);
    const validLangs = TECH_STAGE3_LANGS.filter((l) => l.valid).map((l) => l.id);

    const hasBadTool = pickedTools.some((id) => !validTools.includes(id));
    const hasBadLang = pickedLangs.some((id) => !validLangs.includes(id));
    const enoughTools = pickedTools.filter((id) => validTools.includes(id)).length >= 4;
    const enoughLangs = pickedLangs.filter((id) => validLangs.includes(id)).length >= 3;

    if (!hasBadTool && !hasBadLang && enoughTools && enoughLangs) {
      setToolkitFeedback({
        isCorrect: true,
        message:
          'Perlengkapan studio lengkap! Engine seperti Unity, Construct 3, Game Maker Studio serta bahasa C#, C++, JavaScript, dan Python siap digunakan.',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setToolkitFeedback({
        isCorrect: false,
        message:
          'Pilih minimal 4 aplikasi pembuat gim & 3 bahasa pemrograman gim yang sah, dan jangan masukkan pengecoh (Spreadsheet Akuntansi / CSS Styling).',
      });
    }
  }

  const activeGenre = TECH_STAGE3_GENRES[genreIdx];

  function handleSelectGenre(opt: string) {
    if (!activeGenre || genreFeedback?.isCorrect) return;

    if (opt === activeGenre.correctGenre) {
      setGenreFeedback({ isCorrect: true, message: activeGenre.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setGenreFeedback({
        isCorrect: false,
        message: 'Belum tepat. Cermati mekanik utama dan contoh gim yang disebutkan.',
      });
    }
  }

  function nextGenre() {
    setGenreFeedback(null);
    if (genreIdx + 1 < TECH_STAGE3_GENRES.length) {
      setGenreIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 3 · Bengkel Studio Developer</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {phase === 'TOOLKIT'
              ? 'Bagian 1: Rakit Engine & Bahasa Pemrograman Gim'
              : 'Bagian 2: Cocokkan Mekanik dengan Genre Gim'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {phase === 'TOOLKIT' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {phase === 'TOOLKIT' && (
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Wrench className="h-4 w-4 text-blue-600" />
              <span>1. Pilih minimal 4 Aplikasi / Engine Pembuat Gim & Aset (hindari pengecoh):</span>
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {TECH_STAGE3_TOOLS.map((tool) => {
                const active = pickedTools.includes(tool.id);
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => toggleTool(tool.id)}
                    className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {tool.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Code2 className="h-4 w-4 text-amber-600" />
              <span>2. Pilih minimal 3 Bahasa Pemrograman Pembuat Gim (hindari pengecoh):</span>
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {TECH_STAGE3_LANGS.map((lang) => {
                const active = pickedLangs.includes(lang.id);
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => toggleLang(lang.id)}
                    className={`rounded-xl border px-4 py-3 text-left font-mono text-xs font-semibold transition-colors ${
                      active
                        ? 'border-amber-500 bg-amber-50 text-amber-950 ring-1 ring-amber-500'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {lang.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
            {!toolkitFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={verifyToolkit}
                className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Rakit Perlengkapan Studio
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPhase('GENRES')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Lanjut ke Pemilihan Genre Gim
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {toolkitFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                toolkitFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {toolkitFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{toolkitFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {phase === 'GENRES' && activeGenre && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Gamepad2 className="h-4 w-4" />
              Analisis Genre {genreIdx + 1} dari {TECH_STAGE3_GENRES.length}
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeGenre.description}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {activeGenre.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(genreFeedback?.isCorrect)}
                onClick={() => handleSelectGenre(opt)}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-60"
              >
                {opt}
              </button>
            ))}
          </div>

          {genreFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                genreFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {genreFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{genreFeedback.message}</p>
                  {genreFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextGenre}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {genreIdx + 1 < TECH_STAGE3_GENRES.length
                        ? 'Genre Berikutnya'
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
