import { AlertCircle, ArrowRight, CheckCircle2, Database, HardDrive, Layers, Zap } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_ARCHIVE_TABLE, STAGE1_MEMORY_CARDS } from '../../data/curriculum';

interface Stage1MemoryProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

type TableTarget = 'FIELD' | 'RECORD' | 'TABLE';

const TABLE_TASKS: { target: TableTarget; prompt: string; successText: string }[] = [
  {
    target: 'FIELD',
    prompt: 'Klik salah satu nama kolom (atribut) di header tabel untuk menandai elemen FIELD.',
    successText: 'Tepat! Header kolom seperti Kode_Buku atau Judul_Buku disebut Field (Atribut).',
  },
  {
    target: 'RECORD',
    prompt: 'Klik salah satu baris data lengkap milik sebuah buku untuk menandai elemen RECORD.',
    successText: 'Benar! Satu baris utuh berisi gabungan nilai field untuk satu buku disebut Record.',
  },
  {
    target: 'TABLE',
    prompt: 'Klik tombol "Tandai Seluruh Tabel" di bawah untuk mengidentifikasi elemen TABEL / FILE.',
    successText: 'Sempurna! Kumpulan seluruh record dan field sejenis membentuk satu Tabel / File.',
  },
];

export function Stage1Memory({ onCorrect, onMistake, onCompleteStage }: Stage1MemoryProps) {
  const [subStep, setSubStep] = useState<'SORT_MEMORY' | 'INSPECT_TABLE'>('SORT_MEMORY');
  const [cardIndex, setCardIndex] = useState(0);
  const [sortedFeedback, setSortedFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);
  const [solvedCards, setSolvedCards] = useState<string[]>([]);

  const [tableTaskIndex, setTableTaskIndex] = useState(0);
  const [highlightedCol, setHighlightedCol] = useState<string | null>(null);
  const [highlightedRow, setHighlightedRow] = useState<string | null>(null);
  const [highlightAllTable, setHighlightAllTable] = useState(false);
  const [tableFeedback, setTableFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeCard = STAGE1_MEMORY_CARDS[cardIndex];
  const activeTableTask = TABLE_TASKS[tableTaskIndex];

  function handleSortChoice(choice: 'VOLATILE' | 'DATABASE') {
    if (!activeCard || sortedFeedback?.isCorrect) return;

    if (choice === activeCard.target) {
      setSortedFeedback({ isCorrect: true, message: activeCard.explanation });
      setSolvedCards((prev) => [...prev, activeCard.id]);
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSortedFeedback({
        isCorrect: false,
        message: `Belum tepat. ${activeCard.explanation}`,
      });
    }
  }

  function handleNextCard() {
    setSortedFeedback(null);
    if (cardIndex + 1 < STAGE1_MEMORY_CARDS.length) {
      setCardIndex((i) => i + 1);
    } else {
      setSubStep('INSPECT_TABLE');
    }
  }

  function handleTableInteraction(type: TableTarget, detail?: string) {
    if (!activeTableTask || tableFeedback?.isCorrect) return;

    if (type === 'FIELD') {
      setHighlightedCol(detail ?? 'Judul_Buku');
      setHighlightedRow(null);
      setHighlightAllTable(false);
    } else if (type === 'RECORD') {
      setHighlightedRow(detail ?? 'APL.0001');
      setHighlightedCol(null);
      setHighlightAllTable(false);
    } else {
      setHighlightAllTable(true);
      setHighlightedCol(null);
      setHighlightedRow(null);
    }

    if (type === activeTableTask.target) {
      setTableFeedback({ isCorrect: true, message: activeTableTask.successText });
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setTableFeedback({
        isCorrect: false,
        message:
          activeTableTask.target === 'FIELD'
            ? 'Yang diminta adalah FIELD (judul kolom di bagian paling atas tabel).'
            : activeTableTask.target === 'RECORD'
              ? 'Yang diminta adalah RECORD (satu baris data lengkap di dalam isi tabel).'
              : 'Gunakan tombol "Tandai Seluruh Tabel" untuk memilih keseluruhan struktur berkas.',
      });
    }
  }

  function handleNextTableTask() {
    setTableFeedback(null);
    setHighlightedCol(null);
    setHighlightedRow(null);
    setHighlightAllTable(false);

    if (tableTaskIndex + 1 < TABLE_TASKS.length) {
      setTableTaskIndex((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore + 50);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 1 · Ruang Memori & Lemari Arsip</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'SORT_MEMORY'
              ? 'Bagian 1: Selamatkan Data Sebelum Daya Padam'
              : 'Bagian 2: Kenali Elemen Dasar Tabel Arsip'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Tahap {subStep === 'SORT_MEMORY' ? 1 : 2} dari 2
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'SORT_MEMORY' && activeCard && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
                  <Zap className="h-4 w-4" />
                  Simulasi Pemadaman Sektor
                </span>
                <span>
                  Berkas {cardIndex + 1} dari {STAGE1_MEMORY_CARDS.length}
                </span>
              </div>

              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {activeCard.label}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeCard.detail}</p>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-800">
                Termasuk jenis penyimpanan manakah berkas di atas?
              </p>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={Boolean(sortedFeedback?.isCorrect)}
                  onClick={() => handleSortChoice('VOLATILE')}
                  className="flex flex-col items-start gap-1.5 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-amber-400 hover:bg-amber-50/50 disabled:opacity-60"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <HardDrive className="h-4 w-4 text-amber-600" />
                    Memori Sementara (Volatile)
                  </span>
                  <span className="text-xs text-slate-600">
                    RAM / buffer sementara yang hilang saat program atau listrik mati.
                  </span>
                </button>

                <button
                  type="button"
                  disabled={Boolean(sortedFeedback?.isCorrect)}
                  onClick={() => handleSortChoice('DATABASE')}
                  className="flex flex-col items-start gap-1.5 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50/50 disabled:opacity-60"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Database className="h-4 w-4 text-blue-600" />
                    Basis Data Permanen
                  </span>
                  <span className="text-xs text-slate-600">
                    Lemari arsip digital terstruktur pada penyimpanan jangka panjang.
                  </span>
                </button>
              </div>

              {sortedFeedback && (
                <div
                  className={`mt-5 rounded-lg border p-4 text-sm ${
                    sortedFeedback.isCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {sortedFeedback.isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    )}
                    <div className="flex-1 space-y-3">
                      <p className="leading-relaxed">{sortedFeedback.message}</p>
                      {sortedFeedback.isCorrect && (
                        <button
                          type="button"
                          onClick={handleNextCard}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                          {cardIndex + 1 < STAGE1_MEMORY_CARDS.length
                            ? 'Berkas Berikutnya'
                            : 'Lanjut ke Inspeksi Tabel'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Status Pemilahan Berkas
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Pisahkan data yang rentan hilang dari data arsip permanen.
            </p>
            <ul className="mt-4 space-y-2.5">
              {STAGE1_MEMORY_CARDS.map((item, idx) => {
                const done = solvedCards.includes(item.id);
                const active = idx === cardIndex;
                return (
                  <li
                    key={item.id}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs ${
                      done
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : active
                          ? 'border-blue-300 bg-blue-50 text-blue-900 font-medium'
                          : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <span className="truncate pr-2">{item.label}</span>
                    <span className="shrink-0 font-semibold">
                      {done ? (item.target === 'VOLATILE' ? 'Volatile' : 'Basis Data') : active ? 'Aktif' : 'Menunggu'}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {subStep === 'INSPECT_TABLE' && activeTableTask && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-blue-700 tabular-nums">
                Tugas Inspeksi {tableTaskIndex + 1} dari {TABLE_TASKS.length}
              </p>
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {activeTableTask.prompt}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleTableInteraction('TABLE')}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${
                highlightAllTable
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              <Layers className="h-4 w-4" />
              Tandai Seluruh Tabel (TBuku)
            </button>
          </div>

          <div
            className={`overflow-x-auto rounded-xl border transition-colors ${
              highlightAllTable
                ? 'border-blue-600 ring-2 ring-blue-200'
                : 'border-slate-200'
            }`}
          >
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100">
                  {(['Kode_Buku', 'Judul_Buku', 'Nm_Pengarang', 'Penerbit', 'ID_Kategori'] as const).map(
                    (col) => {
                      const isColActive = highlightedCol === col || highlightAllTable;
                      return (
                        <th key={col} className="p-0">
                          <button
                            type="button"
                            onClick={() => handleTableInteraction('FIELD', col)}
                            className={`flex w-full items-center justify-between px-4 py-3 text-left font-mono text-xs font-semibold transition-colors ${
                              isColActive
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-800 hover:bg-blue-100 hover:text-blue-900'
                            }`}
                          >
                            <span>{col}</span>
                          </button>
                        </th>
                      );
                    }
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SAMPLE_ARCHIVE_TABLE.map((row) => {
                  const isRowActive = highlightedRow === row.Kode_Buku || highlightAllTable;
                  return (
                    <tr
                      key={row.Kode_Buku}
                      onClick={() => handleTableInteraction('RECORD', row.Kode_Buku)}
                      className={`cursor-pointer transition-colors ${
                        isRowActive ? 'bg-amber-50' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <td
                        className={`px-4 py-3 font-mono text-xs tabular-nums ${
                          highlightedCol === 'Kode_Buku' ? 'bg-blue-50 font-semibold text-blue-900' : 'text-slate-800'
                        }`}
                      >
                        {row.Kode_Buku}
                      </td>
                      <td
                        className={`px-4 py-3 text-slate-800 ${
                          highlightedCol === 'Judul_Buku' ? 'bg-blue-50 font-semibold text-blue-900' : ''
                        }`}
                      >
                        {row.Judul_Buku}
                      </td>
                      <td
                        className={`px-4 py-3 text-slate-700 ${
                          highlightedCol === 'Nm_Pengarang' ? 'bg-blue-50 font-semibold text-blue-900' : ''
                        }`}
                      >
                        {row.Nm_Pengarang}
                      </td>
                      <td
                        className={`px-4 py-3 text-slate-700 ${
                          highlightedCol === 'Penerbit' ? 'bg-blue-50 font-semibold text-blue-900' : ''
                        }`}
                      >
                        {row.Penerbit}
                      </td>
                      <td
                        className={`px-4 py-3 font-mono text-xs ${
                          highlightedCol === 'ID_Kategori' ? 'bg-blue-50 font-semibold text-blue-900' : 'text-slate-700'
                        }`}
                      >
                        {row.ID_Kategori}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {tableFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                tableFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {tableFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{tableFeedback.message}</p>
                  {tableFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNextTableTask}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      {tableTaskIndex + 1 < TABLE_TASKS.length
                        ? 'Lanjut Tugas Inspeksi Berikutnya'
                        : 'Selesaikan Pos 1'}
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
