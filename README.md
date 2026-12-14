# GMAHK Kosio

Platform digital resmi **Gereja Masehi Advent Hari Ketujuh Jemaat Kosio**: pintu depan bagi pengunjung baru, warta mingguan bagi jemaat, dan alat kerja yang aman bagi pengurus.

> **Status:** tahap perencanaan. Belum ada kode aplikasi. Mulailah dari [dokumentasi](docs/README.md).

## Ringkasan

- **Produk:** beranda "Langit Kosio" yang menghitung mundur ke awal Sabat, Rencanakan Kunjungan, jadwal dan tabel matahari terbenam, kegiatan + kalender, Warta Jemaat digital (web/PDF/gambar WhatsApp), khotbah & live, galeri ber-consent, permohonan doa privat, Sekolah Sabat, dan PWA. Lihat [PRD](docs/01-produk/PRD.md).
- **Stack:** Next.js 16 + TypeScript + Tailwind CSS v4 + Supabase (Postgres, Auth, Storage, RLS) + Motion/GSAP, dengan hosting Vercel. Lihat [Arsitektur](docs/03-arsitektur/ARSITEKTUR.md).
- **Desain (wajib berdasar Adventech, sama seperti aplikasi Sabbath School):** [Analisis Adventech](docs/00-analisis/ANALISIS-DESAIN-ADVENTECH.md) · [Arah Visual](docs/02-desain/ARAH-VISUAL.md) · [Design System](docs/02-desain/DESIGN-SYSTEM.md) · [Panduan Gerak](docs/02-desain/MOTION.md) · [Prototipe](docs/02-desain/prototipe/index.html)
- **Referensi:** terinspirasi [Rinegetan Connect](https://github.com/adrielwalintukan/Rinegetan-Connect). Lihat [analisis](docs/00-analisis/ANALISIS-RINEGETAN-CONNECT.md).

## Struktur repository (target)

```text
src/        aplikasi Next.js (rute publik, Portal Pengurus, fitur per modul)
supabase/   migration, test pgTAP, seed
tests/      E2E dan visual (Playwright)
docs/       dokumentasi produk, desain, arsitektur, delivery, kualitas
```

## Keamanan

Jangan commit `.env.local`, secret key Supabase, password database, token, atau data jemaat. Perubahan schema dan RLS hanya lewat migration yang ditinjau dan diuji. Lihat [Keamanan & Privasi](docs/03-arsitektur/KEAMANAN-DAN-PRIVASI.md).
