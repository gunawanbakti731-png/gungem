import { Compass, Eye, Sparkles } from 'lucide-react';
import { ReqClarityMeters } from '../../data/requirementsDetectiveCurriculum';

interface ReqClarityMeterProps {
  meters: ReqClarityMeters;
}

function getMeterMeta(value: number): { label: string; barClass: string; textClass: string } {
  if (value >= 75) {
    return {
      label: 'Selaras',
      barClass: 'bg-blue-600',
      textClass: 'text-blue-700',
    };
  }
  if (value >= 50) {
    return {
      label: 'Perlu Penggalian',
      barClass: 'bg-amber-500',
      textClass: 'text-amber-700',
    };
  }
  return {
    label: 'Kabur',
    barClass: 'bg-red-600',
    textClass: 'text-red-700',
  };
}

export function ReqClarityMeter({ meters }: ReqClarityMeterProps) {
  const clarityMeta = getMeterMeta(meters.clarity);
  const alignmentMeta = getMeterMeta(meters.alignment);
  const avg = Math.round((meters.clarity + meters.alignment) / 2);
  const avgMeta = getMeterMeta(avg);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <Compass className="h-4 w-4 text-blue-600" />
          <span>Requirements Clarity &amp; Alignment Meter</span>
        </div>
        <span className={`text-xs font-semibold tabular-nums ${avgMeta.textClass}`}>
          Indeks Kejelasan Sistem: {avg}% · {avgMeta.label}
        </span>
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Eye className="h-3.5 w-3.5 text-blue-600" />
              Requirements Clarity
            </span>
            <span className={`font-semibold tabular-nums ${clarityMeta.textClass}`}>
              {meters.clarity}% · {clarityMeta.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${clarityMeta.barClass}`}
              style={{ width: `${meters.clarity}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Client-System Alignment
            </span>
            <span className={`font-semibold tabular-nums ${alignmentMeta.textClass}`}>
              {meters.alignment}% · {alignmentMeta.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${alignmentMeta.barClass}`}
              style={{ width: `${meters.alignment}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
