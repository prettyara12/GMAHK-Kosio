# Workflow Git, Pull Request, dan CI

## 1. Branch

| Branch | Fungsi | Aturan |
| --- | --- | --- |
| `main` | Produksi | Terlindungi. Merge hanya lewat PR dengan CI hijau. Deploy otomatis |
| `development` | Integrasi/staging | Terlindungi. Deploy ke staging |
| `fitur/KOS-123-judul-singkat` | Pekerjaan per issue | Dari `development`, kembali ke `development` |
| `perbaikan/KOS-456-…` | Perbaikan bug | Sama |
| `hotfix/…` | Perbaikan darurat produksi | Dari `main`, merge ke `main` + `development` |

Rilis: PR `development → main` dengan ringkasan perubahan dan catatan migration.

## 2. Commit

Conventional Commits dalam Bahasa Indonesia:

```text
feat(warta): wizard siapkan Sabat langkah 1–3
fix(langit): keadaan senja salah di zona perangkat non-WITA
docs(adr): ADR-014 Supabase tanpa Docker lokal
chore(deps): perbarui next 16.5.2
test(rls): pastoral hanya terbaca hak pastoral.lihat
```

**Penulis hanya akun pemilik.** Commit, PR, issue, dan komentar GitHub tidak memuat atribusi alat bantu AI: tanpa baris `Co-Authored-By: Claude …` dan tanpa catatan seperti "Generated with Claude Code". Saat squash merge, pastikan pesan commit gabungan juga bersih dari baris tersebut.

## 3. Pull request

- Satu issue per PR, kecil, bisa ditinjau dalam 20 menit.
- Template PR berisi: tujuan, tautan issue, tangkapan layar (HP + desktop), checklist design/motion/a11y, catatan migration (apakah mengubah data? sudah backup?), dan cara menguji.
- **Migration** selalu berpasangan dengan test pgTAP dan diuji di staging sebelum produksi.
- Perubahan RLS/hak membutuhkan peninjau kedua (atau tinjauan ulang 24 jam kemudian bila pengembang tunggal).

## 4. Pipeline CI (`.github/workflows/ci.yml`)

```text
on: pull_request (development, main), push (development, main)

job aplikasi:
  npm ci → typecheck → lint → vitest (unit + komponen) → build
  → pemindaian bundle (tidak ada SUPABASE_SECRET_KEY / pola rahasia di .next/static)
  → playwright smoke (chromium, mobile + desktop) + axe

job database:
  supabase start → supabase db reset (migrations + seed) → supabase test db (pgTAP)
  → supabase gen types --local | diff dengan database.types.ts (tipe tidak basi)

job lighthouse (hanya PR ke main):
  lighthouse-ci pada /, /kunjungi, /warta/<contoh>: performa, a11y, SEO ≥ 90
```

Catatan implementasi (KOS-003):

- Job aplikasi juga menjalankan `format:cek`, `cek:src`, dan `cek:bundle` (`scripts/pindai-bundle.mjs`). Smoke Playwright memakai 360px (HP) dan 1440px (desktop).
- Job database sudah ada, tetapi melewati langkahnya sampai `supabase/config.toml` dibuat di KOS-008. Karena pengembang tidak memakai Docker, **CI adalah satu-satunya tempat pgTAP dijalankan** (runner GitHub punya Docker).
- Job Lighthouse belum dibuat; ditambahkan bersama audit performa (KOS-117) sebelum PR pertama ke `main`.
- Action dikunci ke SHA commit, dengan versi di komentar.

Semua job harus hijau sebelum merge. Tidak ada test yang di-*skip* untuk "mengejar hijau".

## 5. Rilis dan migration produksi

1. Backup terenkripsi produksi (catat checksum).
2. `supabase db push` ke staging → smoke test.
3. Merge `development → main` → Vercel deploy produksi.
4. `supabase db push` ke produksi (migration bersifat *expand → migrate → contract*: tambah kolom dulu, deploy kode, baru hapus yang lama di rilis berikutnya).
5. Smoke test produksi (beranda, warta, login pengurus).
6. Catat di `CHANGELOG.md`.

## 6. Dependensi

Renovate/Dependabot mingguan, dikelompokkan (Next+React, Supabase, dev tools). Pembaruan mayor lewat issue tersendiri.
