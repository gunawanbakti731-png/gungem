import { AlertTriangle, ArrowRight, CheckCircle2, Heart, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { TECH_STAGE4_ELEMENTS } from '../../data/techTrendsCurriculum';

interface TechStage4ElementsProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function TechStage4Elements({
  onCorrect,
  onMistake,
  onCompleteStage,
}: TechStage4ElementsProps) {
  // Players assign each element into FORMAL or DRAMATIS slots, plus "Pemain" is pre-mounted as the shared core!
  const [placements, setPlacements] = useState<Record<string, 'FORMAL' | 'DRAMATIS'>>({});
  const [selectedId, setSelectedId] = useState<string>(TECH_STAGE4_ELEMENTS[0].id);
  const [protoStatus, setProtoStatus] = useState<{
    type: 'idle' | 'error' | 'success';
    title: string;
    detail: string;
  }>({
    type: 'idle',
    title: 'Prototipe Belum Dijalankan',
    detail:
      'Pasangkan seluruh elemen ke panel Elemen Formal (7 komponen + Pemain) dan Elemen Dramatis (3 komponen + Pemain), lalu tekan "Jalankan Prototipe Gim".',
  });

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const selectedItem = TECH_STAGE4_ELEMENTS.find((e) => e.id === selectedId);

  function assignTo(group: 'FORMAL' | 'DRAMATIS') {
    if (!selectedItem || completed) return;

    if (selectedItem.group === group) {
      const alreadyPlaced = placements[selectedItem.id] === group;
      setPlacements((prev) => ({ ...prev, [selectedItem.id]: group }));
      if (!alreadyPlaced) {
        setStageScore((s) => s + 20);
        onCorrect(20);
      }

      // Auto-advance selection to next unassigned item
      const nextUnassigned = TECH_STAGE4_ELEMENTS.find(
        (el) => el.id !== selectedItem.id && !placements[el.id]
      );
      if (nextUnassigned) {
        setSelectedId(nextUnassigned.id);
      }
      setProtoStatus({
        type: 'idle',
        title: `${selectedItem.name} Dipasang`,
        detail: `Berhasil ditempatkan ke ${group === 'FORMAL' ? 'Elemen Formal' : 'Elemen Dramatis'}.`,
      });
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setProtoStatus({
        type: 'error',
        title: `Penempatan Kurang Tepat untuk ${selectedItem.name}`,
        detail:
          group === 'FORMAL'
            ? `${selectedItem.name} membangun keterlibatan emosi sehingga masuk Elemen Dramatis, bukan struktur aturan Formal.`
            : `${selectedItem.name} merupakan kerangka struktural wajib pembentuk gim sehingga termasuk Elemen Formal.`,
      });
    }
  }

  function handleRunPrototype() {
    const formalRequired = TECH_STAGE4_ELEMENTS.filter((e) => e.group === 'FORMAL');
    const dramaticRequired = TECH_STAGE4_ELEMENTS.filter((e) => e.group === 'DRAMATIS');

    const missingFormal = formalRequired.filter((e) => placements[e.id] !== 'FORMAL');
    const missingDramatic = dramaticRequired.filter((e) => placements[e.id] !== 'DRAMATIS');

    if (missingFormal.length > 0) {
      setProtoStatus({
        type: 'error',
        title: 'Prototipe Gagal Dijalankan: Elemen Formal Belum Lengkap!',
        detail: `Gim belum sah memiliki struktur lengkap. Masih kurang ${missingFormal.length} Elemen Formal (${missingFormal
          .map((m) => m.name.split(' ')[0])
          .join(', ')}).`,
      });
      return;
    }

    if (missingDramatic.length > 0) {
      setProtoStatus({
        type: 'error',
        title: 'Elemen Formal Lengkap, Namun Elemen Dramatis Belum Terpasang',
        detail: `Gim sudah memiliki struktur aturan sah, tetapi masih perlu ${missingDramatic
          .map((m) => m.name.split(' ')[0])
          .join(', ')} agar emosi pemain ikut terlibat.`,
      });
      return;
    }

    setCompleted(true);
    setStageScore((s) => s + 80);
    onCorrect(80);
    setProtoStatus({
      type: 'success',
      title: 'Prototipe Gim Berhasil Dijalankan!',
      detail:
        'Seluruh 8 Elemen Formal (Pemain, Tujuan, Aturan, Prosedur, Sumber Daya, Konflik, Batasan, Hasil) dan 4 Elemen Dramatis (Pemain, Tantangan, Karakter, Motif) aktif selaras!',
    });
  }

  const placedFormal = TECH_STAGE4_ELEMENTS.filter(
    (e) => e.group === 'FORMAL' && placements[e.id] === 'FORMAL'
  );
  const placedDramatis = TECH_STAGE4_ELEMENTS.filter(
    (e) => e.group === 'DRAMATIS' && placements[e.id] === 'DRAMATIS'
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 4 · Ruang Arsitek Gim</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Rakit Elemen Formal vs Elemen Dramatis Prototipe
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Terpasang: {Object.keys(placements).length}/{TECH_STAGE4_ELEMENTS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {protoStatus.type !== 'idle' && (
        <div
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            protoStatus.type === 'error'
              ? 'border-red-300 bg-red-50 text-red-950'
              : 'border-emerald-300 bg-emerald-50 text-emerald-950'
          }`}
        >
          {protoStatus.type === 'error' ? (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          )}
          <div>
            <p className="font-semibold">{protoStatus.title}</p>
            <p className="mt-1 text-xs leading-relaxed opacity-90">{protoStatus.detail}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Component Selector */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <h2 className="font-display text-base font-semibold text-slate-900">
            1. Pilih Komponen Gim
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {TECH_STAGE4_ELEMENTS.map((el) => {
              const placed = Boolean(placements[el.id]);
              const active = selectedId === el.id;
              return (
                <button
                  key={el.id}
                  type="button"
                  disabled={placed}
                  onClick={() => setSelectedId(el.id)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    placed
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : active
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {el.name.split(' (')[0]}
                </button>
              );
            })}
          </div>

          {selectedItem && !placements[selectedItem.id] && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-bold text-slate-900">{selectedItem.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {selectedItem.description}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => assignTo('FORMAL')}
                  className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Pasang ke Formal
                </button>
                <button
                  type="button"
                  onClick={() => assignTo('DRAMATIS')}
                  className="rounded-lg bg-amber-500 px-3 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                >
                  Pasang ke Dramatis
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Formal vs Dramatic Blueprint */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-xl border border-blue-200 bg-white p-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-800">
                <ShieldCheck className="h-4 w-4" />
                Elemen Formal ({placedFormal.length + 1}/8)
              </span>
              <span className="text-xs text-slate-500">Struktur Wajib</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li className="rounded border border-blue-200 bg-blue-50 px-3 py-2 font-semibold text-blue-900">
                Pemain (Pelaku Aturan · Inti)
              </li>
              {placedFormal.map((item) => (
                <li
                  key={item.id}
                  className="rounded border border-slate-200 bg-slate-50 px-3 py-2 font-medium text-slate-800"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-white p-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700">
                <Heart className="h-4 w-4" />
                Elemen Dramatis ({placedDramatis.length + 1}/4)
              </span>
              <span className="text-xs text-slate-500">Keterlibatan Emosi</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li className="rounded border border-amber-200 bg-amber-50 px-3 py-2 font-semibold text-amber-950">
                Pemain (Subjek Emosi · Inti)
              </li>
              {placedDramatis.map((item) => (
                <li
                  key={item.id}
                  className="rounded border border-slate-200 bg-slate-50 px-3 py-2 font-medium text-slate-800"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={completed}
            onClick={handleRunPrototype}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300"
          >
            <Play className="h-4 w-4" />
            Jalankan Prototipe Gim
          </button>
          <button
            type="button"
            onClick={() => {
              setPlacements({});
              setCompleted(false);
              setSelectedId(TECH_STAGE4_ELEMENTS[0].id);
              setProtoStatus({
                type: 'idle',
                title: 'Prototipe Direset',
                detail: 'Silakan uji kembali pemasangan Elemen Formal dan Dramatis.',
              });
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <button
          type="button"
          disabled={!completed}
          onClick={() => onCompleteStage(mistakes, stageScore)}
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
        >
          Selesaikan Pos 4
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
