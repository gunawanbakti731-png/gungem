import { AlertCircle, ArrowRight, CheckCircle2, Cpu, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import {
  STAGE2_DBMS_FEATURES,
  STAGE2_ROLE_CHALLENGES,
  STAGE2_SYSTEM_COMPONENTS,
} from '../../data/curriculum';

interface Stage2SystemProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

const DECOY_COMPONENTS = [
  { id: 'decoy-1', name: 'Layar Proyektor Dinding', description: 'Perangkat tampil eksternal ruang baca.' },
  { id: 'decoy-2', name: 'Aplikasi Editor Video', description: 'Perangkat lunak penyunting rekaman dokumenter.' },
];

const ALL_COMPONENT_CHOICES = [
  STAGE2_SYSTEM_COMPONENTS[0],
  DECOY_COMPONENTS[0],
  STAGE2_SYSTEM_COMPONENTS[1],
  STAGE2_SYSTEM_COMPONENTS[2],
  DECOY_COMPONENTS[1],
  STAGE2_SYSTEM_COMPONENTS[3],
  STAGE2_SYSTEM_COMPONENTS[4],
  STAGE2_SYSTEM_COMPONENTS[5],
];

const ROLE_LABELS: Record<'DBA' | 'PEMROGRAM' | 'PENGGUNA_LANGSUNG' | 'PENGGUNA_AKHIR', string> = {
  DBA: 'Database Administrator (DBA)',
  PEMROGRAM: 'Pemrogram Aplikasi',
  PENGGUNA_LANGSUNG: 'Pengguna Langsung (Mahir)',
  PENGGUNA_AKHIR: 'Pengguna Akhir (Naif)',
};

export function Stage2System({ onCorrect, onMistake, onCompleteStage }: Stage2SystemProps) {
  const [phase, setPhase] = useState<'COMPONENTS' | 'ROLES' | 'BENEFITS'>('COMPONENTS');
  const [selectedComponents, setSelectedComponents] = useState<string[]>([]);
  const [compFeedback, setCompFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [roleIdx, setRoleIdx] = useState(0);
  const [roleFeedback, setRoleFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [featureFeedback, setFeatureFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  const validComponentIds = STAGE2_SYSTEM_COMPONENTS.map((c) => c.id);

  function toggleComponent(id: string) {
    if (compFeedback?.isCorrect) return;
    setCompFeedback(null);
    setSelectedComponents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function verifyComponents() {
    const hasAllValid = validComponentIds.every((id) => selectedComponents.includes(id));
    const hasDecoy = selectedComponents.some((id) => !validComponentIds.includes(id));

    if (hasAllValid && !hasDecoy) {
      setCompFeedback({
        isCorrect: true,
        message:
          'Tepat! Keenam komponen sistem basis data (Hardware, OS, Database, DBMS, User, dan Perangkat Lunak Lain) telah aktif terhubung.',
      });
      setStageScore((s) => s + 60);
      onCorrect(60);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setCompFeedback({
        isCorrect: false,
        message: hasDecoy
          ? 'Ada perangkat yang bukan komponen inti sistem basis data ikut terpilih. Singkirkan pengecoh tersebut.'
          : `Baru ${selectedComponents.length} komponen dipilih. Pastikan seluruh 6 komponen inti sistem basis data terpilih.`,
      });
    }
  }

  const activeRoleTask = STAGE2_ROLE_CHALLENGES[roleIdx];

  function handleRoleChoice(role: 'DBA' | 'PEMROGRAM' | 'PENGGUNA_LANGSUNG' | 'PENGGUNA_AKHIR') {
    if (!activeRoleTask || roleFeedback?.isCorrect) return;
    if (role === activeRoleTask.correctRole) {
      setRoleFeedback({ isCorrect: true, message: activeRoleTask.explanation });
      setStageScore((s) => s + 25);
      onCorrect(25);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setRoleFeedback({
        isCorrect: false,
        message: `Belum tepat. Periksa kembali tugas khusus antara DBA, Pemrogram, Pengguna Langsung, dan Pengguna Akhir.`,
      });
    }
  }

  function nextRoleTask() {
    setRoleFeedback(null);
    if (roleIdx + 1 < STAGE2_ROLE_CHALLENGES.length) {
      setRoleIdx((i) => i + 1);
    } else {
      setPhase('BENEFITS');
    }
  }

  function toggleFeature(id: string) {
    if (featureFeedback?.isCorrect) return;
    setFeatureFeedback(null);
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function verifyFeatures() {
    const expectedIds = STAGE2_DBMS_FEATURES.filter((f) => f.isCoreBenefit).map((f) => f.id);
    const hasAll = expectedIds.every((id) => selectedFeatures.includes(id));
    const hasFalse = selectedFeatures.some((id) => !expectedIds.includes(id));

    if (hasAll && !hasFalse) {
      setFeatureFeedback({
        isCorrect: true,
        message:
          'Luar biasa! Mengurangi redundansi, menjaga konsistensi & integritas, serta keamanan & backup-restore adalah manfaat utama DBMS.',
      });
      setStageScore((s) => s + 40);
      onCorrect(40);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setFeatureFeedback({
        isCorrect: false,
        message:
          'Pilih tepat 3 manfaat asli DBMS dan hindari fitur kosmetik yang tidak berkaitan dengan pengelolaan data.',
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 2 · Menara Arsitektur & Peran Sistem</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {phase === 'COMPONENTS'
              ? 'Bagian 1: Rakit 6 Komponen Sistem Basis Data'
              : phase === 'ROLES'
                ? 'Bagian 2: Cocokkan Peran Pengguna Sistem'
                : 'Bagian 3: Aktifkan Fitur Manfaat Utama DBMS'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {phase === 'COMPONENTS' ? 1 : phase === 'ROLES' ? 2 : 3} dari 3</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {phase === 'COMPONENTS' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
              <Cpu className="h-4 w-4 text-blue-600" />
              <span>Pilih tepat 6 komponen penyusun Sistem Basis Data yang utuh:</span>
            </div>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              Terpilih: {selectedComponents.length} item
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_COMPONENT_CHOICES.map((comp) => {
              const active = selectedComponents.includes(comp.id);
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => toggleComponent(comp.id)}
                  className={`flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-sm font-semibold">{comp.name}</span>
                  <span className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {comp.description}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">Pengingat Elemen Internal Basis Data: </span>
            Di dalam komponen Database terdapat 4 elemen inti: <span className="font-semibold">Data Items</span> (nilai data),{' '}
            <span className="font-semibold">Relationships</span> (hubungan antartabel),{' '}
            <span className="font-semibold">Constraints</span> (batasan aturan), dan{' '}
            <span className="font-semibold">Schema</span> (rancangan struktur).
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!compFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={verifyComponents}
                className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Periksa Susunan Komponen
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPhase('ROLES')}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Lanjut ke Klasifikasi Pengguna
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {compFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                compFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {compFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{compFeedback.message}</span>
            </div>
          )}
        </div>
      )}

      {phase === 'ROLES' && activeRoleTask && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-700">
              <Users className="h-4 w-4" />
              Skenario Peran {roleIdx + 1} dari {STAGE2_ROLE_CHALLENGES.length}
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <p className="text-base font-medium leading-relaxed text-slate-900">
              "{activeRoleTask.scenario}"
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(ROLE_LABELS) as Array<keyof typeof ROLE_LABELS>).map((roleKey) => (
              <button
                key={roleKey}
                type="button"
                disabled={Boolean(roleFeedback?.isCorrect)}
                onClick={() => handleRoleChoice(roleKey)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50 disabled:opacity-60"
              >
                {ROLE_LABELS[roleKey]}
              </button>
            ))}
          </div>

          {roleFeedback && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                roleFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {roleFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="flex-1 space-y-3">
                  <p>{roleFeedback.message}</p>
                  {roleFeedback.isCorrect && (
                    <button
                      type="button"
                      onClick={nextRoleTask}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      {roleIdx + 1 < STAGE2_ROLE_CHALLENGES.length
                        ? 'Skenario Peran Berikutnya'
                        : 'Lanjut ke Manfaat DBMS'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'BENEFITS' && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
            <ShieldCheck className="h-4 w-4 text-blue-600" />
            <span>Pilih 3 manfaat utama penggunaan DBMS bagi Kota Pustaka:</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {STAGE2_DBMS_FEATURES.map((feat) => {
              const active = selectedFeatures.includes(feat.id);
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => toggleFeature(feat.id)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-sm font-semibold">{feat.title}</span>
                  <span className="mt-1 text-xs leading-relaxed text-slate-600">
                    {feat.problemSolved}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {!featureFeedback?.isCorrect ? (
              <button
                type="button"
                onClick={verifyFeatures}
                className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Aktifkan Fitur DBMS
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onCompleteStage(mistakes, stageScore)}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                Selesaikan Pos 2
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {featureFeedback && (
            <div
              className={`flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                featureFeedback.isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {featureFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              )}
              <span>{featureFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
