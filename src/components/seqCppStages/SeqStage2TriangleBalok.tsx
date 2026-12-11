import { ArrowRight, Box, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import {
  SEQ_STAGE2_CHALLENGES,
  SeqIntegrityMeters,
} from '../../data/seqCppCurriculum';
import { SeqIntegrityMeter } from './SeqIntegrityMeter';

interface SeqStage2TriangleBalokProps {
  meters: SeqIntegrityMeters;
  onUpdateMeters: (delta: SeqIntegrityMeters) => void;
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number) => void;
}

export function SeqStage2TriangleBalok({
  meters,
  onUpdateMeters,
  onCorrect,
  onMistake,
  onCompleteStage,
}: SeqStage2TriangleBalokProps) {
  const [shapeMode, setShapeMode] = useState<'SEGITIGA' | 'BALOK'>('SEGITIGA');
  const [alas, setAlas] = useState(6);
  const [tinggiSeg, setTinggiSeg] = useState(8);
  const [p, setP] = useState(5);
  const [l, setL] = useState(3);
  const [t, setT] = useState(2);

  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const luasSegitiga = alas * tinggiSeg * 0.5;
  const luasPermukaan = 2 * p * l + 2 * p * t + 2 * l * t;
  const volumeBalok = p * l * t;

  const current = SEQ_STAGE2_CHALLENGES[challengeIdx];
  const chosenOption = selectedOptIdx !== null ? current.options[selectedOptIdx] : null;

  const handleSelect = (idx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(idx);
    const opt = current.options[idx];
    onUpdateMeters(opt.delta);
    if (opt.isCorrect) {
      onCorrect(70);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    setSelectedOptIdx(null);
    if (challengeIdx < SEQ_STAGE2_CHALLENGES.length - 1) {
      setChallengeIdx((i) => i + 1);
    } else {
      onCompleteStage(mistakes);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <Box className="h-4 w-4 text-blue-600" />
            Pos 2 · Ruang Rumus Segitiga &amp; Balok
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Tantangan {challengeIdx + 1}/{SEQ_STAGE2_CHALLENGES.length}
          </span>
        </div>
        <h2 className="font-display mt-2 text-xl font-bold text-slate-900">
          Simulator Input → Proses → Output Luas Segitiga &amp; Balok
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pilih program geometri dan ubah nilai input untuk melihat eksekusi sekuensial menghitung rumus dan mencetak output ke konsol `cout`.
        </p>
      </div>

      <SeqIntegrityMeter meters={meters} />

      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShapeMode('SEGITIGA')}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              shapeMode === 'SEGITIGA'
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
            }`}
          >
            Program Luas Segitiga
          </button>
          <button
            type="button"
            onClick={() => setShapeMode('BALOK')}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              shapeMode === 'BALOK'
                ? 'bg-blue-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
            }`}
          >
            Program Luas Permukaan &amp; Volume Balok
          </button>
        </div>

        {shapeMode === 'SEGITIGA' ? (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                  <span className="font-mono font-semibold text-slate-700">int alas = {alas}</span>
                  <input
                    type="range"
                    min={2}
                    max={20}
                    value={alas}
                    onChange={(e) => setAlas(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-600"
                  />
                </label>
                <label className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                  <span className="font-mono font-semibold text-slate-700">
                    int tinggi = {tinggiSeg}
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={20}
                    value={tinggiSeg}
                    onChange={(e) => setTinggiSeg(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-600"
                  />
                </label>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-200">
                {`int alas = ${alas}, tinggi = ${tinggiSeg};\nfloat luas;\nluas = alas * tinggi * 0.5;\ncout << "Luas Segitiga : " << luas << endl;`}
              </pre>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-blue-200 bg-blue-50/60 p-4 font-mono text-xs lg:col-span-6">
              <div>
                <p className="font-sans font-semibold text-blue-700">Hasil Trace Variabel</p>
                <p className="mt-2 text-slate-700">
                  luas = {alas} * {tinggiSeg} * 0.5 ={' '}
                  <span className="text-lg font-bold text-slate-900 tabular-nums">
                    {luasSegitiga}
                  </span>
                </p>
              </div>
              <div className="mt-4 rounded border border-slate-200 bg-slate-900 p-3 text-amber-300">
                Output cout: Luas Segitiga : {luasSegitiga}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <div className="grid gap-2.5 sm:grid-cols-3">
                <label className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                  <span className="font-mono font-semibold text-slate-700">p = {p}</span>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    value={p}
                    onChange={(e) => setP(Number(e.target.value))}
                    className="mt-1.5 w-full accent-blue-600"
                  />
                </label>
                <label className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                  <span className="font-mono font-semibold text-slate-700">l = {l}</span>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    value={l}
                    onChange={(e) => setL(Number(e.target.value))}
                    className="mt-1.5 w-full accent-blue-600"
                  />
                </label>
                <label className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                  <span className="font-mono font-semibold text-slate-700">t = {t}</span>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    value={t}
                    onChange={(e) => setT(Number(e.target.value))}
                    className="mt-1.5 w-full accent-amber-500"
                  />
                </label>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-200">
                {`int p = ${p}, l = ${l}, t = ${t};\nint lp = (2 * p * l) + (2 * p * t) + (2 * l * t);\nint vol = p * l * t;\ncout << "LP=" << lp << " Vol=" << vol;`}
              </pre>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-amber-200 bg-amber-50/70 p-4 font-mono text-xs lg:col-span-6">
              <div className="space-y-1.5 text-slate-800">
                <p className="font-sans font-semibold text-amber-800">Hasil Kalkulasi Balok</p>
                <p>
                  lp = (2*{p}*{l}) + (2*{p}*{t}) + (2*{l}*{t}) ={' '}
                  <span className="font-bold text-slate-900 tabular-nums">{luasPermukaan}</span>
                </p>
                <p>
                  vol = {p} * {l} * {t} ={' '}
                  <span className="font-bold text-slate-900 tabular-nums">{volumeBalok}</span>
                </p>
              </div>
              <div className="mt-4 rounded border border-slate-200 bg-slate-900 p-3 text-amber-300">
                Output cout: LP={luasPermukaan} Vol={volumeBalok}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <p className="text-xs font-semibold text-amber-700">{current.formulaTag}</p>
        <p className="text-base font-semibold leading-relaxed text-slate-900">{current.scenario}</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-amber-200">
          {current.codeSnippet}
        </pre>

        <div className="space-y-2.5">
          {current.options.map((opt, idx) => {
            const isChosen = selectedOptIdx === idx;
            const showResult = selectedOptIdx !== null;
            let buttonStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
            if (showResult) {
              if (opt.isCorrect) {
                buttonStyle = 'border-emerald-400 bg-emerald-50 text-emerald-950';
              } else if (isChosen) {
                buttonStyle = 'border-red-400 bg-red-50 text-red-950';
              } else {
                buttonStyle = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            }
            return (
              <button
                key={opt.label}
                type="button"
                disabled={selectedOptIdx !== null}
                onClick={() => handleSelect(idx)}
                className={`flex w-full items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${buttonStyle}`}
              >
                <span className="font-medium leading-relaxed">{opt.label}</span>
                {showResult && opt.isCorrect && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                )}
                {showResult && isChosen && !opt.isCorrect && (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            className={`rounded-lg border p-4 text-sm ${
              chosenOption.isCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <p className="font-semibold">
              {chosenOption.isCorrect ? 'Rumus & Urutan Tepat (+70 XP)' : 'Periksa Urutan Input-Proses'}
            </p>
            <p className="mt-1 leading-relaxed">{chosenOption.explanation}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {challengeIdx < SEQ_STAGE2_CHALLENGES.length - 1
                  ? 'Tantangan Berikutnya'
                  : 'Selesaikan Pos 2'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
