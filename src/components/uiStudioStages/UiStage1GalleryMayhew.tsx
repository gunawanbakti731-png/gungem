import { ArrowRight, CheckCircle2, Layers, ShieldCheck, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  MAYHEW_PRINCIPLE_CHALLENGES,
  UI_TYPE_CHALLENGES,
  UiTypeId,
  UiUsabilityMeters,
} from '../../data/uiStudioCurriculum';
import { UiUsabilityMeter } from './UiUsabilityMeter';

interface UiStage1GalleryMayhewProps {
  meters: UiUsabilityMeters;
  onUpdateMeters: (delta: UiUsabilityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

const SEVEN_UI_TYPES: { id: UiTypeId; name: string; summary: string; example: string }[] = [
  {
    id: 'GUI',
    name: '1. GUI',
    summary: 'Tombol, menu, taskbar, & ikon dengan pointer mouse.',
    example: 'Taskbar, Start menu, & notification area Windows.',
  },
  {
    id: 'CLI',
    name: '2. CLI',
    summary: 'Baris perintah teks; lebih cepat untuk perintah tertentu.',
    example: 'MS-DOS, terminal Linux/MacOS.',
  },
  {
    id: 'MENU_DRIVEN',
    name: '3. Menu-Driven',
    summary: 'Opsi menu terbatas tanpa perlu tahu detail sistem internal.',
    example: 'Mesin ATM & menu USSD ponsel.',
  },
  {
    id: 'TOUCH',
    name: '4. Touch UI',
    summary: 'Sentuhan langsung pada layar display.',
    example: 'Smartphone & tablet layar sentuh.',
  },
  {
    id: 'VUI',
    name: '5. Voice (VUI)',
    summary: 'Perintah suara, bantu aksesibilitas penglihatan/gerak terbatas.',
    example: 'Asisten virtual, talk-to-text, GPS suara.',
  },
  {
    id: 'FORM_BASED',
    name: '6. Form-Based',
    summary: 'Input data terstruktur melalui formulir & pilihan terbatas.',
    example: 'Formulir kontak web & Google Formulir.',
  },
  {
    id: 'NATURAL_LANGUAGE',
    name: '7. Natural Language',
    summary: 'Interaksi bahasa alami manusia lewat tulisan atau suara.',
    example: 'Google Search, ChatGPT, & chatbot.',
  },
];

export function UiStage1GalleryMayhew({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: UiStage1GalleryMayhewProps) {
  const [phase, setPhase] = useState<'TYPES' | 'MAYHEW'>('TYPES');
  const [inspectedTypeId, setInspectedTypeId] = useState<UiTypeId>('GUI');
  const [typeIdx, setTypeIdx] = useState(0);
  const [selectedTypeOptIdx, setSelectedTypeOptIdx] = useState<number | null>(null);

  const [mayhewIdx, setMayhewIdx] = useState(0);
  const [selectedMayhewOptIdx, setSelectedMayhewOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const inspectedType = SEVEN_UI_TYPES.find((t) => t.id === inspectedTypeId) ?? SEVEN_UI_TYPES[0];
  const currentType = UI_TYPE_CHALLENGES[typeIdx];
  const chosenTypeOption =
    selectedTypeOptIdx !== null ? currentType.options[selectedTypeOptIdx] : null;
  const isTypeCorrect =
    chosenTypeOption !== null && chosenTypeOption.typeId === currentType.correctType;

  const currentMayhew = MAYHEW_PRINCIPLE_CHALLENGES[mayhewIdx];
  const chosenMayhewOption =
    selectedMayhewOptIdx !== null ? currentMayhew.options[selectedMayhewOptIdx] : null;

  const handleSelectTypeOpt = (idx: number) => {
    if (selectedTypeOptIdx !== null) return;
    setSelectedTypeOptIdx(idx);
    const opt = currentType.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.typeId === currentType.correctType) {
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextType = () => {
    setSelectedTypeOptIdx(null);
    if (typeIdx < UI_TYPE_CHALLENGES.length - 1) {
      setTypeIdx((i) => i + 1);
    } else {
      setPhase('MAYHEW');
    }
  };

  const handleSelectMayhewOpt = (idx: number) => {
    if (selectedMayhewOptIdx !== null) return;
    setSelectedMayhewOptIdx(idx);
    const opt = currentMayhew.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(70);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNextMayhew = () => {
    setSelectedMayhewOptIdx(null);
    if (mayhewIdx < MAYHEW_PRINCIPLE_CHALLENGES.length - 1) {
      setMayhewIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-blue-700">
            Pos 1 · Galeri 7 Jenis UI &amp; 16 Prinsip Deborah J. Mayhew (2008)
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {phase === 'TYPES'
              ? `Uji Jenis UI ${typeIdx + 1}/${UI_TYPE_CHALLENGES.length}`
              : `Prinsip Mayhew ${mayhewIdx + 1}/${MAYHEW_PRINCIPLE_CHALLENGES.length}`}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          {phase === 'TYPES'
            ? 'Kenali 7 Ragam Antarmuka Pengguna'
            : 'Terapkan 16 Prinsip Perancangan UI Mayhew'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {phase === 'TYPES'
            ? 'Antarmuka pengguna adalah tampilan visual pertama yang bersentuhan dengan user. Gunakan referensi 7 jenis UI di bawah lalu tentukan jenis yang tepat untuk tiap kasus.'
            : 'Ujilah rancangan layar sesuai 16 prinsip Mayhew (konsistensi, WYSIWYG, kontrol pengguna, responsif, kerumitan tersembunyi, dan proteksi kesalahan manusia).'}
        </p>
      </div>

      <UiUsabilityMeter meters={meters} />

      {phase === 'TYPES' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-blue-700">
              <Layers className="h-4 w-4" />
              <span>Galeri Referensi Interaktif 7 Jenis UI (Klik untuk Periksa)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SEVEN_UI_TYPES.map((item) => {
                const active = item.id === inspectedTypeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setInspectedTypeId(item.id)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
              <p className="font-bold text-slate-900">{inspectedType.name}</p>
              <p className="mt-1 text-slate-700">{inspectedType.summary}</p>
              <p className="mt-1 font-medium text-blue-800">{inspectedType.example}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-blue-700">Skenario Identifikasi UI</p>
              <span className="text-xs font-medium text-slate-500">{currentType.exampleClue}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">{currentType.scenario}</p>

            <div className="mt-4 space-y-2.5">
              {currentType.options.map((opt, idx) => {
                const selected = selectedTypeOptIdx === idx;
                const showCorrect = selectedTypeOptIdx !== null && opt.typeId === currentType.correctType;
                const showWrong = selected && opt.typeId !== currentType.correctType;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={selectedTypeOptIdx !== null}
                    onClick={() => handleSelectTypeOpt(idx)}
                    className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                      showCorrect
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                        : showWrong
                          ? 'border-red-400 bg-red-50 text-red-950'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {chosenTypeOption && (
              <div
                className={`mt-4 rounded-lg border p-4 text-sm ${
                  isTypeCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                <div className="flex items-start gap-2">
                  {isTypeCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <p>{chosenTypeOption.explanation}</p>
                </div>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextType}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    {typeIdx < UI_TYPE_CHALLENGES.length - 1
                      ? 'Skenario Berikutnya'
                      : 'Lanjut ke Prinsip Mayhew'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'MAYHEW' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <ShieldCheck className="h-4 w-4" />
            <span>{currentMayhew.principleNumber}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-800">{currentMayhew.situation}</p>

          <div className="mt-4 space-y-2.5">
            {currentMayhew.options.map((opt, idx) => {
              const selected = selectedMayhewOptIdx === idx;
              const showCorrect = selectedMayhewOptIdx !== null && opt.isCorrect;
              const showWrong = selected && !opt.isCorrect;
              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={selectedMayhewOptIdx !== null}
                  onClick={() => handleSelectMayhewOpt(idx)}
                  className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                    showCorrect
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                      : showWrong
                        ? 'border-red-400 bg-red-50 text-red-950'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {chosenMayhewOption && (
            <div
              className={`mt-4 rounded-lg border p-4 text-sm ${
                chosenMayhewOption.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2">
                {chosenMayhewOption.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
                <p>{chosenMayhewOption.explanation}</p>
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextMayhew}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  {mayhewIdx < MAYHEW_PRINCIPLE_CHALLENGES.length - 1
                    ? 'Kasus Mayhew Berikutnya'
                    : 'Selesaikan Pos 1'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
