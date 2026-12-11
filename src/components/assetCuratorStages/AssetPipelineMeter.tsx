import { CheckCircle2, Gauge, Layers } from 'lucide-react';
import { AssetPipelineMeters } from '../../data/assetCuratorCurriculum';

interface AssetPipelineMeterProps {
  meters: AssetPipelineMeters;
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
      label: 'Perlu Penataan',
      barClass: 'bg-amber-500',
      textClass: 'text-amber-700',
    };
  }
  return {
    label: 'Tumpang Tindih',
    barClass: 'bg-red-600',
    textClass: 'text-red-700',
  };
}

export function AssetPipelineMeter({ meters }: AssetPipelineMeterProps) {
  const accMeta = getStatusMeta(meters.accuracy);
  const spdMeta = getStatusMeta(meters.speed);
  const avg = Math.round((meters.accuracy + meters.speed) / 2);
  const avgMeta = getStatusMeta(avg);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <Layers className="h-4 w-4 text-blue-600" />
          <span>Asset Accuracy &amp; Pipeline Speed</span>
        </div>
        <span className={`text-xs font-semibold tabular-nums ${avgMeta.textClass}`}>
          Kesiapan Pipeline: {avg}% · {avgMeta.label}
        </span>
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
              Asset Accuracy (Bebas Tumpang Tindih)
            </span>
            <span className={`font-semibold tabular-nums ${accMeta.textClass}`}>
              {meters.accuracy}% · {accMeta.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${accMeta.barClass}`}
              style={{ width: `${meters.accuracy}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <Gauge className="h-3.5 w-3.5 text-amber-500" />
              Pipeline Speed (Purwa-Rupa &amp; Reuse)
            </span>
            <span className={`font-semibold tabular-nums ${spdMeta.textClass}`}>
              {meters.speed}% · {spdMeta.label}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-300 ${spdMeta.barClass}`}
              style={{ width: `${meters.speed}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
