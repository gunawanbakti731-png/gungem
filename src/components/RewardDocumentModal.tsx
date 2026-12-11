import { useState } from 'react';
import { Award, CheckCircle2, Download, FileBadge2, Printer, UserCheck, X } from 'lucide-react';
import {
  buildDocumentSerial,
  formatIndonesianDate,
  getLevelById,
  MISSION_TITLES,
} from '../data/levelsAndRewards';
import { GameId, LearnerProfile, LevelId } from '../types/game';

export type RewardDocumentMode = 'SURAT_KETERANGAN' | 'SERTIFIKAT_LEVEL';

export interface LevelMissionSummaryItem {
  gameId: GameId;
  title: string;
  completedCount: number;
  totalStages: number;
  xp: number;
  completed: boolean;
}

interface RewardDocumentModalProps {
  isOpen: boolean;
  mode: RewardDocumentMode;
  gameId?: GameId;
  levelId: LevelId;
  learnerProfile: LearnerProfile;
  onUpdateLearnerProfile: (next: LearnerProfile) => void;
  missionXp?: number;
  missionCompletedStages?: number;
  missionTotalStages?: number;
  levelMissionsSummary: LevelMissionSummaryItem[];
  onClose: () => void;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function RewardDocumentModal({
  isOpen,
  mode,
  gameId,
  levelId,
  learnerProfile,
  onUpdateLearnerProfile,
  missionXp = 0,
  missionCompletedStages = 5,
  missionTotalStages = 5,
  levelMissionsSummary,
  onClose,
}: RewardDocumentModalProps) {
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  if (!isOpen) return null;

  const levelDef = getLevelById(levelId);
  const activeMissionTitle = gameId ? MISSION_TITLES[gameId] : levelDef.title;
  const totalLevelXp = levelMissionsSummary.reduce((acc, m) => acc + m.xp, 0);
  const completedMissionsInLevel = levelMissionsSummary.filter((m) => m.completed).length;

  const studentName = learnerProfile.studentName.trim() || 'Peserta Didik PPLG';
  const schoolClass = learnerProfile.schoolClass.trim() || 'X PPLG';
  const issueDate = formatIndonesianDate();
  const serialNumber =
    mode === 'SURAT_KETERANGAN'
      ? buildDocumentSerial('SK', gameId ?? `L${levelId}`, missionXp)
      : buildDocumentSerial('SRT', `LVL${levelId}`, totalLevelXp);

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    const isCertificate = mode === 'SERTIFIKAT_LEVEL';
    canvas.width = isCertificate ? 1400 : 1120;
    canvas.height = isCertificate ? 980 : 1380;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;

    // Background paper
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Outer & inner decorative borders
    ctx.strokeStyle = isCertificate ? '#1d4ed8' : '#0f172a';
    ctx.lineWidth = 10;
    ctx.strokeRect(28, 28, W - 56, H - 56);

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.strokeRect(46, 46, W - 92, H - 92);

    // Header banner
    ctx.fillStyle = isCertificate ? '#1e3a8a' : '#1d4ed8';
    ctx.fillRect(62, 62, W - 124, isCertificate ? 132 : 148);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fcd34d';
    ctx.font = '700 18px sans-serif';
    ctx.fillText(
      'ARENA MISI INFORMATIKA · PROGRAM KEAHLIAN PENGEMBANGAN PERANGKAT LUNAK & GIM',
      W / 2,
      104,
    );

    ctx.fillStyle = '#ffffff';
    ctx.font = isCertificate ? '700 38px sans-serif' : '700 34px sans-serif';
    ctx.fillText(
      isCertificate
        ? 'SERTIFIKAT KELULUSAN AKHIR LEVEL'
        : 'SURAT KETERANGAN PENYELESAIAN MISI',
      W / 2,
      154,
    );

    ctx.fillStyle = '#bfdbfe';
    ctx.font = '600 16px sans-serif';
    ctx.fillText(`Nomor Dokumen: ${serialNumber}`, W / 2, isCertificate ? 182 : 192);

    if (isCertificate) {
      let y = 258;
      ctx.fillStyle = '#475569';
      ctx.font = '600 20px sans-serif';
      ctx.fillText('Diberikan dengan hormat kepada:', W / 2, y);

      y += 58;
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 44px sans-serif';
      ctx.fillText(studentName, W / 2, y);

      y += 38;
      ctx.fillStyle = '#1d4ed8';
      ctx.font = '600 22px sans-serif';
      ctx.fillText(`Kelas / Rombel: ${schoolClass}`, W / 2, y);

      y += 28;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W * 0.22, y);
      ctx.lineTo(W * 0.78, y);
      ctx.stroke();

      y += 46;
      ctx.fillStyle = '#334155';
      ctx.font = '600 22px sans-serif';
      ctx.fillText('Telah dinyatakan LULUS dan menuntaskan seluruh misi pada:', W / 2, y);

      y += 42;
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 28px sans-serif';
      ctx.fillText(levelDef.certificateTitle, W / 2, y);

      y += 36;
      ctx.fillStyle = '#475569';
      ctx.font = '400 18px sans-serif';
      const summaryLines = wrapCanvasText(ctx, levelDef.competencySummary, W - 260);
      for (const line of summaryLines) {
        ctx.fillText(line, W / 2, y);
        y += 26;
      }

      // Mission list box
      y += 14;
      const boxX = 110;
      const boxW = W - 220;
      const boxH = 225;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(boxX, y, boxW, boxH);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(boxX, y, boxW, boxH);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '700 17px sans-serif';
      ctx.fillText(
        `Daftar Misi Tuntas (${completedMissionsInLevel}/${levelMissionsSummary.length} Misi · Total ${totalLevelXp} XP):`,
        boxX + 24,
        y + 34,
      );

      ctx.font = '500 15px sans-serif';
      ctx.fillStyle = '#1e293b';
      levelMissionsSummary.slice(0, 7).forEach((m, idx) => {
        const lineY = y + 60 + idx * 23;
        ctx.fillText(`✓ ${m.title} (${m.xp} XP)`, boxX + 24, lineY);
      });

      // Footer signatures
      const sigY = H - 108;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#475569';
      ctx.font = '500 16px sans-serif';
      ctx.fillText(`Diterbitkan pada: ${issueDate}`, 110, sigY - 24);
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 18px sans-serif';
      ctx.fillText('Status: TERVERIFIKASI OTOMATIS', 110, sigY + 6);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#475569';
      ctx.font = '500 16px sans-serif';
      ctx.fillText('Koordinator Pembelajaran PPLG', W - 110, sigY - 24);
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 18px sans-serif';
      ctx.fillText('Arena Misi Informatika', W - 110, sigY + 6);
    } else {
      // Surat Keterangan Portrait
      let y = 264;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#334155';
      ctx.font = '400 20px sans-serif';
      const intro = wrapCanvasText(
        ctx,
        'Yang bertanda tangan di bawah ini selaku pengelola sistem pembelajaran Arena Misi Informatika menerangkan dengan sesungguhnya bahwa:',
        W - 200,
      );
      for (const line of intro) {
        ctx.fillText(line, 100, y);
        y += 30;
      }

      y += 20;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(100, y, W - 200, 154);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(100, y, W - 200, 154);

      const rows: Array<[string, string]> = [
        ['Nama Peserta', studentName],
        ['Kelas / Rombel', schoolClass],
        ['Kelompok Level', levelDef.title],
        ['Status Misi', 'TUNTAS & LULUS VERIFIKASI'],
      ];
      rows.forEach(([label, value], idx) => {
        const ry = y + 36 + idx * 32;
        ctx.fillStyle = '#64748b';
        ctx.font = '600 17px sans-serif';
        ctx.fillText(label, 126, ry);
        ctx.fillStyle = '#0f172a';
        ctx.font = '700 18px sans-serif';
        ctx.fillText(`:  ${value}`, 320, ry);
      });

      y += 200;
      ctx.fillStyle = '#334155';
      ctx.font = '400 20px sans-serif';
      const bodyLines = wrapCanvasText(
        ctx,
        'Peserta tersebut di atas telah menyelesaikan seluruh pos tantangan, simulasi interaktif, dan evaluasi kompetensi pada misi pembelajaran berikut:',
        W - 200,
      );
      for (const line of bodyLines) {
        ctx.fillText(line, 100, y);
        y += 30;
      }

      y += 20;
      ctx.fillStyle = '#eff6ff';
      ctx.fillRect(100, y, W - 200, 185);
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 2;
      ctx.strokeRect(100, y, W - 200, 185);

      ctx.fillStyle = '#1d4ed8';
      ctx.font = '700 16px sans-serif';
      ctx.fillText(`JUDUL MISI (${levelDef.code})`, 128, y + 38);

      ctx.fillStyle = '#0f172a';
      ctx.font = '700 24px sans-serif';
      const titleLines = wrapCanvasText(ctx, activeMissionTitle, W - 260);
      titleLines.slice(0, 2).forEach((line, idx) => {
        ctx.fillText(line, 128, y + 78 + idx * 34);
      });

      ctx.fillStyle = '#334155';
      ctx.font = '600 18px sans-serif';
      ctx.fillText(
        `Capaian Pos: ${missionCompletedStages}/${missionTotalStages} Pos Tuntas   ·   Perolehan Skor: ${missionXp} XP`,
        128,
        y + 158,
      );

      y += 235;
      ctx.fillStyle = '#475569';
      ctx.font = '400 18px sans-serif';
      const closing = wrapCanvasText(
        ctx,
        'Surat keterangan ini diberikan sebagai bukti sah pencapaian belajar mandiri peserta didik dan menjadi syarat kumulatif untuk memperoleh Sertifikat Kelulusan Akhir Level.',
        W - 200,
      );
      for (const line of closing) {
        ctx.fillText(line, 100, y);
        y += 28;
      }

      const sigY = H - 150;
      ctx.fillStyle = '#475569';
      ctx.font = '500 17px sans-serif';
      ctx.fillText(`Ditetapkan di Laboratorium PPLG`, 100, sigY);
      ctx.fillText(`Tanggal: ${issueDate}`, 100, sigY + 28);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#475569';
      ctx.fillText('Pengelola Arena Misi Informatika', W - 100, sigY);
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 19px sans-serif';
      ctx.fillText('Terverifikasi Sistem Pembelajaran', W - 100, sigY + 56);
    }

