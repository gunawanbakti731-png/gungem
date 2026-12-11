import { ShieldCheck, Wrench, Zap } from 'lucide-react';
import { CaseProductivityMeters } from '../../data/caseToolkitCurriculum';

interface CaseProductivityMeterProps {
  meters: CaseProductivityMeters;
}

function getStatusMeta(value: number): { label: string; barClass: string; textClass: string } {
  if (value >= 75) {
    return {
      label: 'Optimal',
      barClass: 'bg-blue-600',
      textClass: 'text-blue-700',
    };
  }
  if (value >= 50) {
    return {
      label: 'Perlu Penertiban',
      barClass: 'bg-amber-500',
      textClass: 'text-amber-700',
    };
  }
  return {
    label: 'Kritis',
    barClass: 'bg-red-600',
    textClass: 'text-red-700',
  };
}

export function CaseProductivityMeter({ meters }: CaseProductivityMeterProps) {
  const prodMeta = getStatusMeta(meters.productivity);
  const qualMeta = getStatusMeta(meters.quality);
  const avg = Math.round((meters.productivity + meters.quality) / 2);
  const avgMeta = getStatusMeta(avg);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <Wrench className="h-4 w-4 text-blue-600" />
          <span>Productivity &amp; Quality Meter</span>
        </div>
        <span className={`text-xs font-semibold tabular-nums ${avgMeta.textClass}`}>
          Kesiapan Bengkel: {avg}% · {avgMeta.label}
        </span>
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              Produktivitas Tim
            </span>
            <span className={`font-semibold tabular-nums ${prodMeta.textClass}`}>
              {meters.productivity}% · {prodMeta.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${prodMeta.barClass}`}
              style={{ width: `${meters.productivity}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
              Kualitas &amp; Kendali
            </span>
            <span className={`font-semibold tabular-nums ${qualMeta.textClass}`}>
              {meters.quality}% · {qualMeta.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${qualMeta.barClass}`}
              style={{ width: `${meters.quality}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
