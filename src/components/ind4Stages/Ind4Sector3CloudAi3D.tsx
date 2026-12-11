import { AlertCircle, ArrowRight, Bot, CheckCircle2, Cloud, Database, Printer, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { IND4_FRAUD_TRANSACTIONS, IND4_LOCAL_PROVIDERS } from '../../data/industry40Curriculum';

interface Ind4Sector3CloudAi3DProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

type CloudModelKey = 'IaaS' | 'PaaS' | 'SaaS';

const CLOUD_DESCRIPTIONS: { key: CloudModelKey; scenario: string; hint: string }[] = [
  {
    key: 'IaaS',
    scenario: 'Menyewa infrastruktur server virtual, ruang penyimpanan, dan jaringan mentah.',
    hint: 'Infrastructure as a Service',
  },
  {
    key: 'PaaS',
    scenario: 'Menyediakan platform runtime & database agar pengembang langsung menulis kode aplikasi.',
    hint: 'Platform as a Service',
  },
  {
    key: 'SaaS',
    scenario: 'Aplikasi siap pakai langsung lewat browser pengguna tanpa mengelola server atau instalasi.',
    hint: 'Software as a Service',
  },
];

export function Ind4Sector3CloudAi3D({
  onCorrect,
  onMistake,
  onCompleteStage,
}: Ind4Sector3CloudAi3DProps) {
  const [subStep, setSubStep] = useState<'BIGDATA_AI' | 'CLOUD' | 'PRINT3D'>('BIGDATA_AI');
  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  // Step 1: Fraud Detection & AI
  const [txDecisions, setTxDecisions] = useState<Record<string, 'SAFE' | 'FRAUD'>>({});
  const [aiChoice, setAiChoice] = useState<string>('');
  const [step1Feedback, setStep1Feedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  // Step 2: Cloud Models & Local Providers
  const [cloudAnswers, setCloudAnswers] = useState<Record<string, CloudModelKey | ''>>({
    'Menyewa infrastruktur server virtual, ruang penyimpanan, dan jaringan mentah.': '',
    'Menyediakan platform runtime & database agar pengembang langsung menulis kode aplikasi.': '',
    'Aplikasi siap pakai langsung lewat browser pengguna tanpa mengelola server atau instalasi.': '',
  });
  const [pickedProviders, setPickedProviders] = useState<string[]>([]);
  const [step2Feedback, setStep2Feedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  // Step 3: 3D Printing
  const [printDesign, setPrintDesign] = useState('');
  const [printScale, setPrintScale] = useState('');
  const [printMethod, setPrintMethod] = useState('');
  const [printProgress, setPrintProgress] = useState(0);
  const [step3Feedback, setStep3Feedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  function handleTxDecision(txId: string, decision: 'SAFE' | 'FRAUD') {
    if (step1Feedback?.isCorrect) return;
    setStep1Feedback(null);
    setTxDecisions((prev) => ({ ...prev, [txId]: decision }));
  }

  function verifyBigDataAi() {
    const allTxMarked = IND4_FRAUD_TRANSACTIONS.every((tx) => Boolean(txDecisions[tx.id]));
    if (!allTxMarked || !aiChoice) {
      setStep1Feedback({
        isCorrect: false,
        message: 'Tandai status ke-3 transaksi bank dan pilih pasangan modul AI terlebih dahulu.',
      });
      return;
    }

    const txAllRight = IND4_FRAUD_TRANSACTIONS.every((tx) =>
      tx.isFraud ? txDecisions[tx.id] === 'FRAUD' : txDecisions[tx.id] === 'SAFE'
    );
    const aiRight = aiChoice === 'chatbot-face';

    if (txAllRight && aiRight) {
      setStep1Feedback({
        isCorrect: true,
        message:
          'Akurat! Big Data Fraud Detection memblokir transfer anomali Rp 48.500.000 pada Nasabah #1890, sementara AI Chatbot dan Face Recognition berbasis data latih siap melayani nasabah secara aman.',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setStep1Feedback({
        isCorrect: false,
        message:
          'Periksa kembali: transaksi #1890 dengan 14 percobaan transfer cepat ke rekening asing pukul 03.10 adalah Fraud, sedangkan #4021 & #7734 adalah transaksi normal. Untuk AI, gunakan Chatbot & Face Recognition.',
      });
    }
  }

  function toggleProvider(id: string) {
    if (step2Feedback?.isCorrect) return;
    setStep2Feedback(null);
    setPickedProviders((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function verifyCloud() {
    const modelsCorrect = CLOUD_DESCRIPTIONS.every(
      (item) => cloudAnswers[item.scenario] === item.key
    );
    const validProviderIds = IND4_LOCAL_PROVIDERS.filter((p) => p.valid).map((p) => p.id);
    const hasAllLocal = validProviderIds.every((id) => pickedProviders.includes(id));
    const hasInvalid = pickedProviders.some((id) => !validProviderIds.includes(id));

    if (modelsCorrect && hasAllLocal && !hasInvalid) {
      setStep2Feedback({
        isCorrect: true,
        message:
          'Konfigurasi Cloud selesai! Anda tepat membedakan IaaS, PaaS, dan SaaS serta memilih 5 penyedia Cloud lokal Indonesia (K-Cloud, CloudKilat, Dewaweb, IDCloudHost, FreeCloud).',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setStep2Feedback({
        isCorrect: false,
        message:
          'Cocokkan IaaS (infrastruktur), PaaS (platform developer), dan SaaS (aplikasi siap pakai), lalu pilih tepat 5 penyedia Cloud Indonesia tanpa memilih Arsip Kertas Lokal.',
      });
    }
  }

  function run3DPrint() {
    if (step3Feedback?.isCorrect) return;
    if (!printDesign || !printScale || !printMethod) {
      setStep3Feedback({
        isCorrect: false,
        message: 'Lengkapi desain digital, skala ukuran, dan metode pencetakan 3D terlebih dahulu.',
      });
      return;
    }

    if (printDesign === 'katup-v4' && printScale === '1:1' && printMethod === 'additive') {
      setPrintProgress(100);
      setStep3Feedback({
        isCorrect: true,
        message:
          'Pencetakan Additive Manufacturing (3D Printing) selesai 100%! Mesin pencetak 3D menghasilkan suku cadang fisik nyata tepat sesuai desain digital, ukuran, dan skala.',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setPrintProgress(35);
      setMistakes((m) => m + 1);
      onMistake();
      setStep3Feedback({
        isCorrect: false,
        message:
          'Kalibrasi printer belum sesuai standar: pilih Desain Katup Turbin v4, Skala presisi 1:1 (42 mm), dan metode pencetakan lapis demi lapis (Additive Manufacturing).',
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Sektor 3 · Pusat Data Awan &amp; Keamanan Siber
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {subStep === 'BIGDATA_AI'
              ? 'Bagian 1: Big Data Fraud Detection & Kecerdasan AI'
              : subStep === 'CLOUD'
                ? 'Bagian 2: Model Cloud Computing & Penyedia Lokal'
                : 'Bagian 3: Additive Manufacturing (Cetak 3D Darurat)'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>
            Tahap {subStep === 'BIGDATA_AI' ? 1 : subStep === 'CLOUD' ? 2 : 3} dari 3
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Skor Sektor: {stageScore}</span>
        </div>
      </div>

      {/* STEP 1: BIG DATA & AI */}
      {subStep === 'BIGDATA_AI' && (
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Database className="h-4 w-4 text-blue-600" />
              <span>1. Pemindai Transaksi Bank (Big Data Fraud Detection)</span>
            </div>
            <p className="text-xs text-slate-600">
              Tinjau arus data transaksi besar di bawah ini dan tentukan mana yang normal vs terindikasi kecurangan (Fraud):
            </p>
            <div className="space-y-3">
              {IND4_FRAUD_TRANSACTIONS.map((tx) => {
                const picked = txDecisions[tx.id];
                return (
                  <div
                    key={tx.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="max-w-xl space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900">
                        <span>{tx.account}</span>
                        <span className="font-mono text-blue-700">{tx.amount}</span>
                      </div>
                      <p className="text-xs text-slate-600">{tx.pattern}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={Boolean(step1Feedback?.isCorrect)}
                        onClick={() => handleTxDecision(tx.id, 'SAFE')}
                        className={`whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          picked === 'SAFE'
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Transaksi Aman
                      </button>
                      <button
                        type="button"
                        disabled={Boolean(step1Feedback?.isCorrect)}
                        onClick={() => handleTxDecision(tx.id, 'FRAUD')}
                        className={`whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          picked === 'FRAUD'
                            ? 'border-red-600 bg-red-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        Blokir (Fraud)
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Bot className="h-4 w-4 text-blue-600" />
              <span>
                2. Aktifkan fitur Artificial Intelligence (AI) berbasis data latih untuk layanan nasabah &amp; keamanan login:
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={Boolean(step1Feedback?.isCorrect)}
                onClick={() => {
                  setStep1Feedback(null);
                  setAiChoice('chatbot-face');
                }}
                className={`rounded-xl border p-4 text-left text-sm transition-colors ${
                  aiChoice === 'chatbot-face'
                    ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <p className="font-bold">Chatbot AI &amp; Face Recognition</p>
                <p className="mt-1 text-xs text-slate-600">
                  Menjawab keluhan otomatis dan memverifikasi wajah nasabah menggunakan model prediksi data latih.
                </p>
              </button>
              <button
                type="button"
                disabled={Boolean(step1Feedback?.isCorrect)}
                onClick={() => {
                  setStep1Feedback(null);
                  setAiChoice('manual-paper');
                }}
                className={`rounded-xl border p-4 text-left text-sm transition-colors ${
                  aiChoice === 'manual-paper'
                    ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <p className="font-bold">Antrean Loket Kertas Statis</p>
                <p className="mt-1 text-xs text-slate-600">
                  Mencatat seluruh identitas nasabah di buku tulis tanpa mesin pembelajaran.
                </p>
              </button>
            </div>
          </div>

          {!step1Feedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyBigDataAi}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ShieldCheck className="h-4 w-4" />
              Verifikasi Big Data &amp; AI
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubStep('CLOUD')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Lanjut ke Konfigurasi Cloud Computing
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {step1Feedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                step1Feedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {step1Feedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{step1Feedback.message}</span>
            </div>
          )}
        </div>
      )}

      {/* STEP 2: CLOUD COMPUTING & LOCAL PROVIDERS */}
      {subStep === 'CLOUD' && (
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Cloud className="h-4 w-4 text-blue-600" />
              <span>1. Pasangkan 3 Model Layanan Cloud Computing (IaaS, PaaS, SaaS)</span>
            </div>
            <div className="space-y-3">
              {CLOUD_DESCRIPTIONS.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="max-w-xl text-sm font-medium text-slate-800">{item.scenario}</p>
                  <div className="flex items-center gap-2">
                    {(['IaaS', 'PaaS', 'SaaS'] as CloudModelKey[]).map((model) => {
                      const active = cloudAnswers[item.scenario] === model;
                      return (
                        <button
                          key={model}
                          type="button"
                          disabled={Boolean(step2Feedback?.isCorrect)}
                          onClick={() => {
                            setStep2Feedback(null);
                            setCloudAnswers((prev) => ({ ...prev, [item.scenario]: model }));
                          }}
                          className={`whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-xs font-bold transition-colors ${
                            active
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {model}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-5">
            <p className="text-sm font-semibold text-slate-900">
              2. Pilih 5 Penyedia Layanan Cloud Computing di Indonesia:
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {IND4_LOCAL_PROVIDERS.map((prov) => {
                const picked = pickedProviders.includes(prov.id);
                return (
                  <button
                    key={prov.id}
                    type="button"
                    disabled={Boolean(step2Feedback?.isCorrect)}
                    onClick={() => toggleProvider(prov.id)}
                    className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition-colors ${
                      picked
                        ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {prov.name}
                  </button>
                );
              })}
            </div>
          </div>

          {!step2Feedback?.isCorrect ? (
            <button
              type="button"
              onClick={verifyCloud}
              className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Terapkan Arsitektur Cloud
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubStep('PRINT3D')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Lanjut ke Additive Manufacturing (3D Print)
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {step2Feedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                step2Feedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {step2Feedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{step2Feedback.message}</span>
            </div>
          )}
        </div>
      )}

      {/* STEP 3: ADDITIVE MANUFACTURING (3D PRINTING) */}
      {subStep === 'PRINT3D' && (
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Printer className="h-4 w-4 text-blue-600" />
                <span>Instruksi Darurat: Cetak Suku Cadang Pendingin Server</span>
              </div>
              <p className="text-xs text-slate-600">
                Pusat Data membutuhkan komponen fisik pengganti segera. Atur desain, ukuran/skala presisi, dan proses cetak 3D agar objek fisik tercetak akurat.
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
              {printProgress}%
            </span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${printProgress}%` }}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-500">1. File Desain Digital</p>
              <button
                type="button"
                disabled={Boolean(step3Feedback?.isCorrect)}
                onClick={() => {
                  setStep3Feedback(null);
                  setPrintDesign('katup-v4');
                }}
                className={`w-full rounded-lg border p-2.5 text-left text-xs font-semibold ${
                  printDesign === 'katup-v4'
                    ? 'border-blue-600 bg-blue-50 text-blue-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Katup Turbin v4 (3D CAD)
              </button>
              <button
                type="button"
                disabled={Boolean(step3Feedback?.isCorrect)}
                onClick={() => {
                  setStep3Feedback(null);
                  setPrintDesign('sketsa-2d');
                }}
                className={`w-full rounded-lg border p-2.5 text-left text-xs font-semibold ${
                  printDesign === 'sketsa-2d'
                    ? 'border-blue-600 bg-blue-50 text-blue-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Foto Datar Tanpa Ukuran
              </button>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-500">2. Skala &amp; Ukuran</p>
              <button
                type="button"
                disabled={Boolean(step3Feedback?.isCorrect)}
                onClick={() => {
                  setStep3Feedback(null);
                  setPrintScale('1:1');
                }}
                className={`w-full rounded-lg border p-2.5 text-left text-xs font-semibold ${
                  printScale === '1:1'
                    ? 'border-blue-600 bg-blue-50 text-blue-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Skala 1:1 Presisi (42 mm)
              </button>
              <button
                type="button"
                disabled={Boolean(step3Feedback?.isCorrect)}
                onClick={() => {
                  setStep3Feedback(null);
                  setPrintScale('random');
                }}
                className={`w-full rounded-lg border p-2.5 text-left text-xs font-semibold ${
                  printScale === 'random'
                    ? 'border-blue-600 bg-blue-50 text-blue-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Ukuran Acak Perkiraan
              </button>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-500">3. Metode Pencetakan</p>
              <button
                type="button"
                disabled={Boolean(step3Feedback?.isCorrect)}
                onClick={() => {
                  setStep3Feedback(null);
                  setPrintMethod('additive');
                }}
                className={`w-full rounded-lg border p-2.5 text-left text-xs font-semibold ${
                  printMethod === 'additive'
                    ? 'border-blue-600 bg-blue-50 text-blue-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Cetak 3D Lapis demi Lapis
              </button>
              <button
                type="button"
                disabled={Boolean(step3Feedback?.isCorrect)}
                onClick={() => {
                  setStep3Feedback(null);
                  setPrintMethod('inkjet');
                }}
                className={`w-full rounded-lg border p-2.5 text-left text-xs font-semibold ${
                  printMethod === 'inkjet'
                    ? 'border-blue-600 bg-blue-50 text-blue-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Cetak Tinta Kertas A4
              </button>
            </div>
          </div>

          {!step3Feedback?.isCorrect ? (
            <button
              type="button"
              onClick={run3DPrint}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Printer className="h-4 w-4" />
              Mulai Cetak 3D Objek Fisik
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onCompleteStage(mistakes, stageScore)}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Selesaikan Sektor 3
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {step3Feedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                step3Feedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {step3Feedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{step3Feedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
