import {
  Award,
  CheckCircle2,
  ClipboardCopy,
  Database,
  Download,
  FileSpreadsheet,
  KeyRound,
  MessageSquarePlus,
  Printer,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { LEVEL_DEFINITIONS, MISSION_TITLES } from '../data/levelsAndRewards';
import { BOOTSTRAPPED_ADMIN_EMAIL } from '../lib/firebase';
import {
  AdminGrantDoc,
  deleteLearnerResult,
  fetchAdminGrants,
  fetchAllLearnerResults,
  fetchStudentMissions,
  grantAdminAccess,
  LearnerResultSummary,
  MissionProgressDoc,
  ProgressionSettings,
  revokeAdminAccess,
  saveProgressionSettings,
  saveTeacherNote,
} from '../services/firestoreSync';

interface AdminResultsModalProps {
  isOpen: boolean;
  currentUid: string;
  currentEmail: string;
  progressionSettings: ProgressionSettings;
  onProgressionSettingsUpdated: (next: ProgressionSettings) => void;
  onClose: () => void;
}

type AdminTab = 'RESULTS' | 'PROGRESSION' | 'ADMINS';

export function AdminResultsModal({
  isOpen,
  currentUid,
  currentEmail,
  progressionSettings,
  onProgressionSettingsUpdated,
  onClose,
}: AdminResultsModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('RESULTS');

  // Results tab state
  const [learners, setLearners] = useState<LearnerResultSummary[]>([]);
  const [loadingLearners, setLoadingLearners] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | number>('ALL');
  const [selectedStudent, setSelectedStudent] = useState<LearnerResultSummary | null>(null);
  const [studentMissions, setStudentMissions] = useState<MissionProgressDoc[]>([]);
  const [loadingMissions, setLoadingMissions] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [confirmDeleteUid, setConfirmDeleteUid] = useState<string | null>(null);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  // Progression settings tab state
  const [settingsDraft, setSettingsDraft] = useState<ProgressionSettings>(progressionSettings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Admin grants tab state
  const [adminGrants, setAdminGrants] = useState<AdminGrantDoc[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [newAdminUid, setNewAdminUid] = useState('');
  const [savingAdmin, setSavingAdmin] = useState(false);
  const [copiedUid, setCopiedUid] = useState(false);

  useEffect(() => {
    setSettingsDraft(progressionSettings);
  }, [progressionSettings]);

  const loadLearners = useCallback(async () => {
    setLoadingLearners(true);
    try {
      const data = await fetchAllLearnerResults();
      setLearners(data);
    } finally {
      setLoadingLearners(false);
    }
  }, []);

  const loadAdmins = useCallback(async () => {
    setLoadingAdmins(true);
    try {
      const list = await fetchAdminGrants();
      setAdminGrants(list);
    } finally {
      setLoadingAdmins(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setStatusFeedback(null);
    void loadLearners();
    if (activeTab === 'ADMINS') {
      void loadAdmins();
    }
  }, [isOpen, activeTab, loadLearners, loadAdmins]);

  const handleSelectStudent = async (student: LearnerResultSummary) => {
    setSelectedStudent(student);
    setNoteDraft(student.teacherNote ?? '');
    setConfirmDeleteUid(null);
    setLoadingMissions(true);
    try {
      const missions = await fetchStudentMissions(student.uid);
      setStudentMissions(missions);
    } finally {
      setLoadingMissions(false);
    }
  };

  const handleSaveNote = async () => {
    if (!selectedStudent) return;
    setSavingNote(true);
    try {
      const trimmed = noteDraft.trim().slice(0, 300);
      await saveTeacherNote(selectedStudent.uid, trimmed);
      setLearners((prev) =>
        prev.map((item) =>
          item.uid === selectedStudent.uid ? { ...item, teacherNote: trimmed } : item,
        ),
      );
      setSelectedStudent((prev) => (prev ? { ...prev, teacherNote: trimmed } : prev));
      setStatusFeedback(`Catatan evaluasi untuk ${selectedStudent.studentName} berhasil disimpan.`);
    } finally {
      setSavingNote(false);
    }
  };

  const handleDeleteStudentResult = async (uid: string) => {
    await deleteLearnerResult(uid);
    setLearners((prev) => prev.filter((item) => item.uid !== uid));
    if (selectedStudent?.uid === uid) {
      setSelectedStudent(null);
      setStudentMissions([]);
    }
    setConfirmDeleteUid(null);
    setStatusFeedback('Rekap hasil siswa berhasil dihapus dari wadah data.');
  };

  const handleSaveProgression = async () => {
    setSavingSettings(true);
    try {
      const saved = await saveProgressionSettings(settingsDraft, currentUid);
      onProgressionSettingsUpdated(saved);
      setStatusFeedback(
        'Aturan ambang jumlah game untuk lanjut ke level berikutnya berhasil diperbarui.',
      );
    } finally {
      setSavingSettings(false);
    }
  };

  const handleGrantAdmin = async () => {
    const cleanUid = newAdminUid.trim();
    if (!cleanUid || !/^[a-zA-Z0-9_-]{1,128}$/.test(cleanUid)) {
      setStatusFeedback('UID tidak valid. Masukkan UID Firebase pengguna yang benar.');
      return;
    }
    setSavingAdmin(true);
    try {
      await grantAdminAccess(cleanUid, currentUid);
      setNewAdminUid('');
      await loadAdmins();
      setStatusFeedback(`Akses Admin/Guru berhasil ditambahkan untuk UID ${cleanUid}.`);
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleRevokeAdmin = async (uid: string) => {
    setSavingAdmin(true);
    try {
      await revokeAdminAccess(uid);
      await loadAdmins();
      setStatusFeedback(`Akses Admin/Guru untuk UID ${uid} telah dicabut.`);
    } finally {
      setSavingAdmin(false);
    }
  };

  const filteredLearners = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return learners.filter((item) => {
      const matchesSearch =
        !q ||
        item.studentName.toLowerCase().includes(q) ||
        item.schoolClass.toLowerCase().includes(q);
      const matchesLevel =
        levelFilter === 'ALL' || item.highestUnlockedLevel >= levelFilter;
      return matchesSearch && matchesLevel;
    });
  }, [learners, searchQuery, levelFilter]);

  const kpiStats = useMemo(() => {
    const totalStudents = learners.length;
    const totalXp = learners.reduce((sum, l) => sum + l.totalXp, 0);
    const avgXp = totalStudents > 0 ? Math.round(totalXp / totalStudents) : 0;
    const allLevelsCompleted = learners.filter((l) => l.completedLevelsCount >= 5).length;
    const totalMissionsSum = learners.reduce((sum, l) => sum + l.completedMissionsCount, 0);
    return { totalStudents, avgXp, allLevelsCompleted, totalMissionsSum };
  }, [learners]);

  const handleExportCsv = () => {
    const headers = [
      'UID',
      'Nama Siswa',
      'Kelas',
      'Total XP',
      'Misi Tuntas',
      'Level Tuntas',
      'Level Terbuka',
      'Catatan Guru',
      'Pembaruan Terakhir',
    ];
    const escapeCsv = (val: string | number) => {
      const text = String(val).replace(/"/g, '""');
      return `"${text}"`;
    };
    const rows = filteredLearners.map((item) =>
      [
        item.uid,
        item.studentName,
        item.schoolClass,
        item.totalXp,
        item.completedMissionsCount,
        item.completedLevelsCount,
        item.highestUnlockedLevel,
        item.teacherNote ?? '',
        item.updatedAt ? item.updatedAt.toLocaleString('id-ID') : '-',
      ]
        .map(escapeCsv)
        .join(','),
    );
    const csvContent = [headers.map(escapeCsv).join(','), ...rows].join('\n');
    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekap-hasil-pplg-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  const missionMap = new Map(studentMissions.map((m) => [m.gameId, m]));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-6">
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                Wadah Penyimpan Data Hasil · Admin &amp; Guru
              </p>
              <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                Dasbor Rekap Nilai, Progres Siswa &amp; Aturan Level
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
            Tutup Wadah
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('RESULTS')}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'RESULTS'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileSpreadsheet className="h-4 w-4" />
              Rekap Hasil Siswa
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('PROGRESSION')}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'PROGRESSION'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Syarat Lanjut Level
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ADMINS')}
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'ADMINS'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Akses Admin / Guru
            </button>
          </div>

          <span className="text-xs text-slate-500">
            Akun aktif: <span className="font-semibold text-slate-700">{currentEmail}</span>
          </span>
        </div>

        {/* Status Banner */}
        {statusFeedback && (
          <div className="flex items-center justify-between gap-3 border-b border-emerald-200 bg-emerald-50 px-6 py-2.5 text-xs font-medium text-emerald-900">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              {statusFeedback}
            </span>
            <button
              type="button"
              onClick={() => setStatusFeedback(null)}
              className="text-emerald-700 hover:text-emerald-950"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {activeTab === 'RESULTS' && (
            <div className="space-y-6">
              {/* KPI Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Siswa Tercatat</p>
                  <p className="font-display mt-1 text-2xl font-bold text-slate-900">
                    {kpiStats.totalStudents}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Rata-Rata Skor</p>
                  <p className="font-display mt-1 text-2xl font-bold text-blue-700">
                    {kpiStats.avgXp} XP
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Total Misi Tuntas</p>
                  <p className="font-display mt-1 text-2xl font-bold text-emerald-700">
                    {kpiStats.totalMissionsSum}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">Lulus Semua Level</p>
                  <p className="font-display mt-1 text-2xl font-bold text-amber-600">
                    {kpiStats.allLevelsCompleted}
                  </p>
                </div>
              </div>

              {/* Filter & Export Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-1 flex-wrap items-center gap-2.5">
                  <label className="relative flex-1 min-w-[210px] max-w-sm">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari nama siswa atau kelas..."
                      className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                  <select
                    value={levelFilter}
                    onChange={(e) =>
                      setLevelFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
                    }
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="ALL">Semua Level</option>
                    <option value={1}>Minimal Level 1</option>
                    <option value={2}>Minimal Level 2</option>
                    <option value={3}>Minimal Level 3</option>
                    <option value={4}>Minimal Level 4</option>
                    <option value={5}>Minimal Level 5</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadLearners()}
                    disabled={loadingLearners}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${loadingLearners ? 'animate-spin' : ''}`} />
                    Muat Ulang
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filteredLearners.length === 0}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:bg-emerald-300"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Unduh CSV
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Cetak
                  </button>
                </div>
              </div>

              {/* Split View: Student List & Detail Drawer */}
              <div className="grid gap-5 lg:grid-cols-12">
                <div className={selectedStudent ? 'lg:col-span-7' : 'lg:col-span-12'}>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr className="border-b border-slate-200">
                          <th className="px-4 py-3 font-semibold">Peserta Didik</th>
                          <th className="px-3 py-3 font-semibold">Kelas</th>
                          <th className="px-3 py-3 font-semibold text-center">Level</th>
                          <th className="px-3 py-3 font-semibold text-center">Misi</th>
                          <th className="px-3 py-3 font-semibold text-right">Total XP</th>
                          <th className="px-4 py-3 font-semibold text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {loadingLearners ? (
                          <tr>
                            <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                              Memuat wadah data hasil siswa...
                            </td>
                          </tr>
                        ) : filteredLearners.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                              Belum ada data hasil siswa yang sesuai filter. Data otomatis masuk
                              saat siswa login dan menyelesaikan pos misi.
                            </td>
                          </tr>
                        ) : (
                          filteredLearners.map((item) => {
                            const isSelected = selectedStudent?.uid === item.uid;
                            return (
                              <tr
                                key={item.uid}
                                className={
                                  isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50/70'
                                }
                              >
                                <td className="px-4 py-3">
                                  <p className="font-semibold text-slate-900">{item.studentName}</p>
                                  {item.teacherNote ? (
                                    <p className="mt-0.5 line-clamp-1 text-[11px] text-amber-700">
                                      Catatan: {item.teacherNote}
                                    </p>
                                  ) : (
                                    <p className="mt-0.5 text-[11px] text-slate-400">
                                      {item.updatedAt
                                        ? `Aktif: ${item.updatedAt.toLocaleDateString('id-ID')}`
                                        : 'Belum ada aktivitas'}
                                    </p>
                                  )}
                                </td>
                                <td className="px-3 py-3 font-medium text-slate-700">
                                  {item.schoolClass}
                                </td>
                                <td className="px-3 py-3 text-center font-semibold text-blue-700 tabular-nums">
                                  Lv.{item.highestUnlockedLevel}
                                </td>
                                <td className="px-3 py-3 text-center font-semibold text-emerald-700 tabular-nums">
                                  {item.completedMissionsCount}/30
                                </td>
                                <td className="px-3 py-3 text-right font-bold text-slate-900 tabular-nums">
                                  {item.totalXp} XP
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <button
                                    type="button"
                                    onClick={() => void handleSelectStudent(item)}
                                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[11px] font-semibold text-blue-700 hover:bg-blue-100"
                                  >
                                    Detail
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Selected Student Inspection & Teacher Note */}
                {selectedStudent && (
                  <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-5">
                    <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wide text-blue-700">
                          Rincian Hasil Belajar
                        </p>
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {selectedStudent.studentName}
                        </h3>
                        <p className="text-xs text-slate-600 tabular-nums">
                          {selectedStudent.schoolClass} · {selectedStudent.totalXp} XP ·{' '}
                          {selectedStudent.completedMissionsCount}/30 Misi ·{' '}
                          {selectedStudent.completedLevelsCount}/5 Sertifikat Level
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedStudent(null)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 hover:text-slate-800"
                        title="Tutup panel detail"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Teacher Note Editor */}
                    <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5">
                      <label className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <MessageSquarePlus className="h-3.5 w-3.5 text-amber-600" />
                        Catatan Evaluasi Guru / Admin
                      </label>
                      <textarea
                        rows={2}
                        maxLength={300}
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder="Tulis umpan balik nilai, apresiasi, atau arahan belajar untuk siswa ini..."
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-400 tabular-nums">
                          {noteDraft.length}/300 karakter
                        </span>
                        <button
                          type="button"
                          disabled={savingNote}
                          onClick={() => void handleSaveNote()}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:bg-blue-300"
                        >
                          {savingNote ? 'Menyimpan...' : 'Simpan Catatan'}
                        </button>
                      </div>
                    </div>

                    {/* Mission-by-mission progress */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-800">
                        Progres Per Misi ({studentMissions.length} Tercatat)
                      </p>
                      <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                        {loadingMissions ? (
                          <p className="py-6 text-center text-xs text-slate-500">
                            Memuat rincian misi siswa...
                          </p>
                        ) : (
                          LEVEL_DEFINITIONS.map((lvl) => (
                            <div
                              key={lvl.id}
                              className="rounded-lg border border-slate-200 bg-white p-3"
                            >
                              <p className="text-[11px] font-bold text-blue-700">
                                Level {lvl.id} ({lvl.curriculumRange})
                              </p>
                              <div className="mt-2 space-y-1.5">
                                {lvl.gameIds.map((gid) => {
                                  const rec = missionMap.get(gid);
                                  const isDone = rec?.completed ?? false;
                                  const stagesDone = rec?.completedStages.length ?? 0;
                                  const totalSt = rec?.totalStages ?? 5;
                                  return (
                                    <div
                                      key={gid}
                                      className="flex items-center justify-between gap-2 text-[11px] tabular-nums"
                                    >
                                      <span className="truncate font-medium text-slate-700">
                                        {MISSION_TITLES[gid]}
                                      </span>
                                      <span
                                        className={`shrink-0 font-semibold ${
                                          isDone
                                            ? 'text-emerald-700'
                                            : stagesDone > 0
                                              ? 'text-blue-700'
                                              : 'text-slate-400'
                                        }`}
                                      >
                                        {isDone
                                          ? `Tuntas (${rec?.xp ?? 0} XP)`
                                          : stagesDone > 0
                                            ? `${stagesDone}/${totalSt} Pos (${rec?.xp ?? 0} XP)`
                                            : 'Belum'}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Delete record */}
                    <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                      <span className="text-[11px] text-slate-400 truncate max-w-[170px]">
                        UID: {selectedStudent.uid}
                      </span>
                      {confirmDeleteUid === selectedStudent.uid ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteUid(null)}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600"
                          >
                            Batal
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteStudentResult(selectedStudent.uid)}
                            className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-rose-700"
                          >
                            Ya, Hapus Data
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteUid(selectedStudent.uid)}
                          className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Hapus Rekap
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'PROGRESSION' && (
            <div className="mx-auto max-w-3xl space-y-5">
              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4">
                <div className="flex items-start gap-3">
                  <Settings2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Aturan Lanjut ke Level Berikutnya
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700">
                      Siswa otomatis naik dan dapat memainkan game di Level berikutnya begitu
                      menuntaskan jumlah minimal game pada level sebelumnya. Sertifikat Kelulusan
                      Akhir Level tetap mewajibkan seluruh misi pada level tersebut tuntas.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    key: 'requiredGamesLevel1' as const,
                    from: 1,
                    to: 2,
                    maxRegular: 5,
                    label: 'Level 1 → Level 2 (Bab 1 ke K3LH)',
                  },
                  {
                    key: 'requiredGamesLevel2' as const,
                    from: 2,
                    to: 3,
                    maxRegular: 5,
                    label: 'Level 2 → Level 3 (K3LH ke Proses Bisnis)',
                  },
                  {
                    key: 'requiredGamesLevel3' as const,
                    from: 3,
                    to: 4,
                    maxRegular: 4,
                    label: 'Level 3 → Level 4 (Proses Bisnis ke Piranti)',
                  },
                  {
                    key: 'requiredGamesLevel4' as const,
                    from: 4,
                    to: 5,
                    maxRegular: 6,
                    label: 'Level 4 → Level 5 (Piranti ke C++ & Data)',
                  },
                ].map((row) => (
                  <label
                    key={row.key}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div>
                      <p className="text-xs font-bold text-blue-700">
                        Syarat Level {row.from} → {row.to}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">{row.label}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Rentang diperbolehkan: 1 hingga {row.maxRegular} game reguler.
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                      <span className="text-xs font-medium text-slate-700">Minimal Game Tuntas:</span>
                      <input
                        type="number"
                        min={1}
                        max={row.maxRegular}
                        value={settingsDraft[row.key]}
                        onChange={(e) =>
                          setSettingsDraft((prev) => ({
                            ...prev,
                            [row.key]: Math.max(
                              1,
                              Math.min(row.maxRegular, Number(e.target.value) || 1),
                            ),
                          }))
                        }
                        className="w-20 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-center text-sm font-bold text-slate-900 tabular-nums focus:border-blue-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={savingSettings}
                  onClick={() => void handleSaveProgression()}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:bg-blue-300"
                >
                  <Award className="h-4 w-4" />
                  {savingSettings ? 'Menyimpan Pengaturan...' : 'Simpan Aturan Naik Level'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'ADMINS' && (
            <div className="mx-auto max-w-3xl space-y-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Admin Utama Terdaftar (Bootstrap)
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">{BOOTSTRAPPED_ADMIN_EMAIL}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-mono text-slate-700">
                      UID Anda: {currentUid}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(currentUid);
                        setCopiedUid(true);
                        setTimeout(() => setCopiedUid(false), 2000);
                      }}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <ClipboardCopy className="h-3.5 w-3.5" />
                      {copiedUid ? 'Tersalin' : 'Salin UID'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <UserPlus className="h-4 w-4 text-blue-600" />
                  Tambah Akses Guru / Admin Tambahan
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  Minta rekan guru login sekali ke aplikasi, salin UID akunnya dari bar akun di
                  menu utama, lalu tempelkan di sini untuk membuka Wadah Data Hasil bagi guru
                  tersebut.
                </p>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={newAdminUid}
                    onChange={(e) => setNewAdminUid(e.target.value)}
                    placeholder="Masukkan UID Firebase guru..."
                    className="flex-1 min-w-[220px] rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={savingAdmin || !newAdminUid.trim()}
                    onClick={() => void handleGrantAdmin()}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 disabled:bg-blue-300"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    Beri Akses Guru
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-800">
                    <Users className="h-4 w-4 text-emerald-600" />
                    Daftar Guru / Admin Tambahan ({adminGrants.length})
                  </span>
                </div>

                {loadingAdmins ? (
                  <p className="py-4 text-center text-xs text-slate-500">Memuat daftar admin...</p>
                ) : adminGrants.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-500">
                    Belum ada akses guru tambahan selain admin utama.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {adminGrants.map((grant) => (
                      <div
                        key={grant.uid}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                      >
                        <div>
                          <p className="inline-flex items-center gap-1.5 font-mono font-semibold text-slate-800">
                            <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
                            {grant.uid}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Diberikan oleh: {grant.grantedBy || '-'}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={savingAdmin}
                          onClick={() => void handleRevokeAdmin(grant.uid)}
                          className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Cabut Akses
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
