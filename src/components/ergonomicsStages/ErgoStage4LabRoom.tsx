import { AlertCircle, ArrowRight, Building2, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { useState } from 'react';
import { LAB_ROOM_INSPECTIONS } from '../../data/ergonomicsCurriculum';

interface ErgoStage4LabRoomProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function ErgoStage4LabRoom({
  onCorrect,
  onMistake,
  onCompleteStage,
}: ErgoStage4LabRoomProps) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<'LAYAK' | 'TIDAK_LAYAK' | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeItem = LAB_ROOM_INSPECTIONS[idx];

  function verifyVerdict() {
    if (!activeItem || feedback?.isCorrect) return;
    if (!picked) {
      setFeedback({
        isCorrect: false,
        message: 'Tentukan apakah kandidat ruang lab tersebut Layak atau Tidak Layak digunakan.',
      });
      return;
    }

    if (picked === activeItem.correctVerdict) {
      setFeedback({ isCorrect: true, message: activeItem.explanation });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeedback({
        isCorrect: false,
        message:
          'Keputusan inspeksi belum tepat. Periksa syarat pemilihan ruang (jauh dari area berair, medan listrik/magnet, & proses kimia) serta syarat suhu, kelembaban, debu, getaran, dan gas.',
      });
    }
  }

  function nextInspection() {
    setFeedback(null);
    setPicked(null);
    if (idx + 1 < LAB_ROOM_INSPECTIONS.length) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 4 · Inspeksi Ruang Lab Komputer
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Audit Lokasi &amp; Persyaratan Teknis Laboratorium Komputer
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Ruangan {idx + 1} dari {LAB_ROOM_INSPECTIONS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Room Progress Cards */}
      <div className="grid gap-2 sm:grid-cols-4">
        {LAB_ROOM_INSPECTIONS.map((room, rIdx) => {
          const cleared = rIdx < idx || (rIdx === idx && Boolean(feedback?.isCorrect));
          const current = rIdx === idx;
          return (
            <div
              key={room.id}
              className={`rounded-xl border p-3 text-xs ${
                cleared
                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                  : current
                    ? 'border-blue-500 bg-white font-semibold text-blue-900 ring-2 ring-blue-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
            >
              <p>Kandidat 0{rIdx + 1}</p>
              <p className="mt-0.5 font-normal">
                {cleared ? 'Terinspeksi' : current ? 'Sedang Diaudit' : 'Menunggu'}
              </p>
            </div>
          );
        })}
      </div>

      {activeItem && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Building2 className="h-4 w-4" />
              <span>Kategori Audit: {activeItem.category}</span>
            </div>
            <h2 className="mt-2 text-base font-bold text-slate-900">
              {activeItem.roomCandidate}
            </h2>
            <p className="mt-1.5 text-sm text-slate-700">
              Hasil Observasi Lapangan: {activeItem.observation}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(feedback?.isCorrect)}
              onClick={() => {
                setFeedback(null);
                setPicked('LAYAK');
              }}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                picked === 'LAYAK'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-600'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p>Layak Jadi Lab Komputer</p>
                <p className="text-xs font-normal text-slate-600">
                  Memenuhi syarat pemilihan &amp; teknis ruang
                </p>
              </div>
            </button>

            <button
              type="button"
              disabled={Boolean(feedback?.isCorrect)}
              onClick={() => {
                setFeedback(null);
                setPicked('TIDAK_LAYAK');
              }}
              className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                picked === 'TIDAK_LAYAK'
                  ? 'border-red-600 bg-red-50 text-red-950 ring-1 ring-red-600'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <XCircle className="h-5 w-5 shrink-0 text-red-600" />
              <div>
                <p>Tidak Layak / Ditolak</p>
                <p className="text-xs font-normal text-slate-600">
                  Melanggar standar lokasi / teknis lab komputer
                </p>
              </div>
            </button>
          </div>

          {!feedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyVerdict}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ShieldCheck className="h-4 w-4" />
              Sahkan Hasil Inspeksi
            </button>
          ) : (
            <button
              type="button"
              onClick={nextInspection}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {idx + 1 < LAB_ROOM_INSPECTIONS.length
                ? 'Lanjut ke Ruangan Berikutnya'
                : 'Selesaikan Pos 4'}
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
