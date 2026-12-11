import { AlertCircle, ArrowRight, CheckCircle2, FileCode2, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { HAKI_POS3_LICENSES } from '../../data/hakiLicenseCurriculum';

interface HakiStage3LicensesProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const LICENSE_CATEGORIES = [
  'Berbayar',
  'Freeware',
  'Free Software',
  'Shareware',
  'Open Source (GPL)',
  'Firmware',
  'Malware',
] as const;

export function HakiStage3Licenses({
  onCorrect,
  onMistake,
  onCompleteStage,
}: HakiStage3LicensesProps) {
  const [subStep, setSubStep] = useState<'SORTING' | 'SECURITY'>('SORTING');
  const [itemIdx, setItemIdx] = useState(0);
  const [sortFeedback, setSortFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [securityChoice, setSecurityChoice] = useState('');
  const [secFeedback, setSecFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const activeLicense = HAKI_POS3_LICENSES[itemIdx];

  function handleSelectCategory(cat: (typeof LICENSE_CATEGORIES)[number]) {
    if (!activeLicense || sortFeedback?.isCorrect) return;
    if (cat === activeLicense.correctCategory) {
      setSortFeedback({ isCorrect: true, message: activeLicense.explanation });
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSortFeedback({
        isCorrect: false,
        message: 'Kategori lisensi belum tepat. Perhatikan contoh software dan aturan hak pakai/modifikasinya.',
      });
    }
  }

  function nextLicense() {
    setSortFeedback(null);
    if (itemIdx + 1 < HAKI_POS3_LICENSES.length) {
      setItemIdx((i) => i + 1);
    } else {
      setSubStep('SECURITY');
    }
  }

  function verifySecurityAudit() {
    if (secFeedback?.isCorrect) return;
    if (securityChoice === 'block-both') {
      setSecFeedback({
        isCorrect: true,
        message:
          'Tepat! Software berbayar tidak boleh didistribusikan ulang meski sudah dibeli, dan penginstal crack sangat berisiko menyisipkan malware (spyware, adware, virus).',
      });
      setStageScore((s) => s + 45);
      onCorrect(45);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setSecFeedback({
        isCorrect: false,
        message:
          'Pilih tindakan pengamanan yang menolak distribusi ilegal software berbayar sekaligus memblokir aplikasi bajakan berisi malware.',
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Pos 3 · Gudang Lisensi Perangkat Lunak
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'SORTING'
              ? 'Bagian 1: Klasifikasi 7 Jenis Lisensi & Perangkat Lunak'
              : 'Bagian 2: Inspeksi Pelanggaran Lisensi & Ancaman Malware'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {subStep === 'SORTING' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {subStep === 'SORTING' && activeLicense && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
              <FileCode2 className="h-4 w-4" />
              Paket Software {itemIdx + 1} dari {HAKI_POS3_LICENSES.length}
            </span>
            <span>Audit Gudang Lisensi</span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold text-amber-700">Contoh Perangkat Lunak</p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {activeLicense.softwareExample}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{activeLicense.clue}</p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {LICENSE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                disabled={Boolean(sortFeedback?.isCorrect)}
                onClick={() => handleSelectCategory(cat)}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50/40 disabled:opacity-70"
              >
                {cat}
              </button>
            ))}
          </div>

          {sortFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                sortFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {sortFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{sortFeedback.message}</p>
                  {sortFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextLicense}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      {itemIdx + 1 < HAKI_POS3_LICENSES.length
                        ? 'Paket Berikutnya'
                        : 'Lanjut ke Inspeksi Keamanan Lisensi'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {subStep === 'SECURITY' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <ShieldAlert className="h-4 w-4 text-red-600" />
              <span>Temuan Audit Lab Komputer</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Ditemukan dua file di server lab: (1) Salinan installer Microsoft Windows &amp; Adobe Photoshop berbayar yang hendak disebarluaskan bebas ke seluruh siswa dengan alasan &quot;sudah beli 1 lisensi&quot;, dan (2) Penginstal &quot;IDM Crack Gratis&quot; yang ternyata menyisipkan spyware serta adware. Keputusan inspektur?
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={Boolean(secFeedback?.isCorrect)}
              onClick={() => {
                setSecFeedback(null);
                setSecurityChoice('block-both');
              }}
              className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                securityChoice === 'block-both'
                  ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              Blokir keduanya: patuhi larangan menyebarluaskan software berbayar tanpa izin multi-lisensi, hapus crack bermuatan malware, dan gunakan alternatif resmi/Open Source
            </button>
            <button
              type="button"
              disabled={Boolean(secFeedback?.isCorrect)}
              onClick={() => {
                setSecFeedback(null);
                setSecurityChoice('allow-share');
              }}
              className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${
                securityChoice === 'allow-share'
                  ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              Izinkan penyebaran software berbayar karena salah satu komputer sudah membelinya
            </button>
          </div>

          {!secFeedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifySecurityAudit}
              className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Terapkan Keputusan Audit
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onCompleteStage(mistakes, stageScore)}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Selesaikan Pos 3
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {secFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                secFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {secFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{secFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
