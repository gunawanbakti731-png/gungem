import { ArrowDown, ArrowRight, ArrowUp, KeyRound, Link2 } from 'lucide-react';

interface StudyVisualDiagramProps {
  diagramKey?: string;
}

export function StudyVisualDiagram({ diagramKey }: StudyVisualDiagramProps) {
  if (!diagramKey) return null;

  switch (diagramKey) {
    case 'DB_TABLE_ANATOMY':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Diagram Anatomi Tabel (Field · Record · Tabel)
          </p>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50 font-mono text-blue-900">
                  <th className="px-3 py-2">Kode_Buku (Field)</th>
                  <th className="px-3 py-2">Judul_Buku (Field)</th>
                  <th className="px-3 py-2">ID_Kategori (Field)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-amber-50/70">
                  <td className="px-3 py-2 font-mono font-semibold">APL.0001</td>
                  <td className="px-3 py-2">Panduan Perkantoran Digital</td>
                  <td className="px-3 py-2 font-mono">APL ← 1 Baris = Record</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-mono font-semibold">NET.0001</td>
                  <td className="px-3 py-2">Arsitektur Jaringan Kampus</td>
                  <td className="px-3 py-2 font-mono">NET</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'DB_USERS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Diagram Akses 4 Peran Pengguna Sistem Basis Data
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-blue-200 bg-white p-3 text-xs">
              <p className="font-semibold text-slate-900">1. DBA (Database Administrator)</p>
              <p className="mt-0.5 text-slate-600">Atur keamanan, hak akses, & backup-restore</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3 text-xs">
              <p className="font-semibold text-slate-900">2. Pemrogram Aplikasi</p>
              <p className="mt-0.5 text-slate-600">Buat kode aplikasi & integrasi kueri</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
              <p className="font-semibold text-slate-900">3. Pengguna Langsung (Mahir)</p>
              <p className="mt-0.5 text-slate-600">Jalankan perintah SQL secara langsung</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
              <p className="font-semibold text-slate-900">4. Pengguna Akhir (Naif)</p>
              <p className="mt-0.5 text-slate-600">Memakai form/menu aplikasi jadi</p>
            </div>
          </div>
        </div>
      );

    case 'DB_SQL_GROUPS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta Kelompok Perintah SQL
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-lg border border-blue-200 bg-white p-3 text-xs">
              <p className="font-mono font-bold text-blue-700">DDL (Struktur)</p>
              <p className="mt-1 font-mono text-slate-700">CREATE · ALTER · DROP</p>
            </div>
            <div className="rounded-lg border border-amber-200 bg-white p-3 text-xs">
              <p className="font-mono font-bold text-amber-700">DML (Isi Data)</p>
              <p className="mt-1 font-mono text-slate-700">INSERT · SELECT · UPDATE · DELETE</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs">
              <p className="font-mono font-bold text-slate-800">DCL (Hak Akses)</p>
              <p className="mt-1 font-mono text-slate-700">GRANT · REVOKE</p>
            </div>
          </div>
        </div>
      );

    case 'DB_RELATION_SCHEMA':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Skema Relasi One-to-Many (1:N) Kota Pustaka
          </p>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-lg border border-blue-300 bg-white p-3 text-xs">
              <p className="font-mono font-bold text-blue-800">TKategori (Induk · 1)</p>
              <div className="mt-1.5 flex items-center gap-1.5 font-mono text-slate-800">
                <KeyRound className="h-3.5 w-3.5 text-amber-500" />
                <span>ID_Kategori [PK]</span>
              </div>
              <p className="font-mono text-slate-600">Nm_Kategori</p>
            </div>
            <div className="flex items-center justify-center gap-1 text-xs font-bold text-blue-700">
              <Link2 className="h-4 w-4" />
              <span>1 : N</span>
              <ArrowRight className="h-4 w-4" />
            </div>
            <div className="flex-1 rounded-lg border border-amber-300 bg-white p-3 text-xs">
              <p className="font-mono font-bold text-amber-800">TBuku (Anak · Banyak)</p>
              <div className="mt-1.5 flex items-center gap-1.5 font-mono text-slate-800">
                <KeyRound className="h-3.5 w-3.5 text-amber-500" />
                <span>Kode_Buku [PK]</span>
              </div>
              <p className="font-mono font-semibold text-blue-700">ID_Kategori [FK]</p>
              <p className="font-mono text-slate-600">Judul_Buku · No_Urut</p>
            </div>
          </div>
        </div>
      );

    case 'SD_ARRAY_1D':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Visualisasi Indeks Array 1 Dimensi (<code className="font-mono">umursiswa[0..4]</code>)
          </p>
          <div className="grid grid-cols-5 gap-2">
            {[18, 19, 20, 21, 22].map((val, idx) => (
              <div key={idx} className="rounded-lg border border-blue-200 bg-white p-2 text-center">
                <div className="font-mono text-[11px] text-slate-500">[{idx}]</div>
                <div className="font-mono text-sm font-bold text-slate-900 tabular-nums">{val}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'SD_MATRIX_2D':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Pemetaan Koordinat <code className="font-mono">matriks[baris][kolom]</code>
          </p>
          <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-xs">
            {[
              ['[0][0]=12', '[0][1]=24', '[0][2]=36', '[0][3]=48'],
              ['[1][0]=15', '[1][1]=30', '[1][2]=45', '[1][3]=60'],
            ]
              .flat()
              .map((cell) => (
                <div key={cell} className="rounded border border-slate-200 bg-white px-2 py-1.5 text-slate-800">
                  {cell}
                </div>
              ))}
          </div>
        </div>
      );

    case 'SD_LINKED_LIST':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Struktur Rantai <code className="font-mono">TNode</code> (Non-Circular vs Circular)
          </p>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded bg-blue-600 px-2.5 py-1 font-bold text-white">head</span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1">3 | *next</span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1">5 | *next</span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1 font-semibold text-amber-900">
              NULL (Non-Circular) / head (Circular)
            </span>
          </div>
        </div>
      );

    case 'SD_STACK_LIFO':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Prinsip Stack LIFO (Push Masuk Atas · Pop Keluar Atas)
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex flex-col gap-1 font-mono">
              <div className="rounded border border-amber-400 bg-amber-100 px-4 py-1 font-bold text-amber-950">
                Kotak C ← TOP
              </div>
              <div className="rounded border border-slate-300 bg-white px-4 py-1 text-slate-800">
                Kotak B
              </div>
              <div className="rounded border border-slate-300 bg-white px-4 py-1 text-slate-800">
                Kotak A
              </div>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <p className="inline-flex items-center gap-1.5 font-medium">
                <ArrowDown className="h-3.5 w-3.5 text-blue-600" />
                Push: tambah elemen baru ke atas Top
              </p>
              <br />
              <p className="inline-flex items-center gap-1.5 font-medium">
                <ArrowUp className="h-3.5 w-3.5 text-amber-600" />
                Pop: ambil elemen Top setelah cek !StackKosong
              </p>
            </div>
          </div>
        </div>
      );

    case 'TECH_SOFTWARE_CATS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Tiga Kategori Perangkat Lunak
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-semibold text-blue-800">PL Sistem</p>
              <p className="mt-1 text-slate-600">Linux, Windows, Android, compiler, driver</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-semibold text-slate-800">PL Aplikasi</p>
              <p className="mt-1 text-slate-600">Microsoft Word, Paint 3D, kasir bisnis</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-semibold text-amber-900">PL Kecerdasan Buatan</p>
              <p className="mt-1 text-amber-900/90">Robotika, pengenalan pola, ML, & Gim</p>
            </div>
          </div>
        </div>
      );

    case 'TECH_FORMAL_DRAMATIC':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Perbandingan Elemen Formal vs Elemen Dramatis Gim
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-semibold text-blue-800">8 Elemen Formal (Struktur Sah)</p>
              <p className="mt-1 text-slate-600">
                Pemain · Tujuan · Aturan · Prosedur · Sumber Daya · Konflik · Batasan · Hasil
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-semibold text-amber-700">4 Elemen Dramatis (Emosi)</p>
              <p className="mt-1 text-slate-600">
                Pemain · Tantangan · Karakter · Motif
              </p>
            </div>
          </div>
        </div>
      );

    case 'IND4_EVOLUTION':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Garis Waktu Evolusi Revolusi Industri 1.0 – 4.0
          </p>
          <div className="grid gap-2 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-bold text-slate-900">1.0 (Abad 18)</p>
              <p className="mt-1 text-slate-600">Mesin uap produksi & transportasi</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-bold text-slate-900">2.0 (Awal Abad 20)</p>
              <p className="mt-1 text-slate-600">Listrik, ban berjalan, agraris → industri</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">3.0 (Komputasi)</p>
              <p className="mt-1 text-slate-600">Komputer & robot mengganti operator</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">4.0 (Siber)</p>
              <p className="mt-1 text-amber-900/90">Kolaborasi siber & otomatisasi cerdas</p>
            </div>
          </div>
        </div>
      );

    case 'IND4_IOT_FLOW':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Alur 4 Komponen IoT & Contoh Nusantara
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-blue-200 bg-white px-3 py-1.5 font-semibold text-slate-900">
              1. Perangkat Sensor
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-3 py-1.5 font-semibold text-slate-900">
              2. Konektivitas
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-3 py-1.5 font-semibold text-slate-900">
              3. Pemrosesan Data
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 font-semibold text-amber-950">
              4. Antarmuka Pengguna
            </span>
          </div>
          <p className="mt-2.5 text-xs text-slate-600">
            Contoh lokal: eFishery (perikanan) · Gowes (sepeda) · Qlue (smart city) · Hara (pertanian)
          </p>
        </div>
      );

    case 'IND4_CLOUD_MODELS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Tiga Model Layanan Cloud Computing
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-mono font-bold text-slate-900">IaaS</p>
              <p className="mt-1 text-slate-600">Sewa infrastruktur server, jaringan, & penyimpanan</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-mono font-bold text-blue-800">PaaS</p>
              <p className="mt-1 text-slate-600">Platform siap pakai untuk membangun & deploy aplikasi</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-mono font-bold text-amber-900">SaaS</p>
              <p className="mt-1 text-amber-900/90">Aplikasi jadi langsung digunakan lewat internet</p>
            </div>
          </div>
        </div>
      );

    case 'IND4_ETHICS_MATRIX':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Prinsip Kebijakan Seimbang Bidang PLG
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            Evaluasi setiap teknologi (Gim, IoT, Cloud, IT, Big Data) dengan memaksimalkan{' '}
            <span className="font-semibold text-blue-800">manfaat inovasi</span> sekaligus
            menerapkan <span className="font-semibold text-amber-700">mitigasi risiko</span>{' '}
            (keamanan data, privasi, literasi SDM, serta regulasi usia & waktu bermain gim).
          </p>
        </div>
      );

    case 'ETHICS_GAME_BALANCE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Neraca Dampak &amp; Pencegahan Kecanduan Gim
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-emerald-200 bg-white p-3">
              <p className="font-semibold text-emerald-800">Positif (Sesuai Usia)</p>
              <p className="mt-1 text-slate-600">Asah otak, sportivitas, pengetahuan, problem solving, kreativitas</p>
            </div>
            <div className="rounded-lg border border-red-200 bg-white p-3">
              <p className="font-semibold text-red-800">Negatif (Berlebihan)</p>
              <p className="mt-1 text-slate-600">Mata lelah, konsentrasi turun, gangguan motorik, komunikasi, agresif</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-semibold text-blue-800">Pencegahan</p>
              <p className="mt-1 text-slate-600">Batas waktu, pendampingan, hobi alternatif, aturan &amp; konsekuensi</p>
            </div>
          </div>
        </div>
      );

    case 'ETHICS_IOT_TRADEOFF':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Manfaat vs Tantangan Internet of Things (IoT)
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-semibold text-blue-800">Manfaat IoT</p>
              <p className="mt-1 text-slate-600">Ekonomi meningkat · Kerja efisien · Lingkungan bersih · Bisnis sensor baru · Pergeseran ke IoT</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-semibold text-amber-800">Tantangan IoT</p>
              <p className="mt-1 text-slate-600">Keamanan &amp; pembobolan data · Komunikasi perangkat · Energi &amp; Big Data besar · Salah guna &amp; PHK</p>
            </div>
          </div>
        </div>
      );

    case 'ETHICS_CLOUD_IT':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta 6 Fungsi &amp; 5 Komponen Information Technology (TI)
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-semibold text-blue-800">6 Fungsi TI</p>
              <p className="mt-1 text-slate-600">Capture · Processing · Generating · Storage · Retrieval · Transmisi</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-semibold text-slate-900">5 Komponen TI</p>
              <p className="mt-1 text-slate-600">Hardware · Software · Infoware · Fireware · Brainware</p>
            </div>
          </div>
        </div>
      );

    case 'ETHICS_BIGDATA_5V':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Lima Karakteristik Utama Big Data (5V)
          </p>
          <div className="grid gap-2 sm:grid-cols-5 text-xs">
            {[
              ['Volume', 'Ukuran data sangat besar'],
              ['Velocity', 'Aliran data sangat cepat'],
              ['Variety', 'Format data beragam'],
              ['Veracity', 'Keakuratan & keabsahan'],
              ['Value', 'Nilai manfaat bisnis'],
            ].map(([name, desc]) => (
              <div key={name} className="rounded-lg border border-blue-200 bg-white p-2.5">
                <p className="font-mono font-bold text-blue-800">{name}</p>
                <p className="mt-0.5 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ETHICS_HAKI_SHIELD':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Prinsip Hak Atas Kekayaan Intelektual (HAKI)
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            Hormati <span className="font-semibold text-blue-800">karya sendiri dan orang lain</span>:
            dilarang menggandakan aset atau menyalin kode program tanpa izin, serta dilarang mengakui karya orang lain sebagai milik sendiri.
          </p>
        </div>
      );

    case 'HAKI_CONCEPT_BENEFITS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Penerima Manfaat Perlindungan HAKI
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-semibold text-blue-800">Dunia Usaha</p>
              <p className="mt-1 text-slate-600">Cegah pemalsuan/penyalahgunaan &amp; bangun citra baik</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-semibold text-slate-900">Individu / Kelompok</p>
              <p className="mt-1 text-slate-600">Penjaminan &amp; kepastian hukum bagi pemegang hak</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-semibold text-amber-900">Pemerintah</p>
              <p className="mt-1 text-amber-900/90">Citra baik di WTO &amp; penerimaan devisa pendaftaran</p>
            </div>
          </div>
        </div>
      );

    case 'HAKI_FOUR_PILLARS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Empat Pilar Kekayaan Intelektual &amp; Dasar Hukumnya
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Hak Cipta · UU No. 28/2014</p>
              <p className="mt-0.5 text-slate-600">Otomatis saat terwujud: buku, musik/lagu, program komputer</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Merek · UU No. 20/2016</p>
              <p className="mt-0.5 text-slate-600">Logo, kata, suara, bentuk 3D, hologram pembeda</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-bold text-amber-800">Desain Industri · UU No. 31/2000</p>
              <p className="mt-0.5 text-slate-600">Bentuk/komposisi garis &amp; warna estetis 2D/3D</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-bold text-amber-800">Paten · UU No. 13/2016</p>
              <p className="mt-0.5 text-slate-600">Invensi teknologi: vaksin Covid-19, sedotan fleksibel, cakar ayam</p>
            </div>
          </div>
        </div>
      );

    case 'HAKI_LICENSES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Ringkasan Kategori Lisensi Perangkat Lunak
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-semibold text-slate-900">Berbayar · Shareware · Firmware</p>
              <p className="mt-0.5 text-slate-600">Photoshop/Office · IDM/WinRAR (15–30 hari) · Tertanam di hardware</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-semibold text-blue-800">Freeware · Free Software · Open Source (GPL)</p>
              <p className="mt-0.5 text-slate-600">Chrome/Firefox · Linux/Ubuntu/LibreOffice · Kode sumber terbuka</p>
            </div>
          </div>
        </div>
      );

    case 'HAKI_VIOLATIONS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            4 Pelanggaran KI yang Wajib Dicegah
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            1) Menjiplak karya tulis · 2) Menjiplak konten internet · 3) Pembajakan software · 4) Pelanggaran hak cipta lagu.
          </p>
        </div>
      );

    case 'HAKI_TECHNOPRENEUR':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Formula Technopreneurship Patuh HAKI
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            <span className="font-semibold text-blue-800">Inovasi Teknologi</span> (mengubah cara kerja tradisional) +{' '}
            <span className="font-semibold text-amber-700">Lisensi &amp; HAKI Sah</span> (Hak Cipta, Merek, Desain Industri, Paten).
          </p>
        </div>
      );

    case 'STARTUP_CLEVEL':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Bagan Jajaran Eksekutif Startup (C-Level) &amp; Sikap Technopreneur
          </p>
          <div className="grid gap-2 sm:grid-cols-5 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-mono font-bold text-blue-800">CEO</p>
              <p className="mt-0.5 text-slate-600">Pimpinan &amp; wakil perusahaan</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-mono font-bold text-blue-800">CTO</p>
              <p className="mt-0.5 text-slate-600">Kualitas teknis, tim &amp; pelaksanaan</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-2.5">
              <p className="font-mono font-bold text-amber-800">CFO</p>
              <p className="mt-0.5 text-slate-600">Keuangan, pembukuan &amp; dana</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-2.5">
              <p className="font-mono font-bold text-amber-800">CMO</p>
              <p className="mt-0.5 text-slate-600">Strategi pemasaran produk</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-mono font-bold text-slate-900">COO</p>
              <p className="mt-0.5 text-slate-600">Organisasi, SDM &amp; operasional</p>
            </div>
          </div>
        </div>
      );

    case 'STARTUP_PLG_ROLES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Alur 10 Profesi Teknis Siklus Perangkat Lunak &amp; Gim
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">1. Perencanaan</p>
              <p className="mt-1 text-slate-600">System Analyst · Data Analyst · Game Designer (mockup, storyboard, genre)</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-bold text-amber-800">2. Implementasi</p>
              <p className="mt-1 text-slate-600">UI · UX · Game Artist · Front End · Back End · Software Engineer</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-white p-3">
              <p className="font-bold text-emerald-800">3. Pengujian</p>
              <p className="mt-1 text-slate-600">Quality Assurance (QA) / Tester (uji produk &amp; penjamin mutu)</p>
            </div>
          </div>
        </div>
      );

    case 'STARTUP_BRANDING':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Persamaan Brand Value dalam Personal Branding
          </p>
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center text-xs">
            <div className="flex-1 rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Kesan</p>
              <p className="mt-0.5 text-slate-600">Ucapan · Penampilan · Bahasa tubuh · Kepribadian</p>
            </div>
            <span className="text-center font-bold text-slate-500">+</span>
            <div className="flex-1 rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-bold text-amber-800">Reputasi</p>
              <p className="mt-0.5 text-slate-600">Wawasan · Keterampilan tinggi · Pengalaman</p>
            </div>
            <span className="text-center font-bold text-slate-500">=</span>
            <div className="flex-1 rounded-lg border border-emerald-300 bg-emerald-50 p-3">
              <p className="font-bold text-emerald-900">Brand Value</p>
              <p className="mt-0.5 text-emerald-800">Dianggap ahli · Dihargai · Rekomendasi otomatis</p>
            </div>
          </div>
        </div>
      );

    case 'STARTUP_BUSINESS_IDEAS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            3 Sumber Ide Bisnis &amp; 6 Model Usaha Bidang PLG
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Hobi</p>
              <p className="mt-0.5 text-slate-600">Jual diamond/item &amp; perlengkapan gim</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-2.5">
              <p className="font-bold text-amber-800">Malas</p>
              <p className="mt-0.5 text-slate-600">Transportasi online &amp; perpesanan</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Sulit</p>
              <p className="mt-0.5 text-slate-600">Aplikasi navigasi pencari alamat</p>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-700">
            Model PLG: <span className="font-semibold">Web Dev · SaaS &amp; Mobile Apps · Digital Marketing · VAR · Konsultan Big Data · Kreator Theme &amp; Plugin CMS</span>.
          </p>
        </div>
      );

    case 'STARTUP_PASSION_VISION':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Sinergi Passion dan Vision Technopreneur
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Passion (Bahan Bakar)</p>
              <p className="mt-0.5 text-amber-900/90">Antusiasme berkarya dengan senang hati meski tanpa imbalan &amp; tetap memberi manfaat</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Vision (Kompas Arah)</p>
              <p className="mt-0.5 text-slate-600">Gambaran realistis tujuan jangka pendek &amp; jangka panjang yang ingin dicapai</p>
            </div>
          </div>
        </div>
      );

    case 'K3LH_PORTS_RISK':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta Port Perangkat Pendukung &amp; Kesadaran Risiko Lab
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">6 Perangkat Pendukung Wajib Cek</p>
              <p className="mt-1 text-slate-600">
                Mouse &amp; Keyboard (USB/PS2) · Printer &amp; Alat Scan (USB + Daya) · Speaker (Audio Out 3.5 mm Hijau) · Kabel LAN (RJ-45)
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Risiko Kerja Saat Ngoding Lama</p>
              <p className="mt-1 text-amber-900/90">
                Waspadai paparan radiasi monitor &amp; risiko tersengat listrik; patuhi K3LH sebelum, selama, &amp; sesudah praktik.
              </p>
            </div>
          </div>
        </div>
      );

    case 'K3LH_BOOT_FLOW':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Urutan Baku Menghidupkan (Booting) Komputer
          </p>
          <div className="grid gap-2 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-mono font-bold text-blue-800">1. Stabilizer ON</p>
              <p className="mt-0.5 text-slate-600">Nyalakan lebih dulu (jika ada)</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-mono font-bold text-blue-800">2. Power CPU</p>
              <p className="mt-0.5 text-slate-600">Tunggu booting selesai muat OS</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-2.5">
              <p className="font-mono font-bold text-amber-800">3. Login Akun</p>
              <p className="mt-0.5 text-slate-600">Isi username &amp; password jika diminta</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
              <p className="font-mono font-bold text-emerald-900">4. Siap Pakai</p>
              <p className="mt-0.5 text-emerald-800">Desktop &amp; pointer mouse tampil</p>
            </div>
          </div>
        </div>
      );

    case 'K3LH_FOOD_DRINK':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Mengapa Makan &amp; Minum Dilarang di Area Komputer?
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Risiko Sisa Makanan</p>
              <p className="mt-0.5 text-amber-900/90">Mengundang semut masuk ke perangkat, membuat sarang, &amp; merusak komponen internal</p>
            </div>
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="font-bold text-red-900">Risiko Minuman</p>
              <p className="mt-0.5 text-red-800">Tumpah/menetes merusak perangkat &amp; memicu arus pendek listrik (korsleting) saat dinyalakan</p>
            </div>
          </div>
        </div>
      );

    case 'K3LH_SHUTDOWN_FLOW':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Urutan Baku Mematikan (Shut Down) Komputer (5 Langkah)
          </p>
          <div className="grid gap-2 sm:grid-cols-5 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-mono font-bold text-blue-800">1. Close App</p>
              <p className="mt-0.5 text-slate-600">Tutup semua aplikasi</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-mono font-bold text-blue-800">2. Start → Power</p>
              <p className="mt-0.5 text-slate-600">Klik ikon jendela &amp; Power</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-2.5">
              <p className="font-mono font-bold text-amber-800">3. Shut Down</p>
              <p className="mt-0.5 text-slate-600">Pilih menu Shut Down</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-mono font-bold text-slate-900">4. Mati Total</p>
              <p className="mt-0.5 text-slate-600">Tunggu benar-benar padam</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
              <p className="font-mono font-bold text-emerald-900">5. Stabilizer OFF</p>
              <p className="mt-0.5 text-emerald-800">Matikan stabilizer (jika ada)</p>
            </div>
          </div>
        </div>
      );

    case 'HAZARD_UNSAFE_ACT_COND':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Perbedaan Sumber Bahaya: Tindakan Tidak Aman vs Lingkungan Tidak Aman
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Tindakan Tidak Aman (Perilaku)</p>
              <p className="mt-1 text-amber-900/90">
                Terburu-buru · Tidak memakai APD · Sengaja melanggar aturan · Bekerja sambil bercanda/bergurau
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Kondisi / Lingkungan Tidak Aman</p>
              <p className="mt-1 text-slate-600">
                Mesin/alat rusak tanpa pengaman · Becek/licin · Ventilasi/suhu buruk · Bising · Tata ruang kotor
              </p>
            </div>
          </div>
        </div>
      );

    case 'HAZARD_SPECIAL_GENERAL':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Klasifikasi Bahaya Khusus vs Umum &amp; 3 Dimensi Akibat Kerja
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Bahaya Khusus (Materil)</p>
              <p className="mt-0.5 text-slate-600">Kerugian sarana/prasarana: tidak tersedia alat keamanan/pelindung</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Bahaya Umum (Non-Materil)</p>
              <p className="mt-0.5 text-amber-900/90">Proses kerja: kurang istirahat atau prosedur tidak diterapkan baik</p>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-700">
            Akibat Kerja: <span className="font-semibold">Kecelakaan</span> (terjatuh, tertimpa, terjepit, tertumbuk, suhu tinggi) ·{' '}
            <span className="font-semibold">Penyebab</span> (mesin, alat angkut, alat lain) ·{' '}
            <span className="font-semibold">Sifat Luka</span> (patah tulang, keseleo, luka bakar, amputasi).
          </p>
        </div>
      );

    case 'HAZARD_SIGNS_ALARMS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Tanda Peringatan Bahaya (Sebelum Insiden) vs Tanda Bahaya (Darurat)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Tanda Peringatan (3 Bentuk)</p>
              <p className="mt-1 text-amber-900/90">
                Gambar (dilarang aktifkan HP) · Lampu Warna (merah/kuning/hijau, sirine berkelip) · Kata-kata (&quot;PINTU DARURAT&quot;, &quot;RAWAN KECELAKAAN&quot;, &quot;JALAN PELAN-PELAN, BANYAK ANAK-ANAK&quot;)
              </p>
            </div>
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="font-bold text-red-900">Tanda Bahaya (Otomatis / Manual)</p>
              <p className="mt-1 text-red-800">
                Alarm kebocoran gas · Alarm kebakaran · Alarm pencurian · Sirine ambulans saat kondisi darurat
              </p>
            </div>
          </div>
        </div>
      );

    case 'HAZARD_EVAL_MATRIX':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Alur Audit Detektif Risiko K3LH
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1. Deteksi Sumber</p>
              <p className="mt-0.5 text-slate-600">Tindakan tidak aman vs Lingkungan tidak aman</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-2.5">
              <p className="font-bold text-amber-800">2. Klasifikasi Dampak</p>
              <p className="mt-0.5 text-slate-600">Khusus vs Umum · Kecelakaan, Penyebab, Luka</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
              <p className="font-bold text-emerald-900">3. Rambu &amp; Alarm</p>
              <p className="mt-0.5 text-emerald-800">Tanda peringatan dini &amp; alarm darurat tepat</p>
            </div>
          </div>
        </div>
      );

    case 'EMERGENCY_FIVE_ASPECTS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            5 Aspek Penyusunan Prosedur Keadaan Darurat K3LH
          </p>
          <div className="grid gap-2 sm:grid-cols-5 text-xs">
            {[
              ['1. Identifikasi Bahaya', 'Kenali jenis bahaya pemicu kecelakaan'],
              ['2. Perlengkapan', 'Siapkan APAR, alarm kebakaran, & alat P3K'],
              ['3. Tim K3LH', 'Bentuk & siapkan tim tanggap darurat'],
              ['4. Sosialisasi', 'Sampaikan prosedur ke semua personel'],
              ['5. Pelatihan', 'Lakukan latihan darurat secara berkala'],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-lg border border-blue-200 bg-white p-2.5">
                <p className="font-bold text-blue-800">{title}</p>
                <p className="mt-0.5 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'EMERGENCY_CATEGORIES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Tiga Kategori Skala Keadaan Darurat
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Kategori 1 (Skala Kecil)</p>
              <p className="mt-0.5 text-slate-600">Tetap berpotensi mengancam nyawa; ditangani tim &amp; alat internal</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Kategori 2 (Skala Besar)</p>
              <p className="mt-0.5 text-amber-900/90">Alat &amp; tim internal tidak mampu; risiko banyak korban; butuh bantuan luar</p>
            </div>
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="font-bold text-red-900">Kategori 3 (Bencana Dahsyat)</p>
              <p className="mt-0.5 text-red-800">Perlu bantuan &amp; koordinasi tingkat nasional hingga internasional</p>
            </div>
          </div>
        </div>
      );

    case 'EMERGENCY_SKILLS_TRIAD':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pilar Sikap, Pengetahuan, &amp; Keterampilan Saat Darurat
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Sikap</p>
              <p className="mt-0.5 text-slate-600">Cepat &amp; tanggap · Sadar mencegah · Selalu tenang &amp; bertindak cepat</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-bold text-amber-800">Pengetahuan</p>
              <p className="mt-0.5 text-slate-600">Tanda peringatan · Potensi bahaya · Orang mencurigakan · Prosedur lokasi</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3">
              <p className="font-bold text-emerald-900">Keterampilan</p>
              <p className="mt-0.5 text-emerald-800">Patuhi rambu · Langkah cepat tepat · Operasikan APAR, alarm, &amp; P3K</p>
            </div>
          </div>
        </div>
      );

    case 'EMERGENCY_BOSS_FLOW':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Alur Komando Penyelamatan Zona Kerja
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            <span className="font-semibold text-blue-800">Siaga (5 Aspek Prosedur)</span> →{' '}
            <span className="font-semibold text-amber-800">Nilai Skala (Kategori 1 / 2 / 3)</span> →{' '}
            <span className="font-semibold text-emerald-800">Aksi Terpadu (Sikap Tenang + Pengetahuan Lokasi + APAR / Alarm / P3K)</span>.
          </p>
        </div>
      );

    case 'FIVE_R_RINGKAS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pilar 1: Ringkas (Seiri) — Pilah Barang Layak vs Tidak Terpakai
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Simpan / Gunakan</p>
              <p className="mt-0.5 text-slate-600">Barang layak pakai &amp; dibutuhkan · Atur agar mudah diakses · Hemat pemakaian</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Singkirkan / Tidak Terpakai</p>
              <p className="mt-0.5 text-amber-900/90">Barang rusak, kadaluwarsa, &amp; benda tak diperlukan yang mempersempit ruang</p>
            </div>
          </div>
        </div>
      );

    case 'FIVE_R_RAPI':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pilar 2: Rapi (Seiton) — Penempatan &amp; Label Identifikasi
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Fungsi &amp; Frekuensi</p>
              <p className="mt-0.5 text-slate-600">Sering dipakai = dekat jangkauan; jarang = zona khusus</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Fitur &amp; Label</p>
              <p className="mt-0.5 text-slate-600">Rak terbuka vs lemari tertutup + label nama jelas</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Kembalikan Segera</p>
              <p className="mt-0.5 text-amber-900/90">Cegah tercecer dengan mengembalikan seusai pakai</p>
            </div>
          </div>
        </div>
      );

    case 'FIVE_R_RESIK':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Pilar 3: Resik (Seiso) — Bebas Debu, Kotoran, &amp; Bau
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            Menjaga kebersihan ruang kerja, mesin, &amp; peralatan · Menyediakan alat kebersihan lengkap · Menjadikan kebersihan sebagai{' '}
            <span className="font-semibold text-blue-800">kebiasaan seluruh personel</span>.
          </p>
        </div>
      );

    case 'FIVE_R_RAWAT_RAJIN':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pilar 4 &amp; 5: Rawat (Seiketsu) &amp; Rajin (Shitsuke)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Rawat (Seiketsu)</p>
              <p className="mt-0.5 text-slate-600">Standarisasi &amp; optimalisasi berkelanjutan atas hasil Ringkas-Rapi-Resik</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Rajin (Shitsuke)</p>
              <p className="mt-0.5 text-amber-900/90">&quot;Lakukan yang harus dilakukan, jangan lakukan yang tidak boleh dilakukan&quot; · Efisiensi &amp; evaluasi berkala</p>
            </div>
          </div>
        </div>
      );

    case 'FIVE_R_ACCIDENT_PREV':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Manfaat 5R &amp; Dampak Kecelakaan Kerja
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
              <p className="font-bold text-emerald-900">3 Manfaat Budaya 5R</p>
              <p className="mt-0.5 text-emerald-800">Proses kerja lebih cepat · Kualitas produk terjaga · Pribadi lebih disiplin</p>
            </div>
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="font-bold text-red-900">Kerugian Kecelakaan Kerja (Dapat Dicegah)</p>
              <p className="mt-0.5 text-red-800">Material (kerusakan alat praktik) &amp; Moril (cacat fisik hingga kematian)</p>
            </div>
          </div>
        </div>
      );

    case 'ERGO_ACCIDENT_FACTORS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Dua Faktor Penyebab &amp; Dampak Kecelakaan Kerja
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">1. Tindakan Pekerja Ceroboh</p>
              <p className="mt-0.5 text-amber-900/90">Bercanda/berkelakar berlebihan · Tidak mengikuti prosedur kerja aman</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">2. Kondisi Alat / Tempat Kerja Rusak</p>
              <p className="mt-0.5 text-slate-600">Alat kerja rusak · Lingkungan berbahaya · Prosedur kerja salah</p>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-700">
            Kerugian: <span className="font-semibold">Material</span> (alat praktik rusak) &amp;{' '}
            <span className="font-semibold">Moril</span> (cacat fisik hingga kematian). Jenis: sengatan listrik, petir, tertimpa, tertumbuk, terpeleset, terjatuh, terjepit, gerakan berlebih, suhu tinggi, bahan berbahaya.
          </p>
        </div>
      );

    case 'ERGO_POSTURE_SITTING':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Parameter Postur Duduk Ergonomis &amp; Pencahayaan Ruang
          </p>
          <div className="grid gap-2 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Jarak Mata</p>
              <p className="mt-0.5 text-slate-600">45–60 cm dari monitor agar mata tidak tegang</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Sudut Siku</p>
              <p className="mt-0.5 text-slate-600">Lengan di samping, siku rileks &gt;90°</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Pinggang &amp; Kaki</p>
              <p className="mt-0.5 text-amber-900/90">Paha horizontal, pinggang bersandar, kaki rata (penyangga kaki)</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
              <p className="font-bold text-emerald-900">Pencahayaan</p>
              <p className="mt-0.5 text-emerald-800">Baik, tepat, &amp; sesuai kebutuhan praktik</p>
            </div>
          </div>
        </div>
      );

    case 'ERGO_DEVICES_CALIBRATION':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Kalibrasi Ergonomi Monitor, Keyboard, &amp; Mouse
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Monitor</p>
              <p className="mt-0.5 text-slate-600">Mata sejajar 5–6 cm tepi atas · Filter radiasi · Bebas silau · Layar bersih</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-white p-3">
              <p className="font-bold text-amber-800">Keyboard</p>
              <p className="mt-0.5 text-slate-600">Searah monitor · Pergelangan tangan lurus · Tekan tombol halus</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3">
              <p className="font-bold text-emerald-900">Mouse</p>
              <p className="mt-0.5 text-emerald-800">Pas di tangan · Dekat keyboard · Pergelangan tidak bertumpu tepi meja</p>
            </div>
          </div>
        </div>
      );

    case 'ERGO_LAB_ROOM':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Standar Pemilihan &amp; Persyaratan Teknis Ruang Lab Komputer
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="font-bold text-red-900">Lokasi Terlarang</p>
              <p className="mt-0.5 text-red-800">Bawah lantai berair · Dekat medan listrik/magnet · Dekat ruang proses kimia</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3">
              <p className="font-bold text-emerald-900">Syarat Teknis Lab</p>
              <p className="mt-0.5 text-emerald-800">Temperatur &amp; kelembaban terjaga · Bebas debu, medan magnet, getaran, zat kimia, &amp; gas tertentu</p>
            </div>
          </div>
        </div>
      );

    case 'ERGO_FULL_AUDIT':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Pilar Arsitek Lab Ergonomis &amp; K3LH
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            <span className="font-semibold text-blue-800">Cegah Kecelakaan</span> (kendalikan perilaku ceroboh &amp; alat rusak) +{' '}
            <span className="font-semibold text-amber-800">Ergonomi Tubuh &amp; Perangkat</span> (45–60 cm, siku &gt;90°, pergelangan lurus) +{' '}
            <span className="font-semibold text-emerald-800">Lab Terkontrol</span> (suhu, kelembaban, bebas air/magnet/kimia/debu).
          </p>
        </div>
      );

    case 'QAPM_INTANGIBLE_QUALITY':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Mutu Produk Intangible &amp; Pengujian Berjenjang 4 Tahap
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-blue-200 bg-white px-3 py-1.5 font-semibold text-blue-900">
              1. Unit
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-3 py-1.5 font-semibold text-blue-900">
              2. Integrasi
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 font-semibold text-amber-950">
              3. Validasi
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-900">
              4. Sistem
            </span>
          </div>
          <p className="mt-2.5 text-xs text-slate-600">
            IEEE: pemenuhan kebutuhan spesifikasi &amp; pelanggan · Presman &amp; Maxim: proses efektif bernilai terukur bagi produsen &amp; pengguna.
          </p>
        </div>
      );

    case 'QAPM_STRATEGY_TOP_BOTTOM':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pengujian Formal Independen &amp; Arah Strategi
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Tim Independen &amp; Terjadwal</p>
              <p className="mt-0.5 text-slate-600">Formal, disepakati pengembang &amp; pelanggan, bebas konflik kepentingan</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Top-Down vs Bottom-Up</p>
              <p className="mt-0.5 text-amber-900/90">Bertahap dari atas ke bawah (Top-Down) atau unit ke sistem (Bottom-Up)</p>
            </div>
          </div>
        </div>
      );

    case 'QAPM_WHITEBOX':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            4 Fokus Pengujian Whitebox (Struktur Logika Internal)
          </p>
          <div className="grid gap-2 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Jalur Independen</p>
              <p className="mt-0.5 text-slate-600">Minimal 1x jalan</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Kondisional</p>
              <p className="mt-0.5 text-slate-600">Cabang true &amp; false</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Loop Boundary</p>
              <p className="mt-0.5 text-amber-900/90">Batas min &amp; maks</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
              <p className="font-bold text-emerald-900">Struktur Data</p>
              <p className="mt-0.5 text-emerald-800">Validitas internal</p>
            </div>
          </div>
        </div>
      );

    case 'QAPM_BLACKBOX':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            5 Target Cacat Blackbox Testing (Komplemen Setelah Whitebox)
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            Uji masukan benar &amp; salah untuk mendeteksi: (1) fungsi salah/hilang · (2) kesalahan antarmuka · (3) akses basis data/struktur data eksternal · (4) perilaku/kinerja · (5) inisialisasi &amp; terminasi.
          </p>
        </div>
      );

    case 'QAPM_PMI_PROJECT':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Konsep Proyek &amp; Manajemen Proyek (PMI / PMBOK)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Proyek (Sementara &amp; Unik)</p>
              <p className="mt-0.5 text-slate-600">Awal–akhir pasti; unik karena masalah, lokasi, suasana, kebutuhan, desain, stakeholder, &amp; tim</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3">
              <p className="font-bold text-emerald-900">Manajemen Proyek</p>
              <p className="mt-0.5 text-emerald-800">Pengetahuan, keterampilan, alat, &amp; teknik kelola sumber daya, stakeholder, &amp; risiko</p>
            </div>
          </div>
        </div>
      );

    case 'SM_PROCESS_FRAMEWORK':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            5 Kerangka Kerja Proses Perangkat Lunak (Pressman &amp; Maxim)
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              1. Communication
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              2. Planning (RPPL)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
              3. Modelling
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              4. Construction
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 font-semibold text-emerald-900">
              5. Deployment
            </span>
          </div>
          <p className="mt-2.5 text-xs text-slate-600">
            Communication: Inception → Elicitation → Elaboration → Negotiation → Specification → Validation · Organisasi RPPL: PM, System Analyst, Developer, Tester.
          </p>
        </div>
      );

    case 'SM_SDLC_MODELS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Perbandingan 3 Model SDLC &amp; Kanal Distribusi
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Waterfall</p>
              <p className="mt-0.5 text-slate-600">Sekuensial linier: analisis, desain, kode &amp; unit, sistem, operasi</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Inkremental</p>
              <p className="mt-0.5 text-amber-900/90">Purwa rupa bertahap &amp; umpan balik berulang (cikal bakal Agile)</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
              <p className="font-bold text-emerald-900">Integrasi &amp; Reuse</p>
              <p className="mt-0.5 text-emerald-800">Standalone konfigurasi ulang, library/framework, &amp; web service</p>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-600">
            Distribusi: Distro biner/installer · Cloud Computing · App Store (Play Store, App Store, Microsoft Store, Chrome Web Store).
          </p>
        </div>
      );

    case 'SM_GDLC_CYCLE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Siklus Game Development Life Cycle (GDLC) 6 Fase
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1–2. Initiation &amp; Pre-production</p>
              <p className="mt-0.5 text-slate-600">Ide, genre, audiens, engine → konsep, mekanik, monetasi, purwa rupa awal</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">3–4. Production &amp; Testing</p>
              <p className="mt-0.5 text-amber-900/90">Formal Details &amp; Refinement Prototype → uji build internal (bug &amp; balance)</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
              <p className="font-bold text-emerald-900">5–6. Beta &amp; Release</p>
              <p className="mt-0.5 text-emerald-800">Uji pihak ketiga (penerbit, pembeli, pengulas) → rilis, portofolio, &amp; tutup proyek</p>
            </div>
          </div>
        </div>
      );

    case 'SM_MARKETING_4P_4C':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Sinergi 4P (Kotler &amp; Keller) &amp; 4C Konsumen + Teknik Promosi
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">4P Produsen &amp; 4C Konsumen</p>
              <p className="mt-0.5 text-slate-600">
                Product ↔ Needs &amp; Wants · Price ↔ Cost · Place (Landing Page) ↔ Convenience · Promotion ↔ Communication
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Kanal &amp; 5 Teknik Pemasaran</p>
              <p className="mt-0.5 text-amber-900/90">
                Luring (pameran, jejaring, temu langsung) + Daring: medsos, mulut ke mulut, branding, cashback/bonus, &amp; diskon
              </p>
            </div>
          </div>
        </div>
      );

    case 'SM_END_TO_END_LAUNCH':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-semibold text-blue-700">
            Alur Terpadu Peluncuran Produk Studio &amp; Pasar Digital
          </p>
          <p className="text-xs leading-relaxed text-slate-700">
            <span className="font-semibold text-blue-800">RPL &amp; RPPL</span> (Communication–Deployment) →{' '}
            <span className="font-semibold text-amber-800">Model SDLC / Siklus GDLC</span> (Build lulus Testing &amp; Beta) →{' '}
            <span className="font-semibold text-emerald-800">Rilis &amp; Pemasaran 4P + 4C</span> (Landing Page, Pameran, Medsos, &amp; Portofolio).
          </p>
        </div>
      );

    case 'PM_TRIPLE_CONSTRAINT':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Batasan Rangkap Tiga (Triple Constraint) &amp; Sifat Proyek PMI
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Ruang Lingkup (Scope)</p>
              <p className="mt-0.5 text-slate-600">Fitur, kebutuhan, dan batasan hasil unik proyek</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Waktu (Time)</p>
              <p className="mt-0.5 text-amber-900/90">Awal &amp; akhir pasti (jadwal pengerjaan hingga serah terima)</p>
            </div>
            <div className="rounded-lg border border-slate-300 bg-white p-3">
              <p className="font-bold text-slate-900">Biaya (Cost)</p>
              <p className="mt-0.5 text-slate-600">Anggaran dana, SDM, lisensi, dan pengadaan</p>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-600">
            Proyek PMI: <span className="font-semibold text-slate-900">Sementara</span> (berakhir saat tujuan tercapai / dihentikan klien) &amp;{' '}
            <span className="font-semibold text-slate-900">Unik</span> (masalah, lokasi, suasana, kebutuhan, desain, stakeholder, tim).
          </p>
        </div>
      );

    case 'PM_INITIATION_PLANNING':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Fase Inisiasi, 8 Unsur Perencanaan &amp; Rekayasa Kebutuhan
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">1. Inisiasi</p>
              <p className="mt-0.5 text-slate-600">
                Tentukan lingkup proyek · Mulai/sewa proyek · Identifikasi pemangku kepentingan
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">2. Perencanaan + Rekayasa Kebutuhan</p>
              <p className="mt-0.5 text-amber-900/90">
                Kebutuhan pelanggan, jadwal, lingkup, estimasi biaya, standar kualitas, SDM, risiko, &amp; pengadaan
              </p>
            </div>
          </div>
        </div>
      );

    case 'PM_EXECUTION_QUALITY':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            4 Pilar Aktivitas Fase Pelaksanaan (Executing)
          </p>
          <div className="grid gap-2 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Arahkan Kerja</p>
              <p className="mt-0.5 text-slate-600">Kelola pekerjaan sesuai rencana</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Penjaminan Mutu</p>
              <p className="mt-0.5 text-amber-900/90">Audit kualitas di tiap proses</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Kelola Tim</p>
              <p className="mt-0.5 text-slate-600">Kembangkan kapasitas &amp; koordinasi</p>
            </div>
            <div className="rounded-lg border border-slate-300 bg-white p-2.5">
              <p className="font-bold text-slate-900">Pengadaan</p>
              <p className="mt-0.5 text-slate-600">Lisensi, perangkat, &amp; vendor sah</p>
            </div>
          </div>
        </div>
      );

    case 'PM_MONITOR_CLOSE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Fase 4 (Pemantauan &amp; Pengendalian) &amp; Fase 5 (Penutupan)
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">4. Pemantauan &amp; Pengendalian</p>
              <p className="mt-0.5 text-slate-600">
                Pantau kemajuan · Kelola perubahan ruang lingkup · Jaga jadwal · Kendalikan kualitas, risiko, &amp; pengadaan
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">5. Penutupan</p>
              <p className="mt-0.5 text-amber-900/90">
                Tutup proyek (serah terima &amp; arsip) · Tutup pengadaan (penyelesaian kontrak vendor)
              </p>
            </div>
          </div>
        </div>
      );

    case 'PM_FIVE_PHASES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            5 Fase Siklus Hidup Proyek Perangkat Lunak &amp; Gim
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              1. Inisiasi
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              2. Perencanaan
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
              3. Pelaksanaan
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              4. Pemantauan &amp; Pengendalian
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 font-semibold text-emerald-900">
              5. Penutupan
            </span>
          </div>
        </div>
      );

    case 'REQ_FOUNDATION':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Fondasi Kebutuhan Sebelum Rancangan &amp; Coding (Young, 2004)
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 font-semibold text-amber-950">
              1. Output Informasi Pengguna
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-3 py-1.5 font-semibold text-blue-900">
              2. Fondasi Kebutuhan Jelas
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-800">
              3. Rancangan → Coding → Uji → Operasional
            </span>
          </div>
        </div>
      );

    case 'REQ_TYPES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Klasifikasi Jenis Kebutuhan: Peruntukan &amp; Bentuk
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Peruntukan: User vs System</p>
              <p className="mt-1 text-slate-600">
                <span className="font-semibold text-slate-800">User:</span> bahasa sehari-hari / user story + diagram ·{' '}
                <span className="font-semibold text-slate-800">System:</span> dokumen rinci terstruktur &amp; acuan kontrak
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Bentuk: Fungsional vs Non-Fungsional</p>
              <p className="mt-1 text-amber-900/90">
                <span className="font-semibold">Fungsional:</span> fitur, reaksi masukan, perilaku ·{' '}
                <span className="font-semibold">Non-Fungsional:</span> kecepatan, waktu, keselamatan, keamanan, performa
              </p>
            </div>
          </div>
        </div>
      );

    case 'REQ_INCEPTION_ELAB':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Tahap 1–3 Rekayasa Kebutuhan: Permulaan, Elisitasi &amp; Elaborasi
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1. Permulaan (Inception)</p>
              <p className="mt-0.5 text-slate-600">Masalah awal, alasan PL, pemangku kepentingan, tenggat, cara kerja</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">2. Elisitasi (Elicitation)</p>
              <p className="mt-0.5 text-amber-900/90">Transfer ide lancar &amp; pahami tujuan bisnis (syarat baru terus muncul)</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">3. Elaborasi (Elaboration)</p>
              <p className="mt-0.5 text-slate-600">Model fungsi, perilaku, info, interaksi + tahu kapan berhenti</p>
            </div>
          </div>
        </div>
      );

    case 'REQ_NEGOTIATION_SPEC':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Tahap 4 &amp; 5: Negosiasi (Win-Win) &amp; Spesifikasi Terstruktur
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">4. Negosiasi (Negotiation)</p>
              <p className="mt-0.5 text-amber-900/90">
                Urutkan prioritas, tinjau risiko/biaya/SDM, gabungkan/ubah/hapus tanpa ada pihak kalah
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">5. Spesifikasi (Specification)</p>
              <p className="mt-0.5 text-slate-600">
                Dokumentasi model grafis, model matematis, &amp; skenario dalam template disepakati
              </p>
            </div>
          </div>
        </div>
      );

    case 'REQ_VALIDATION_FLOW':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            6 Tahap Proses Rekayasa Kebutuhan &amp; Fokus Validasi
          </p>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {[
              '1. Permulaan',
              '2. Elisitasi',
              '3. Elaborasi',
              '4. Negosiasi',
              '5. Spesifikasi',
              '6. Validasi',
            ].map((step, i, arr) => (
              <span key={step} className="inline-flex items-center gap-1.5">
                <span
                  className={`rounded border px-2.5 py-1 font-semibold ${
                    i === 5
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-blue-200 bg-white text-blue-900'
                  }`}
                >
                  {step}
                </span>
                {i < arr.length - 1 && <ArrowRight className="h-3 w-3 text-blue-600" />}
              </span>
            ))}
          </div>
          <p className="mt-2.5 text-xs text-slate-600">
            Validasi memeriksa: konsistensi model analisis, kejelasan, kelengkapan tanpa kelalaian, kesesuaian standar, realisme, &amp; perbaikan kesalahan.
          </p>
        </div>
      );

    case 'CASE_CONCEPT_PREP':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            4 Langkah Persiapan Sebelum Menggunakan CASE Tools
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1. Studi Teknologi Ada</p>
              <p className="mt-0.5 text-slate-600">Pastikan model fleksibel menghadapi perubahan teknologi.</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">2. Evaluasi Organisasi</p>
              <p className="mt-0.5 text-slate-600">Tinjau pembangunan ulang agar manfaat teknologi terserap.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">3. Ketentuan Ganti Sistem</p>
              <p className="mt-0.5 text-amber-900/90">Tetapkan aturan transisi sistem lama ke teknologi baru efektif.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">4. Tentukan Metodologi</p>
              <p className="mt-0.5 text-amber-900/90">Pilih metodologi sistem sebelum membeli CASE Tools.</p>
            </div>
          </div>
        </div>
      );

    case 'CASE_PHASE_GROUPS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pengelompokan CASE Tools Berdasarkan Fase Pengembangan
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Upper CASE Tools</p>
              <p className="mt-1 text-slate-600">Perencanaan · Analisis · Desain</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Lower CASE Tools</p>
              <p className="mt-1 text-amber-900/90">Implementasi · Pengujian · Pemeliharaan</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3">
              <p className="font-bold text-emerald-900">Integrated CASE Tools</p>
              <p className="mt-1 text-emerald-900/90">Seluruh Tahap Terhubung Terpadu</p>
            </div>
          </div>
        </div>
      );

    case 'CASE_UPPER_TOOLS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            6 Kelompok Perkakas Hulu (Diagram hingga Desain)
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Diagram &amp; Proses</p>
              <p className="mt-0.5 text-slate-600">StarUML, VisualParadigm, MsVisio · EPF Composer</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Manajemen &amp; Dokumentasi</p>
              <p className="mt-0.5 text-slate-600">MsProject, Basecamp, Trac · Doxygen, DrExplain</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Analisis &amp; Desain</p>
              <p className="mt-0.5 text-slate-600">CaseComplete, Visible Analyst · Animated Software Design</p>
            </div>
          </div>
        </div>
      );

    case 'CASE_LOWER_OS_BRIDGE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Jembatan Sistem Operasi (OS) &amp; Lini Perakitan Hilir
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800">
              Pengguna
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              Software &amp; CASE Tools (Git, IDE, Laravel, JMeter, Bugzilla)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
              Sistem Operasi (Model Bersih &amp; Kelola Sumber Daya)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800">
              Perangkat Keras (Sinyal Analog/Digital)
            </span>
          </div>
        </div>
      );

    case 'CASE_TOOLCHAIN_MAP':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta Terpadu 13 Kategori CASE &amp; Fondasi Sistem Operasi
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Hulu: Perencanaan → Desain</p>
              <p className="mt-1 text-slate-600">
                Diagram · Pemodelan Proses · Manajemen Proyek · Dokumentasi · Analisis · Desain
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Hilir: Implementasi → Pemeliharaan</p>
              <p className="mt-1 text-amber-900/90">
                Konfigurasi · Pengendali Perubahan · Pemrograman (IDE) · Prototipe · Web · QA · Pemeliharaan
              </p>
            </div>
          </div>
        </div>
      );

    case 'OS_KERNEL_USER_RINGS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Lapisan Proteksi Kernel Mode vs User Mode &amp; Evolusi Antarmuka
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-bold text-slate-900">User Mode (Aplikasi)</p>
              <p className="mt-1 text-slate-600">
                Dibatasi, tidak boleh mengakses hardware / piranti I/O secara langsung. Memakai antarmuka CLI (shell) maupun GUI.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Kernel Mode (Inti OS)</p>
              <p className="mt-1 text-amber-900/90">
                Akses penuh hardware &amp; instruksi mesin, kelola sumber daya. Kernel Windows/Linux mencapai 5 juta+ baris kode.
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Perangkat Keras</p>
              <p className="mt-1 text-slate-600">
                CPU, RAM, &amp; I/O. Kerumitan sinyal analog/digital disembunyikan menjadi model komputer yang bersih.
              </p>
            </div>
          </div>
        </div>
      );

    case 'OS_DESKTOP_ECOSYSTEM':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta 5 Sistem Operasi Desktop, Server &amp; Cloud
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Windows (1985–11 &amp; NT Server)</p>
              <p className="mt-0.5 text-slate-600">Penerus GUI MS-DOS, plus Mobile &amp; Automotive.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Unix (Bell Labs · Bahasa C)</p>
              <p className="mt-0.5 text-slate-600">Multiuser, multitasking, workstation/server, izin akses ketat.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Linux (Torvalds · GNU · Monolitik)</p>
              <p className="mt-0.5 text-amber-900/90">C &amp; Assembly, CLI/GUI (GNOME, KDE, Xfce), Ubuntu/Debian/Fedora.</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">MacOS (Klasik vs X) &amp; Chrome OS</p>
              <p className="mt-0.5 text-slate-600">Apple XNU/BSD pre-emptive · Google Gentoo sandbox &amp; verified boot.</p>
            </div>
          </div>
        </div>
      );

    case 'OS_MOBILE_TIMELINE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Ekosistem Seluler (iOS vs Android) &amp; OS Klasik/Alternatif
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-bold text-slate-900">iOS (Apple · 2007)</p>
              <p className="mt-1 text-slate-600">
                Tertutup, berbasis MacOS X, direct manipulation, multitouch, App Store.
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Android (2003/2005)</p>
              <p className="mt-1 text-slate-600">
                Berbasis Linux, kamera digital → HP/TV/mobil, kode dessert (Cupcake–Marshmallow), Play Store.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">OS Lainnya</p>
              <p className="mt-1 text-amber-900/90">
                MS-DOS, IBM OS/360, OS/2, Palm, BlackBerry, Symbian, Windows Phone, Firefox OS, MeeGo, webOS, Bada.
              </p>
            </div>
          </div>
        </div>
      );

    case 'OS_GAME_ASSET_PIPELINE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pengelolaan Aset Gim Bebas Tumpang Tindih &amp; Alat Manual
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">2D, Latar &amp; Tekstur</p>
              <p className="mt-1 text-slate-600">CorelDraw &amp; Photoshop (karakter 2D, objek, latar, tekstur).</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">3D, Gerakan &amp; Animasi</p>
              <p className="mt-1 text-amber-900/90">Maya, 3DS Max, Modo, &amp; ZBrush (mesh, rigging, animasi, video).</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-bold text-slate-900">Suara &amp; Tata Kelola</p>
              <p className="mt-1 text-slate-600">Audacity + folder berversi &amp; penamaan baku cegah tumpang tindih.</p>
            </div>
          </div>
        </div>
      );

    case 'OS_ECOSYSTEM_SYNTHESIS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Arsitektur Menyeluruh: Proteksi Kernel, Ragam OS &amp; Aset Gim
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800">
              Aset Gim Rapi (2D · 3D · Audio · Video)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              User Mode &amp; Antarmuka (CLI/GUI)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
              Kernel Mode (Windows · Unix · Linux · MacOS · Chrome · iOS · Android)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800">
              Hardware Terkendali
            </span>
          </div>
        </div>
      );

    case 'ASSET_WAREHOUSE_REUSE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            8 Unsur Aset Gim &amp; Alur Pakai Ulang (Reuse) Bebas Tumpang Tindih
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Ragam Aset Gim</p>
              <p className="mt-1 text-slate-600">
                Objek · Karakter · Latar · Suara · Gerakan · Animasi · Tekstur · Video
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Manajemen Terstruktur</p>
              <p className="mt-1 text-amber-900/90">
                Siapkan → Buat → Impor → Lacak → Ubah → Perbarui tanpa tumpang tindih &amp; lebih sedikit kesalahan
              </p>
            </div>
          </div>
        </div>
      );

    case 'ASSET_MANUAL_VS_PLATFORMS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Alat Pembuatan Manual vs Platform Manajemen Aset Gim
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-bold text-slate-900">Kreasi Manual (Lebih Rumit &amp; Lama)</p>
              <p className="mt-1 text-slate-600">
                Grafis: CorelDraw, Adobe Photoshop · 3D: Maya, 3DS Max Design, Modo, ZBrush · Suara: Audacity · Animasi
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Platform Manajemen Aset (Purwa-Rupa Cepat)</p>
              <p className="mt-1 text-slate-600">
                ioMoVo · echo3D · GameMaker Studio 2 Asset Store · Unity Asset Store · UE4 Marketplace · RPG Maker MV File System
              </p>
            </div>
          </div>
        </div>
      );

    case 'ASSET_THREE_PILLARS_FEATURES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            3 Alasan Utama (I/O Software Inc., 2022) &amp; 4 Fitur Pertimbangan
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1. Kecepatan</p>
              <p className="mt-0.5 text-slate-600">Buat aset baru atau perbarui aset ada dengan cepat.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">2. Kenyamanan</p>
              <p className="mt-0.5 text-amber-900/90">Akses mudah ke seluruh aset &amp; fitur pengaturan aset.</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">3. Pengorganisasian</p>
              <p className="mt-0.5 text-slate-600">Lacak aset beserta lokasi penyimpanan &amp; penggunaannya.</p>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-600">
            Fitur wajib: Penyimpanan Lokal/Online · Backup &amp; Restore Otomatis · Version Control · Impor/Ekspor File
          </p>
        </div>
      );

    case 'ASSET_BOSS_PIPELINE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Alur Pipeline Kurator Aset Gim Petualangan
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800">
              Alat Manual + Asset Store
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              Folder Rapi + Version Control + Backup
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
              Pakai Ulang (Reuse) Bebas Tumpang Tindih
            </span>
          </div>
        </div>
      );

    case 'UI_PRINCIPLES_7TYPES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            7 Jenis User Interface &amp; Inti 16 Prinsip Deborah J. Mayhew (2008)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">7 Ragam Antarmuka</p>
              <p className="mt-1 text-slate-600">
                GUI (tombol/taskbar) · CLI (teks cepat) · Menu-Driven (ATM/USSD) · Touch · VUI (suara) · Form-Based · Natural Language
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">16 Prinsip Mayhew (2008)</p>
              <p className="mt-1 text-amber-900/90">
                Konsistensi · WYSIWYG · Kontrol Pengguna · Responsif · Kerumitan Tersembunyi · Proteksi Kesalahan Manusia · Mudah Dipelajari
              </p>
            </div>
          </div>
        </div>
      );

    case 'UI_LAYOUT_MORENO':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            7 Aspek Tata Letak Menurut Moreno (2020)
          </p>
          <div className="grid gap-2 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Ukuran &amp; Grid</p>
              <p className="mt-0.5 text-slate-600">Hierarki adaptif desktop–mobile &amp; proporsi matematis</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Perjalanan Visual</p>
              <p className="mt-0.5 text-slate-600">Urutan prioritas pandang tanpa semua item mencolok</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Asimetris &amp; Pola</p>
              <p className="mt-0.5 text-amber-900/90">Keseimbangan dinamis &amp; inovasi tetap fungsional</p>
            </div>
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
              <p className="font-bold text-emerald-900">Ruang &amp; Superposisi</p>
              <p className="mt-0.5 text-emerald-800">Spasi negatif jelas &amp; tumpang tindih berkontras aman</p>
            </div>
          </div>
        </div>
      );

    case 'UI_COLOR_ADDITIVE_SUBTRACTIVE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Sistem Warna Additive (Layar) vs Subtractive (Cetak)
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Additive (Pancaran Cahaya Layar)</p>
              <p className="mt-1 text-slate-600">
                RGB · Lab Color · HLS → Dipakai pada gim, web, aplikasi, &amp; video digital.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Subtractive (Pantulan Tinta Cetak)</p>
              <p className="mt-1 text-amber-900/90">
                CMYK (Cyan, Magenta, Yellow, Key/Black) → Dipakai pada media cetak kertas/kemasan.
              </p>
            </div>
          </div>
        </div>
      );

    case 'UI_TYPOGRAPHY_READABILITY':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Text vs Display Type &amp; Readability vs Legibility
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Text Type vs Display Type</p>
              <p className="mt-1 text-slate-600">
                Text Type: naskah bodi tidak terlalu tebal &amp; minim lekukan · Display Type: judul/penekanan bertema.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-bold text-slate-900">Readability vs Legibility</p>
              <p className="mt-1 text-slate-600">
                Readability: ukuran, kontras, kerning, spasi, perataan · Legibility: pengenalan bentuk huruf (ditantang pada CAPTCHA).
              </p>
            </div>
          </div>
        </div>
      );

    case 'UI_BOSS_ALGORITHM':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Analogi Algoritma Pemrograman: Menukar 2 Gelas Berwarna dengan Gelas Bantu
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800">
              1. Tuang Gelas A (Merah) → Gelas Bantu C
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              2. Tuang Gelas B (Biru) → Gelas A
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
              3. Tuang Gelas Bantu C → Gelas B
            </span>
          </div>
        </div>
      );

    case 'ALGO_PRINCIPLES_NOTATIONS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            5 Fitur Knuth · Struktur Pseudocode · Simbol Bagan Alir (Flowchart)
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">5 Fitur Donald E. Knuth</p>
              <p className="mt-1 text-slate-600">
                Finitness (berakhir) · Definiteness (pasti) · Input (0+) · Output (1+) · Effectiveness (tepat/cepat)
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Struktur Pseudocode</p>
              <p className="mt-1 text-amber-900/90">
                Kepala (Algoritma ...) → Deklarasi (type, const, peubah, sub-program) → Deskripsi (read, ←, write)
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-bold text-slate-900">Simbol Flowchart</p>
              <p className="mt-1 text-slate-600">
                Terminal · Data (I/O) · Proses · Decision · Predefined Process · Konektor &amp; Off-page
              </p>
            </div>
          </div>
        </div>
      );

    case 'ALGO_DATATYPES_OPERATORS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Variabel, Konstanta, 5 Tipe Data Dasar &amp; Tipe Bentukan (Record)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Tipe Dasar &amp; Operator</p>
              <p className="mt-1 text-slate-600">
                integer (*, div, mod, +, -) · real (/) · boolean (AND, OR, XOR, NOT) · char (&apos;a&apos; ASCII) · string (&quot;1&quot;+&quot;1&quot;=&quot;11&quot;)
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Konstanta &amp; Tipe Bentukan</p>
              <p className="mt-1 text-amber-900/90">
                const pi = 3.14 (tetap) · type record &lt;field: tipe&gt; diakses dengan peubah.field · penamaan mulai huruf tanpa spasi
              </p>
            </div>
          </div>
        </div>
      );

    case 'ALGO_SEQUENCE_SELECTION':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Konstruksi Runtutan (Sequence) &amp; 4 Pola Pemilihan (Selection)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Runtutan &amp; Tukar Nilai</p>
              <p className="mt-1 text-slate-600">
                Eksekusi berurutan baris demi baris. Menukar A &amp; B wajib variabel bantu C: C ← A; A ← B; B ← C.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Pemilihan (Selection)</p>
              <p className="mt-1 text-amber-900/90">
                1 kasus (if-then) · 2 kasus (if-then-else) · 3+ kasus (if-else if-else) · Case (lompat langsung ke nilai cocok)
              </p>
            </div>
          </div>
        </div>
      );

    case 'ALGO_LOOPING_STRUCTURES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            3 Pola Pengulangan: For, While &amp; Repeat-Until
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">For (Tanpa Kondisi)</p>
              <p className="mt-0.5 text-slate-600">Jumlah pasti (misal 1..100). Pencacah naik/turun otomatis.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">While (Uji Awal)</p>
              <p className="mt-0.5 text-amber-900/90">Cek syarat di awal; ubah penguji di badan loop cegah infinite loop.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Repeat-Until (Uji Akhir)</p>
              <p className="mt-0.5 text-slate-600">Minimal jalan 1 kali (cocok untuk menu pilihan berulang).</p>
            </div>
          </div>
        </div>
      );

    case 'ALGO_SUBPROGRAMS_BOSS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Modularisasi Sub-Program: Procedure vs Function &amp; Global vs Lokal
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Procedure (Void)</p>
              <p className="mt-0.5 text-slate-600">Menjalankan langkah tugas tanpa nilai balik; dipanggil langsung.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Function (Return)</p>
              <p className="mt-0.5 text-amber-900/90">Bertipe keluaran &amp; mengembalikan satu nilai lewat return.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Global vs Lokal</p>
              <p className="mt-0.5 text-slate-600">Global di algoritma utama; Lokal hanya hidup di dalam sub-program.</p>
            </div>
          </div>
        </div>
      );

    case 'CPP_DECLARATION_TYPES':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            4 Tipe Data Dasar C++ &amp; Identifier (Variabel vs Konstanta)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-mono font-bold text-blue-800">int · float · char · bool</p>
              <p className="mt-1 text-slate-600">
                int (bulat / array int a[12]) · float (desimal) · char (&apos;C&apos;, kutip tunggal) · bool (true/1, false/0 status selesai)
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Variabel vs Konstanta (const)</p>
              <p className="mt-1 text-amber-900/90">
                Variabel dapat diubah lewat penugasan (=) atau cin &gt;&gt;, sedangkan const nilainya tetap dan terkunci oleh kompilator.
              </p>
            </div>
          </div>
        </div>
      );

    case 'CPP_ARITHMETIC_PRIORITY':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Urutan Prioritas Operator Aritmatika C++ (*, /, % vs +, -)
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">1. Kurung ( ... )</p>
              <p className="mt-0.5 font-mono text-amber-900/90">(10 + 4) * 2 / 4 = 7</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">2. Kali, Bagi, Modulo</p>
              <p className="mt-0.5 font-mono text-slate-700">20 % 3 * 2 = 4 · 20 % (3 * 2) = 2</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">3. Tambah &amp; Kurang</p>
              <p className="mt-0.5 font-mono text-slate-700">10 + 4 * 2 / 4 = 12</p>
            </div>
          </div>
        </div>
      );

    case 'CPP_RELATIONAL_LOGIC':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Operator Relasi (&gt;, &lt;, ==, !=) &amp; Logika Boolean (&amp;&amp;, ||, !)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">6 Operator Relasi → 1 / 0</p>
              <p className="mt-1 text-slate-600">
                &gt;, &lt;, &gt;=, &lt;=, == (sama dengan), != (tidak sama dengan). Benar menghasilkan 1, salah menghasilkan 0.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">&amp;&amp; (AND) · || (OR) · ! (NOT)</p>
              <p className="mt-1 text-amber-900/90">
                &amp;&amp; bernilai 1 jika semua benar; || bernilai 1 jika minimal satu benar; ! membalik 1 menjadi 0 dan 0 menjadi 1.
              </p>
            </div>
          </div>
        </div>
      );

    case 'CPP_ASSIGNMENT_NEGATION':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Alur Operator Penugasan (=) Kanan-ke-Kiri &amp; Negasi (!)
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono font-semibold text-slate-800">
              a = 2
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-mono font-semibold text-blue-900">
              b = (a + 8 &lt; 12) → b = 1
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-mono font-semibold text-amber-950">
              c = !(b) → c = 0
            </span>
          </div>
        </div>
      );

    case 'CPP_COMPILER_BOSS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta Audit Program C++: Tipe Data · Prioritas · Relasi · Penugasan
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Cek Tipe &amp; Pembagi</p>
              <p className="mt-0.5 text-slate-600">Gunakan float &amp; / 2.0 agar pecahan tidak terpotong oleh int.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Cek = vs ==</p>
              <p className="mt-0.5 text-amber-900/90">= mengisi variabel (kanan → kiri), == membandingkan dua nilai.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Cek Output cout</p>
              <p className="mt-0.5 text-slate-600">Nilai bool/relasi tampil sebagai 1 (true) atau 0 (false) di layar.</p>
            </div>
          </div>
        </div>
      );

    case 'SEQ_EXECUTION_BASICS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            3 Ciri Utama Struktur Sekuensial: Berurutan · Tepat Sekali · Berakhir di Akhir
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-800">
              1. Deklarasi &amp; Input (cin)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-blue-900">
              2. Proses Rumus (1x Jalan)
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
            <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
              3. Output (cout) &amp; Selesai
            </span>
          </div>
        </div>
      );

    case 'SEQ_TRIANGLE_PRISM':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Rumus Sekuensial C++: Luas Segitiga &amp; Balok
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Luas Segitiga (float luas)</p>
              <p className="mt-1 font-mono text-slate-700">
                luas = alas * tinggi * 0.5; (alas=6, tinggi=8 → 24)
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Luas Permukaan &amp; Volume Balok</p>
              <p className="mt-1 font-mono text-amber-900/90">
                LP = (2*p*l) + (2*p*t) + (2*l*t) · Vol = p * l * t
              </p>
            </div>
          </div>
        </div>
      );

    case 'SEQ_TIME_CONVERSION':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Trace Konversi 3728 Detik → 1 Jam · 2 Menit · 8 Detik
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-mono font-bold text-blue-800">jam = 3728 / 3600</p>
              <p className="mt-0.5 text-slate-600">Hasil: jam = 1</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-mono font-bold text-amber-900">menit = (3728 % 3600) / 60</p>
              <p className="mt-0.5 text-amber-900/90">128 / 60 → menit = 2</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-mono font-bold text-slate-900">detik = 3728 - 3600 - 120</p>
              <p className="mt-0.5 text-slate-600">Sisa akhir: detik = 8</p>
            </div>
          </div>
        </div>
      );

    case 'SEQ_LINE_SENSITIVITY':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Baris Sensitif Urutan vs Baris Independen
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Sensitif Urutan (Wajib Tetap)</p>
              <p className="mt-1 text-amber-900/90">
                cin &gt;&gt; sebelum rumus; hitung jam &amp; menit sebelum menimpa detik; hitung variabel sebelum cout.
              </p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Independen (Aman Digeser)</p>
              <p className="mt-1 text-slate-600">
                Menghitung dua rumus berbeda (lp dan vol) dari input yang sama tanpa saling menimpa nilai.
              </p>
            </div>
          </div>
        </div>
      );

    case 'SEQ_ARCHITECT_BOSS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Audit Program Sekuensial: Cek Input · Ketergantungan · Penimpaan Nilai
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1. Input Tersedia</p>
              <p className="mt-0.5 text-slate-600">Variabel input diisi sebelum baris perhitungan.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">2. Nilai Tidak Tertimpa Dini</p>
              <p className="mt-0.5 text-amber-900/90">Pastikan nilai lama sudah selesai dipakai sebelum ditimpa =.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">3. Tipe &amp; Output Tepat</p>
              <p className="mt-0.5 text-slate-600">Gunakan float untuk luas segitiga agar * 0.5 tidak hilang.</p>
            </div>
          </div>
        </div>
      );

    case 'BRANCH_IF_ELSE_BASICS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Alur Percabangan Satu Kondisi (if) &amp; Dua Kondisi (if ... else)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Kondisi Bernilai TRUE</p>
              <p className="mt-1 font-mono text-slate-700">
                if (nilai &gt; 70) → Blok &#123; ... &#125; dijalankan (mis. &quot;Lulus&quot;, diskon + &quot;Payung&quot;).
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Kondisi Bernilai FALSE</p>
              <p className="mt-1 font-mono text-amber-900/90">
                Input 70: (70 &gt; 70) false → Masuk blok else (&quot;Tidak Lulus&quot;) atau lanjut baris luar.
              </p>
            </div>
          </div>
        </div>
      );

    case 'BRANCH_ELSE_IF_CHAIN':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Rantai Banyak Kondisi: Klasifikasi Bilangan x (Positif · Negatif · Nol)
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-mono font-bold text-blue-800">if (x &gt; 0)</p>
              <p className="mt-0.5 text-slate-600">Cetak &quot;Bilangan Positif&quot; lalu keluar rantai.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-mono font-bold text-amber-900">else if (x &lt; 0)</p>
              <p className="mt-0.5 text-amber-900/90">Dicek jika x &gt; 0 salah; cetak &quot;Bilangan Negatif&quot;.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-mono font-bold text-slate-900">else</p>
              <p className="mt-0.5 text-slate-600">Jalur tersisa (x == 0); cetak &quot;Bilangan Nol&quot;.</p>
            </div>
          </div>
        </div>
      );

    case 'BRANCH_NESTED_IF':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Struktur Nested IF: Validasi Pendapatan &amp; Komisi Salesman
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-300 bg-white p-2.5">
              <p className="font-bold text-slate-900">1. if Luar (Validasi)</p>
              <p className="mt-0.5 font-mono text-slate-600">pendapatan &gt;= 0 (jika &lt; 0 ditolak)</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">2. if Dalam (Rentang)</p>
              <p className="mt-0.5 text-slate-600">&le;200rb (10rb+10%) · &le;500rb (20rb+15%) · &gt;500rb (30rb+20%)</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">3. Akumulasi Total</p>
              <p className="mt-0.5 font-mono text-amber-900/90">total = komisi + jasa;</p>
            </div>
          </div>
        </div>
      );

    case 'BRANCH_SWITCH_OPERATORS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Aturan switch-case &amp; Operator Logika Kritis
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">switch (int / char / bool)</p>
              <p className="mt-1 text-slate-600">
                Wajib break di akhir case agar tidak fall-through; default menangkap nilai tak cocok.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">&amp;&amp; vs || dan == vs =</p>
              <p className="mt-1 text-amber-900/90">
                &amp;&amp; butuh semua true, || cukup satu true. Pakai == untuk perbandingan, bukan = (assignment).
              </p>
            </div>
          </div>
        </div>
      );

    case 'BRANCH_BOSS_AUDIT':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Audit Keputusan C++: Cek Batas · Kurung Kurawal · break · Operator
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1. Batas &amp; Blok &#123; &#125;</p>
              <p className="mt-0.5 text-slate-600">Bedakan &gt; vs &gt;= dan ikat pernyataan majemuk dalam &#123; &#125;.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">2. Alur else if &amp; switch</p>
              <p className="mt-0.5 text-amber-900/90">Pastikan else if tak tumpang tindih serta break/default terpasang.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">3. Operator == &amp; &amp;&amp;/||</p>
              <p className="mt-0.5 text-slate-600">Hindari jebakan assignment = di dalam kondisi if.</p>
            </div>
          </div>
        </div>
      );

    case 'LOOP_ANATOMY_PARTS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            4 Bagian Penyusun Perulangan &amp; Pencegahan Infinite Loop
          </p>
          <div className="grid gap-2 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1. Inisialisasi</p>
              <p className="mt-0.5 font-mono text-slate-600">int i = 1; (nilai awal)</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">2. Terminasi</p>
              <p className="mt-0.5 font-mono text-amber-900/90">i &lt;= 5 (syarat berhenti)</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">3. Proses</p>
              <p className="mt-0.5 font-mono text-slate-600">cout &lt;&lt; i; (badan loop)</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">4. Iterasi</p>
              <p className="mt-0.5 font-mono text-slate-600">i++ / i-- (cegah loop abadi)</p>
            </div>
          </div>
        </div>
      );

    case 'LOOP_FOR_UP_DOWN':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Perintah FOR (Jumlah Pasti): FOR Menaik vs FOR Menurun
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">FOR Menaik (Increment ++)</p>
              <p className="mt-1 font-mono text-slate-700">
                for (n = 1; n &lt;= 10; n++) → 1 s.d. 10 (10x); &lt; 10 berhenti di 9.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">FOR Menurun (Decrement --)</p>
              <p className="mt-1 font-mono text-amber-900/90">
                for (n = 10; n &gt;= 1; n--) → hitung mundur 10 ke 1 hingga n = 0.
              </p>
            </div>
          </div>
        </div>
      );

    case 'LOOP_WHILE_DOWHILE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Uji Awal WHILE (Akumulator T, N, X) vs Uji Akhir DO ... WHILE
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">WHILE (Cek Kondisi di Awal)</p>
              <p className="mt-1 text-slate-600">
                Jalan selama TRUE: hitung mundur i = 10 (i &gt; 0) serta T = T + N; N = N + X; X = X + 5 hingga T &gt; 100 (T = 120).
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">DO ... WHILE (Cek Kondisi di Akhir)</p>
              <p className="mt-1 text-amber-900/90">
                Minimal jalan 1x: cetak &quot;C++&quot; 15x (i = 0; i &lt; 15), struktur menu, serta validasi login user &amp; password.
              </p>
            </div>
          </div>
        </div>
      );

    case 'LOOP_NESTED_MATRIX':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Perulangan Bersarang (Nested FOR / WHILE / DO WHILE): Baris (x) × Kolom (y)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Matriks 3 Baris × 4 Kolom</p>
              <p className="mt-1 font-mono text-slate-700">
                x = 1..3 (luar) · y = 1..4 (dalam) → 3 baris &quot;1234&quot; (reset y tiap baris pada while).
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Pola Segitiga Simbol #</p>
              <p className="mt-1 font-mono text-amber-900/90">
                Syarat kolom y &lt;= x mencetak #, ##, ###, #### bertingkat sesuai nomor baris.
              </p>
            </div>
          </div>
        </div>
      );

    case 'LOOP_BOSS_DATA_BRIDGE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Jembatan Mesin Iterasi C++ Menuju Struktur Data Statis &amp; Dinamis
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Audit 3 Jenis Loop</p>
              <p className="mt-0.5 text-slate-600">FOR (pasti), WHILE (uji awal), DO...WHILE (min. 1x).</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Struktur Data Statis</p>
              <p className="mt-0.5 text-amber-900/90">Array (ukuran tetap, diolah berindeks memakai FOR).</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Struktur Data Dinamis</p>
              <p className="mt-0.5 text-slate-600">List &amp; Stack (ukuran fleksibel, ditelusuri WHILE).</p>
            </div>
          </div>
        </div>
      );

    case 'COMP1_PASSION_VISION':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Kompas Karier Bab 1: Passion · Vision · Personal Branding
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">1. Passion (Energi Diri)</p>
              <p className="mt-0.5 text-slate-600">Bahagia, bersemangat, senang membahasnya, selaras kekuatan diri.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">2. Vision (Peta Tujuan)</p>
              <p className="mt-0.5 text-amber-900/90">Jangka pendek &amp; panjang, tervisualisasi jelas, dan realistis.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">3. Personal Branding</p>
              <p className="mt-0.5 text-slate-600">Strategi membangun citra profesional melalui karya &amp; rekam jejak.</p>
            </div>
          </div>
        </div>
      );

    case 'COMP1_IOT_BIGDATA_IND4':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Ekosistem IoT (Cloud), Big Data 5V &amp; Revolusi Industri 4.0
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">5 Komponen IoT</p>
              <p className="mt-0.5 text-slate-600">Sensor, Microcontroller, Internet, Cloud (penyimpan data), AI.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Big Data 5V</p>
              <p className="mt-0.5 text-amber-900/90">Volume · Velocity · Variety · Veracity · Value.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Industri 4.0 &amp; Tren</p>
              <p className="mt-0.5 text-slate-600">Teknologi siber + otomatisasi (AI, Metaverse, VR, Cloud).</p>
            </div>
          </div>
        </div>
      );

    case 'COMP1_GENRE_IMPACT':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            5 Genre Utama Gim &amp; 5 Dampak Positif Bermain Gim
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">5 Genre Utama</p>
              <p className="mt-1 text-slate-600">Action · Strategy · Simulation · Adventure · RPG.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">5 Dampak Positif Gim</p>
              <p className="mt-1 text-amber-900/90">Asah otak · Sportivitas · Pengetahuan baru · Problem solving · Kreativitas.</p>
            </div>
          </div>
        </div>
      );

    case 'COMP1_HAKI_PROF_MALWARE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Hak Cipta Otomatis · Profesi Inti PLG · Waspada Malware
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Hak Cipta</p>
              <p className="mt-0.5 text-slate-600">Timbul otomatis setelah karya berwujud nyata &amp; dipublikasikan.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Profesi PLG</p>
              <p className="mt-0.5 text-slate-600">System Analyst, Game Artist, Data Analyst, Front End Dev, Manajerial.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Malware</p>
              <p className="mt-0.5 text-amber-900/90">Perangkat lunak yang dikenal bersifat merusak sistem.</p>
            </div>
          </div>
        </div>
      );

    case 'COMP1_BOSS_SYNTHESIS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta 10 Pilar Uji Kompetensi Bab 1 Perkembangan Dunia Kerja PLG
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Karier &amp; Teknologi (Pilar 1–6)</p>
              <p className="mt-1 text-slate-600">Passion, Vision, Personal Branding, IoT Cloud, Big Data 5V, Industri 4.0.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Gim, Hukum &amp; Keamanan (Pilar 7–10)</p>
              <p className="mt-1 text-amber-900/90">5 Genre &amp; 5 Dampak Positif Gim, Hak Cipta Otomatis, Profesi PLG, Malware.</p>
            </div>
          </div>
        </div>
      );

    case 'K3COMP_SASARAN_SANITASI':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Sasaran K3 · Budaya Sanitasi · 4 Prinsip Dasar Keadaan Darurat
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Sasaran K3</p>
              <p className="mt-0.5 text-slate-600">Operator selamat, alat aman dipakai, produksi lancar (bukan formalitas UU).</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Sanitasi</p>
              <p className="mt-0.5 text-slate-600">Hidup bersih disengaja cegah kontak kotoran &amp; limbah berbahaya.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Prinsip Darurat</p>
              <p className="mt-0.5 text-amber-900/90">Penolong aman, cepat-mudah-efisien, cek napas &amp; nadi, catat tindakan.</p>
            </div>
          </div>
        </div>
      );

    case 'K3COMP_SOP_5R':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Prosedur Kerja Aman (APD &amp; SOP) + 5R (Ringkas · Rapi · Resik · Rawat · Rajin)
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Kerja Aman &amp; SOP</p>
              <p className="mt-0.5 text-slate-600">APD lengkap, posisi ergonomis, patuh SOP, &amp; 5R setelah selesai kerja.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Ringkas (Jumlah Fisik)</p>
              <p className="mt-0.5 text-amber-900/90">Pastikan tidak ada barang berlebih atau tak diperlukan di area kerja.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Rapi (Mudah Ditemukan)</p>
              <p className="mt-0.5 text-slate-600">Tata letak &amp; label teratur agar alat cepat ditemukan saat perlu.</p>
            </div>
          </div>
        </div>
      );

    case 'K3COMP_FISIK_ERGO':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Klasifikasi Bahaya Kerja: Bahaya Fisik vs Bahaya Ergonomis
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Bahaya Fisik</p>
              <p className="mt-1 text-slate-600">Bising, vibrasi (getaran), suhu lingkungan ekstrem, &amp; paparan radiasi.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Bahaya Ergonomis</p>
              <p className="mt-1 text-amber-900/90">Gerakan berulang &amp; posisi menetap pemicu pegal linu, nyeri sendi, sakit pinggang.</p>
            </div>
          </div>
        </div>
      );

    case 'K3COMP_HEINRICH_CAT1':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Kerugian Tersembunyi Heinrich (1959)/ILO &amp; Darurat Kategori I
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Kerugian Tersembunyi Heinrich/ILO</p>
              <p className="mt-1 text-slate-600">Waktu hilang (korban/penolong/pimpinan), alat rusak, bahan tercemar, gagal pesanan &amp; denda (bukan kesedihan/cacat).</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Keadaan Darurat Kategori I</p>
              <p className="mt-1 text-amber-900/90">Ancam nyawa &amp; aset, skala kecil, ditimbulkan satu sumber, kerusakan korban &amp; benda terbatas.</p>
            </div>
          </div>
        </div>
      );

    case 'K3COMP_BOSS_EXAM':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta 10 Pilar Uji Kompetensi Bab 2 K3LH
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Keselamatan &amp; Budaya Kerja (1–6)</p>
              <p className="mt-1 text-slate-600">Sasaran K3, Sanitasi, Prinsip Darurat, APD/SOP, 5R Ringkas &amp; Rapi.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Risiko, Kerugian &amp; Krisis (7–10)</p>
              <p className="mt-1 text-amber-900/90">Bahaya Fisik, Bahaya Ergonomis, Kerugian Tersembunyi Heinrich/ILO, Darurat Kategori I.</p>
            </div>
          </div>
        </div>
      );

    case 'B3COMP_5W1H_TOP':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Kanvas 5W1H Sistem Penjualan Minimarket · Pilar What, Why &amp; How
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">WHAT (Fitur Produk)</p>
              <p className="mt-0.5 text-slate-600">POS kasir/transaksi, pencatatan stok barang, &amp; laporan penjualan.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">WHY (Akar Masalah)</p>
              <p className="mt-0.5 text-amber-900/90">Catat manual lambat/keliru, stok tak terpantau real-time, rekap sulit.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">HOW (Alur Kerja)</p>
              <p className="mt-0.5 text-slate-600">Input barcode/qty → proses hitung &amp; kurangi stok → output struk &amp; rekap.</p>
            </div>
          </div>
        </div>
      );

    case 'B3COMP_WHO_WHERE_WHEN':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pemetaan Pemangku Kepentingan (Who) · Lokasi (Where) · Jadwal Rilis (When)
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">WHO (Stakeholder)</p>
              <p className="mt-0.5 text-slate-600">Langsung: kasir, admin gudang, pemilik · Tidak langsung: pelanggan, developer.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">WHERE (Lingkungan)</p>
              <p className="mt-0.5 text-slate-600">Meja kasir minimarket, komputer POS, scanner, &amp; jaringan lokal toko.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">WHEN (Tahap Rilis)</p>
              <p className="mt-0.5 text-amber-900/90">Jadwal realistis: analisis → bangun &amp; uji → pelatihan kasir → serah terima.</p>
            </div>
          </div>
        </div>
      );

    case 'B3COMP_GDLC_ULARTANGGA':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Alur Proses Berurutan &amp; Iteratif · Studi Kasus GDLC Gim Ular Tangga
          </p>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {[
              '1. Initiation',
              '2. Pre-production',
              '3. Production',
              '4. Testing',
              '5. Beta',
              '6. Release',
            ].map((step, i, arr) => (
              <span key={step} className="inline-flex items-center gap-1.5">
                <span
                  className={`rounded border px-2 py-1 font-semibold ${
                    i === 2 || i === 3
                      ? 'border-amber-300 bg-amber-50 text-amber-950'
                      : 'border-blue-200 bg-white text-blue-900'
                  }`}
                >
                  {step}
                </span>
                {i < arr.length - 1 && <ArrowRight className="h-3 w-3 text-blue-600" />}
              </span>
            ))}
          </div>
          <p className="mt-2.5 text-xs text-slate-600">
            Urutan &amp; iterasi pada Gim Ular Tangga memetakan aturan dadu/ular-tangga, membangun purwa rupa, dan mendeteksi bug logika giliran sebelum rilis.
          </p>
        </div>
      );

    case 'B3COMP_QA_PM':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pengujian Whitebox vs Blackbox &amp; Manajemen Proyek Terencana
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Whitebox vs Blackbox Testing</p>
              <p className="mt-1 text-slate-600">
                Whitebox bedah struktur logika, kondisi, &amp; jalur kode internal; Blackbox uji kebutuhan fungsional input-output, antarmuka, &amp; basis data.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Manajemen Proyek Terencana</p>
              <p className="mt-1 text-amber-900/90">
                Menyeimbangkan Scope, Time, Cost, risiko, kualitas, stakeholder, serta pemantauan &amp; pengendalian terukur—bukan dikerjakan asal-asalan.
              </p>
            </div>
          </div>
        </div>
      );

    case 'B3COMP_BOSS_EXAM':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta Terpadu Uji Kompetensi Bab 3 Proses Bisnis PLG
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Aktivitas 3–7: 5W1H &amp; GDLC</p>
              <p className="mt-1 text-slate-600">Kanvas 5W1H sistem penjualan minimarket &amp; siklus berurutan-iteratif GDLC Ular Tangga.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Uji Kompetensi: Mutu &amp; Proyek</p>
              <p className="mt-1 text-amber-900/90">Budaya mutu (Whitebox &amp; Blackbox) dan manajemen proyek PLG terencana.</p>
            </div>
          </div>
        </div>
      );

    case 'B4COMP_DBMS_CASE_OS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Pilar Basis Data (DBMS/DDL) · Piranti CASE · Fungsi &amp; Ragam Sistem Operasi
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">DBMS &amp; SQL DDL</p>
              <p className="mt-0.5 text-slate-600">Akses cepat, data besar, cegah duplikasi/inkonsistensi, aman · Modifikasi struktur tabel = DDL.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Keuntungan CASE</p>
              <p className="mt-0.5 text-amber-900/90">Produktivitas, hemat biaya, kualitas, prosedur kontrol, dokumentasi sederhana.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Sistem Operasi</p>
              <p className="mt-0.5 text-slate-600">Jembatan user–program/hardware &amp; kelola sumber daya · Stand alone: Linux, Windows, Chrome OS.</p>
            </div>
          </div>
        </div>
      );

    case 'B4COMP_ASSET_MGMT':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Manajemen Aset Gim: 3 Alasan Utama &amp; Pemilahan Platform vs Alat Manual
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">3 Alasan &amp; Platform Manajemen Aset</p>
              <p className="mt-1 text-slate-600">
                Kecepatan · Kenyamanan · Pengorganisasian. Contoh: Unity Asset Store, UE4 Marketplace, RPG Maker MV File System, ioMoVo, echo3D, GameMaker Studio.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Alat Pembuat Aset Manual</p>
              <p className="mt-1 text-amber-900/90">
                Adobe Photoshop (2D/tekstur), Maya &amp; 3DS Max Design (3D/animasi), Audacity (suara).
              </p>
            </div>
          </div>
        </div>
      );

    case 'B4COMP_UI_RGB_LEGIBILITY':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Jenis UI vs Prinsip · Warna Layar Additive · Faktor Penentu Legibility
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Jenis UI</p>
              <p className="mt-0.5 text-slate-600">Touch, Natural Language, Menu-Driven, CLI, GUI, Form, VUI (Direct Manipulation = prinsip).</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Warna Layar</p>
              <p className="mt-0.5 text-amber-900/90">Sistem warna Additive (RGB) untuk monitor, web, dan gim (bukan Subtractive CMYK).</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Kejelasan (Legibility)</p>
              <p className="mt-0.5 text-slate-600">Dipengaruhi kerumitan desain huruf, penggunaan warna, &amp; frekuensi huruf sehari-hari.</p>
            </div>
          </div>
        </div>
      );

    case 'B4COMP_ALGO_LOGIC':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            3 Notasi · 3 Struktur Dasar · Proses Ojol · Pemilihan Pilah Sampah · Ekspresi
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Notasi &amp; Struktur Algoritma</p>
              <p className="mt-1 text-slate-600">
                Notasi: Flowchart, Deskriptif, Pseudocode · Struktur: Runtutan (Sequence), Pemilihan (Selection), Pengulangan (Looping).
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Analisis Langkah &amp; Aritmatika</p>
              <p className="mt-1 text-amber-900/90">
                Ojol ke tujuan = Proses · Pilah sampah (organik/guna ulang/daur ulang/TPA) = Pemilihan · C = A + B * 2 / 4 (A=6, B=8 → C=10).
              </p>
            </div>
          </div>
        </div>
      );

    case 'B4COMP_BOSS_15':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta 15 Butir Sidang Uji Kompetensi Bab 4 Piranti &amp; Logika PLG
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Piranti, Basis Data, OS &amp; Aset (1–7)</p>
              <p className="mt-1 text-slate-600">DBMS, DDL, Keuntungan CASE, Fungsi &amp; Ragam OS, 3 Alasan &amp; Software Manajemen Aset.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">UI, Warna, Tipografi &amp; Algoritma (8–15)</p>
              <p className="mt-1 text-amber-900/90">Jenis UI, Additive, Legibility, 3 Notasi &amp; 3 Struktur, Proses Ojol, Pemilihan Sampah, &amp; C = A + B * 2 / 4.</p>
            </div>
          </div>
        </div>
      );

    case 'B5COMP_TYPE_ARRAY':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Tipe Data C++, Variabel vs Konstanta, &amp; Array 1D vs Multidimensi
          </p>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-2.5">
              <p className="font-bold text-blue-800">Tipe Data &amp; Variabel</p>
              <p className="mt-0.5 text-slate-600">
                Tipe data: <code className="font-mono">int, float, char, double</code>. Variabel menampung nilai yang dapat berubah-ubah (bukan <code className="font-mono">const/main/void</code>).
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
              <p className="font-bold text-amber-900">Array 1 Dimensi</p>
              <p className="mt-0.5 font-mono text-amber-950">
                int umursiswa[] = &#123;18,19,20,21,22&#125;;
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Array Multidimensi</p>
              <p className="mt-0.5 font-mono text-slate-700">
                int matriks[2][4]; · int tabel[3][5]; · char nama[100][100];
              </p>
            </div>
          </div>
        </div>
      );

    case 'B5COMP_BRANCH_NESTED':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Percabangan <code className="font-mono">if - else if - else</code> &amp; Pelacakan <code className="font-mono">Nested IF</code>
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Klasifikasi Wujud Zat (Suhu)</p>
              <p className="mt-1 font-mono text-slate-700">
                suhu &gt; 100 → &quot;gas&quot; · suhu &gt; 0 → &quot;cair&quot; · else → &quot;padat&quot;
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Nilai Terbesar &amp; Perubahan N</p>
              <p className="mt-1 text-amber-900/90">
                Nested IF pada x=7, y=3, z=5 → terbesar 7 · Input N=75 pada <code className="font-mono">if (N &gt; 50)</code> (N+=10; lalu N-=25) → output <code className="font-mono">60</code>.
              </p>
            </div>
          </div>
        </div>
      );

    case 'B5COMP_LOOP_TRACE':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Perulangan FOR, DO WHILE (1..512), &amp; Trace WHILE (T, N, X → 120)
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">FOR vs DO WHILE</p>
              <p className="mt-1 text-slate-600">
                FOR memakai counter saat jumlah ulang diketahui. DO WHILE cek kondisi di akhir: <code className="font-mono">while (a &lt;= 512);</code> untuk deret 1..512.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Trace WHILE (T &lt;= 100)</p>
              <p className="mt-1 font-mono text-amber-950">
                N=10, X=10 → (1) T=10,N=20,X=15 → (2) T=30,N=35,X=20 → (3) T=65,N=55,X=25 → (4) T=120 (Stop)
              </p>
            </div>
          </div>
        </div>
      );

    case 'B5COMP_STACK_OPS':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Operasi Dasar Stack LIFO: Push &amp; Pop
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Push (Tambah ke Puncak)</p>
              <p className="mt-1 text-slate-600">
                Menambahkan elemen baru ke posisi teratas (Top) Stack selama tumpukan belum penuh.
              </p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Pop (Hapus/Ambil Puncak)</p>
              <p className="mt-1 text-amber-900/90">
                Menghapus atau mengambil elemen yang berada di posisi paling atas (Top) dari Stack.
              </p>
            </div>
          </div>
        </div>
      );

    case 'B5COMP_BOSS_10':
      return (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-semibold text-blue-700">
            Peta 10 Butir Sidang Uji Kompetensi Bab 5 Pemrograman Terstruktur C++
          </p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-blue-200 bg-white p-3">
              <p className="font-bold text-blue-800">Tipe Data, Array &amp; Percabangan (1–5)</p>
              <p className="mt-1 text-slate-600">Tipe data C++, Variabel, Sintaks Array 1D vs 2D, Suhu Zat, &amp; Nested IF (x,y,z / N=75→60).</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-amber-900">Perulangan &amp; Stack (6–10)</p>
              <p className="mt-1 text-amber-900/90">FOR counter, DO WHILE (a&lt;=512);, Trace WHILE T=120, serta Stack Push &amp; Pop.</p>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
