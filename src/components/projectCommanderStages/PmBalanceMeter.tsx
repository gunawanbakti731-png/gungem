import { Clock, Coins, Layers, Triangle } from 'lucide-react';
import { TripleBalance } from '../../data/projectCommanderCurriculum';

interface PmBalanceMeterProps {
  balance: TripleBalance;
}

function getStatusLabel(val: number): { text: string; barClass: string; textClass: string } {
  if (val >= 70) {
    return {
      text: 'Seimbang',
      barClass: 'bg-blue-600',
      textClass: 'text-blue-700',
    };
  }
  if (val >= 45) {
    return {
      text: 'Waspada',
      barClass: 'bg-amber-500',
      textClass: 'text-amber-700',
    };
  }
  return {
    text: 'Kritis',
    barClass: 'bg-red-600',
    textClass: 'text-red-700',
  };
}

export function PmBalanceMeter({ balance }: PmBalanceMeterProps) {
  const scopeMeta = getStatusLabel(balance.scope);
  const timeMeta = getStatusLabel(balance.time);
  const costMeta = getStatusLabel(balance.cost);
  const overall = Math.round((balance.scope + balance.time + balance.cost) / 3);
  const overallMeta = getStatusLabel(overall);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <Triangle className="h-4 w-4 text-amber-500" />
          <span>Indikator Keseimbangan Batasan Rangkap Tiga (Triple Constraint)</span>
        </div>
        <span className={`text-xs font-semibold tabular-nums ${overallMeta.textClass}`}>
          Rata-rata Keseimbangan: {overall}% · {overallMeta.text}
        </span>
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Layers className="h-3.5 w-3.5 text-blue-600" />
              Ruang Lingkup (Scope)
            </span>
            <span className={`font-semibold tabular-nums ${scopeMeta.textClass}`}>
              {balance.scope}% · {scopeMeta.text}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${scopeMeta.barClass}`}
              style={{ width: `${balance.scope}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              Waktu (Time)
            </span>
            <span className={`font-semibold tabular-nums ${timeMeta.textClass}`}>
              {balance.time}% · {timeMeta.text}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${timeMeta.barClass}`}
              style={{ width: `${balance.time}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Coins className="h-3.5 w-3.5 text-blue-600" />
              Biaya (Cost)
            </span>
            <span className={`font-semibold tabular-nums ${costMeta.textClass}`}>
              {balance.cost}% · {costMeta.text}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${costMeta.barClass}`}
              style={{ width: `${balance.cost}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
