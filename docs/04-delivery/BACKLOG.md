# Backlog Awal (Epik dan Issue)

Format ID: `KOS-<rilis><nomor>`. Setiap issue adalah satu PR kecil (idealnya ≤ 400 baris perubahan di luar migration/test). Kriteria penerimaan ditulis agar bisa diuji. Saat issue dibuat di GitHub, salin judul + kriteria ke template issue.

## R0: Fondasi

| ID | Judul | Kriteria penerimaan inti |
| --- | --- | --- |
| KOS-001 | Inisialisasi Next.js 16 + TS strict + Tailwind v4 | `npm run build` sukses. `strict: true`. Tidak ada `.js` di `src/` |
| KOS-002 | Tooling kualitas | ESLint (next + jsx-a11y + import), Prettier, Vitest, Playwright, skrip `check` |
| KOS-003 | CI GitHub Actions | Job: typecheck, lint, unit, build, pgTAP (Supabase CLI), E2E smoke. Wajib hijau sebelum merge |
| KOS-004 | Token design system Adventech + font Lato & PT Serif self-host | Token dan nama skala huruf sesuai DESIGN-SYSTEM (sumber Adventech tercatat). Uji kontras otomatis untuk semua pasangan token. Fallback metrik. CLS font = 0 di test visual |
| KOS-005 | Komponen dasar UI (Radix) + pola Adventech | Button (pil), Link, LabelGrup, Sampul (folio/square/tile/banner), DaftarBernomor, KartuInfo, Kredit, Shimmer, Input, Select, Checkbox, Menu, Dialog, Sheet, Toast dengan semua state. Story/test aksesibilitas |
| KOS-006 | Identitas: AdventistSymbol, Header ala Adventech, grid 7 hari | Simbol tidak dimodifikasi. Kolom 7 menolak anak berupa teks (dev warning) |
| KOS-007 | Tata letak publik: Header, NavBawah, Footer, Band | Header transparan → solid. Nav bawah di < 768px. Skip link |
| KOS-008 | Supabase: konfigurasi lokal + staging, schema dasar | `supabase start` + `seed.sql`. Tipe ter-generate |
| KOS-009 | RBAC: peran, hak, peran_hak, staf, has_permission | pgTAP: matriks peran bawaan. Superadmin terakhir tidak bisa dihapus |
| KOS-010 | Audit trigger generik | Mutasi tercatat dengan field_berubah. Tidak bisa ditulis langsung |
| KOS-011 | Auth staf: undangan, OTP, 2FA, guard | Rute `/pengurus` menolak tanpa sesi. Aksi sensitif butuh aal2 |
| KOS-012 | Kerangka CRUD generik + resource Pengumuman | Daftar/cari/filter/form/status/pratinjau bekerja dari `resource.ts` |
| KOS-013 | Modul waktu: matahari NOAA, status Sabat, keadaan langit | Unit test ±1 menit terhadap ≥ 12 tanggal referensi. Batas Jumat/Sabtu |
| KOS-014 | Header keamanan + CSP report-only | Header ada di semua rute. Laporan CSP tercatat |

## R1: Pintu Depan

| ID | Judul | Kriteria penerimaan inti |
| --- | --- | --- |
| KOS-101 | Pengaturan gereja (resource + cache) | Ubah alamat/koordinat → beranda berubah setelah simpan |
| KOS-102 | Komponen Langit + skrip pra-paint | Warna langit benar sebelum paint (tanpa kedipan). Empat keadaan teruji. Tanpa JS tampil langit siang + teks statis |
| KOS-103 | Hitung mundur Sabat | Kasus FR-HOM-02 lulus. Menghormati reduced-motion |
| KOS-104 | Blok Uji 3 detik | Di 360×740 jam, alamat, dan tombol Arah terlihat tanpa scroll (test Playwright) |
| KOS-105 | Jadwal rutin + pengecualian (DB + resource + halaman /ibadah) | Pengecualian "batal" menyembunyikan jadwal pada tanggal itu saja |
| KOS-106 | Seminggu di Kosio (adegan GSAP + fallback snap) | Desktop pinned + tombol lewati. HP scroll-snap. Reduced-motion statis |
| KOS-107 | Kegiatan (DB, resource, daftar, detail, filter) | Draft tidak tampil. Filter kategori via URL |
| KOS-108 | Kalender .ics (per kegiatan + feed) | Valid menurut validator iCalendar. TZID Asia/Makassar. Terbaca Google/Apple Calendar |
| KOS-109 | Tabel matahari terbenam + cetak + gambar | Gaya cetak A4. Gambar 1080×1350 via next/og |
| KOS-110 | Halaman statis berbasis blok (Kunjungi, Tentang, Kepercayaan, Persembahan, Privasi) + FAQ | Blok tervalidasi Zod. Editor blok sederhana di portal |
| KOS-111 | Orang/Pelayan + consent tampil | Orang tanpa consent tidak muncul di publik |
| KOS-112 | Persembahan: hak khusus + notifikasi perubahan | Perubahan memicu email ke Superadmin dan Gembala, plus audit |
| KOS-113 | Opsi Baca ala Adventech + Save-Data | Tema Terang/Sepia/Gelap/Otomatis, huruf PT Serif/Lato, ukuran 5 langkah, kontras, kurangi gerak. Diterapkan sebelum paint. 150% tanpa geser horizontal di 360px. Kontras AA di semua tema |
| KOS-114 | Media library dasar + pipeline sharp | Alt wajib. EXIF terhapus (test). Varian AVIF/WebP/JPEG |
| KOS-115 | SEO: metadata, OG, sitemap, robots, JSON-LD | Rich Results Test valid untuk Church dan Event |
| KOS-116 | Halaman 404/500 yang ramah + error boundary | Menampilkan jadwal dari cache pengaturan |
| KOS-117 | Audit performa & aksesibilitas pra-peluncuran | Lighthouse ≥ 90, axe 0 kritis, uji manual pembaca layar (TalkBack) |
| KOS-118 | Kartu Sekolah Sabat di beranda (metadata Adventech) | Sampul + judul + warna triwulan `in` yang berjalan, pelajaran minggu ini/berikutnya (WITA), tautan ke aplikasi resmi, atribusi. Bila API gagal: kartu disembunyikan, beranda tetap utuh. Cache 1 jam |

