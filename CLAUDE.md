# CLAUDE.md: GMAHK Jemaat Kosio

Situs resmi GMAHK Jemaat Kosio. **Dokumen di `docs/` adalah sumber kebenaran.** Baca dulu `README.md`, `CONTEXT.md` (glosarium, pakai istilahnya di kode dan UI), lalu `docs/README.md`.

## Aturan yang tidak boleh dilanggar

- **Desain wajib berbasis Adventech (ADR-013).** Pakai token warna, skala huruf (Lato + PT Serif), spasi, dan pola komponen persis seperti `docs/02-desain/DESIGN-SYSTEM.md`. Jangan menambah warna, font, gradien, atau animasi di luar dokumen. Gradien hanya di `Langit`, `HeroBacaan`, dan `Shimmer`. Gerak mengikuti `docs/02-desain/MOTION.md`.
- **Lisensi:**
  - `sabbath-school-android`, `design`, `sabbath-school-lessons`: MIT.
  - `sabbath-school-web` dan `adventech.io`: tanpa lisensi. Ambil nilai desainnya saja, jangan salin kodenya.
  - Sampul pelajaran milik penerbit: rujuk lewat URL API, jangan simpan salinannya.
  - Rinegetan Connect: tanpa lisensi, jangan salin kodenya.
- **Jangan menebak data jemaat** (lokasi gereja, rekening/QRIS, domain, nama pengurus). Koordinat sementara 0,53° LU, 123,99° BT, ditandai sebagai **contoh** sampai pengurus menjawab pertanyaan terbuka di `docs/README.md`.
- **Jangan commit rahasia** (`.env*`, kunci Supabase, token). Hanya `.env.example` (nama variabel saja).
- **Kalau implementasi menyimpang dari dokumen,** perbarui dokumennya atau tambah ADR di commit yang sama. Keputusan besar ditanyakan ke pemilik dulu.
- **Keamanan:** RLS adalah penegak akses utama lewat `private.has_permission('modul.aksi')`; jangan memeriksa nama peran di kode. Secret key hanya di modul `import "server-only"`. Data pastoral tidak pernah di-cache, di-log, atau dikirim lewat email.
- `src/` hanya TypeScript (ADR-001). Timestamp disimpan UTC, tampilan `Asia/Makassar` (WITA).
- **Tanpa Docker** di mesin pengembang: Supabase memakai project cloud staging; pgTAP dan `db reset` berjalan di GitHub Actions.

## Perintah

```powershell
npm run dev              # server pengembangan
npm run build            # build produksi
npm run check            # typecheck + lint + format:cek + cek:src + cek:token + test + build + cek:bundle (wajib lulus sebelum commit)
npm run typecheck        # tsc --noEmit
npm run lint             # ESLint (next + jsx-a11y strict + import), 0 peringatan
npm run format           # Prettier (berkas *.md dan docs/ tidak diformat otomatis)
npm run cek:src          # gagal bila ada .js/.jsx di src/
npm run cek:bundle       # gagal bila bundle klien memuat pola rahasia (setelah build)
npm run cek:token        # gagal bila ada hex/rgb atau font di luar src/styles/tokens.css
npm run font:siapkan     # salin font Fontsource ke public/fonts dan tulis src/styles/fonts.css
npm run test             # Vitest (unit + komponen, jsdom)
npm run test:cakupan     # Vitest + cakupan (ambang 90% untuk lib/waktu, lib/keamanan, schema)
npm run test:e2e         # Playwright smoke + axe (HP 360px dan desktop 1440px); jalankan build dulu
npm run test:e2e:pasang  # pasang Chromium untuk Playwright (sekali)
```

- Test unit/komponen ditaruh di samping kodenya (`*.test.ts(x)` di `src/`). E2E di `tests/e2e/`, visual di `tests/visual/`.
- Warna, huruf, radius, bayangan hanya dari token (`src/styles/tokens.css`); palet bawaan Tailwind dimatikan. `src/styles/fonts.css` dan `src/lib/font/preload.ts` adalah berkas hasil skrip.
- Komponen UI di `src/components/ui/`; setiap komponen baru ditampilkan di `/katalog` (`src/app/katalog/page.katalog.tsx`, tidak ikut build produksi) dengan semua state-nya.
- CI (`.github/workflows/ci.yml`) menjalankan semua pemeriksaan di atas plus E2E dan pgTAP; wajib hijau sebelum merge.
- Uji perilaku, bukan teks kode sumber (ADR-009). Jam selalu di-mock (`vi.setSystemTime`, `page.clock`).

## Alur kerja

- Branch: `main` (produksi), `development` (integrasi), `fitur/KOS-xxx-judul-singkat` dari `development`. Satu issue = satu branch = satu PR kecil. Lihat `docs/04-delivery/GIT-WORKFLOW-DAN-CI.md`.
- Jangan push ke `main`, membuat PR, atau push branch baru tanpa persetujuan pemilik.
- Sebelum commit: typecheck, lint, test, dan build lulus. Untuk UI: cek lebar 390px dan 1440px, tema Terang/Sepia/Gelap, ukuran teks 150%.
- Versi paket dikunci persis (tanpa `^`).

## Konvensi commit

**Tanpa atribusi Claude.** Jangan menambahkan `Co-Authored-By: Claude …` di commit dan jangan menulis "Generated with Claude Code" (atau sebutan Claude lain) di PR, issue, atau komentar. Penulisnya hanya akun pemilik. Aturan ini mengalahkan atribusi bawaan alat.

Conventional Commits berbahasa Indonesia:

```text
feat(fondasi): inisialisasi Next.js dengan TypeScript strict
fix(langit): keadaan senja salah di zona perangkat non-WITA
docs(adr): ADR-014 Supabase tanpa Docker lokal
test(rls): pastoral hanya terbaca hak pastoral.lihat
chore(deps): perbarui next 16.5.2
```
