# Dokumentasi GMAHK Kosio

Fondasi perencanaan platform digital GMAHK Jemaat Kosio. Baca berurutan bila baru bergabung.

## Mulai dari sini

| # | Dokumen | Isi |
| --- | --- | --- |
| 0 | [Analisis Rinegetan Connect](00-analisis/ANALISIS-RINEGETAN-CONNECT.md) | Apa yang ditiru, diadaptasi, dan dihindari dari project referensi |
| 0 | [Riset Desain Web Modern](00-analisis/RISET-DESAIN-WEB-MODERN.md) | Tren 2026, pola situs gereja, aturan anti-"AI slop", teknologi animasi |
| 0 | [Analisis Bahasa Visual Adventech](00-analisis/ANALISIS-DESAIN-ADVENTECH.md) | Token warna, huruf, komponen, dan gerak Adventech dari kode sumbernya. Dasar wajib desain Kosio |
| 0 | [Brainstorming](00-analisis/BRAINSTORMING.md) | Peta kebutuhan, daftar ide, tiga arah desain, prioritas |
| 1 | [PRD](01-produk/PRD.md) | Tujuan, persona, peran, kebutuhan fungsional/nonfungsional per rilis |
| 1 | [Arsitektur Informasi](01-produk/ARSITEKTUR-INFORMASI.md) | Peta situs, navigasi, blok per halaman, perjalanan pengguna |
| 2 | [Arah Visual (berbasis Adventech)](02-desain/ARAH-VISUAL.md) | Apa yang diambil dari Adventech, palet, tipografi, komposisi, sketsa halaman |
| 2 | [Design System](02-desain/DESIGN-SYSTEM.md) | Token warna/tipografi/ruang, komponen, microcopy |
| 2 | [Panduan Gerak](02-desain/MOTION.md) | Prinsip animasi, pembagian teknologi, katalog gerak, anggaran |
| 2 | [Prototipe visual](02-desain/prototipe/index.html) | Satu halaman HTML untuk merasakan arah desain (buka di browser) |
| 3 | [Arsitektur](03-arsitektur/ARSITEKTUR.md) | Stack, batas kepercayaan, struktur repo, cache, modul waktu, media |
| 3 | [ADR](03-arsitektur/ADR.md) | Catatan keputusan arsitektur |
| 3 | [Model Data & RLS](03-arsitektur/DATA-MODEL-DAN-RLS.md) | Tabel, relasi, RBAC berbasis hak modul, policy |
| 3 | [Keamanan & Privasi](03-arsitektur/KEAMANAN-DAN-PRIVASI.md) | Klasifikasi data, ancaman, form publik, retensi, insiden |
| 4 | [Roadmap](04-delivery/ROADMAP.md) | R0–R4 beserta exit criteria |
| 4 | [Backlog](04-delivery/BACKLOG.md) | Issue awal dengan kriteria penerimaan |
| 4 | [Git & CI](04-delivery/GIT-WORKFLOW-DAN-CI.md) | Branch, commit, PR, pipeline, rilis |
| 4 | [Deployment & Operasi](04-delivery/DEPLOYMENT-DAN-OPERASI.md) | Biaya pilot, penyiapan, runbook, pemulihan |
| 4 | [Operasi Konten](04-delivery/OPERASI-KONTEN.md) | Konten yang perlu dikumpulkan, ritme mingguan, aturan foto |
| 5 | [Strategi Pengujian & Kualitas](05-kualitas/STRATEGI-PENGUJIAN-DAN-KUALITAS.md) | Piramida test, ambang kualitas, Definition of Done |

## Keputusan utama (ringkas)

- **Stack:** Next.js 16 (App Router, Cache Components) + TypeScript strict + Tailwind v4 + Supabase (Postgres/Auth/Storage/RLS) di Singapore, dengan hosting pilot di Vercel.
- **Identitas visual: wajib berdasar Adventech** (ADR-013). Kosio memakai huruf **Lato** (+ PT Serif untuk bacaan), warna utama **`#2E5797`**, skala aksen Sabbath School & PM (`#002D47` · `#00506B` · `#0096B4` · `#E3F3F7`), sampul 3:4, tombol pil, label grup kapital, dan Opsi Baca Terang/Sepia/Gelap/Otomatis, persis seperti aplikasi Sabbath School. Lapisan khas Kosio, **"Langit Kosio"**, adalah hero yang mengikuti posisi matahari sebenarnya dan menghitung mundur ke Sabat, seluruhnya diwarnai token Adventech.
- **Gerak:** tenang seperti Adventech (75–250ms, naik 4px). CSS dulu, GSAP hanya untuk adegan "Seminggu di Kosio" di desktop. Konten tidak pernah menunggu animasi.
- **Akses:** tanpa akun publik. Staf lewat undangan, RBAC berbasis **hak modul** sejak hari pertama, 2FA untuk hak sensitif.
- **Zona waktu:** `Asia/Makassar` (WITA). Timestamp disimpan dalam UTC.
- **Biaya:** pilot memakai paket gratis, kecuali domain.

## Pertanyaan terbuka untuk pengurus jemaat

1. **Lokasi tepat gereja.** Data GeoNames menempatkan "Kosio" di Sulawesi Utara (±0,53° LU, 123,99° BT). Mohon kirim pin Google Maps titik gedung gereja, karena perhitungan matahari terbenam bergantung padanya.
2. Nama resmi dan hierarki organisasi (Daerah/Konferens, Uni).
3. Siapa pemilik produk (pengambil keputusan) dan siapa yang mengisi warta setiap minggu?
4. Apakah ada siaran live? Di YouTube atau Facebook?
5. Rekening/QRIS resmi persembahan, dan siapa yang memverifikasinya?
6. Domain yang diinginkan (mis. `gmahkkosio.or.id` / `.org`) dan siapa yang membayar perpanjangan?
7. Kebijakan foto anak: siapa yang mengumpulkan izin wali?
8. Bolehkah kita meminta izin kepada pemilik repo Rinegetan Connect untuk memakai ulang sebagian kodenya (migration RLS, helper form, adapter Adventech)?
