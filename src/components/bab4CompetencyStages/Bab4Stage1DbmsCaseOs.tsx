import { ArrowRight, CheckCircle2, Database, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  BAB4_STAGE1_CHALLENGES,
  Bab4MasteryMeters,
} from '../../data/bab4CompetencyCurriculum';
import { Bab4Meter } from './Bab4Meter';

interface Bab4Stage1DbmsCaseOsProps {
  meters: Bab4MasteryMeters;
  onUpdateMeters: (delta: Bab4MasteryMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

type RefTab = 'DBMS_DDL' | 'CASE_TOOLS' | 'OS_STAND_ALONE';

export function Bab4Stage1DbmsCaseOs({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: Bab4Stage1DbmsCaseOsProps) {
  const [tab, setTab] = useState<RefTab>('DBMS_DDL');
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = BAB4_STAGE1_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);

    if (opt.isCorrect) {
      onCorrect(55);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < BAB4_STAGE1_CHALLENGES.length - 1) {
      setIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Database className="h-4 w-4 text-blue-600" />
            Pos 1 · Ruang Basis Data &amp; Piranti CASE
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{BAB4_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Audit DBMS, SQL DDL, Keuntungan CASE Tools &amp; Sistem Operasi Stand Alone
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pastikan pemahaman Anda akurat mengenai manfaat/tujuan DBMS, peran DDL untuk modifikasi struktur tabel, keunggulan CASE Tools, serta fungsi dan klasifikasi OS stand alone.
        </p>
      </div>

      <Bab4Meter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Database className="h-4 w-4 text-blue-600" />
            Panel Referensi Infrastruktur PLG Bab 4
          </span>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                { id: 'DBMS_DDL', label: 'DBMS & SQL DDL' },
                { id: 'CASE_TOOLS', label: 'Keuntungan CASE' },
                { id: 'OS_STAND_ALONE', label: 'Fungsi & Jenis OS' },
              ] as { id: RefTab; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === item.id
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'DBMS_DDL' && (
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">Manfaat &amp; Tujuan DBMS</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                Akses data lebih mudah &amp; cepat, mampu menangani data dalam jumlah besar, mengurangi/menghilangkan duplikasi serta inkonsistensi data, dan meningkatkan keamanan data (bukan membuat pekerjaan menjadi kompleks).
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3.5">
              <p className="font-bold text-amber-900">SQL Modifikasi Struktur = DDL</p>
              <p className="mt-1 leading-relaxed text-amber-950">
                <strong>Data Definition Language (DDL)</strong> (<code className="font-mono">CREATE, ALTER, DROP</code>) memodifikasi struktur tabel; berbeda dari DML (manipulasi isi baris) maupun DCL (hak akses).
              </p>
            </div>
          </div>
        )}

        {tab === 'CASE_TOOLS' && (
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">Keuntungan Utama CASE Tools</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                Peningkatan produktivitas tim, menghemat biaya pengembangan, peningkatan kualitas produk, peningkatan prosedur pengendalian, dan dokumentasi lebih sederhana.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="font-bold text-slate-900">Pengecualian Penting</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                Administrasi yang semakin kompleks bukanlah keuntungan CASE; sebaliknya CASE merapikan desain, pelacakan, dan dokumentasi proyek PLG.
              </p>
            </div>
          </div>
        )}

        {tab === 'OS_STAND_ALONE' && (
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5">
              <p className="font-bold text-blue-900">Fungsi Sistem Operasi (Bukan CPU)</p>
              <p className="mt-1 leading-relaxed text-slate-700">
                Mengatur sistem kerja komputer, mengelola penyimpanan dan sumber daya, serta menjembatani user dengan program dan perangkat keras. Pusat pemrosesan seluruh perintah secara fisik adalah CPU.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50/60 p-3.5">
              <p className="font-bold text-amber-900">OS Stand Alone vs Lainnya</p>
              <p className="mt-1 leading-relaxed text-amber-950">
                Contoh OS stand alone: <strong>Linux, Windows, Chrome OS</strong>. Adapun <em>Firefox OS</em> dan <em>MeeGo</em> tergolong kategori OS seluler/lainnya.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-blue-700">{current.topicTag}</p>
        <p className="text-sm leading-relaxed text-slate-700">{current.scenario}</p>
        <p className="text-base font-semibold text-slate-900">{current.question}</p>

        <div className="space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isChosen = selectedOptIdx === optIdx;
            const showResult = selectedOptIdx !== null;
            let buttonStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
            if (showResult) {
              if (opt.isCorrect) {
                buttonStyle = 'border-emerald-400 bg-emerald-50 text-emerald-950';
              } else if (isChosen) {
                buttonStyle = 'border-red-400 bg-red-50 text-red-950';
              } else {
                buttonStyle = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }
            return (
              <button
                key={opt.label}
                type="button"
                disabled={selectedOptIdx !== null}
                onClick={() => handleSelect(optIdx)}
                className={`flex w-full items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${buttonStyle}`}
              >
                <span className="font-medium leading-relaxed">{opt.label}</span>
                {showResult && opt.isCorrect && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                )}
                {showResult && isChosen && !opt.isCorrect && (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`rounded-lg border p-4 text-sm ${
              chosenOption.isCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <p className="font-semibold">
              {chosenOption.isCorrect
                ? 'Analisis DBMS, CASE & OS Tepat (+55 XP)'
                : 'Analisis Belum Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < BAB4_STAGE1_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Lanjut ke Pos 2'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
