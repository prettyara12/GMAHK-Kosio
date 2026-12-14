# Roadmap

Asumsi kapasitas: 1–2 pengembang paruh waktu, sprint 2 minggu. Estimasi masih kasar dan dikoreksi setelah R0 selesai (kecepatan nyata). Rilis diberi nama, bukan tanggal pasti.

```text
Sprint:  1   2 │ 3   4   5 │ 6   7   8 │ 9  10  11 │ 12  13
         ──R0──┤────R1─────┤────R2─────┤────R3─────┤──R4───
       Fondasi │Pintu Depan│Sabat Mingguan│Pelayanan│Selalu Dekat
                     ▲ peluncuran publik (pilot)      ▲ produksi penuh
```

## R0: Fondasi (sprint 1–2)

**Tujuan:** kerangka yang benar sejak awal, sehingga tidak ada refactor besar seperti di Rinegetan.

- Repo, Next.js 16, TS strict, Tailwind v4 + token, ESLint, Prettier, Vitest, Playwright, CI.
- Supabase lokal + staging: schema dasar, `has_permission`, peran/hak/staf, audit trigger, pgTAP.
- Auth staf (undangan, OTP, 2FA untuk sensitif), layout Portal Pengurus.
- Kerangka CRUD generik + satu resource contoh (Pengumuman).
- Komponen dasar (Button, Input, Dialog, …), identitas (Lockup, CreationGrid), tata letak (Header, NavBawah, Footer).
- Modul waktu: `matahari.ts`, `sabat.ts` + test referensi.

**Exit criteria:** CI hijau (typecheck, lint, unit, pgTAP, build). Staf uji bisa login dan menerbitkan pengumuman. Pengumuman tampil di halaman publik dan hilang saat diarsipkan. Test RLS membuktikan anon tidak melihat draft.

## R1: Pintu Depan, MVP publik (sprint 3–5)

- Beranda: Langit Kosio + hitung mundur, Uji 3 detik, kartu Sekolah Sabat (metadata Adventech), Seminggu di Kosio, pengumuman, kegiatan.
- Rencanakan Kunjungan, Tentang (profil, kepercayaan, pelayan), Kontak, Persembahan (info), Privasi.
- Jadwal rutin + pengecualian, tabel matahari terbenam (cetak/bagikan), `kalender.ics`.
- Kegiatan (+ detail, .ics, View Transition).
- Opsi Baca ala Adventech (Terang/Sepia/Gelap/Otomatis, huruf, ukuran, kontras, gerak) dan Save-Data.
- SEO: metadata, OG image, sitemap, JSON-LD `Church`/`Event`.
- Resource CMS: kegiatan, jadwal, halaman, FAQ, orang, pengaturan gereja, media dasar.

**Exit criteria:** Konten awal dari pengurus sudah masuk ([Operasi Konten](OPERASI-KONTEN.md)). Lighthouse mobile ≥ 90 untuk semua metrik. axe 0 pelanggaran kritis. Uji 3 detik lulus di 360px. Gerbang keamanan R1 lulus. **Peluncuran pilot** di subdomain sementara atau domain resmi.

## R2: Sabat Mingguan (sprint 6–8)

- Warta Jemaat (web + PDF A5 + gambar WA), arsip warta.
- Jadwal Petugas (+ impor CSV/teks), wizard "Siapkan Sabat ini", terbit terjadwal (pg_cron).
- Khotbah & Live (facade YouTube, seri, status live).
- Mode Sabat di beranda.
- Galeri + consent + pipeline gambar + lightbox.
- Kelompok Kecil.

**Exit criteria:** Sekretaris menerbitkan warta 4 Sabat berturut-turut dalam ≤ 15 menit per minggu tanpa bantuan pengembang. PDF dicetak rapi di A5. Foto tanpa consent terbukti tidak muncul (test E2E + pgTAP).

## R3: Pelayanan Digital (sprint 9–11)

- Permohonan doa + rencana kunjungan (Turnstile, rate limit, consent, retensi, audit baca).
- Notifikasi email "ada permohonan baru" (tanpa isi).
- Sekolah Sabat (Adventech, Dewasa Indonesia, atribusi).
- Pencarian situs.
- (Opsional) Pelajari Alkitab.

**Exit criteria:** Test pgTAP membuktikan hanya hak `pastoral.*` yang bisa membaca. Isi doa tidak pernah muncul di log, Sentry, atau email (diverifikasi manual + test). Teks consent disetujui pengurus.

## R4: Selalu Dekat (sprint 12–13)

- PWA (manifest, SW dengan daftar tolak, offline warta terakhir + cap waktu).
- Web Push: kategori, pengingat Sabat Jumat sore, batas frekuensi, berhenti langganan.
- Dashboard statistik ringan, laporan Core Web Vitals.

**Exit criteria:** Checklist PWA (installable, update, offline) lulus. Push hanya terkirim ke pelanggan sesuai kategori. Tinjauan hosting/biaya untuk produksi penuh (ADR-008).

## Setelah R4 (kandidat)

Linimasa sejarah interaktif, renungan, "Bacakan" (TTS), statistik kehadiran anonim, dan integrasi jadwal petugas ke kalender pribadi petugas.

## Risiko jadwal

| Risiko | Mitigasi |
| --- | --- |
| Konten dan foto dari pengurus terlambat | Kumpulkan sejak R0 lewat formulir konten. R1 bisa memakai ilustrasi langit |
| Pengembang tunggal berhalangan | Dokumentasi, PR kecil, CI ketat, kode bisa dilanjutkan orang lain |
| Lingkup melebar | Setiap ide baru masuk backlog dan dinilai dampak × usaha. Tidak disisipkan ke rilis berjalan |
| Kuota gratis | Pemantauan + ambang 70/85/95% |
