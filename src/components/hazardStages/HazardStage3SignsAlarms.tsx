import { AlertCircle, ArrowRight, BellRing, CheckCircle2, Smartphone, TrafficCone } from 'lucide-react';
import { useState } from 'react';
import {
  HAZARD_EMERGENCY_ALARMS,
  HAZARD_WARNING_SIGNS,
} from '../../data/hazardDetectiveCurriculum';

interface HazardStage3SignsAlarmsProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function HazardStage3SignsAlarms({
  onCorrect,
  onMistake,
  onCompleteStage,
}: HazardStage3SignsAlarmsProps) {
  const [subStep, setSubStep] = useState<'WARNING' | 'ALARM'>('WARNING');
  const [signIdx, setSignIdx] = useState(0);
  const [signFeedback, setSignFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [alarmIdx, setAlarmIdx] = useState(0);
  const [alarmFeedback, setAlarmFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeSign = HAZARD_WARNING_SIGNS[signIdx];
  const activeAlarm = HAZARD_EMERGENCY_ALARMS[alarmIdx];

  function pickWarningSign(opt: string) {
    if (!activeSign || signFeedback?.isCorrect) return;
    if (opt === activeSign.correctSign) {
      setSignFeedback({ isCorrect: true, message: activeSign.explanation });
      setStageScore((s) => s + 30);
      onCorrect(30);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSignFeedback({
        isCorrect: false,
        message:
          'Rambu tersebut belum sesuai dengan bentuk peringatan yang dibutuhkan sebelum bahaya terjadi (Gambar, Lampu Warna, atau Kata-kata).',
      });
    }
  }

  function nextSign() {
    setSignFeedback(null);
    if (signIdx + 1 < HAZARD_WARNING_SIGNS.length) {
      setSignIdx((i) => i + 1);
    } else {
      setSubStep('ALARM');
    }
  }

  function pickAlarm(opt: string) {
    if (!activeAlarm || alarmFeedback?.isCorrect) return;
    if (opt === activeAlarm.correctAlarm) {
      setAlarmFeedback({ isCorrect: true, message: activeAlarm.explanation });
      setStageScore((s) => s + 35);
      onCorrect(35);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setAlarmFeedback({
        isCorrect: false,
        message:
          'Belum tepat. Saat situasi darurat berlangsung, pilih tanda bahaya (alarm kebocoran gas, kebakaran, pencurian, atau sirine ambulans) yang sesuai.',
      });
    }
  }

  function nextAlarm() {
    setAlarmFeedback(null);
    if (alarmIdx + 1 < HAZARD_EMERGENCY_ALARMS.length) {
      setAlarmIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 3 · Pusat Rambu &amp; Alarm Keselamatan
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'WARNING'
              ? 'Bagian 1: Pasang Tanda Peringatan Bahaya (Sebelum Insiden)'
              : 'Bagian 2: Aktifkan Tanda Bahaya Darurat (Otomatis / Manual)'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'WARNING' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {/* Visual Reference Console */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <Smartphone className="h-4 w-4 text-red-600" />
            <span>Bentuk Gambar</span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Ikon simbol visual, seperti tanda dilarang mengaktifkan handphone.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            </div>
            <span>Bentuk Lampu Warna</span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Lampu rambu lalu lintas merah, kuning, hijau atau lampu sirine berkelip.
          </p>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-950">
            <TrafficCone className="h-4 w-4 text-amber-700" />
            <span>Bentuk Kata-Kata</span>
          </div>
          <p className="mt-1 text-xs text-amber-900">
            &quot;PINTU DARURAT&quot;, &quot;RAWAN KECELAKAAN&quot;, &quot;JALAN PELAN-PELAN, BANYAK ANAK-ANAK&quot;.
          </p>
        </div>
      </div>

      {subStep === 'WARNING' && activeSign && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-blue-700 tabular-nums">
              Lokasi Rambu {signIdx + 1} dari {HAZARD_WARNING_SIGNS.length} · Kategori Bentuk:{' '}
              {activeSign.signForm === 'GAMBAR'
                ? 'Gambar'
                : activeSign.signForm === 'LAMPU_WARNA'
                  ? 'Lampu Warna'
                  : 'Kata-kata'}
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-slate-900">
              {activeSign.situation}
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">
              Pasang Tanda Peringatan Bahaya yang paling tepat sebelum bahaya terjadi:
            </p>
            {activeSign.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(signFeedback?.isCorrect)}
                onClick={() => pickWarningSign(opt)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt}
              </button>
            ))}
          </div>

          {signFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                signFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {signFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{signFeedback.message}</p>
                  {signFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextSign}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {signIdx + 1 < HAZARD_WARNING_SIGNS.length
                        ? 'Pasang Rambu Berikutnya'
                        : 'Lanjut ke Panel Alarm Darurat'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'ALARM' && activeAlarm && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-red-200 bg-red-50/60 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-red-800">
              <BellRing className="h-4 w-4" />
              <span>
                Situasi Darurat {alarmIdx + 1} dari {HAZARD_EMERGENCY_ALARMS.length} · {activeAlarm.triggerMode}
              </span>
            </div>
            <p className="mt-2 text-base font-semibold leading-relaxed text-slate-900">
              {activeAlarm.emergencyEvent}
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">
              Aktifkan Tanda Bahaya darurat yang tepat:
            </p>
            {activeAlarm.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={Boolean(alarmFeedback?.isCorrect)}
                onClick={() => pickAlarm(opt)}
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {opt}
              </button>
            ))}
          </div>

          {alarmFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                alarmFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {alarmFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{alarmFeedback.message}</p>
                  {alarmFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextAlarm}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {alarmIdx + 1 < HAZARD_EMERGENCY_ALARMS.length
                        ? 'Situasi Darurat Berikutnya'
                        : 'Selesaikan Pos 3'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
