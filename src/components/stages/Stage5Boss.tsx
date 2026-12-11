import { AlertCircle, ArrowRight, CheckCircle2, Clock, Flame, ShieldAlert } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STAGE5_BOSS_QUESTIONS } from '../../data/curriculum';

interface Stage5BossProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const QUESTION_TIME_LIMIT = 30;

export function Stage5Boss({ onCorrect, onMistake, onCompleteStage }: Stage5BossProps) {
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);

  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_TIME_LIMIT);
  const [streak, setStreak] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const currentQ = STAGE5_BOSS_QUESTIONS[qIndex];
  const isAnswered = selectedOption !== null || timedOut;

  useEffect(() => {
    if (!hasStarted || !timerEnabled || isAnswered) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setTimedOut(true);
          setStreak(0);
          setMistakes((m) => m + 1);
          onMistake();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [hasStarted, timerEnabled, isAnswered, onMistake]);

  function handleOptionClick(idx: number) {
    if (isAnswered || !currentQ) return;
    setSelectedOption(idx);

    if (idx === currentQ.correctIndex) {
      const bonus = streak >= 2 ? 20 : 0;
      const earned = 60 + bonus;
      setStreak((s) => s + 1);
      setStageScore((s) => s + earned);
      onCorrect(earned);
    } else {
      setStreak(0);
      setMistakes((m) => m + 1);
      onMistake();
    }
  }

  function handleNext() {
    if (qIndex + 1 < STAGE5_BOSS_QUESTIONS.length) {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
      setTimedOut(false);
      setSecondsLeft(QUESTION_TIME_LIMIT);
    } else {
      onCompleteStage(mistakes, stageScore);
    }
  }

  if (!hasStarted) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-500 text-slate-950">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-blue-700">Pos 5 · Tantangan Kepala Arsiparis</p>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              Ujian Terakhir Dewan Kota Pustaka
            </h1>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
          Anda akan menghadapi {STAGE5_BOSS_QUESTIONS.length} kasus cepat mencakup memori volatile,
          peran sistem basis data, perintah SQL (DDL/DML/DCL), model DBMS, dan aturan integritas
          referensial <code className="font-mono text-xs text-slate-800">TKategori</code>–
          <code className="font-mono text-xs text-slate-800">TBuku</code>.
        </p>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold text-slate-800">Pilih Mode Waktu:</p>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setTimerEnabled(true)}
              className={`rounded-lg border p-3.5 text-left transition-colors ${
                timerEnabled
                  ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Clock className="h-4 w-4 text-blue-600" />
                Mode Tantangan (30 detik/kasus)
              </span>
              <p className="mt-1 text-xs text-slate-600">
                Cocok untuk kuis kelas atau menguji kecepatan analisis.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setTimerEnabled(false)}
              className={`rounded-lg border p-3.5 text-left transition-colors ${
                !timerEnabled
                  ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Mode Santai (Tanpa Batas Waktu)
              </span>
              <p className="mt-1 text-xs text-slate-600">
                Fokus memahami penjelasan setiap kasus dengan tenang.
              </p>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setHasStarted(true)}
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Mulai Ujian Kepala Arsiparis
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  if (!currentQ) return null;

  const isCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 5 · {currentQ.category}
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Tantangan Kepala Arsiparis
          </h1>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium tabular-nums">
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
              <Flame className="h-4 w-4" />
              Beruntun {streak}x
            </span>
          )}
          {timerEnabled && (
            <span
              className={`inline-flex items-center gap-1.5 font-semibold ${
                secondsLeft <= 8 && !isAnswered ? 'text-red-600' : 'text-slate-700'
              }`}
            >
              <Clock className="h-4 w-4" />
              {secondsLeft} dtk
            </span>
          )}
          <span className="text-slate-600">
            Kasus {qIndex + 1}/{STAGE5_BOSS_QUESTIONS.length}
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
          {currentQ.question}
        </h2>

        <div className="mt-5 grid gap-3">
          {currentQ.options.map((opt, idx) => {
            const isPicked = selectedOption === idx;
            const isRightOption = idx === currentQ.correctIndex;

            let cardStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-500 hover:bg-blue-50/40';
            if (isAnswered) {
              if (isRightOption) {
                cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
              } else if (isPicked) {
                cardStyle = 'border-red-400 bg-red-50 text-red-950';
              } else {
                cardStyle = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleOptionClick(idx)}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left text-sm transition-colors ${cardStyle}`}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-current font-mono text-xs font-semibold">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`mt-5 rounded-lg border p-4 text-sm ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <div className="flex-1 space-y-3">
                <div>
                  <p className="font-semibold">
                    {timedOut
                      ? 'Waktu habis!'
                      : isCorrect
                        ? 'Jawaban Tepat!'
                        : 'Kurang Tepat.'}
                  </p>
                  <p className="mt-1 leading-relaxed">{currentQ.explanation}</p>
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  {qIndex + 1 < STAGE5_BOSS_QUESTIONS.length
                    ? 'Kasus Berikutnya'
                    : 'Selesaikan Misi Akhir'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
