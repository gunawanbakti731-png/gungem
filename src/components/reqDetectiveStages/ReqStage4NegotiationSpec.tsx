import { AlertCircle, ArrowRight, CheckCircle2, FileText, Scale } from 'lucide-react';
import { useState } from 'react';
import {
  NEGOTIATION_CONFLICTS,
  ReqClarityMeters,
  SPEC_FORMAT_OPTIONS,
} from '../../data/requirementsDetectiveCurriculum';
import { ReqClarityMeter } from './ReqClarityMeter';

interface ReqStage4NegotiationSpecProps {
  meters: ReqClarityMeters;
  onUpdateMeters: (delta: ReqClarityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function ReqStage4NegotiationSpec({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: ReqStage4NegotiationSpecProps) {
  const [subStep, setSubStep] = useState<'NEGOTIATION' | 'SPECIFICATION'>('NEGOTIATION');
  const [nIdx, setNIdx] = useState(0);
  const [nFeedback, setNFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [selectedSpecIds, setSelectedSpecIds] = useState<string[]>([]);
  const [specFeedback, setSpecFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeConflict = NEGOTIATION_CONFLICTS[nIdx];

  function handleNegotiationPick(optIdx: number) {
    if (!activeConflict || nFeedback?.isCorrect) return;
    const opt = activeConflict.options[optIdx];
    if (!opt) return;

    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      setNFeedback({ isCorrect: true, message: opt.explanation });
      setStageScore((s) => s + 45);
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setNFeedback({ isCorrect: false, message: opt.explanation });
    }
  }

  function nextNegotiation() {
    setNFeedback(null);
    if (nIdx + 1 < NEGOTIATION_CONFLICTS.length) {
      setNIdx((i) => i + 1);
    } else {
      setSubStep('SPECIFICATION');
    }
  }

  function toggleSpecArtifact(id: string) {
    if (specFeedback?.isCorrect) return;
    setSpecFeedback(null);
    setSelectedSpecIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function verifySpecification() {
    if (specFeedback?.isCorrect) return;
    const requiredIds = SPEC_FORMAT_OPTIONS.filter((s) => s.isValidSpecArtifact).map((s) => s.id);
    const hasTrap = selectedSpecIds.some(
      (id) => !SPEC_FORMAT_OPTIONS.find((s) => s.id === id)?.isValidSpecArtifact
    );
    const missing = requiredIds.some((id) => !selectedSpecIds.includes(id));

    if (!hasTrap && !missing) {
      onUpdateMeters({ clarity: 8, alignment: 8 });
      setSpecFeedback({
        isCorrect: true,
        message:
          'Dokumen Spesifikasi tersusun! Spesifikasi mendokumentasikan kesepakatan dalam model grafis, model matematis, dan kumpulan skenario dengan template yang disepakati.',
      });
      setStageScore((s) => s + 50);
      onCorrect(50);
    } else {
      onUpdateMeters({ clarity: -10, alignment: -8 });
      setMistakes((m) => m + 1);
      onMistake();
      setSpecFeedback({
        isCorrect: false,
        message: hasTrap
          ? 'Obrolan lisan tanpa template bukan dokumen Spesifikasi yang sah. Pilih hanya 3 format Spesifikasi terstruktur.'
          : 'Pilih seluruh 3 bentuk dokumentasi Spesifikasi (model grafis, model matematis, dan kumpulan skenario ber-template).',
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 4 · Meja Perundingan &amp; Dokumen Spesifikasi
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'NEGOTIATION'
              ? 'Bagian 1: Negosiasi Konflik Kepentingan (Win-Win)'
              : 'Bagian 2: Susun Dokumen Spesifikasi Terstruktur'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'NEGOTIATION' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      <ReqClarityMeter meters={meters} />

      {subStep === 'NEGOTIATION' && activeConflict && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <Scale className="h-4 w-4" />
              Konflik {nIdx + 1} dari {NEGOTIATION_CONFLICTS.length} · {activeConflict.conflictTitle}
            </span>
            <span>Tahap 4 · Negosiasi</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-sm">
              <p className="text-xs font-bold text-blue-800">Pemangku Kepentingan A</p>
              <p className="mt-1 text-slate-800">{activeConflict.stakeholderA}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm">
              <p className="text-xs font-bold text-amber-900">Pemangku Kepentingan B</p>
              <p className="mt-1 text-slate-800">{activeConflict.stakeholderB}</p>
            </div>
          </div>
          <p className="text-xs font-medium text-slate-600">{activeConflict.constraintNote}</p>

          <div className="space-y-3">
            {activeConflict.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                disabled={Boolean(nFeedback?.isCorrect)}
                onClick={() => handleNegotiationPick(idx)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {nFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                nFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {nFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{nFeedback.message}</p>
                  {nFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextNegotiation}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {nIdx + 1 < NEGOTIATION_CONFLICTS.length
                        ? 'Konflik Berikutnya'
                        : 'Lanjut ke Dokumen Spesifikasi'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'SPECIFICATION' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <FileText className="h-4 w-4 text-blue-600" />
            <span>
              Pilih 3 bentuk dokumentasi sah dalam Tahap 5: Spesifikasi Kebutuhan (Specification):
            </span>
          </div>

          <div className="space-y-3">
            {SPEC_FORMAT_OPTIONS.map((item) => {
              const checked = selectedSpecIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={Boolean(specFeedback?.isCorrect)}
                  onClick={() => toggleSpecArtifact(item.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                    checked
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="whitespace-nowrap shrink-0 text-xs font-medium text-blue-700">
                    {checked ? 'Dipilih' : 'Pilih'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!specFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={verifySpecification}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Kunci Dokumen Spesifikasi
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
          </div>

          {specFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                specFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {specFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{specFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
