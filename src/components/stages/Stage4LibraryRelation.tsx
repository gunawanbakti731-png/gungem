import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  KeyRound,
  Link2,
  Plus,
} from 'lucide-react';
import { useState } from 'react';
import {
  AVAILABLE_KATEGORI_CANDIDATES,
  INITIAL_BUKU_DATA,
  INITIAL_KATEGORI_DATA,
  STAGE4_PENDING_BOOKS,
} from '../../data/curriculum';
import { BookRecord, CategoryRecord } from '../../types/game';

interface Stage4LibraryRelationProps {
  onCorrect: (xpGain: number) => void;
  onMistake: () => void;
  onCompleteStage: (mistakes: number, score: number) => void;
}

export function Stage4LibraryRelation({
  onCorrect,
  onMistake,
  onCompleteStage,
}: Stage4LibraryRelationProps) {
  const [phase, setPhase] = useState<'DESIGN' | 'SIMULATION'>('DESIGN');

  // Phase 1: Schema & Keys design
  const [pkKategori, setPkKategori] = useState<string>('');
  const [pkBuku, setPkBuku] = useState<string>('');
  const [fkBuku, setFkBuku] = useState<string>('');
  const [relationType, setRelationType] = useState<string>('');
  const [designFeedback, setDesignFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);

  // Phase 2: Live Referential Integrity Simulation
  const [categories, setCategories] = useState<CategoryRecord[]>(INITIAL_KATEGORI_DATA);
  const [books, setBooks] = useState<BookRecord[]>(INITIAL_BUKU_DATA);
  const [selectedFilterCat, setSelectedFilterCat] = useState<string | null>(null);
  const [hasObservedIntegrityError, setHasObservedIntegrityError] = useState(false);
  const [simAlert, setSimAlert] = useState<{
    type: 'success' | 'error' | 'info';
    title: string;
    detail: string;
  } | null>({
    type: 'info',
    title: 'Simulasi DBMS Aktif',
    detail:
      'Coba masukkan buku baru (WEB.0001 / PRG.0001 / OOP.0001) ke TBuku. Perhatikan apa yang terjadi jika ID_Kategori induknya belum ada di TKategori!',
  });

  const [mistakes, setMistakes] = useState(0);
  const [stageScore, setStageScore] = useState(0);

  function verifySchemaDesign() {
    if (
      pkKategori === 'ID_Kategori' &&
      pkBuku === 'Kode_Buku' &&
      fkBuku === 'ID_Kategori' &&
      relationType === 'ONE_TO_MANY'
    ) {
      setDesignFeedback({
        isCorrect: true,
        message:
          'Rancangan skema valid! ID_Kategori menjadi Primary Key di TKategori dan Foreign Key di TBuku dengan relasi One-to-Many (1 kategori menaungi banyak buku).',
      });
      setStageScore((s) => s + 100);
      onCorrect(100);
    } else {
      setMistakes((m) => m + 1);
      onMistake();
      setDesignFeedback({
        isCorrect: false,
        message:
          'Masih ada kunci atau jenis relasi yang kurang tepat. Pastikan PK bersifat unik per baris, FK merujuk ke tabel induk TKategori, dan relasinya One-to-Many.',
      });
    }
  }

  function handleInsertCategory(cat: CategoryRecord) {
    if (categories.some((c) => c.ID_Kategori === cat.ID_Kategori)) return;
    setCategories((prev) => [...prev, cat]);
    setStageScore((s) => s + 30);
    onCorrect(30);
    setSimAlert({
      type: 'success',
      title: `INSERT INTO TKategori Berhasil (${cat.ID_Kategori})`,
      detail: `Kategori induk "${cat.Nm_Kategori}" telah terdaftar. Buku dengan ID_Kategori '${cat.ID_Kategori}' kini dapat dimasukkan ke TBuku.`,
    });
  }

  function handleInsertBook(book: BookRecord) {
    if (books.some((b) => b.Kode_Buku === book.Kode_Buku)) return;

    const parentExists = categories.some((c) => c.ID_Kategori === book.ID_Kategori);
    if (!parentExists) {
      if (!hasObservedIntegrityError) {
        setHasObservedIntegrityError(true);
        setStageScore((s) => s + 20);
        onCorrect(20);
      }
      setSimAlert({
        type: 'error',
        title: `Pelanggaran Referential Integrity: Gagal Menyimpan ${book.Kode_Buku}`,
        detail: `Ditolak oleh DBMS! Nilai Foreign Key ID_Kategori = '${book.ID_Kategori}' belum tersedia pada tabel induk TKategori. Tambahkan '${book.ID_Kategori}' ke TKategori terlebih dahulu.`,
      });
      return;
    }

    setBooks((prev) => [...prev, book]);
    setStageScore((s) => s + 30);
    onCorrect(30);
    setSimAlert({
      type: 'success',
      title: `INSERT INTO TBuku Berhasil (${book.Kode_Buku})`,
      detail: `Buku "${book.Judul_Buku}" berhasil disimpan dan terhubung dengan kategori induk '${book.ID_Kategori}'.`,
    });
  }

  const allPendingInserted = STAGE4_PENDING_BOOKS.every((item) =>
    books.some((b) => b.Kode_Buku === item.book.Kode_Buku)
  );

  const visibleBooks = selectedFilterCat
    ? books.filter((b) => b.ID_Kategori === selectedFilterCat)
    : books;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Pos 4 · Gerbang Relasi Kota Pustaka</p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {phase === 'DESIGN'
              ? 'Bagian 1: Rancang Primary Key, Foreign Key & Relasi'
              : 'Bagian 2: Uji Praktik Relasi & Integritas Referensial'}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 tabular-nums">
          <span>Tahap {phase === 'DESIGN' ? 1 : 2} dari 2</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>Skor Pos: {stageScore}</span>
        </div>
      </div>

      {phase === 'DESIGN' && (
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* TKategori Blueprint */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-semibold text-blue-700">Tabel Induk (Parent)</p>
                  <h2 className="font-mono text-lg font-bold text-slate-900">TKategori</h2>
                </div>
                <Database className="h-5 w-5 text-blue-600" />
              </div>
              <ul className="mt-3 space-y-1.5 font-mono text-xs text-slate-700">
                <li className="flex items-center justify-between rounded bg-slate-50 px-3 py-2">
                  <span>ID_Kategori</span>
                  <span className="text-slate-500">CHAR(3)</span>
                </li>
                <li className="flex items-center justify-between rounded bg-slate-50 px-3 py-2">
                  <span>Nm_Kategori</span>
                  <span className="text-slate-500">VARCHAR(50)</span>
                </li>
              </ul>

              <div className="mt-4 space-y-2">
                <label
                  htmlFor="pk-kategori"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Pilih Primary Key (PK) untuk TKategori:
                </label>
                <select
                  id="pk-kategori"
                  value={pkKategori}
                  onChange={(e) => {
                    setDesignFeedback(null);
                    setPkKategori(e.target.value);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  <option value="">-- Pilih Field Primary Key --</option>
                  <option value="ID_Kategori">ID_Kategori</option>
                  <option value="Nm_Kategori">Nm_Kategori</option>
                </select>
              </div>
            </div>

            {/* TBuku Blueprint */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-semibold text-amber-600">Tabel Anak (Child)</p>
                  <h2 className="font-mono text-lg font-bold text-slate-900">TBuku</h2>
                </div>
                <KeyRound className="h-5 w-5 text-amber-500" />
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-1.5 font-mono text-xs text-slate-700">
                <li className="rounded bg-slate-50 px-2.5 py-1.5">Kode_Buku</li>
                <li className="rounded bg-slate-50 px-2.5 py-1.5">Judul_Buku</li>
                <li className="rounded bg-slate-50 px-2.5 py-1.5">Nm_Pengarang</li>
                <li className="rounded bg-slate-50 px-2.5 py-1.5">Penerbit</li>
                <li className="rounded bg-slate-50 px-2.5 py-1.5">ID_Kategori</li>
                <li className="rounded bg-slate-50 px-2.5 py-1.5">No_Urut</li>
              </ul>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="pk-buku" className="block text-xs font-semibold text-slate-800">
                    Primary Key (PK) TBuku:
                  </label>
                  <select
                    id="pk-buku"
                    value={pkBuku}
                    onChange={(e) => {
                      setDesignFeedback(null);
                      setPkBuku(e.target.value);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="">-- Pilih PK --</option>
                    <option value="Kode_Buku">Kode_Buku</option>
                    <option value="Judul_Buku">Judul_Buku</option>
                    <option value="ID_Kategori">ID_Kategori</option>
                    <option value="No_Urut">No_Urut</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fk-buku" className="block text-xs font-semibold text-slate-800">
                    Foreign Key (FK) Penghubung:
                  </label>
                  <select
                    id="fk-buku"
                    value={fkBuku}
                    onChange={(e) => {
                      setDesignFeedback(null);
                      setFkBuku(e.target.value);
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="">-- Pilih FK --</option>
                    <option value="Kode_Buku">Kode_Buku</option>
                    <option value="ID_Kategori">ID_Kategori</option>
                    <option value="Penerbit">Penerbit</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Link2 className="h-4 w-4 text-blue-600" />
                  <span>Jenis Relasi antara TKategori dan TBuku</span>
                </div>
                <p className="text-xs text-slate-600">
                  Satu kategori dapat memiliki banyak buku, sedangkan satu baris buku merujuk pada satu kategori.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'ONE_TO_ONE', label: 'One-to-One (1:1)' },
                  { id: 'ONE_TO_MANY', label: 'One-to-Many (1:N)' },
                  { id: 'MANY_TO_MANY', label: 'Many-to-Many (M:N)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setDesignFeedback(null);
                      setRelationType(opt.id);
                    }}
                    className={`whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                      relationType === opt.id
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
              {!designFeedback?.isCorrect ? (
                <button
                  type="button"
                  onClick={verifySchemaDesign}
                  className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Kunci Rancangan Skema
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPhase('SIMULATION')}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Masuk ke Simulasi Pengisian Data
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>

            {designFeedback && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-lg border p-4 text-sm ${
                  designFeedback.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {designFeedback.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <span>{designFeedback.message}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'SIMULATION' && (
        <div className="space-y-6">
          {simAlert && (
            <div
              className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                simAlert.type === 'error'
                  ? 'border-red-300 bg-red-50 text-red-950'
                  : simAlert.type === 'success'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : 'border-blue-200 bg-blue-50 text-blue-950'
              }`}
            >
              {simAlert.type === 'error' ? (
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              ) : simAlert.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Database className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              )}
              <div>
                <p className="font-semibold">{simAlert.title}</p>
                <p className="mt-1 text-xs leading-relaxed opacity-90">{simAlert.detail}</p>
              </div>
            </div>
          )}

          {/* Action Queues */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  1. Antrean Kategori Induk (TKategori)
                </h2>
                <span className="text-xs text-slate-500">Isi tabel induk terlebih dahulu</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {AVAILABLE_KATEGORI_CANDIDATES.map((cat) => {
                  const inserted = categories.some((c) => c.ID_Kategori === cat.ID_Kategori);
                  return (
                    <div
                      key={cat.ID_Kategori}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                    >
                      <div className="text-xs">
                        <span className="font-mono font-bold text-blue-700">{cat.ID_Kategori}</span>
                        <span className="mx-2 text-slate-300">·</span>
                        <span className="font-medium text-slate-800">{cat.Nm_Kategori}</span>
                      </div>
                      <button
                        type="button"
                        disabled={inserted}
                        onClick={() => handleInsertCategory(cat)}
                        className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          inserted
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {inserted ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Terdaftar
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Simpan ke TKategori
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold text-slate-900">
                  2. Antrean Buku Baru (TBuku)
                </h2>
                <span className="text-xs text-slate-500">Uji aturan Foreign Key</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {STAGE4_PENDING_BOOKS.map(({ id, book }) => {
                  const inserted = books.some((b) => b.Kode_Buku === book.Kode_Buku);
                  return (
                    <div
                      key={id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                    >
                      <div className="min-w-0 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-900">{book.Kode_Buku}</span>
                          <span className="text-slate-400">·</span>
                          <span className="font-mono font-semibold text-amber-700">
                            FK: {book.ID_Kategori}
                          </span>
                        </div>
                        <p className="truncate text-slate-600">{book.Judul_Buku}</p>
                      </div>
                      <button
                        type="button"
                        disabled={inserted}
                        onClick={() => handleInsertBook(book)}
                        className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          inserted
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'border border-slate-300 bg-white text-slate-800 hover:border-blue-500 hover:bg-blue-50'
                        }`}
                      >
                        {inserted ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Tersimpan
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Masukkan ke TBuku
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Relational Tables Preview */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-sm font-bold text-slate-900">
                  Isi Tabel TKategori ({categories.length})
                </h3>
                {selectedFilterCat && (
                  <button
                    type="button"
                    onClick={() => setSelectedFilterCat(null)}
                    className="text-xs font-medium text-blue-600 hover:underline"
                  >
                    Tampilkan Semua
                  </button>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Klik baris kategori untuk memfilter buku terkait di TBuku.
              </p>
              <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 font-mono text-slate-700">
                      <th className="px-3 py-2">ID_Kategori (PK)</th>
                      <th className="px-3 py-2">Nm_Kategori</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {categories.map((cat) => {
                      const active = selectedFilterCat === cat.ID_Kategori;
                      return (
                        <tr
                          key={cat.ID_Kategori}
                          onClick={() =>
                            setSelectedFilterCat((prev) =>
                              prev === cat.ID_Kategori ? null : cat.ID_Kategori
                            )
                          }
                          className={`cursor-pointer transition-colors ${
                            active ? 'bg-blue-50 font-semibold text-blue-900' : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="px-3 py-2 font-mono">{cat.ID_Kategori}</td>
                          <td className="px-3 py-2">{cat.Nm_Kategori}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-8">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-sm font-bold text-slate-900">
                  Isi Tabel TBuku ({visibleBooks.length})
                </h3>
                <span className="text-xs text-slate-500">
                  {selectedFilterCat
                    ? `Menampilkan kategori: ${selectedFilterCat}`
                    : 'Menampilkan seluruh catatan buku'}
                </span>
              </div>
              <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 font-mono text-slate-700">
                      <th className="px-3 py-2">Kode_Buku (PK)</th>
                      <th className="px-3 py-2">Judul_Buku</th>
                      <th className="px-3 py-2">Nm_Pengarang</th>
                      <th className="px-3 py-2">ID_Kategori (FK)</th>
                      <th className="px-3 py-2 text-right">No_Urut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {visibleBooks.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-3 py-4 text-center text-slate-500">
                          Belum ada buku pada kategori {selectedFilterCat}.
                        </td>
                      </tr>
                    ) : (
                      visibleBooks.map((book) => (
                        <tr key={book.Kode_Buku} className="hover:bg-slate-50">
                          <td className="px-3 py-2 font-mono font-medium text-slate-900">
                            {book.Kode_Buku}
                          </td>
                          <td className="px-3 py-2 text-slate-800">{book.Judul_Buku}</td>
                          <td className="px-3 py-2 text-slate-600">{book.Nm_Pengarang}</td>
                          <td className="px-3 py-2 font-mono font-semibold text-blue-700">
                            {book.ID_Kategori}
                          </td>
                          <td className="px-3 py-2 text-right font-mono tabular-nums text-slate-600">
                            {book.No_Urut}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs text-slate-600">
              {allPendingInserted
                ? 'Seluruh kategori induk dan buku baru berhasil disinkronkan tanpa melanggar integritas referensial.'
                : 'Masukkan seluruh kategori dan buku pada antrean di atas untuk membuka gerbang menuju Pos 5.'}
            </div>
            <button
              type="button"
              disabled={!allPendingInserted}
              onClick={() => onCompleteStage(mistakes, stageScore)}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              Selesaikan Pos 4
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
