import { ShieldCheck, Siren } from 'lucide-react';
import { K3lhReadinessMeters } from '../../data/k3lhCompetencyCurriculum';

interface K3CompMeterProps {
  meters: K3lhReadinessMeters;
}

export function K3CompMeter({ meters }: K3CompMeterProps) {
  const rows = [
    {
      label: 'Safety Readiness',
      value: meters.safetyReadiness,
      icon: ShieldCheck,
      barColor: meters.safetyReadiness >= 70 ? 'bg-blue-600' : 'bg-amber-500',
      textColor: meters.safetyReadiness >= 70 ? 'text-blue-700' : 'text-amber-700',
    },
    {
      label: 'Emergency Readiness',
      value: meters.emergencyReadiness,
      icon: Siren,
      barColor: meters.emergencyReadiness >= 70 ? 'bg-amber-500' : 'bg-red-500',
      textColor: meters.emergencyReadiness >= 70 ? 'text-amber-700' : 'text-red-700',
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div key={row.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 text-slate-700">
                  <Icon className="h-3.5 w-3.5 text-blue-600" />
                  {row.label}
                </span>
                <span className={`tabular-nums ${row.textColor}`}>{row.value}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${row.barColor}`}
                  style={{ width: `${row.value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
