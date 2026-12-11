import { AlertCircle, ArrowRight, CheckCircle2, GitFork, Network, Table2, Terminal } from 'lucide-react';
import { useState } from 'react';
import { STAGE3_MODEL_QUESTIONS, STAGE3_SQL_CARDS } from '../../data/curriculum';

interface Stage3ModelsSqlProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function Stage3ModelsSql({ onCorrect, onMistake, onCompleteStage }: Stage3ModelsSqlProps) {
  const [phase, setPhase] = useState<'MODELS' | 'SQL'>('MODELS');
  const [modelIdx, setModelIdx] = useState(0);
  const [modelFeedback, setModelFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [sqlIdx, setSqlIdx] = useState(0);
  const [sqlFeedback, setSqlFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [classifiedSql, setClassifiedSql] = useState<Record<'DDL' | 'DML' | 'DCL', string[]>>({
    DDL: [],
    DML: [],
    DCL: [],
  });

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeModelQ = STAGE3_MODEL_QUESTIONS[modelIdx];
  const activeSqlCard = STAGE3_SQL_CARDS[sqlIdx];

  function handleModelSelect(model: 'RDBMS' | 'HIERARCHICAL' | 'NETWORK') {
    if (!activeModelQ || modelFeedback?.isCorrect) return;
    if (model === activeModelQ.correctModel) {
      setModelFeedback({ isCorrect: true, message: activeModelQ.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setModelFeedback({
        isCorrect: false,
        message: 'Belum sesuai dengan karakteristik struktur datanya. Cermati hubungan tabel, pohon tunggal, atau graf multi-induk.',
      });
    }
  }

  function nextModel() {
    setModelFeedback(null);
    if (modelIdx + 1 < STAGE3_MODEL_QUESTIONS.length) {
      setModelIdx((i) => i + 1);
    } else {
      setPhase('SQL');
    }
  }

  function handleSqlGroup(group: 'DDL' | 'DML' | 'DCL') {
    if (!activeSqlCard || sqlFeedback?.isCorrect) return;
    if (group === activeSqlCard.group) {
      setSqlFeedback({ isCorrect: true, message: activeSqlCard.explanation });
      setClassifiedSql((prev) => ({
        ...prev,
        [group]: [...prev[group], activeSqlCard.keyword],
      }));
      setStageScore((s) => s + 16);
      onCorrect(16);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSqlFeedback({
        isCorrect: false,
        message: `Belum tepat. Ingat: DDL mengatur struktur objek, DML mengolah isi baris data, dan DCL mengatur hak akses.`,
      });
    }
  }

  function nextSql() {
    setSqlFeedback(null);
    if (sqlIdx + 1 < STAGE3_SQL_CARDS.length) {
      setSqlIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 3 · Labirin Model & Mantra SQL</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {phase === 'MODELS'
              ? 'Bagian 1: Pilih Jalur Model DBMS yang Tepat'
              : 'Bagian 2: Klasifikasikan Perintah SQL (DDL · DML · DCL)'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {phase === 'MODELS' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {phase === 'MODELS' && activeModelQ && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="text-xs font-medium text-slate-500 tabular-nums">
            Kasus Model Data {modelIdx + 1} dari {STAGE3_MODEL_QUESTIONS.length}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              {activeModelQ.prompt}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <button
              type="button"
              disabled={Boolean(modelFeedback?.isCorrect)}
              onClick={() => handleModelSelect('RDBMS')}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-500 hover:bg-blue-50/50 disabled:opacity-60"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <Table2 className="h-5 w-5" />
              </div>
              <span className="mt-3 text-base font-semibold text-slate-900">Relational DBMS</span>
              <span className="mt-1 text-xs leading-relaxed text-slate-600">
                Tabel dua dimensi (baris & kolom) yang berelasi dengan kunci Primary/Foreign dan SQL.
              </span>
            </button>

            <button
              type="button"
              disabled={Boolean(modelFeedback?.isCorrect)}
              onClick={() => handleModelSelect('HIERARCHICAL')}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-amber-500 hover:bg-amber-50/50 disabled:opacity-60"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                <GitFork className="h-5 w-5" />
              </div>
              <span className="mt-3 text-base font-semibold text-slate-900">Hierarchical DBMS</span>
              <span className="mt-1 text-xs leading-relaxed text-slate-600">
                Struktur pohon terbalik (parent-child); setiap anak hanya terhubung ke satu induk.
              </span>
            </button>

            <button
              type="button"
              disabled={Boolean(modelFeedback?.isCorrect)}
              onClick={() => handleModelSelect('NETWORK')}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-slate-500 hover:bg-slate-100/70 disabled:opacity-60"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-200 text-slate-700">
                <Network className="h-5 w-5" />
              </div>
              <span className="mt-3 text-base font-semibold text-slate-900">Network DBMS</span>
              <span className="mt-1 text-xs leading-relaxed text-slate-600">
                Struktur graf atau jaringan fleksibel di mana satu anak boleh memiliki banyak induk.
              </span>
            </button>
          </div>

          {modelFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                modelFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {modelFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{modelFeedback.message}</p>
                  {modelFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextModel}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      {modelIdx + 1 < STAGE3_MODEL_QUESTIONS.length
                        ? 'Kasus Model Berikutnya'
                        : 'Lanjut ke Klasifikasi SQL'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'SQL' && activeSqlCard && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
              <span className="inline-flex items-center gap-1.5 font-medium text-blue-700">
                <Terminal className="h-4 w-4" />
                Perintah SQL {sqlIdx + 1} dari {STAGE3_SQL_CARDS.length}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-900 p-5 text-white">
              <p className="font-mono text-2xl font-bold text-amber-400">{activeSqlCard.keyword}</p>
              <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
                <code>{activeSqlCard.example}</code>
              </pre>
            </div>

            <p className="text-sm font-medium text-slate-800">
              Masukkan kata kunci di atas ke kelompok perintah SQL yang sesuai:
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                disabled={Boolean(sqlFeedback?.isCorrect)}
                onClick={() => handleSqlGroup('DDL')}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50 disabled:opacity-60"
              >
                <span className="font-mono text-sm font-bold text-blue-700">DDL</span>
                <p className="mt-1 text-xs text-slate-600">Data Definition Language (Struktur)</p>
              </button>

              <button
                type="button"
                disabled={Boolean(sqlFeedback?.isCorrect)}
                onClick={() => handleSqlGroup('DML')}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-amber-500 hover:bg-amber-50 disabled:opacity-60"
              >
                <span className="font-mono text-sm font-bold text-amber-700">DML</span>
                <p className="mt-1 text-xs text-slate-600">Data Manipulation Language (Isi Data)</p>
              </button>

              <button
                type="button"
                disabled={Boolean(sqlFeedback?.isCorrect)}
                onClick={() => handleSqlGroup('DCL')}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-slate-500 hover:bg-slate-100 disabled:opacity-60"
              >
                <span className="font-mono text-sm font-bold text-slate-800">DCL</span>
                <p className="mt-1 text-xs text-slate-600">Data Control Language (Hak Akses)</p>
              </button>
            </div>

            {sqlFeedback && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  sqlFeedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {sqlFeedback.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  )}
                  <div className="flex-1 space-y-3">
                    <p>{sqlFeedback.message}</p>
                    {sqlFeedback.isCorrect && (
                      <button
                        type="button"
                        onClick={nextSql}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        {sqlIdx + 1 < STAGE3_SQL_CARDS.length
                          ? 'Perintah SQL Berikutnya'
                          : 'Selesaikan Pos 3'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Lemari Klasifikasi SQL
            </h3>
            {(['DDL', 'DML', 'DCL'] as const).map((group) => (
              <div key={group} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span className="font-mono">{group}</span>
                  <span className="tabular-nums text-slate-500">
                    {classifiedSql[group].length} perintah
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {classifiedSql[group].length === 0 ? (
                    <span className="text-xs text-slate-400">Belum ada kata kunci masuk</span>
                  ) : (
                    classifiedSql[group].map((kw) => (
                      <span
                        key={kw}
                        className="rounded border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-800"
                      >
                        {kw}
                      </span>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
