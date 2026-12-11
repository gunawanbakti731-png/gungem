import { Cpu, ShieldCheck, ShieldAlert } from 'lucide-react';
import { OsSystemMeters } from '../../data/osEcosystemCurriculum';

interface OsSystemMeterProps {
  meters: OsSystemMeters;
}

function getStatusMeta(value: number): { label: string; barClass: string; textClass: string } {
  if (value >= 75) {
    return {
      label: 'Terkendali',
      barClass: 'bg-blue-600',
      textClass: 'text-blue-700',
    };
  }
  if (value >= 50) {
    return {
      label: 'Waspada',
      barClass: 'bg-amber-500',
      textClass: 'text-amber-700',
    };
  }
  return {
    label: 'Rentan',
    barClass: 'bg-red-600',
    textClass: 'text-red-700',
  };
}

export function OsSystemMeter({ meters }: OsSystemMeterProps) {
  const stabMeta = getStatusMeta(meters.stability);
  const secMeta = getStatusMeta(meters.security);
  const avg = Math.round((meters.stability + meters.security) / 2);
  const avgMeta = getStatusMeta(avg);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <Cpu className="h-4 w-4 text-blue-600" />
          <span>Kernel Stability &amp; Ecosystem Security</span>
        </div>
        <span className={`text-xs font-semibold tabular-nums ${avgMeta.textClass}`}>
          Status Inti OS: {avg}% · {avgMeta.label}
        </span>
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Cpu className="h-3.5 w-3.5 text-amber-500" />
              Stabilitas Kernel &amp; Sumber Daya
            </span>
            <span className={`font-semibold tabular-nums ${stabMeta.textClass}`}>
              {meters.stability}% · {stabMeta.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${stabMeta.barClass}`}
              style={{ width: `${meters.stability}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              {meters.security >= 50 ? (
                <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
              ) : (
                <ShieldAlert className="h-3.5 w-3.5 text-red-600" />
              )}
              Keamanan Isolasi &amp; Izin Akses
            </span>
            <span className={`font-semibold tabular-nums ${secMeta.textClass}`}>
              {meters.security}% · {secMeta.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${secMeta.barClass}`}
              style={{ width: `${meters.security}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
