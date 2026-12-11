import { Compass, HeartPulse } from 'lucide-react';
import { CompetencyBab1Meters } from '../../data/competencyBab1Curriculum';

interface CompBab1MeterProps {
  meters: CompetencyBab1Meters;
}

export function CompBab1Meter({ meters }: CompBab1MeterProps) {
  const rows = [
    {
      label: 'Competency Meter',
      value: meters.competencyMeter,
      icon: Compass,
      barColor: meters.competencyMeter >= 70 ? 'bg-blue-600' : 'bg-amber-500',
      textColor: meters.competencyMeter >= 70 ? 'text-blue-700' : 'text-amber-700',
    },
    {
      label: 'Accuracy HP',
      value: meters.accuracyHp,
      icon: HeartPulse,
      barColor: meters.accuracyHp >= 70 ? 'bg-amber-500' : 'bg-red-500',
      textColor: meters.accuracyHp >= 70 ? 'text-amber-700' : 'text-red-700',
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
