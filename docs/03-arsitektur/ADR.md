# Architecture Decision Records (ADR)

Format singkat: **Konteks → Keputusan → Alternatif → Konsekuensi**. Status: *Diusulkan* (menunggu persetujuan pemilik), *Diterima*, *Diganti*. ADR baru ditambahkan di bawah dan tidak pernah dihapus. Bila keputusan berubah, tulis ADR baru yang menggantikannya.

---

## ADR-001: Langsung Next.js App Router + TypeScript strict

- **Status:** Diusulkan · 2026-12-14
- **Konteks:** Rinegetan memulai dengan React/CRACO statis lalu me-refactor ke Next.js, sehingga satu fase habis untuk migrasi.
- **Keputusan:** Mulai dari Next.js 16 App Router dengan Cache Components, TypeScript `strict`, dan tanpa berkas `.js`/`.jsx` di `src/`.
- **Alternatif:** Astro (sangat ringan untuk konten statis, tetapi portal pengurus dan interaktivitas React lebih kompleks); SvelteKit (komunitas lokal lebih kecil dan tidak bisa belajar dari kode Rinegetan).
- **Konsekuensi:** Kurva belajar App Router dan cache untuk relawan. Diatasi dengan pola di `features/*` dan dokumentasi.

## ADR-002: Supabase sebagai backend

- **Status:** Diusulkan
- **Konteks:** Butuh database relasional, auth staf, storage foto, dan otorisasi kuat dengan biaya nol pada pilot.
- **Keputusan:** Supabase (Postgres + Auth + Storage + RLS + pg_cron), region Singapore.
- **Alternatif:** Firebase (NoSQL, aturan keamanan kurang ekspresif untuk relasi), Sanity/Contentful (headless CMS bagus untuk konten tetapi tidak untuk data pastoral privat; paket gratis berbatas), PocketBase (perlu server sendiri).
- **Konsekuensi:** Project Free dijeda setelah tidak aktif sehingga butuh health ping. Kuota storage 1 GB. Batas 2 project gratis (produksi + staging).

## ADR-003: RBAC berbasis hak modul sejak hari pertama

- **Status:** Diusulkan
- **Konteks:** Rinegetan memulai dengan peran tetap Admin/Editor lalu me-retrofit RBAC. Hasilnya ±109 pemakaian helper peran di migration dan ±25 di frontend harus diubah.
- **Keputusan:** Tabel `peran`, `hak`, `peran_hak`, `staf_peran`. Semua policy RLS dan pemeriksaan server memakai `private.has_permission('modul.aksi')`. Tidak boleh ada pemeriksaan nama peran di kode.
- **Alternatif:** Enum peran tetap (cepat, tetapi kaku); hak per individu (terlalu rumit untuk gereja).
- **Konsekuensi:** Sedikit lebih banyak kerja di R0. Peran baru (mis. "Koordinator Pemuda") bisa dibuat tanpa kode.

## ADR-004: Portal Pengurus kustom dengan kerangka CRUD generik

