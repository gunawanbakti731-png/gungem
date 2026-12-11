import { ArrowRight, Briefcase, CheckCircle2, Scale, ShieldAlert, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  COMP_BAB1_STAGE4_CHALLENGES,
  CompetencyBab1Meters,
} from '../../data/competencyBab1Curriculum';
import { CompBab1Meter } from './CompBab1Meter';

interface CompStage4HakiProfessionsProps {
  meters: CompetencyBab1Meters;
  onUpdateMeters: (delta: CompetencyBab1Meters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const PLG_PROFESSIONS = [
  { role: 'System Analyst', task: 'Menganalisis kebutuhan bisnis & arsitektur sistem.' },
  { role: 'Game Artist', task: 'Merancang aset visual karakter, lingkungan, & UI gim.' },
  { role: 'Data Analyst', task: 'Mengolah data pengguna menjadi wawasan terukur.' },
  { role: 'Front End Developer', task: 'Membangun antarmuka pengguna aplikasi web/klien.' },
  { role: 'Peran Manajerial / Kepemimpinan', task: 'Memimpin proyek, koordinasi tim, & mutu rilis.' },
];

export function CompStage4HakiProfessions({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: CompStage4HakiProfessionsProps) {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const current = COMP_BAB1_STAGE4_CHALLENGES[idx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const opt = current.options[optIdx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(75);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (idx < COMP_BAB1_STAGE4_CHALLENGES.length - 1) {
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
            <Scale className="h-4 w-4 text-blue-600" />
            Pos 4 · Balai Hak Cipta, Profesi &amp; Malware
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {idx + 1}/{COMP_BAB1_STAGE4_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Perlindungan Hak Cipta Otomatis, Peta Profesi PLG &amp; Deteksi Malware
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Tinjau alur timbulnya Hak Cipta, pilih lima profesi inti di bidang PLG, serta pahami ancaman perangkat lunak perusak (Malware).
        </p>
      </div>

      <CompBab1Meter meters={meters} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 space-y-2 text-xs">
          <p className="font-bold text-blue-800 flex items-center gap-1.5">
            <Scale className="h-3.5 w-3.5" />
            Prinsip Hak Cipta Otomatis
          </p>
          <p className="text-slate-700 leading-relaxed">
            Hak eksklusif pencipta timbul <span className="font-semibold">secara otomatis</span> (prinsip deklaratif) setelah karya berwujud nyata dan dipublikasikan.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 text-xs">
          <p className="font-bold text-slate-900 flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 text-blue-600" />
            Inspektor Profesi PLG
          </p>
          <div className="flex flex-wrap gap-1">
            {PLG_PROFESSIONS.map((item, rIdx) => (
              <button
                key={item.role}
                type="button"
                onClick={() => setSelectedRoleIdx(rIdx)}
                className={`whitespace-nowrap shrink-0 rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
                  selectedRoleIdx === rIdx
                    ? 'border-blue-500 bg-blue-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300'
                }`}
              >
                {item.role}
              </button>
            ))}
          </div>
          <p className="text-slate-700 leading-relaxed">{PLG_PROFESSIONS[selectedRoleIdx].task}</p>
        </div>

        <div className="rounded-xl border border-amber-300 bg-amber-50/60 p-4 space-y-2 text-xs">
          <p className="font-bold text-amber-900 flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
            Waspada Malware
          </p>
          <p className="text-amber-950 leading-relaxed">
            <span className="font-semibold">Malware</span> adalah perangkat lunak yang dikenal bersifat merusak sistem, mencuri data, atau melumpuhkan operasi komputer.
          </p>
        </div>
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
              {chosenOption.isCorrect ? 'Analisis Balai HAKI Tepat (+75 XP)' : 'Analisis Kurang Tepat'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {idx < COMP_BAB1_STAGE4_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Masuk Sidang Uji Kompetensi (Pos 5)'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
