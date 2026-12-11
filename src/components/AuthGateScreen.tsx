import {
  Award,
  BookOpen,
  ClipboardCheck,
  Database,
  LogIn,
  ShieldCheck,
  Users,
} from 'lucide-react';

interface AuthGateScreenProps {
  loading: boolean;
  signingIn: boolean;
  authError: string | null;
  onSignInWithGoogle: () => void;
}

export function AuthGateScreen({
  loading,
  signingIn,
  authError,
  onSignInWithGoogle,
}: AuthGateScreenProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Arena Misi Informatika
          </span>
          <span className="text-xs font-medium text-slate-500">
            Dasar-Dasar PPLG Kelas X · Multi-User &amp; Wadah Hasil Guru
          </span>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-10 lg:flex-row lg:items-center lg:py-16">
        <div className="flex-1 space-y-5">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Portal Autentikasi Akun Pembelajaran
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Masuk untuk Menyimpan Progres, Sertifikat, dan Hasil Belajar
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Setiap akun siswa memiliki progres misi, total XP, Surat Keterangan, dan Sertifikat
            Level tersimpan terpisah di cloud. Guru/Admin dapat memantau seluruh hasil belajar
            siswa melalui Wadah Data Hasil Admin/Guru.
          </p>

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700">
                <Users className="h-4 w-4 shrink-0" />
                <span>Akun Peserta Didik (Multi-User)</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Masuk dengan akun Google masing-masing. Selesaikan minimal beberapa game di setiap
                level untuk langsung lanjut ke level berikutnya.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
                <Database className="h-4 w-4 shrink-0" />
                <span>Wadah Data Hasil Admin / Guru</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Pantau rekap skor XP, ketuntasan misi per level, beri catatan evaluasi guru, atur
                ambang naik level, dan ekspor CSV laporan nilai.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-md shrink-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="space-y-2">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Login Akun Pembelajaran
            </h2>
            <p className="text-xs leading-relaxed text-slate-600">
              Gunakan akun Google sekolah atau pribadi Anda. Anda dapat berganti akun kapan saja di
              menu utama untuk sesi bergantian di satu perangkat.
            </p>
          </div>

          <ul className="mt-5 space-y-2.5 border-y border-slate-100 py-4 text-xs text-slate-600">
            <li className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 shrink-0 text-blue-600" />
              <span>30 Misi Petualangan &amp; Uji Kompetensi dalam 5 Level</span>
            </li>
            <li className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Naik ke Level berikutnya setelah menuntaskan beberapa game</span>
            </li>
            <li className="flex items-center gap-2">
              <Award className="h-4 w-4 shrink-0 text-amber-600" />
              <span>Surat Keterangan Misi &amp; Sertifikat Akhir Level otomatis</span>
            </li>
          </ul>

          {authError && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs leading-relaxed text-rose-800">
              {authError}
            </div>
          )}

          <button
            type="button"
            disabled={loading || signingIn}
            onClick={onSignInWithGoogle}
            className="mt-5 flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            <LogIn className="h-4 w-4 shrink-0" />
            {loading
              ? 'Memeriksa sesi akun...'
              : signingIn
                ? 'Menghubungkan ke Google...'
                : 'Masuk dengan Akun Google'}
          </button>

          <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-500">
            Admin/Guru utama dapat masuk menggunakan akun email pengelola terdaftar untuk membuka
            Wadah Data Hasil Siswa.
          </p>
        </div>
      </main>
    </div>
  );
}
