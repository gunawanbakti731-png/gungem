import { ArrowRight, BookOpen, LayoutGrid, Shield, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { ASSETS } from '../data/curriculum';

export interface TitleMissionCard {
  kicker: string;
  title: string;
  description: string;
  accent?: boolean;
}

interface TitleScreenProps {
  brandTitle?: string;
  navItems?: [string, string, string];
  kicker?: string;
  title?: string;
  description?: string;
  heroImage?: string;
  heroCaption?: string;
  guideSubtitle?: string;
  missionCards?: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard];
  totalStages?: number;
  stageUnitLabel?: string;
  integrityNote?: string;
  hasSavedProgress: boolean;
  savedXp: number;
  completedCount: number;
  notesButtonLabel?: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onStartNew: () => void;
  onContinue: () => void;
  onOpenNotes: () => void;
  onBackToMenu: () => void;
}

const DEFAULT_MISSIONS: [TitleMissionCard, TitleMissionCard, TitleMissionCard, TitleMissionCard] = [
  {
    kicker: 'Misi 01',
    title: 'Memori & Elemen Tabel',
    description: 'Pisahkan data sementara vs permanen serta kenali Field, Record, dan Tabel.',
  },
  {
    kicker: 'Misi 02',
    title: 'Komponen & Peran Sistem',
    description: 'Pahami 6 komponen sistem basis data, peran DBA hingga End User, dan manfaat DBMS.',
  },
  {
    kicker: 'Misi 03',
    title: 'Model DBMS & SQL',
    description: 'Bandingkan RDBMS, Hierarchical, Network, serta kelompok DDL, DML, dan DCL.',
  },
  {
    kicker: 'Misi 04 & 05',
    title: 'Relasi Pustaka & Tantangan',
    description: 'Simulasi TKategori ke TBuku One-to-Many & ujian cepat Kepala Arsiparis.',
    accent: true,
  },
];

export function TitleScreen({
  brandTitle = 'Kota Pustaka',
  navItems = ['Bab 4 Basis Data', '5 Pos Misi', 'Studi Kasus Perpustakaan'],
  kicker = 'Game Petualangan Edukatif · Dasar Pengembangan Perangkat Lunak & Gim',
  title = 'Petualangan Arsiparis Kota Pustaka: Misi Basis Data',
  description = 'Arsip digital Kota Pustaka mengalami gangguan sinkronisasi. Bantu Arsiparis Elara menyelamatkan catatan dari memori sementara, menata arsitektur DBMS, menguasai mantra SQL, serta menjaga integritas relasi tabel perpustakaan.',
  heroImage = ASSETS.heroCity,
  heroCaption = '5 Pos Pembelajaran Terstruktur dari Konsep Dasar hingga Relasi SQL',
  guideSubtitle = 'Setiap jawaban tepat menambah XP dan membuka lencana kehormatan. Jawaban keliru mengurangi satu Perisai Integritas.',
  missionCards = DEFAULT_MISSIONS,
  totalStages = 5,
  stageUnitLabel = 'Pos',
  integrityNote = '5 Perisai Integritas tersedia di setiap perjalanan',
  hasSavedProgress,
  savedXp,
  completedCount,
  notesButtonLabel = 'Catatan Materi',
  soundEnabled,
  onToggleSound,
  onStartNew,
  onContinue,
  onOpenNotes,
  onBackToMenu,
}: TitleScreenProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            {brandTitle}
          </span>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <span className="whitespace-nowrap shrink-0">{navItems[0]}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="whitespace-nowrap shrink-0">{navItems[1]}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="whitespace-nowrap shrink-0">{navItems[2]}</span>
          </nav>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToMenu}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-slate-600" />
              Menu Game
            </button>
            <button
              type="button"
              onClick={onOpenNotes}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100"
            >
              <BookOpen className="h-3.5 w-3.5 text-blue-600" />
              {notesButtonLabel}
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                soundEnabled
                  ? 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
              aria-label={soundEnabled ? 'Nonaktifkan audio misi' : 'Aktifkan audio misi'}
              title={soundEnabled ? 'Audio & Instrumen Aktif' : 'Audio Nonaktif'}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Audio Aktif' : 'Audio Mati'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-sm font-medium text-blue-700">{kicker}</p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl text-balance">
                {title}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600">{description}</p>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <img
                  src={ASSETS.avatar}
                  alt="Potret Arsiparis Elara"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">
                  Arsiparis Elara · Panduan Misi
                </p>
                <p className="text-xs leading-relaxed text-slate-600">{guideSubtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {hasSavedProgress ? (
                <>
                  <button
                    type="button"
                    onClick={onContinue}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Lanjutkan Petualangan ({completedCount}/{totalStages} {stageUnitLabel})
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onStartNew}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                  >
                    Mulai dari Awal
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onStartNew}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Mulai Petualangan
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              <span className="text-xs text-slate-500 tabular-nums">
                {hasSavedProgress
                  ? `Progres tersimpan: ${savedXp} XP`
                  : `${totalStages} ${stageUnitLabel} · Tanpa instalasi tambahan`}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-blue-50">
              <img
                src={heroImage}
                alt={title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 via-slate-900/45 to-transparent p-6 text-white">
                <p className="text-xs font-medium text-amber-300">Peta Misi Utama</p>
                <p className="mt-1 text-base font-semibold">{heroCaption}</p>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-10 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {missionCards.map((card) => (
            <div key={card.kicker} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className={`text-xs font-medium ${card.accent ? 'text-amber-600' : 'text-blue-700'}`}>
                {card.kicker}
              </p>
              <h2 className="mt-1 text-base font-semibold text-slate-900">{card.title}</h2>
              <p className="mt-1.5 text-sm text-slate-600">{card.description}</p>
            </div>
          ))}
        </section>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-blue-600" />
            <span>{integrityNote}</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span>Dilengkapi catatan materi ringkas di tiap {stageUnitLabel.toLowerCase()} misi</span>
          </div>
        </div>
      </main>
    </div>
  );
}
