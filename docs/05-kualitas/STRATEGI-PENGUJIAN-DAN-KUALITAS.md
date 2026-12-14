# Strategi Pengujian dan Kualitas

## 1. Prinsip

- **Uji perilaku, bukan teks kode.** Dilarang membuat test yang membaca berkas sumber untuk mencari string (pelajaran dari Rinegetan, ADR-009).
- **RLS diuji di database.** Kebenaran akses tidak boleh hanya diuji lewat UI.
- **Kualitas yang dirasakan diukur:** performa, aksesibilitas, dan konsistensi visual punya angka ambang.

## 2. Piramida test

| Lapis | Alat | Cakupan | Contoh |
| --- | --- | --- | --- |
| Unit | Vitest | Logika murni di `lib/`, skema Zod | `matahari.ts` vs tabel referensi; `statusSabat()` di batas Jumat 17.51/17.52; parser impor petugas; generator .ics |
| Komponen | Vitest + Testing Library | Interaksi komponen, state, aksesibilitas dasar | `HitungMundurSabat` beralih ke "Selamat Hari Sabat"; `ResourceForm` menampilkan galat Zod |
| Database | pgTAP (`supabase test db`) | RLS, grants, trigger, RPC | anon tidak melihat draft; Editor Media tidak bisa membaca `pastoral.permohonan_doa`; Superadmin terakhir tidak bisa dihapus; audit tercatat |
| Integrasi rute | Vitest + Supabase lokal | Route Handler form publik, revalidasi, .ics, PDF | Honeypot → sukses generik tanpa insert; Turnstile gagal → 403; tanda tangan revalidasi salah → 401 |
| E2E | Playwright | Perjalanan J1–J4 | J1: pengunjung membuka beranda → Rencanakan → klik Arah. J3: sekretaris menyelesaikan wizard → warta terbit |
| Visual | Playwright screenshot | Halaman kunci di 360, 768, 1280, 1440 | Beranda (4 keadaan langit di-mock waktu), warta, kegiatan, Opsi Baca (Sepia, Gelap, ukuran 150%) |
| Aksesibilitas | axe (Playwright) + manual | Semua halaman publik + portal | 0 pelanggaran *serious/critical*. Uji manual TalkBack (Android) dan keyboard |
| Performa | Lighthouse CI + Speed Insights | Beranda, kunjungi, warta, kegiatan | Ambang di §3 |

**Waktu:** semua test memakai jam yang di-*mock* (`vi.setSystemTime`, Playwright `page.clock`) untuk menguji Sabat, langit, dan zona waktu secara deterministik.

## 3. Ambang kualitas (gagal = tidak merge)

| Ukuran | Ambang |
| --- | --- |
| TypeScript | 0 galat (`strict`) |
| ESLint | 0 galat (termasuk `jsx-a11y`) |
| Lighthouse mobile (Performance, Accessibility, Best Practices, SEO) | ≥ 90 / 95 / 95 / 95 |
| LCP lab (Moto G Power, 4G lambat) | ≤ 2,5 dtk |
| CLS | ≤ 0,05 |
| JS awal beranda | ≤ 120 KB gzip |
| axe serious/critical | 0 |
| Geser horizontal di 360px (termasuk ukuran baca 150%) | 0 |
| Kontras token (skrip otomatis atas semua pasangan teks/latar di tema Terang, Sepia, Gelap) | 100% lulus AA |
| Konsistensi Adventech (lint: tidak ada hex di luar token, tidak ada font selain Lato/PT Serif) | 0 pelanggaran |
| Cakupan unit `lib/waktu`, `lib/keamanan`, `features/*/schema.ts` | ≥ 90% baris |
| pgTAP | Setiap tabel exposed memiliki test RLS untuk anon + ≥ 2 persona staf |

## 4. Matriks perangkat

| Perangkat/browser | Alasan |
| --- | --- |
| Chrome Android (360×800, CPU 4× lambat) | Mayoritas jemaat |
| Safari iOS (390×844) | Perantau dan pemuda |
| Chrome/Edge desktop 1280–1440 | Pengurus di laptop |
| Firefox desktop | Cek progresif (scroll-driven, View Transitions) |

## 5. Checklist manual sebelum rilis

1. Matikan JS: beranda, warta, kegiatan masih terbaca lengkap.
2. Aktifkan `prefers-reduced-motion`: tidak ada animasi non-esensial.
3. Opsi Baca 150% di HP (tema Terang, Sepia, dan Gelap): semua tombol tetap terjangkau, tanpa geser horizontal.
4. Navigasi keyboard penuh di portal: tambah kegiatan, terbitkan, arsipkan.
5. Cetak tabel matahari terbenam dan PDF warta: rapi di A4/A5.
6. Bagikan tautan beranda/kegiatan ke WhatsApp: pratinjau OG benar.
7. Login sebagai setiap peran bawaan: hanya menu sesuai hak yang muncul, dan akses langsung via URL ditolak.
8. Kirim form doa: tidak ada isi di Sentry, log Vercel, atau email.
9. Bandingkan berdampingan dengan aplikasi Sabbath School Adventech (huruf, warna, sampul, tombol, opsi pembaca): terasa satu keluarga.

## 6. Definition of Done (per issue)

- [ ] Kriteria penerimaan terpenuhi dan diuji (otomatis bila memungkinkan).
- [ ] CI hijau. Tidak ada test di-skip.
- [ ] Migration + pgTAP (bila menyentuh DB). Tipe di-generate ulang.
- [ ] Tangkapan layar HP + desktop di PR (bila UI).
- [ ] Checklist design, motion, dan a11y dicentang.
- [ ] Dokumentasi diperbarui (PRD/ADR/model data bila berubah).
