import { ArrowRight, CheckCircle2, Code2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  CPP_STAGE1_CHALLENGES,
  CppCompilerMeters,
} from '../../data/cppLabCurriculum';
import { CppCompilerMeter } from './CppCompilerMeter';

interface CppStage1DeclarationProps {
  meters: CppCompilerMeters;
  onUpdateMeters: (delta: CppCompilerMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const CODE_TOKENS = [
  {
    id: 'const',
    token: 'const int MAKS = 12;',
    title: 'Konstanta Identifier (const)',
    detail:
      'Identifier MAKS bersifat tetap (konstan). Nilainya 12 tidak bisa diubah saat program berjalan.',
  },
  {
    id: 'int_arr',
    token: 'int a[12];',
    title: 'Array Bilangan Bulat (int)',
    detail:
      'Tipe int menampung bilangan bulat tanpa pecahan. int a[12] menyiapkan 12 elemen indeks 0..11.',
  },
  {
    id: 'float',
    token: 'float rata = 87.5;',
    title: 'Bilangan Riil / Desimal (float)',
    detail:
      'Tipe float menyimpan nilai pecahan berkoma seperti 87.5 agar perhitungan tidak terpotong.',
  },
  {
    id: 'char',
    token: "char grade = 'A';",
    title: 'Karakter Tunggal (char)',
    detail:
      "Tipe char menyimpan tepat satu karakter huruf/simbol diapit tanda kutip tunggal ('A', '+').",
  },
  {
    id: 'bool',
    token: 'bool selesai = false;',
    title: 'Penanda Status Boolean (bool)',
    detail:
      'Tipe bool hanya bernilai true (1) atau false (0); lazim dipakai sebagai penanda apakah proses sudah selesai.',
  },
  {
    id: 'io_loop',
    token: 'for (i = 0; i < 12; i++) { cin >> a[i]; } cout << rata;',
    title: 'Perulangan for · Input cin · Output cout',
    detail:
      'for mengulang pengisian indeks 0..11 lewat cin >> a[i], lalu cout << menampilkan hasilnya ke layar.',
  },
];

export function CppStage1Declaration({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CppStage1DeclarationProps) {
  const [activeTokenId, setActiveTokenId] = useState<string>('int_arr');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const activeToken = CODE_TOKENS.find((t) => t.id === activeTokenId) ?? CODE_TOKENS[0];
  const current = CPP_STAGE1_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(65);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < CPP_STAGE1_CHALLENGES.length - 1) {
      setChallengeIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Code2 className="h-4 w-4 text-blue-600" />
            Pos 1 · Ruang Deklarasi &amp; Identifier C++
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{CPP_STAGE1_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Inspektor Tipe Data Dasar, Array &amp; Identifier
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Klik tiap baris deklarasi C++ di bawah untuk memeriksa fungsi tipe data dan jenis identifier sebelum mengerjakan audit kompilator.
        </p>
      </div>

      <CppCompilerMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <p className="text-xs font-semibold text-slate-600">
              Pilih baris kode C++ untuk diinspeksi:
            </p>
            <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-xs">
              {CODE_TOKENS.map((item) => {
                const isSelected = item.id === activeTokenId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTokenId(item.id)}
                    className={`block w-full rounded px-2.5 py-1.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {item.token}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-blue-700">Detail Inspeksi</p>
              <h3 className="font-display mt-1 text-base font-bold text-slate-900">
                {activeToken.title}
              </h3>
              <p className="mt-2 font-mono text-xs font-semibold text-amber-800">
                {activeToken.token}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{activeToken.detail}</p>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Ingat: variabel dapat berubah lewat `=`, sedangkan `const` terkunci tetap.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.focusTag}</p>
        <p className="text-base font-semibold leading-relaxed text-slate-900">{current.question}</p>

        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200">
          {current.codeSnippet}
        </pre>

        <div className="space-y-2.5">
          {current.options.map((opt, idx) => {
            const isChosen = selectedOptIdx === idx;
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
                onClick={() => handleSelect(idx)}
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
              {chosenOption.isCorrect ? 'Analisis Tepat (+65 XP)' : 'Perlu Ketelitian Tipe Data'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < CPP_STAGE1_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 1'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
