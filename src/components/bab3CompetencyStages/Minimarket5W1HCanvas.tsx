import { CheckCircle2, ChevronDown, ChevronUp, ClipboardList, Layers } from 'lucide-react';
import { useState } from 'react';
import {
  Canvas5W1HKey,
  MINIMARKET_5W1H_SLOTS,
  Minimarket5W1HState,
} from '../../data/bab3CompetencyCurriculum';

interface Minimarket5W1HCanvasProps {
  canvas: Minimarket5W1HState;
  editableKeys?: Canvas5W1HKey[];
  onSelectSlotValue?: (key: Canvas5W1HKey, value: string, isRecommended: boolean) => void;
  defaultCollapsed?: boolean;
  title?: string;
}

export function Minimarket5W1HCanvas({
  canvas,
  editableKeys = [],
  onSelectSlotValue,
  defaultCollapsed = false,
  title = 'Kanvas Interaktif 5W1H Sistem Penjualan Minimarket',
}: Minimarket5W1HCanvasProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [activeEditKey, setActiveEditKey] = useState<Canvas5W1HKey | null>(null);
  const [slotFeedback, setSlotFeedback] = useState<Record<string, { ok: boolean; msg: string }>>({});

  const filledCount = MINIMARKET_5W1H_SLOTS.filter((s) => canvas[s.key].trim().length > 0).length;
  const isComplete = filledCount === MINIMARKET_5W1H_SLOTS.length;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
            <ClipboardList className="h-4 w-4 text-blue-600" />
            <span>{title}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className={`tabular-nums ${isComplete ? 'text-emerald-700' : 'text-amber-700'}`}>
              Kelengkapan: {filledCount}/6 Pilar ({isComplete ? 'LENGKAP' : 'BERJALAN'})
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Klik kartu pilar yang aktif untuk menyusun atau meninjau rumusan kebutuhan minimarket secara langsung.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          <Layers className="h-3.5 w-3.5 text-blue-600" />
          {collapsed ? 'Tampilkan Kanvas 5W1H' : 'Sembunyikan Kanvas'}
          {collapsed ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
        </button>
      </div>

      {!collapsed && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MINIMARKET_5W1H_SLOTS.map((slot) => {
              const value = canvas[slot.key];
              const isFilled = value.trim().length > 0;
              const isEditable = editableKeys.includes(slot.key) && Boolean(onSelectSlotValue);
              const isEditing = activeEditKey === slot.key;

              return (
                <button
                  key={slot.key}
                  type="button"
                  disabled={!isEditable}
                  onClick={() => {
                    if (!isEditable) return;
                    setActiveEditKey(isEditing ? null : slot.key);
                  }}
                  className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors ${
                    isEditing
                      ? 'border-blue-500 bg-blue-50/50'
                      : isFilled
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : isEditable
                          ? 'border-amber-300 bg-amber-50/40 hover:border-blue-400'
                          : 'border-slate-200 bg-slate-50/70'
                  } ${isEditable ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <div className="space-y-1.5 w-full">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-900">{slot.title}</span>
                      {isFilled ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Terisi
                        </span>
                      ) : (
                        <span className="font-semibold text-amber-700 shrink-0">
                          {isEditable ? 'Klik Susun' : slot.stageOwner}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">{slot.subtitle}</p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isFilled ? 'font-medium text-slate-800' : 'italic text-slate-400'
                      }`}
                    >
                      {isFilled
                        ? value
                        : isEditable
                          ? 'Belum diisi — klik kartu ini atau jawab tantangan di bawah.'
                          : `Akan dilengkapi di ${slot.stageOwner}.`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {activeEditKey && onSelectSlotValue && (
            <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4 space-y-3">
              {(() => {
                const slot = MINIMARKET_5W1H_SLOTS.find((s) => s.key === activeEditKey);
                if (!slot) return null;
                const fb = slotFeedback[slot.key];
                return (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-blue-900">
                        Pilih Rumusan Kanvas untuk {slot.title}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveEditKey(null)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                      >
                        Tutup
                      </button>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {slot.choices.map((choice) => (
                        <button
                          key={choice.label}
                          type="button"
                          onClick={() => {
                            setSlotFeedback((prev) => ({
                              ...prev,
                              [slot.key]: { ok: choice.isRecommended, msg: choice.note },
                            }));
                            onSelectSlotValue(slot.key, choice.label, choice.isRecommended);
                          }}
                          className={`rounded-lg border p-3 text-left text-xs leading-relaxed transition-colors ${
                            canvas[slot.key] === choice.label
                              ? 'border-blue-500 bg-white font-semibold text-slate-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                          }`}
                        >
                          {choice.label}
                        </button>
                      ))}
                    </div>
                    {fb && (
                      <p
                        className={`rounded-md px-3 py-2 text-xs font-medium ${
                          fb.ok
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                            : 'bg-amber-50 text-amber-900 border border-amber-200'
                        }`}
                      >
                        {fb.msg}
                      </p>
                    )}
                  </>
                );
              })()}
            </div>
          )}
        </>
      )}
    </div>
  );
}
