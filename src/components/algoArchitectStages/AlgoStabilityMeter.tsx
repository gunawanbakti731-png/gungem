import { Activity, Cpu } from 'lucide-react';
import { AlgoStabilityMeters } from '../../data/algoArchitectCurriculum';

interface AlgoStabilityMeterProps {
  meters: AlgoStabilityMeters;
}

export function AlgoStabilityMeter({ meters }: AlgoStabilityMeterProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-800">
          Indikator Menara Logika: Logic &amp; Execution Stability
        </p>
        <span className="text-xs text-slate-500 tabular-nums">
          Logic {meters.logicAccuracy}% · Stability {meters.executionStability}%
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-800">
              <Cpu className="h-3.5 w-3.5 text-blue-600" />
              Logic Accuracy
            </span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {meters.logicAccuracy}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-200"
              style={{ width: `${meters.logicAccuracy}%` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
              <Activity className="h-3.5 w-3.5 text-amber-500" />
              Execution Stability
            </span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {meters.executionStability}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-amber-500 transition-all duration-200"
              style={{ width: `${meters.executionStability}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