    const link = document.createElement('a');
    link.download =
      mode === 'SERTIFIKAT_LEVEL'
        ? `sertifikat-level-${levelId}-${studentName.toLowerCase().replace(/\s+/g, '-')}.png`
        : `surat-keterangan-${(gameId ?? `level-${levelId}`).toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reward-doc-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl print:max-h-none print:border-none print:shadow-none">
        {/* Top Modal Controls (hidden on print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 print:hidden">
          <div className="flex items-center gap-2.5">
            {mode === 'SERTIFIKAT_LEVEL' ? (
              <Award className="h-5 w-5 text-amber-500" />
            ) : (
              <FileBadge2 className="h-5 w-5 text-blue-600" />
            )}
            <div>
              <h2 id="reward-doc-title" className="font-display text-sm font-bold text-slate-900">
                {mode === 'SERTIFIKAT_LEVEL'
                  ? `Sertifikat Kelulusan Akhir ${levelDef.code}`
                  : 'Surat Keterangan Penyelesaian Misi'}
              </h2>
              <p className="text-xs text-slate-500">
                Sesuaikan nama &amp; kelas sebelum mencetak atau mengunduh PNG.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" />
              Unduh PNG
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <Printer className="h-3.5 w-3.5" />
              Cetak
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              aria-label="Tutup dokumen"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Participant identity bar (hidden on print) */}
        <div className="grid gap-3 border-b border-slate-200 bg-white px-5 py-3 sm:grid-cols-2 print:hidden">
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <UserCheck className="h-3.5 w-3.5 text-blue-600" />
              Nama Lengkap Peserta (Tercetak di Dokumen)
            </span>
            <input
              type="text"
              value={learnerProfile.studentName}
              onChange={(e) =>
                onUpdateLearnerProfile({ ...learnerProfile, studentName: e.target.value })
              }
              placeholder="Masukkan nama lengkap Anda"
              className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            <span className="text-slate-700">Kelas / Rombel</span>
            <input
              type="text"
              value={learnerProfile.schoolClass}
              onChange={(e) =>
                onUpdateLearnerProfile({ ...learnerProfile, schoolClass: e.target.value })
              }
              placeholder="Contoh: X PPLG 1"
              className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </label>
        </div>

        {downloadedNotice && (
          <div className="border-b border-emerald-200 bg-emerald-50 px-5 py-2 text-xs font-medium text-emerald-800 print:hidden">
            Berkas PNG berhasil dibuat dan diunduh ke perangkat Anda.
          </div>
        )}

        {/* Document Preview */}
        <div className="overflow-y-auto bg-slate-100 p-5 sm:p-8 print:overflow-visible print:bg-white print:p-0">
          {mode === 'SERTIFIKAT_LEVEL' ? (
            <div className="mx-auto max-w-3xl border-4 border-blue-800 bg-white p-2 shadow-sm print:border-4 print:shadow-none">
              <div className="border-2 border-amber-400 p-6 sm:p-8">
                <div className="rounded-lg bg-blue-900 px-6 py-5 text-center text-white">
                  <p className="text-xs font-bold tracking-wide text-amber-300">
                    ARENA MISI INFORMATIKA · PROGRAM KEAHLIAN PPLG
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                    SERTIFIKAT KELULUSAN AKHIR LEVEL
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-blue-200 tabular-nums">
                    Nomor Sertifikat: {serialNumber}
                  </p>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    Diberikan dengan bangga kepada
                  </p>
                  <p className="font-display mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                    {studentName}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-blue-700">
                    Kelas / Rombel: {schoolClass}
                  </p>
                  <div className="mx-auto my-4 h-px w-2/3 bg-slate-200" />
                  <p className="text-sm text-slate-600">
                    Telah menuntaskan seluruh misi pembelajaran dan dinyatakan LULUS pada:
                  </p>
                  <p className="font-display mt-1.5 text-lg font-bold text-slate-900">
                    {levelDef.certificateTitle}
                  </p>
                  <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-slate-600">
                    {levelDef.competencySummary}
                  </p>
                </div>

                <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 text-xs font-bold text-blue-900 tabular-nums">
                    <span>
                      Rekapitulasi Misi {levelDef.code} ({completedMissionsInLevel}/
                      {levelMissionsSummary.length} Misi Tuntas)
                    </span>
                    <span>Total Skor Level: {totalLevelXp} XP</span>
                  </div>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {levelMissionsSummary.map((item) => (
                      <li
                        key={item.gameId}
                        className="flex items-start gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-800">{item.title}</p>
                          <p className="text-slate-500 tabular-nums">
                            {item.completedCount}/{item.totalStages} Pos · {item.xp} XP
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-end justify-between gap-6 border-t border-slate-200 pt-5 text-xs">
                  <div>
                    <p className="text-slate-500">Diterbitkan pada {issueDate}</p>
                    <p className="mt-1 font-bold text-emerald-700">
                      STATUS: LULUS &amp; TERVERIFIKASI
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-500">Koordinator Pembelajaran PPLG</p>
                    <p className="mt-4 font-bold text-slate-900">Arena Misi Informatika</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl border-2 border-slate-800 bg-white p-2 shadow-sm print:shadow-none">
              <div className="border border-amber-400 p-6 sm:p-8">
                <div className="border-b-2 border-blue-700 pb-4 text-center">
                  <p className="text-xs font-bold text-blue-700">
                    ARENA MISI INFORMATIKA · DASAR PENGEMBANGAN PERANGKAT LUNAK &amp; GIM
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                    SURAT KETERANGAN PENYELESAIAN MISI
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 tabular-nums">
                    Nomor: {serialNumber}
                  </p>
                </div>

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
                  <p>
                    Pengelola pembelajaran interaktif Arena Misi Informatika menerangkan bahwa
                    peserta didik berikut telah menyelesaikan misi belajar dengan baik:
                  </p>

                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm">
                    <dl className="grid gap-2 sm:grid-cols-2">
                      <div>
                        <dt className="text-slate-500">Nama Peserta</dt>
                        <dd className="font-bold text-slate-900">{studentName}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Kelas / Rombel</dt>
                        <dd className="font-bold text-slate-900">{schoolClass}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Kelompok Level</dt>
                        <dd className="font-semibold text-blue-700">{levelDef.title}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Status Penyelesaian</dt>
                        <dd className="font-bold text-emerald-700">TUNTAS &amp; TERVERIFIKASI</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-4">
                    <p className="text-xs font-bold text-blue-800">
                      MISI YANG TELAH DISELESAIKAN ({levelDef.code})
                    </p>
                    <p className="font-display mt-1 text-base font-bold text-slate-900">
                      {activeMissionTitle}
                    </p>
                    <p className="mt-2 text-xs font-medium text-slate-700 tabular-nums">
                      Capaian Pos: {missionCompletedStages}/{missionTotalStages} Pos Tuntas ·
                      Total Perolehan: {missionXp} XP
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600">
                    Surat keterangan ini merupakan penghargaan resmi atas ketuntasan misi dan
                    menjadi bagian dari syarat kelulusan untuk meraih{' '}
                    <span className="font-semibold text-slate-800">
                      {levelDef.certificateTitle}
                    </span>
                    .
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 pt-4 text-xs">
                  <div>
                    <p className="text-slate-500">Diterbitkan pada {issueDate}</p>
                    <p className="mt-1 font-semibold text-slate-700">
                      Progres {levelDef.code}: {completedMissionsInLevel}/
                      {levelMissionsSummary.length} Misi
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-500">Pengelola Arena Misi Informatika</p>
                    <p className="mt-4 font-bold text-slate-900">
                      Terverifikasi Sistem Pembelajaran
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