## R2: Sabat Mingguan

| ID | Judul | Kriteria penerimaan inti |
| --- | --- | --- |
| KOS-201 | Schema warta, warta_acara, jenis_tugas, petugas_jadwal | pgTAP. Unique tanggal_sabat |
| KOS-202 | Halaman warta web + arsip | URL `/warta/YYYY-MM-DD`. Tautan sebelumnya/berikutnya |
| KOS-203 | PDF warta A5 | Font Lato/PT Serif tertanam. Muat di 2 halaman A5 untuk warta standar |
| KOS-204 | Gambar warta untuk WhatsApp | 1080×1350, teks ≥ 28px, kontras AA |
| KOS-205 | Jadwal petugas + impor CSV/teks | Pratinjau impor. Galat per baris jelas |
| KOS-206 | Wizard "Siapkan Sabat ini" | Salin minggu lalu, 6 langkah, simpan draft per langkah, jadwal terbit |
| KOS-207 | Terbit terjadwal (pg_cron + revalidasi bertanda tangan) | Konten terjadwal terbit ≤ 5 menit setelah waktunya. Endpoint menolak tanda tangan salah |
| KOS-208 | Khotbah, seri, facade YouTube, status live | Iframe tidak dimuat sebelum klik. `youtube-nocookie` |
| KOS-209 | Mode Sabat di beranda | Jumat senja hingga Sabtu senja: tata ibadah + live |
| KOS-210 | Galeri: album, consent, izin wali, sembunyikan | Foto tanpa consent/izin wali tidak pernah tampil (E2E + pgTAP) |
| KOS-211 | Lightbox aksesibel | Esc, panah, fokus terkunci, alt diumumkan |
| KOS-212 | Kelompok Kecil | Daftar per wilayah, kontak publik hanya dengan consent |
| KOS-213 | View Transitions kartu → detail | Fallback tanpa transisi di browser tanpa dukungan |

## R3: Pelayanan Digital

| ID | Judul | Kriteria penerimaan inti |
| --- | --- | --- |
| KOS-301 | Schema pastoral + RPC + audit baca | Hanya hak `pastoral.*`. Audit `pastoral.dilihat` berisi jumlah |
| KOS-302 | Helper form publik (honeypot, HMAC rate limit, Turnstile) | Test unit setiap cabang. Fail-closed tanpa secret |
| KOS-303 | Form permohonan doa | Consent berversi. Respons generik |
| KOS-304 | Form rencana kunjungan | Tanggal tidak lampau (WITA). Jumlah 1–20 |
| KOS-305 | Portal pastoral (daftar, status) | Isi tidak pernah ada di log atau Sentry (test) |
| KOS-306 | Retensi otomatis + tombol manual | Cut-off 24 bln − 120 hari. Audit jumlah |
| KOS-307 | Email notifikasi tanpa isi (Resend) | Isi email tidak memuat nama/isi |
| KOS-308 | Sekolah Sabat (Adventech): katalog + reader | Pola `Quarterlies`/`Lessons`/`Read` Adventech (sampul, daftar bernomor, hero bacaan, Opsi Baca). Validasi, sanitasi, atribusi, cache per tanggal WITA |
| KOS-309 | Pencarian (tsvector + RPC + halaman /cari) | Hanya konten terbit. Hasil < 300 ms p95 di staging |

## R4: Selalu Dekat

| ID | Judul | Kriteria penerimaan inti |
| --- | --- | --- |
| KOS-401 | Manifest + ikon + SW (daftar tolak) | Installable. `/pengurus` tidak pernah di-cache |
| KOS-402 | Offline warta terakhir + cap waktu | Penanda "disimpan pada …". ≥ 24 jam ditandai lama |
| KOS-403 | Web Push: langganan, kategori, berhenti | Persetujuan eksplisit. Batas frekuensi |
| KOS-404 | Pengingat Sabat terjadwal | Jumat 2 jam sebelum terbenam (dihitung dari koordinat) |
| KOS-405 | Dashboard statistik ringan | Tanpa PII. Grafik kunjungan 30 hari |
