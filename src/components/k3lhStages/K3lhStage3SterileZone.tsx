import { AlertCircle, ArrowRight, CheckCircle2, Coffee, Cookie, NotebookPen, ShieldCheck, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { HazardDeskItem, K3LH_DESK_HAZARDS } from '../../data/k3lhLabCurriculum';

interface K3lhStage3SterileZoneProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function K3lhStage3SterileZone({
  onCorrect,
  onMistake,
  onCompleteStage,
}: K3lhStage3SterileZoneProps) {
  const [resolvedIds, setResolvedIds] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const hazardItems = K3LH_DESK_HAZARDS.filter((i) => i.kind !== 'SAFE');
  const clearedHazardsCount = hazardItems.filter((i) => resolvedIds[i.id]).length;
  const totalResolvedCount = K3LH_DESK_HAZARDS.filter((i) => resolvedIds[i.id]).length;
  const allComplete = totalResolvedCount === K3LH_DESK_HAZARDS.length;

  function inspectDeskItem(item: HazardDeskItem, action: 'REMOVE' | 'KEEP') {
    if (resolvedIds[item.id]) return;

    const shouldRemove = item.kind === 'FOOD' || item.kind === 'DRINK';
    const isCorrectAction = (action === 'REMOVE' && shouldRemove) || (action === 'KEEP' && !shouldRemove);

    if (isCorrectAction) {
      setResolvedIds((prev) => ({ ...prev, [item.id]: true }));
      setStageScore((s) => s + 25);
      onCorrect(25);
      setFeedback({ isCorrect: true, message: item.explanation });
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message: shouldRemove
          ? `Berbahaya jika dibiarkan! "${item.label}" dapat ${item.riskSummary.toLowerCase()}. Segera singkirkan dari area komputer.`
          : `"${item.label}" aman berada di meja praktikum. Benda yang wajib disingkirkan hanyalah makanan dan minuman.`,
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 3 · Patroli Zona Steril Makanan &amp; Minuman
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Amankan Meja Lab dari Ancaman Semut &amp; Korsleting Listrik
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Bahaya Diamankan: {clearedHazardsCount}/{hazardItems.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Patrol Rules Banner */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs">
          <p className="font-bold text-amber-900">Bahaya Sisa Makanan</p>
          <p className="mt-1 leading-relaxed text-amber-900/90">
            Remah makanan mengundang semut masuk ke dalam casing atau keyboard, membuat sarang, dan merusak komponen internal.
          </p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs">
          <p className="font-bold text-blue-900">Bahaya Minuman Cair</p>
          <p className="mt-1 leading-relaxed text-blue-900/90">
            Air tumpah atau menetes mengenai perangkat akan merusak komponen serta memicu arus pendek listrik (korsleting) saat dinyalakan.
          </p>
        </div>
      </div>

      {/* Interactive Desk Patrol Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {K3LH_DESK_HAZARDS.map((item) => {
          const done = Boolean(resolvedIds[item.id]);
          const Icon =
            item.kind === 'FOOD' ? Cookie : item.kind === 'DRINK' ? Coffee : NotebookPen;

          return (
            <div
              key={item.id}
              className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                done
                  ? 'border-emerald-300 bg-emerald-50/70'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-blue-700">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon className="h-4 w-4" />
                    <span>{item.location}</span>
                  </span>
                  {done && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                </div>
                <h2 className="font-display mt-2 text-base font-bold text-slate-900">
                  {item.label}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {done ? item.riskSummary : 'Periksa apakah benda ini aman atau harus disingkirkan dari meja komputer.'}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                {done ? (
                  <span className="text-xs font-semibold text-emerald-800">
                    {item.kind === 'SAFE' ? 'Dinyatakan Aman di Meja' : 'Berhasil Disingkirkan'}
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => inspectDeskItem(item, 'REMOVE')}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Singkirkan
                    </button>
                    <button
                      type="button"
                      onClick={() => inspectDeskItem(item, 'KEEP')}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      Aman
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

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

      {allComplete && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onCompleteStage(mistakes, stageScore)}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            Meja Lab Steril · Selesaikan Pos 3
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
