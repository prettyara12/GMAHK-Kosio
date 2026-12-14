# Analisis Project Referensi: Rinegetan Connect

> Sumber: repositori publik `adrielwalintukan/Rinegetan-Connect`, dibaca pada 14 Desember 2026 di commit `1de613a` (PR #189).
> Tujuannya bukan menyalin project itu. Kita ingin tahu apa yang berhasil dan apa yang mahal untuk diubah belakangan, lalu memakai pelajarannya untuk GMAHK Kosio.

## 1. Gambaran singkat

Rinegetan Connect adalah platform digital GMAHK Jemaat Rinegetan (Tondano, Minahasa). Project ini dimulai sebagai website statis React/CRACO (Phase 1). Kemudian di-refactor menjadi aplikasi Next.js + Supabase lengkap dengan CMS, pelayanan digital, Sekolah Sabat, PWA, Web Push, dan RBAC.

| Aspek | Angka per Desember 2026 |
| --- | --- |
| Pull request | ±189 |
| Migration SQL Supabase | 38 |
| Suite pgTAP (RLS/DB) | 33 |
| Berkas test Node | 102 |
| Spesifikasi + rencana fitur (`docs/superpowers`) | ±55 |
| Catatan delivery (`docs/04-delivery/records`) | ±33 |

## 2. Tech stack

| Lapisan | Pilihan di Rinegetan | Catatan |
| --- | --- | --- |
| Framework | Next.js 16.4 (App Router), React 19.2, TypeScript | Hasil migrasi dari React 19/CRACO |
| Styling | Tailwind CSS 3.4 + `tailwindcss-animate` | Token warna di `tailwind.config.ts` |
| Animasi | `framer-motion` 11, `lenis` (smooth scroll) | Reveal, KineticLines, parallax hero |
| Data, Auth, Storage | Supabase (Postgres + RLS, Auth undangan, Storage) | Project di region Singapore |
| Gambar | `sharp` | Turunan JPEG tanpa EXIF dibuat di server |
| Konten aman | `sanitize-html` | Untuk HTML Sekolah Sabat dari Adventech |
| Notifikasi | `web-push` + VAPID | Outbox push dikirim setelah konten terbit |
| Anti-spam | Cloudflare Turnstile + rate limit HMAC-IP | Untuk form doa, kunjungan, minat belajar |
| Test | `node --test`, Playwright, axe-core, pgTAP | CI di GitHub Actions |
| Hosting | Vercel Hobby + Supabase Free | Model "pilot tanpa biaya" |

## 3. Inventaris fitur

**Rute publik:** Beranda, Tentang Kami (+ Pelayan Jemaat per kelompok), Kegiatan (+ detail), Media/Galeri, Pelayanan (form doa dan kunjungan), Sekolah Sabat (katalog → triwulan → pelajaran → hari), Pelajari Alkitab (course → lesson + PDF), Kontak, Notifikasi (preferensi push), halaman offline, sitemap/robots/OG image.

**Portal Staff (`/staff`):** dashboard (statistik kunjungan halaman), pengumuman, kegiatan + flyer, Jadwal Pelayanan/ibadah (satu kali input tampil di beranda), jadwal mingguan + pengecualian, galeri (album, kategori, consent, unduh ZIP), foto seksi halaman (banner slot), Pelayan Jemaat (impor teks, foto, framing), course + impor + PDF lesson, data pastoral (doa, kunjungan, minat belajar) dengan retensi, pengiriman push, manajemen staf, RBAC berbasis matriks peran × hak, dan audit log.

**Integrasi:** Adventech Sabbath School API (bahasa `in`), YouTube/Instagram/Facebook (tautan saja), Turnstile.

## 4. Kekuatan yang patut ditiru

1. **Disiplin dokumentasi.** Ada PRD, design system, arsitektur, model data + matriks RLS, keamanan/privasi, runbook, roadmap, dan backlog. Setiap fitur punya *spec* dan *plan*. Keputusan pemilik tercatat beserta tanggalnya.
2. **Keamanan berbasis database.** Semua tabel memakai RLS *deny-by-default* dengan grants minimum. Fungsi `SECURITY DEFINER` diberi `search_path` kosong. Peran dibaca dari tabel, bukan `user_metadata`. Setiap migration disertai test pgTAP.
3. **Privasi pastoral yang serius.** Ada consent berversi dan honeypot. Turnstile diverifikasi di server dengan pola *fail-closed*. IP di-hash dengan HMAC. Retensi 24 bulan dikurangi jendela backup. Akses data doa diaudit, dan isi doa tidak pernah masuk log.
4. **Consent foto.** Foto hanya tampil bila sudah berstatus Published dan consent-nya approved. Foto anak perlu izin wali. Turunan JPEG dibuat tanpa EXIF/geolokasi, dan unduhan dibatasi.
5. **PWA yang jujur.** Service worker hanya didaftarkan di layout publik. Ada daftar tolak untuk `/staff`, `/api`, dan `/auth`. Nama cache diambil dari build id. Pengguna diberi tahu bila sedang membaca salinan lama.
6. **Integrasi Sekolah Sabat yang hati-hati.** Adapter berjalan di server dan validasinya ketat. HTML disanitasi. Gate offline tetap ditutup sampai ada izin tertulis dari pemegang hak.
7. **Lokal dan relevan.** Seluruh UI berbahasa Indonesia, zona waktu WITA, rancangan mobile-first, dan publik tidak perlu akun.
8. **Biaya nol sebagai batasan desain.** Ada kuota storage 1 GB dengan ambang peringatan. Video cukup lewat YouTube. Backup dilakukan manual dan dienkripsi.

## 5. Kelemahan dan utang teknis yang perlu dihindari

| # | Temuan | Dampak | Pelajaran untuk Kosio |
| --- | --- | --- | --- |
| 1 | Dimulai dengan React/CRACO dan template FastAPI/MongoDB, lalu di-refactor ke Next.js + Supabase | Satu fase penuh habis untuk migrasi, dan folder `archive/` serta `backend/` masih harus dirawat | Langsung mulai dengan Next.js + Supabase. Tidak ada fase "website statis dulu" |
| 2 | **RBAC ditambahkan belakangan.** Helper `is_admin()` dan `is_editor_or_admin()` dipakai di ±109 tempat di migration, ditambah ±25 pengecekan `role === "admin"` di frontend | Refactor RBAC butuh 2 PR besar dan migrasi data peran | Sejak hari pertama, otorisasi memakai **hak modul** (`has_permission('kegiatan.kelola')`), bukan nama peran |
| 3 | 48 pasang berkas `.mjs` + `.ts` yang isinya kembar, agar logika bisa dites dengan `node --test` tanpa loader TS | Logika ditulis dua kali dan rawan berbeda | Pakai **Vitest** yang langsung menjalankan TypeScript. Satu sumber kebenaran |
| 4 | Campuran 29 berkas `.jsx` dan 94 `.tsx` | Tipe tidak konsisten, dan props `any` banyak di komponen halaman | TypeScript `strict` di seluruh kode, tanpa `.jsx` |
| 5 | 63 dari 102 test membaca **teks kode sumber** (`readFileSync`) untuk memastikan string tertentu ada | Test rapuh terhadap refactor dan tidak menguji perilaku | Test perilaku: unit (Vitest), komponen (Testing Library), E2E (Playwright), RLS (pgTAP) |
| 6 | Model domain berubah berkali-kali: Departemen dipensiunkan, input ibadah disatukan (P6-014), banner menjadi slot (P6-016), kegiatan diberi flyer dan Kelompok Kecil (P6-015) | Banyak migration korektif dan logika gabungan di beranda | Petakan domain gereja (Warta, Ibadah, Petugas, Kegiatan, KK) **sebelum** membuat schema. Lihat [Model Data](../03-arsitektur/DATA-MODEL-DAN-RLS.md) |
| 7 | Hero beranda memakai `initial={{opacity:0}}` dari framer-motion, sehingga screenshot dokumentasi menangkap layar kosong sebelum JS berjalan | LCP lambat, dan konten tidak tampil bila JS gagal | **Aturan:** konten di atas lipatan tidak boleh disembunyikan oleh JS. Animasi masuk hanya memakai `transform` dari CSS yang sudah terlihat |
| 8 | Portal staf ditulis manual per entitas: ±30 komponen *Manager/Dialog* | Setiap jenis konten baru berarti ratusan baris UI | Buat **satu kerangka CRUD generik** (tabel, filter, form berbasis skema Zod, status Draft/Terbit/Arsip) yang dipakai ulang |
| 9 | Beberapa pola visual kini dianggap klise "template AI": label eyebrow monospace huruf kapital renggang, penomoran seksi "01/02", satu kata berwarna serif italic di judul, kombinasi navy + amber | Situs terlihat seperti banyak situs lain | Bahasa visual sendiri. Lihat [Riset Desain](RISET-DESAIN-WEB-MODERN.md) §5 dan [Arah Visual](../02-desain/ARAH-VISUAL.md) |
| 10 | Proses berat: setiap PR punya spec, plan, record, dan catatan migrasi production | Cocok untuk tim disiplin, tetapi berat bagi relawan gereja | Pertahankan **ADR + spec singkat per epik**. Catatan delivery cukup di deskripsi PR dan CHANGELOG |
| 11 | Tailwind 3, framer-motion 11, dan `lucide-react` 0.x sudah tertinggal satu generasi | Upgrade besar menanti | Mulai dengan Tailwind 4, `motion` (penerus framer-motion), dan versi terkini |
| 12 | Belum ada: pencarian, arsip khotbah/livestream, Warta Jemaat mingguan, langganan kalender (.ics), jadwal matahari terbenam, info persembahan, mode baca untuk lansia | Kebutuhan inti pengunjung dan jemaat belum terlayani | Masuk ke PRD Kosio sebagai pembeda |

## 6. Keputusan: Adopsi, Adaptasi, Hindari

| Kategori | Elemen |
| --- | --- |
| **Adopsi** (pakai polanya) | Next.js App Router + Supabase + RLS. Tanpa akun publik. Bahasa Indonesia dan WITA. Lifecycle Draft → Terbit → Arsip. Audit log via trigger DB. Consent foto dan turunan JPEG tanpa EXIF. Turnstile + HMAC rate limit + honeypot. Retensi data pastoral. Daftar tolak di service worker. Adapter Adventech di server. Struktur dokumen `docs/` |
| **Adaptasi** (ubah pendekatannya) | RBAC: hak modul sejak awal, bukan retrofit. Portal staf: kerangka CRUD generik. Test: perilaku, bukan string kode. Animasi: progresif dan tidak menyembunyikan konten. Proses: ADR + spec epik, bukan record per PR |
| **Hindari** | Fase refactor. Duplikasi `.mjs`/`.ts`. Campuran JSX/TSX. Klise visual (eyebrow mono, 01/02, navy + amber, kata serif berwarna). Model domain yang belum dipetakan |
| **Tambahkan** (belum ada di referensi) | Beranda yang sadar waktu Sabat (hitung mundur ke matahari terbenam), Warta Jemaat digital, arsip khotbah + live, langganan kalender, pencarian, Mode Baca Nyaman untuk lansia, mode hemat data, informasi persembahan resmi |

## 7. Apakah kode Rinegetan bisa dipakai ulang?

Kodenya bisa dipakai sebagai referensi, tetapi **tidak disalin begitu saja**. Repositori Rinegetan tidak menyertakan berkas LICENSE. Secara hukum hak cipta tetap pada pemiliknya. **Mintalah izin tertulis kepada pemilik repositori** (lewat issue atau pesan langsung) sebelum menyalin migration, komponen, atau test. Yang aman dipakai tanpa izin adalah *ide* dan *pola arsitektur*, karena keduanya tidak dilindungi seperti teks kode. Bagian yang paling berharga untuk diminta: migration RLS/audit, helper form publik (Turnstile + HMAC), adapter Adventech, dan generator service worker.
