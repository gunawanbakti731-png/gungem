import { AlertCircle, ArrowRight, CheckCircle2, FileCode2, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import {
  AUDIENCE_REQUIREMENTS,
  ReqClarityMeters,
  SHAPE_REQUIREMENTS,
} from '../../data/requirementsDetectiveCurriculum';
import { ReqClarityMeter } from './ReqClarityMeter';

interface ReqStage2ClassifyTypesProps {
  meters: ReqClarityMeters;
  onUpdateMeters: (delta: ReqClarityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function ReqStage2ClassifyTypes({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: ReqStage2ClassifyTypesProps) {
  const [subStep, setSubStep] = useState<'AUDIENCE' | 'SHAPE'>('AUDIENCE');
  const [aIdx, setAIdx] = useState(0);
  const [aFeedback, setAFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [sIdx, setSIdx] = useState(0);
  const [sFeedback, setSFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeAudience = AUDIENCE_REQUIREMENTS[aIdx];
  const activeShape = SHAPE_REQUIREMENTS[sIdx];

  function handleAudiencePick(choice: 'USER' | 'SYSTEM') {
    if (!activeAudience || aFeedback?.isCorrect) return;
    if (choice === activeAudience.type) {
      onUpdateMeters({ clarity: 5, alignment: 5 });
      setAFeedback({ isCorrect: true, message: activeAudience.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      onUpdateMeters({ clarity: -8, alignment: -8 });
      setMistakes((m) => m + 1);
      onMistake();
      setAFeedback({
        isCorrect: false,
        message:
          'Belum tepat. User Requirements memakai bahasa sehari-hari/user story untuk pelanggan, sedangkan System Requirements dokumen terstruktur rinci & acuan kontrak.',
      });
    }
  }

  function nextAudience() {
    setAFeedback(null);
    if (aIdx + 1 < AUDIENCE_REQUIREMENTS.length) {
      setAIdx((i) => i + 1);
    } else {
      setSubStep('SHAPE');
    }
  }

  function handleShapePick(choice: 'FUNCTIONAL' | 'NON_FUNCTIONAL') {
    if (!activeShape || sFeedback?.isCorrect) return;
    if (choice === activeShape.type) {
      onUpdateMeters({ clarity: 6, alignment: 5 });
      setSFeedback({ isCorrect: true, message: activeShape.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      onUpdateMeters({ clarity: -8, alignment: -8 });
      setMistakes((m) => m + 1);
      onMistake();
      setSFeedback({
        isCorrect: false,
        message:
          'Keliru. Fungsional menjelaskan fitur/reaksi layanan sistem, sedangkan Non-Fungsional adalah batasan (kecepatan, waktu, keselamatan, keamanan, performa).',
      });
    }
  }

  function nextShape() {
    setSFeedback(null);
    if (sIdx + 1 < SHAPE_REQUIREMENTS.length) {
      setSIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 2 · Ruang Pemilahan Kebutuhan
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'AUDIENCE'
              ? 'Bagian 1: Kebutuhan Pengguna (User) vs Kebutuhan Sistem (System)'
              : 'Bagian 2: Kebutuhan Fungsional vs Non-Fungsional'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'AUDIENCE' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <ReqClarityMeter meters={meters} />

      {subStep === 'AUDIENCE' && activeAudience && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <MessageSquare className="h-4 w-4" />
              Dokumen {aIdx + 1} dari {AUDIENCE_REQUIREMENTS.length}
            </span>
            <span>Kategori Peruntukan</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeAudience.statement}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(aFeedback?.isCorrect)}
              onClick={() => handleAudiencePick('USER')}
              className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-blue-900">
                Kebutuhan Pengguna (User Requirements)
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Bahasa sehari-hari / user story, mudah dipahami pelanggan, komunikasi awal
              </p>
            </button>
            <button
              type="button"
              disabled={Boolean(aFeedback?.isCorrect)}
              onClick={() => handleAudiencePick('SYSTEM')}
              className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-left transition-colors hover:border-amber-500 hover:bg-amber-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-amber-950">
                Kebutuhan Sistem (System Requirements)
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Dokumen terstruktur rinci layanan, fungsi, pengoperasian, &amp; acuan kontrak
              </p>
            </button>
          </div>

          {aFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                aFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {aFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{aFeedback.message}</p>
                  {aFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextAudience}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {aIdx + 1 < AUDIENCE_REQUIREMENTS.length
                        ? 'Dokumen Berikutnya'
                        : 'Lanjut ke Fungsional vs Non-Fungsional'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'SHAPE' && activeShape && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <FileCode2 className="h-4 w-4" />
              Spesifikasi {sIdx + 1} dari {SHAPE_REQUIREMENTS.length}
            </span>
            <span>Kategori Bentuk</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeShape.statement}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(sFeedback?.isCorrect)}
              onClick={() => handleShapePick('FUNCTIONAL')}
              className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-blue-900">Kebutuhan Fungsional</p>
              <p className="mt-1 text-xs text-slate-600">
                Layanan/fitur sistem, reaksi terhadap masukan, &amp; perilaku pada situasi tertentu
              </p>
            </button>
            <button
              type="button"
              disabled={Boolean(sFeedback?.isCorrect)}
              onClick={() => handleShapePick('NON_FUNCTIONAL')}
              className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-left transition-colors hover:border-amber-500 hover:bg-amber-50 disabled:opacity-70"
            >
              <p className="text-sm font-bold text-amber-950">Kebutuhan Non-Fungsional</p>
              <p className="mt-1 text-xs text-slate-600">
                Batasan (constraints): kecepatan, waktu, keselamatan, keamanan, &amp; performa
              </p>
            </button>
          </div>

          {sFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                sFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {sFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{sFeedback.message}</p>
                  {sFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextShape}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {sIdx + 1 < SHAPE_REQUIREMENTS.length
                        ? 'Spesifikasi Berikutnya'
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