- **Status:** Diusulkan
- **Konteks:** Portal buatan tangan per entitas mahal dirawat. CMS siap pakai menambah lapisan auth/akses kedua di luar RLS.
- **Keputusan:** Portal kustom di `/pengurus` dengan *resource registry* (lihat [Arsitektur §6](ARSITEKTUR.md#6-kerangka-crud-generik-portal-pengurus)). Layar khusus hanya untuk alur yang memang unik (wizard warta, matriks hak).
- **Alternatif:** **Payload CMS 3** (berjalan di dalam Next.js dan bisa memakai Postgres Supabase; admin UI, draft, dan versi tersedia gratis). Ditolak untuk saat ini karena Payload membawa sistem auth dan akses sendiri yang tumpang tindih dengan RLS Supabase dan data pastoral. Bisa ditinjau ulang bila beban portal terlalu besar.
- **Konsekuensi:** Investasi awal pada kerangka. Setelah itu, satu jenis konten baru ≈ satu berkas `resource.ts` + migration.

## ADR-005: Tailwind CSS v4 + Radix primitives (pola shadcn/ui)

- **Status:** Diusulkan
- **Keputusan:** Token di `@theme` CSS. Komponen Radix disalin ke `components/ui` dan diberi gaya token Kosio (bukan tema bawaan shadcn yang dikenali sebagai tampilan generik).
- **Konsekuensi:** Komponen sepenuhnya milik repo. Wajib mengganti gaya default (radius, warna, bayangan) agar tidak terlihat "template".

## ADR-006: Strategi animasi berlapis

- **Status:** Diusulkan
- **Keputusan:** CSS dulu (mencakup semua gerak Adventech) → Motion hanya bila CSS tidak cukup → GSAP + ScrollTrigger hanya untuk adegan "Seminggu di Kosio" di desktop, dimuat lazy. Tanpa Lenis dan SplitText (diperbarui oleh ADR-013). Konten tidak pernah disembunyikan menunggu animasi.
- **Alternatif:** Hanya Motion (lebih sedikit dependensi, tetapi pin/scrub kurang andal); hanya GSAP (state UI React jadi imperatif).
- **Konsekuensi:** Dua pustaka animasi. Dikendalikan dengan aturan di [MOTION.md](../02-desain/MOTION.md) dan anggaran JS.

## ADR-007: Gambar dipra-proses saat upload

- **Status:** Diusulkan
- **Keputusan:** sharp membuat turunan AVIF/WebP/JPEG pada 4 lebar saat upload. File asli tidak disimpan. `next/image` memakai custom loader, bukan optimasi on-demand.
- **Konsekuensi:** Tidak bergantung pada kuota optimasi gambar hosting. Upload sedikit lebih lama (diproses di server).

## ADR-008: Hosting pilot di Vercel, jalur keluar ke Cloudflare

- **Status:** Diusulkan
- **Konteks:** Syarat Vercel Hobby ditujukan untuk penggunaan pribadi non-komersial. Situs organisasi gereja perlu ditinjau terhadap syarat yang berlaku saat rilis.
- **Keputusan:** Pilot di Vercel (integrasi Next.js terbaik). Sebelum produksi, tinjau syarat. Bila tidak sesuai, pilih Vercel Pro (berbayar) atau **Cloudflare Workers** via `@opennextjs/cloudflare` (tier gratis mengizinkan penggunaan organisasi).
- **Konsekuensi:** Hindari fitur yang mengunci ke satu penyedia (mis. Vercel KV/Blob). Cron memakai pg_cron, bukan Vercel Cron.

## ADR-009: Strategi test berbasis perilaku

- **Status:** Diusulkan
- **Konteks:** 63 dari 102 test Rinegetan membaca teks kode sumber, dan 48 pasang `.mjs`/`.ts` ada hanya demi `node --test`.
- **Keputusan:** Vitest (unit/komponen, TS langsung), Playwright (E2E, visual, axe), pgTAP (RLS). Dilarang menguji keberadaan string di kode sumber.

## ADR-010: Tanpa akun publik

- **Status:** Diusulkan
- **Keputusan:** Pengunjung dan jemaat tidak login. Preferensi (Opsi Baca, progres belajar) disimpan di perangkat.
- **Konsekuensi:** Tidak ada fitur personal lintas perangkat. Privasi dan beban dukungan jauh lebih ringan.

## ADR-011: Perhitungan matahari sendiri (NOAA), tanpa API eksternal

- **Status:** Diusulkan
- **Keputusan:** Modul `lib/waktu/matahari.ts` berbasis algoritma NOAA. Koordinat gereja disimpan di pengaturan.
- **Alternatif:** API sunrise-sunset (ketergantungan jaringan), paket `suncalc` (lisensi versi terbaru tidak tercantum di registry; versi lama BSD). Implementasi sendiri kecil dan bisa diuji.
- **Konsekuensi:** Wajib diuji terhadap tabel referensi dengan toleransi ±1 menit. Tampilkan catatan "perkiraan" pada tabel.

## ADR-012: Satu aplikasi di root, bukan monorepo

- **Status:** Diusulkan
- **Keputusan:** `src/`, `supabase/`, `tests/`, dan `docs/` di root. Tanpa `frontend/` dan `backend/` terpisah.
- **Konsekuensi:** Setup dan CI paling sederhana. Bila kelak ada aplikasi kedua, evaluasi ulang.

## ADR-013: Desain wajib berdasar Adventech

- **Status:** **Diterima** · 2026-12-14 (keputusan pemilik produk)
- **Konteks:** Jemaat memakai aplikasi Sabbath School buatan Adventech setiap minggu. Pemilik produk menetapkan bahwa desain situs Kosio wajib berdasar Adventech. Arah awal "Langit Kosio" memakai palet dan huruf sendiri (Noto, teal, koral).
- **Keputusan:** Token warna, huruf, skala huruf, radius, bayangan, pola komponen (sampul, label grup, daftar bernomor, hero bacaan, opsi pembaca, tombol pil, shimmer), dan gerak diambil dari sumber Adventech ([analisis](../00-analisis/ANALISIS-DESAIN-ADVENTECH.md)). Hero "Langit Kosio" dipertahankan sebagai satu-satunya lapisan khas, dengan warna dari token Adventech. Turunan hanya dibuat demi aksesibilitas dan ditandai *turunan*.
- **Lisensi:** `sabbath-school-android`, `design`, dan `sabbath-school-lessons` berlisensi MIT. `sabbath-school-web` dan `adventech.io` **tidak punya berkas LICENSE**, jadi dari keduanya hanya diambil nilai desain dan pola tata letak, tanpa menyalin kode. Sampul pelajaran dirujuk dari API, tidak disalin ke repo Kosio.
- **Alternatif:** Tetap memakai palet sendiri (ditolak pemilik produk); memakai ALPS/identitas Advent global secara penuh (lebih berat dan tidak seakrab aplikasi yang dipakai jemaat setiap minggu).
- **Konsekuensi:** Font menjadi Lato + PT Serif (bukan Noto). Opsi Baca mengikuti Adventech (Terang/Sepia/Gelap/Otomatis). Gerak lebih tenang, sehingga Lenis dan SplitText dihapus dari stack. Kartu Sekolah Sabat naik ke R1. Setiap perubahan desain diperiksa terhadap checklist "Konsistensi Adventech" di [Arah Visual §11](../02-desain/ARAH-VISUAL.md#11-checklist-review-desain-wajib-sebelum-merge).
