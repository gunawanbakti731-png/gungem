import {
  Award,
  CheckCircle2,
  Download,
  FileBadge2,
  FileSpreadsheet,
  FileText,
  Printer,
  RefreshCw,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  formatIndonesianDate,
  getRequiredGamesForLevel,
  isLevelUnlocked,
  LEVEL_DEFINITIONS,
  MISSION_TITLES,
  ProgressionSettings,
} from '../data/levelsAndRewards';
import { fetchAllLearnerResults, LearnerResultSummary } from '../services/firestoreSync';
import { GameId, LearnerProfile, LevelId } from '../types/game';

export interface ReportMissionProgress {
  completedCount: number;
  totalStages: number;
  xp: number;
}

interface ReportsModalProps {
  isOpen: boolean;
  learnerProfile: LearnerProfile;
  userEmail: string;
  isAdmin: boolean;
  teacherNote?: string;
  progressionSettings: ProgressionSettings;
  progressByGame: Record<GameId, ReportMissionProgress>;
  onOpenSuratKeterangan: (gameId: GameId) => void;
  onOpenLevelCertificate: (levelId: LevelId) => void;
  onClose: () => void;
}

type ReportTab = 'PERSONAL' | 'CLASS';

function escapeCsvCell(value: string | number): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

export function ReportsModal({
  isOpen,
  learnerProfile,
  userEmail,
  isAdmin,
  teacherNote,
  progressionSettings,
  progressByGame,
  onOpenSuratKeterangan,
  onOpenLevelCertificate,
  onClose,
}: ReportsModalProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>(isAdmin ? 'CLASS' : 'PERSONAL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | LevelId>('ALL');

  // Admin class report state
  const [classRows, setClassRows] = useState<LearnerResultSummary[]>([]);
  const [loadingClass, setLoadingClass] = useState(false);
  const [selectedSchoolClass, setSelectedSchoolClass] = useState<string>('ALL');
  const [graduationFilter, setGraduationFilter] = useState<'ALL' | 'HAS_CERT' | 'ALL_5_LEVELS'>('ALL');

  useEffect(() => {
    if (!isAdmin && activeTab === 'CLASS') {
      setActiveTab('PERSONAL');
    }
  }, [isAdmin, activeTab]);

  const loadClassReport = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingClass(true);
    try {
      const data = await fetchAllLearnerResults();
      setClassRows(data);
    } finally {
      setLoadingClass(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isOpen && isAdmin && activeTab === 'CLASS') {
      void loadClassReport();
    }
  }, [isOpen, isAdmin, activeTab, loadClassReport]);

  const isGameDone = useCallback(
    (gid: GameId) => progressByGame[gid].completedCount >= progressByGame[gid].totalStages,
    [progressByGame],
  );

  const personalStats = useMemo(() => {
    const allIds = LEVEL_DEFINITIONS.flatMap((l) => l.gameIds);
    const totalMissions = allIds.length;
    const completedMissions = allIds.filter((id) => isGameDone(id)).length;
    const totalXp = allIds.reduce((sum, id) => sum + progressByGame[id].xp, 0);
    const completedLevels = LEVEL_DEFINITIONS.filter((l) =>
      l.gameIds.every((id) => isGameDone(id)),
    ).length;
    let highestLevel = 1;
    for (const lvl of LEVEL_DEFINITIONS) {
      if (isLevelUnlocked(lvl.id, isGameDone, progressionSettings)) {
        highestLevel = lvl.id;
      }
    }
    return {
      totalMissions,
      completedMissions,
      totalXp,
      completedLevels,
      highestLevel,
      completionRate: totalMissions > 0 ? Math.round((completedMissions / totalMissions) * 100) : 0,
    };
  }, [isGameDone, progressByGame, progressionSettings]);

  const visibleLevels = useMemo(
    () =>
      levelFilter === 'ALL'
        ? LEVEL_DEFINITIONS
        : LEVEL_DEFINITIONS.filter((l) => l.id === levelFilter),
    [levelFilter],
  );

  const availableClasses = useMemo(() => {
    const set = new Set<string>();
    classRows.forEach((row) => {
      const cls = row.schoolClass.trim();
      if (cls) set.add(cls);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'id'));
  }, [classRows]);

  const filteredClassRows = useMemo(() => {
    return classRows.filter((row) => {
      const matchesClass =
        selectedSchoolClass === 'ALL' || row.schoolClass.trim() === selectedSchoolClass;
      const matchesGrad =
        graduationFilter === 'ALL'
          ? true
          : graduationFilter === 'HAS_CERT'
            ? row.completedLevelsCount >= 1
            : row.completedLevelsCount >= 5;
      return matchesClass && matchesGrad;
    });
  }, [classRows, selectedSchoolClass, graduationFilter]);

  const classSummary = useMemo(() => {
    const count = filteredClassRows.length;
    const sumXp = filteredClassRows.reduce((s, r) => s + r.totalXp, 0);
    const sumMissions = filteredClassRows.reduce((s, r) => s + r.completedMissionsCount, 0);
    const avgXp = count > 0 ? Math.round(sumXp / count) : 0;
    const avgMissions = count > 0 ? Math.round((sumMissions / count) * 10) / 10 : 0;
    const avgCompletionPct = count > 0 ? Math.round((sumMissions / (count * 30)) * 100) : 0;
    const fullGraduates = filteredClassRows.filter((r) => r.completedLevelsCount >= 5).length;

    const levelCounts = [1, 2, 3, 4, 5].map((lvl) => ({
      level: lvl,
      count: filteredClassRows.filter((r) => r.highestUnlockedLevel >= lvl).length,
    }));

    return { count, avgXp, avgMissions, avgCompletionPct, fullGraduates, levelCounts };
  }, [filteredClassRows]);

  const handleDownloadPersonalCsv = () => {
    const headers = [
      'Nama Peserta',
      'Kelas',
      'Level',
      'Kode Misi',
      'Judul Misi',
      'Pos Tuntas',
      'Total Pos',
      'Skor XP',
      'Status',
    ];
    const rows = visibleLevels.flatMap((lvl) =>
      lvl.gameIds.map((gid) => {
        const p = progressByGame[gid];
        const done = p.completedCount >= p.totalStages;
        const status = done ? 'Tuntas' : p.completedCount > 0 ? 'Sedang Berjalan' : 'Belum Mulai';
        return [
          learnerProfile.studentName,
          learnerProfile.schoolClass,
          lvl.code,
          gid,
          MISSION_TITLES[gid],
          p.completedCount,
          p.totalStages,
          p.xp,
          status,
        ]
          .map(escapeCsvCell)
          .join(',');
      }),
    );

    const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (learnerProfile.studentName || 'peserta').toLowerCase().replace(/\s+/g, '-');
    link.href = url;
    link.download = `laporan-hasil-belajar-${safeName}-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadClassCsv = () => {
    const headers = [
      'No',
      'Nama Peserta',
      'Kelas',
      'Level Terbuka',
      'Misi Tuntas',
      'Sertifikat Level',
      'Total XP',
      'Catatan Guru',
      'Terakhir Aktif',
    ];
    const rows = filteredClassRows.map((row, index) =>
      [
        index + 1,
        row.studentName,
        row.schoolClass,
        `Level ${row.highestUnlockedLevel}`,
        `${row.completedMissionsCount}/30`,
        `${row.completedLevelsCount}/5`,
        row.totalXp,
        row.teacherNote ?? '',
        row.updatedAt ? row.updatedAt.toLocaleDateString('id-ID') : '-',
      ]
        .map(escapeCsvCell)
        .join(','),
    );
    const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const classSlug =
      selectedSchoolClass === 'ALL'
        ? 'semua-kelas'
        : selectedSchoolClass.toLowerCase().replace(/\s+/g, '-');
    link.href = url;
    link.download = `laporan-kelas-${classSlug}-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  const printDate = formatIndonesianDate();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-6 print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reports-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl print:max-h-none print:rounded-none print:border-none print:shadow-none">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6 print:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-700">
                Menu Laporan Pembelajaran · Dasar-Dasar PPLG Kelas X
              </p>
              <h2 id="reports-modal-title" className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                Laporan Capaian Kompetensi &amp; Rekap Nilai
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
            Tutup Laporan
          </button>
        </div>

        {/* Navigation Bar (Personal vs Class Report + Print/Export Actions) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 sm:px-6 print:hidden">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('PERSONAL')}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'PERSONAL'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileBadge2 className="h-4 w-4" />
              Laporan Hasil Saya
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setActiveTab('CLASS')}
                className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  activeTab === 'CLASS'
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Users className="h-4 w-4" />
                Laporan Rekap Kelas (Guru)
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeTab === 'PERSONAL' ? (
              <button
                type="button"
                onClick={handleDownloadPersonalCsv}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                <Download className="h-3.5 w-3.5" />
                Unduh CSV Laporan
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => void loadClassReport()}
                  disabled={loadingClass}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loadingClass ? 'animate-spin' : ''}`} />
                  Muat Ulang
                </button>
                <button
                  type="button"
                  onClick={handleDownloadClassCsv}
                  disabled={filteredClassRows.length === 0}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:bg-emerald-300"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Unduh CSV Kelas
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Printer className="h-3.5 w-3.5" />
              Cetak Laporan
            </button>
          </div>
        </div>

        {/* Scrollable Report Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 print:overflow-visible print:p-4">
          {activeTab === 'PERSONAL' && (
            <div className="space-y-7">
              {/* Printable Official Report Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-blue-700">
                    Arena Misi Informatika · Transkrip Capaian Kompetensi
                  </p>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Laporan Hasil Belajar Peserta Didik
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                    <span>
                      Nama:{' '}
                      <strong className="font-semibold text-slate-900">
                        {learnerProfile.studentName}
                      </strong>
                    </span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span>
                      Kelas:{' '}
                      <strong className="font-semibold text-slate-900">
                        {learnerProfile.schoolClass}
                      </strong>
                    </span>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <span>Akun: {userEmail}</span>
                  </div>
                </div>
                <div className="text-left sm:text-right text-xs text-slate-500">
                  <p>Tanggal Laporan</p>
                  <p className="font-semibold text-slate-800">{printDate}</p>
                </div>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Ketuntasan Misi</p>
                  <p className="font-display mt-1 text-2xl font-bold text-blue-700">
                    {personalStats.completedMissions}/{personalStats.totalMissions}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {personalStats.completionRate}% selesai
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Total Perolehan XP</p>
                  <p className="font-display mt-1 text-2xl font-bold text-slate-900">
                    {personalStats.totalXp} XP
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">Akumulasi seluruh level</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Level Terbuka</p>
                  <p className="font-display mt-1 text-2xl font-bold text-emerald-700">
                    Level {personalStats.highestLevel}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">Dari 5 level pembelajaran</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Sertifikat Level</p>
                  <p className="font-display mt-1 text-2xl font-bold text-amber-600">
                    {personalStats.completedLevels}/5
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">Kelulusan akhir level</p>
                </div>
              </div>

              {/* Teacher Note if present */}
              {teacherNote && teacherNote.trim().length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <p className="text-xs font-bold text-amber-900">Catatan Evaluasi Guru / Admin</p>
                  <p className="mt-1 text-sm leading-relaxed text-amber-950">{teacherNote}</p>
                </div>
              )}

              {/* Level Filter Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
                <p className="text-xs font-semibold text-slate-700">Saring Berdasarkan Level:</p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLevelFilter('ALL')}
                    className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      levelFilter === 'ALL'
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Semua Level
                  </button>
                  {LEVEL_DEFINITIONS.map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setLevelFilter(lvl.id)}
                      className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        levelFilter === lvl.id
                          ? 'bg-blue-600 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      Level {lvl.id}
                    </button>
                  ))}
                </div>
              </div>

              {/* Level-by-Level Summary & Detailed Mission Transcripts */}
              <div className="space-y-6">
                {visibleLevels.map((lvl) => {
                  const totalInLevel = lvl.gameIds.length;
                  const doneInLevel = lvl.gameIds.filter((id) => isGameDone(id)).length;
                  const levelXp = lvl.gameIds.reduce((sum, id) => sum + progressByGame[id].xp, 0);
                  const levelPct = Math.round((doneInLevel / totalInLevel) * 100);
                  const isLevelFullDone = doneInLevel === totalInLevel;
                  const unlocked = isLevelUnlocked(lvl.id, isGameDone, progressionSettings);
                  const requiredNext = getRequiredGamesForLevel(lvl.id, progressionSettings);

                  return (
                    <section
                      key={lvl.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white break-inside-avoid"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-bold text-blue-700">{lvl.code}</span>
                            <span aria-hidden="true">·</span>
                            <span>{lvl.curriculumRange}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {doneInLevel}/{totalInLevel} Misi ({levelPct}%)
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-slate-800 tabular-nums">
                              {levelXp} XP
                            </span>
                            {lvl.id < 5 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">
                                  Syarat lanjut: {Math.min(doneInLevel, requiredNext)}/{requiredNext} game
                                </span>
                              </>
                            )}
                          </div>
                          <h4 className="font-display text-base font-bold text-slate-900">
                            {lvl.title}
                          </h4>
                        </div>

                        <div className="flex items-center gap-2 print:hidden">
                          {isLevelFullDone ? (
                            <button
                              type="button"
                              onClick={() => onOpenLevelCertificate(lvl.id)}
                              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
                            >
                              <Award className="h-3.5 w-3.5" />
                              Lihat Sertifikat
                            </button>
                          ) : (
                            <span className="text-xs font-medium text-slate-500">
                              {unlocked ? 'Aktif' : 'Belum Terbuka'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="h-1.5 w-full bg-slate-100">
                        <div
                          className={`h-full transition-all ${
                            isLevelFullDone ? 'bg-emerald-600' : 'bg-blue-600'
                          }`}
                          style={{ width: `${levelPct}%` }}
                        />
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-500">
                              <th className="px-5 py-2.5 font-semibold">Judul Misi</th>
                              <th className="px-3 py-2.5 font-semibold text-center">Capaian Pos</th>
                              <th className="px-3 py-2.5 font-semibold text-right">Skor XP</th>
                              <th className="px-3 py-2.5 font-semibold text-right">Status</th>
                              <th className="px-5 py-2.5 font-semibold text-right print:hidden">
                                Dokumen
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {lvl.gameIds.map((gid) => {
                              const p = progressByGame[gid];
                              const done = p.completedCount >= p.totalStages;
                              const isComp = gid === lvl.competencyGameId;
                              return (
                                <tr key={gid} className="hover:bg-slate-50/70">
                                  <td className="px-5 py-2.5 font-medium text-slate-800">
                                    {MISSION_TITLES[gid]}
                                    {isComp && (
                                      <span className="ml-2 text-[11px] font-semibold text-amber-700">
                                        (Uji Kompetensi)
                                      </span>
                                    )}
                                  </td>
                                  <td className="px-3 py-2.5 text-center text-slate-600 tabular-nums">
                                    {p.completedCount}/{p.totalStages}
                                  </td>
                                  <td className="px-3 py-2.5 text-right font-semibold text-slate-900 tabular-nums">
                                    {p.xp} XP
                                  </td>
                                  <td className="px-3 py-2.5 text-right">
                                    {done ? (
                                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                        Tuntas
                                      </span>
                                    ) : p.completedCount > 0 ? (
                                      <span className="font-semibold text-blue-700">Berjalan</span>
                                    ) : (
                                      <span className="text-slate-400">Belum Mulai</span>
                                    )}
                                  </td>
                                  <td className="px-5 py-2.5 text-right print:hidden">
                                    {done ? (
                                      <button
                                        type="button"
                                        onClick={() => onOpenSuratKeterangan(gid)}
                                        className="whitespace-nowrap text-xs font-semibold text-blue-700 hover:underline"
                                      >
                                        Surat Ket.
                                      </button>
                                    ) : (
                                      <span className="text-slate-300">-</span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'CLASS' && isAdmin && (
            <div className="space-y-6">
              {/* Printable Official Class Report Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-blue-700">
                    Arena Misi Informatika · Laporan Evaluasi Guru &amp; Admin
                  </p>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Laporan Rekapitulasi Hasil Belajar Kelas
                  </h3>
                  <p className="text-xs text-slate-600">
                    Filter Kelas:{' '}
                    <strong className="font-semibold text-slate-900">
                      {selectedSchoolClass === 'ALL' ? 'Semua Kelas / Rombel' : selectedSchoolClass}
                    </strong>{' '}
                    · Total Data: <strong className="tabular-nums">{filteredClassRows.length}</strong>{' '}
                    peserta didik
                  </p>
                </div>
                <div className="text-left sm:text-right text-xs text-slate-500">
                  <p>Tanggal Rekap</p>
                  <p className="font-semibold text-slate-800">{printDate}</p>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 print:hidden">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <span>Kelas / Rombel:</span>
                  <select
                    value={selectedSchoolClass}
                    onChange={(e) => setSelectedSchoolClass(e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="ALL">Semua Kelas ({classRows.length})</option>
                    {availableClasses.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <span>Capaian Kelulusan:</span>
                  <select
                    value={graduationFilter}
                    onChange={(e) =>
                      setGraduationFilter(e.target.value as 'ALL' | 'HAS_CERT' | 'ALL_5_LEVELS')
                    }
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="ALL">Semua Siswa</option>
                    <option value="HAS_CERT">Memiliki Minimal 1 Sertifikat Level</option>
                    <option value="ALL_5_LEVELS">Lulus Lengkap 5 Level</option>
                  </select>
                </label>
              </div>

              {/* Class KPI Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Peserta Didik</p>
                  <p className="font-display mt-1 text-2xl font-bold text-slate-900">
                    {classSummary.count}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Rata-Rata Skor XP</p>
                  <p className="font-display mt-1 text-2xl font-bold text-blue-700">
                    {classSummary.avgXp} XP
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Rata-Rata Ketuntasan</p>
                  <p className="font-display mt-1 text-2xl font-bold text-emerald-700">
                    {classSummary.avgMissions}/30 ({classSummary.avgCompletionPct}%)
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Lulus 5 Level Penuh</p>
                  <p className="font-display mt-1 text-2xl font-bold text-amber-600">
                    {classSummary.fullGraduates}
                  </p>
                </div>
              </div>

              {/* Level Reach Distribution */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold text-slate-800">
                  Distribusi Ketercapaian Level Terbuka Siswa
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-5">
                  {classSummary.levelCounts.map((item) => {
                    const pct =
                      classSummary.count > 0
                        ? Math.round((item.count / classSummary.count) * 100)
                        : 0;
                    return (
                      <div key={item.level} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <span className="font-semibold text-slate-700">Level {item.level}</span>
                          <span className="font-bold text-blue-700">
                            {item.count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full bg-blue-600" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Printable Class Results Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr className="border-b border-slate-200">
                      <th className="px-4 py-3 font-semibold text-center w-12">No</th>
                      <th className="px-4 py-3 font-semibold">Nama Peserta Didik</th>
                      <th className="px-3 py-3 font-semibold">Kelas</th>
                      <th className="px-3 py-3 font-semibold text-center">Level</th>
                      <th className="px-3 py-3 font-semibold text-center">Misi Tuntas</th>
                      <th className="px-3 py-3 font-semibold text-center">Sertifikat</th>
                      <th className="px-3 py-3 font-semibold text-right">Total XP</th>
                      <th className="px-4 py-3 font-semibold">Catatan Guru</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {loadingClass ? (
                      <tr>
                        <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                          Menyusun laporan hasil belajar kelas...
                        </td>
                      </tr>
                    ) : filteredClassRows.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                          Belum ada data hasil belajar siswa pada filter ini.
                        </td>
                      </tr>
                    ) : (
                      filteredClassRows.map((row, idx) => (
                        <tr key={row.uid} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 text-center text-slate-500 tabular-nums">
                            {idx + 1}
                          </td>
                          <td className="px-4 py-3 font-semibold text-slate-900">
                            {row.studentName}
                          </td>
                          <td className="px-3 py-3 text-slate-700">{row.schoolClass}</td>
                          <td className="px-3 py-3 text-center font-semibold text-blue-700 tabular-nums">
                            Lv.{row.highestUnlockedLevel}
                          </td>
                          <td className="px-3 py-3 text-center font-semibold text-emerald-700 tabular-nums">
                            {row.completedMissionsCount}/30
                          </td>
                          <td className="px-3 py-3 text-center font-semibold text-amber-700 tabular-nums">
                            {row.completedLevelsCount}/5
                          </td>
                          <td className="px-3 py-3 text-right font-bold text-slate-900 tabular-nums">
                            {row.totalXp} XP
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {row.teacherNote ? row.teacherNote : '-'}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
