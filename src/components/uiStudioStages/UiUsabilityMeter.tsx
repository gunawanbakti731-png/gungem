import { LayoutTemplate, Sparkles } from 'lucide-react';
import { UiUsabilityMeters } from '../../data/uiStudioCurriculum';

interface UiUsabilityMeterProps {
  meters: UiUsabilityMeters;
}

export function UiUsabilityMeter({ meters }: UiUsabilityMeterProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-800">
          Indikator Kualitas Studio: UX &amp; Usability Score
        </p>
        <span className="text-xs text-slate-500 tabular-nums">
          UX {meters.uxScore}% · Usability {meters.usabilityScore}%
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-800">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              UX Score
            </span>
            <span className="font-semibold text-slate-900 tabular-nums">{meters.uxScore}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-200"
              style={{ width: `${meters.uxScore}%` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
              <LayoutTemplate className="h-3.5 w-3.5 text-amber-500" />
              Usability Score
            </span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {meters.usabilityScore}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-amber-500 transition-all duration-200"
              style={{ width: `${meters.usabilityScore}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
