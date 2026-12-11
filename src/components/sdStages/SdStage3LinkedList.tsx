import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  GitCommitHorizontal,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { SD_STAGE3_CONCEPTS } from '../../data/structureDataCurriculum';

interface SdStage3LinkedListProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const TARGET_DATA_POOL = [3, 5, 15, 1, 25, 8];

export function SdStage3LinkedList({
  onCorrect,
  onMistake,
  onCompleteStage,
}: SdStage3LinkedListProps) {
  const [phase, setPhase] = useState<'CONCEPTS' | 'CHAIN_SIM'>('CONCEPTS');
  const [conceptIdx, setConceptIdx] = useState(0);
  const [conceptFeedback, setConceptFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  // Interactive Single Linked List Visualizer
  const [nodes, setNodes] = useState<number[]>([3, 5, 15]);
  const [isCircular, setIsCircular] = useState<boolean>(false);
  const [selectedValue, setSelectedValue] = useState<number>(1);
  const [opLog, setOpLog] = useState<string>(
    'Rantai awal berisi head -> 3 -> 5 -> 15 -> NULL. Jalankan misi operasi di bawah!'
  );
  const [simStep, setSimStep] = useState<0 | 1 | 2>(0);
  // Mission 0: tambahBelakang(25) and tambahDepan(1) so chain contains 1 and ends with 25
  // Mission 1: hapusDepan() safely using helper pointer, then tambahBelakang(8)
  const [simCompleted, setSimCompleted] = useState(false);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeConcept = SD_STAGE3_CONCEPTS[conceptIdx];

  function handleConceptOption(idx: number) {
    if (!activeConcept || conceptFeedback?.isCorrect) return;
    if (idx === activeConcept.correctIndex) {
      setConceptFeedback({ isCorrect: true, message: activeConcept.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setConceptFeedback({
        isCorrect: false,
        message: `Belum tepat. ${activeConcept.explanation}`,
      });
    }
  }

  function nextConcept() {
    setConceptFeedback(null);
    if (conceptIdx + 1 < SD_STAGE3_CONCEPTS.length) {
      setConceptIdx((i) => i + 1);
    } else {
      setPhase('CHAIN_SIM');
    }
  }

  function handleTambahDepan(val: number) {
    const next = [val, ...nodes];
    setNodes(next);
    setOpLog(
      `tambahTNodeDepan(${val}): Node baru dibuat -> next menunjuk head lama -> head dipindah ke node ${val}.`
    );
    evaluateMission(next, 'TAMBAH_DEPAN');
  }

  function handleTambahBelakang(val: number) {
    const next = [...nodes, val];
    setNodes(next);
    setOpLog(
      `tambahDataBelakang(${val}): Pointer bantu menelusuri sampai node terakhir -> tail->next diarahkan ke node ${val}.`
    );
    evaluateMission(next, 'TAMBAH_BELAKANG');
  }

  function handleHapusDepan() {
    if (nodes.length === 0) {
      setOpLog('isEmpty() == true (head == NULL). Tidak ada node yang bisa dihapus.');
      return;
    }
    const removed = nodes[0];
    const next = nodes.slice(1);
    setNodes(next);
    setOpLog(
      `hapusDepan(): TNode *hapus = head (${removed}); head = head->next; delete hapus; -> rantai tetap tersambung aman!`
    );
    evaluateMission(next, 'HAPUS_DEPAN');
  }

  function evaluateMission(nextNodes: number[], lastOp: string) {
    if (simStep === 0 && nextNodes.includes(1) && nextNodes.includes(25)) {
      setSimStep(1);
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else if (simStep === 1 && lastOp === 'HAPUS_DEPAN' && nextNodes.length >= 1) {
      setSimStep(2);
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else if (simStep === 2 && nextNodes[nextNodes.length - 1] === 8) {
      setSimCompleted(true);
      setStageScore((s) => s + 40);
      onCorrect(40);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 3 · Jembatan Rantai Node</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {phase === 'CONCEPTS'
              ? 'Bagian 1: Anatomi struct TNode & Jenis Linked List'
              : 'Bagian 2: Simulator Rantai Single Linked List'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {phase === 'CONCEPTS' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {phase === 'CONCEPTS' && activeConcept && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-700">
              <GitCommitHorizontal className="h-4 w-4" />
              Pertanyaan Konsep {conceptIdx + 1} dari {SD_STAGE3_CONCEPTS.length}
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-semibold leading-relaxed text-slate-900">
              {activeConcept.prompt}
            </p>
          </div>

          <div className="grid gap-3">
            {activeConcept.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={Boolean(conceptFeedback?.isCorrect)}
                onClick={() => handleConceptOption(idx)}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-medium text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-60"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-slate-300 font-mono text-xs">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          {conceptFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                conceptFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {conceptFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{conceptFeedback.message}</p>
                  {conceptFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextConcept}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      {conceptIdx + 1 < SD_STAGE3_CONCEPTS.length
                        ? 'Pertanyaan Berikutnya'
                        : 'Buka Simulator Rantai Node'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'CHAIN_SIM' && (
        <div className="space-y-6">
          {/* Mission Banner */}
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
            <p className="font-semibold">
              {simCompleted
                ? 'Semua Misi Rantai Node Berhasil Diselesaikan!'
                : simStep === 0
                  ? 'Misi 1: Masukkan nilai 1 ke depan (tambahDepan) dan nilai 25 ke belakang (tambahBelakang).'
                  : simStep === 1
                    ? 'Misi 2: Lepas node terdepan secara aman menggunakan tombol hapusDepan().'
                    : 'Misi 3: Tambahkan nilai 8 ke ujung belakang rantai (tambahBelakang).'}
            </p>
            <p className="mt-1 text-xs text-blue-800">
              Anda juga dapat beralih antara mode Non-Circular dan Circular untuk melihat tujuan pointer next terakhir.
            </p>
          </div>

          {/* Interactive Node Chain Visualizer */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900">
                  Visualisasi Rantai Pointer (<code className="font-mono text-sm">struct TNode</code>)
                </h2>
                <p className="font-mono text-xs text-slate-500">
                  isEmpty(): {nodes.length === 0 ? 'true (head == NULL)' : 'false'} · Jumlah Node: {nodes.length}
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setIsCircular(false)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    !isCircular ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Non-Circular (NULL)
                </button>
                <button
                  type="button"
                  onClick={() => setIsCircular(true)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isCircular ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Circular (→ head)
                </button>
              </div>
            </div>

            {/* Chain Diagram */}
            <div className="mt-5 flex flex-wrap items-center gap-2 overflow-x-auto py-3">
              <div className="rounded-lg border border-blue-600 bg-blue-600 px-3 py-2 font-mono text-xs font-bold text-white shrink-0">
                head
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-blue-600" />

              {nodes.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2 font-mono text-xs font-semibold text-slate-500">
                  NULL
                </div>
              ) : (
                <>
                  {nodes.map((val, idx) => (
                    <div key={`${val}-${idx}`} className="flex items-center gap-2 shrink-0">
                      <div className="flex overflow-hidden rounded-lg border border-slate-300 bg-white shadow-xs">
                        <div className="border-r border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center">
                          <div className="font-mono text-[10px] text-slate-400">nilai</div>
                          <div className="font-mono text-base font-bold text-slate-900 tabular-nums">
                            {val}
                          </div>
                        </div>
                        <div className="flex flex-col items-center justify-center bg-amber-50 px-2.5 py-2">
                          <div className="font-mono text-[10px] text-amber-700">*next</div>
                          <div className="font-mono text-xs font-semibold text-amber-900">
                            {idx === nodes.length - 1 ? (isCircular ? 'head' : 'NULL') : '→'}
                          </div>
                        </div>
                      </div>
                      {idx < nodes.length - 1 && (
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" />
                      )}
                    </div>
                  ))}
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" />
                  <div
                    className={`rounded-lg border px-3 py-2 font-mono text-xs font-bold shrink-0 ${
                      isCircular
                        ? 'border-amber-400 bg-amber-100 text-amber-950'
                        : 'border-slate-300 bg-slate-100 text-slate-700'
                    }`}
                  >
                    {isCircular ? `Kembali ke head (${nodes[0]})` : 'NULL'}
                  </div>
                </>
              )}
            </div>

            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-900 p-3.5 font-mono text-xs text-slate-100">
              {opLog}
            </div>

            {/* Operation Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="node-val-select" className="text-xs font-semibold text-slate-700">
                  Nilai Node:
                </label>
                <select
                  id="node-val-select"
                  value={selectedValue}
                  onChange={(e) => setSelectedValue(Number(e.target.value))}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs font-semibold text-slate-900"
                >
                  {TARGET_DATA_POOL.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => handleTambahDepan(selectedValue)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  tambahDepan({selectedValue})
                </button>
                <button
                  type="button"
                  onClick={() => handleTambahBelakang(selectedValue)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-blue-600 bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  tambahBelakang({selectedValue})
                </button>
                <button
                  type="button"
                  onClick={handleHapusDepan}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  hapusDepan()
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setNodes([3, 5, 15]);
                  setOpLog('Rantai direset ke head -> 3 -> 5 -> 15 -> NULL.');
                }}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset Rantai
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <span className="text-xs text-slate-600">
              {simCompleted
                ? 'Rantai Single Linked List teruji penuh dengan aman!'
                : 'Selesaikan Misi 1–3 pada simulator di atas untuk membuka Pos 4.'}
            </span>
            <button
              type="button"
              disabled={!simCompleted}
              onClick={() => onCompleteStage(mistakes, stageScore)}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              Selesaikan Pos 3
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
