# Arsitektur Sistem: GMAHK Kosio

> Keputusan besar dicatat sebagai ADR di [ADR.md](ADR.md). Dokumen ini menjelaskan bentuk sistemnya.

## 1. Tech stack

Versi per Desember 2026. Versi dikunci di `package.json` (tanpa `^` untuk dependensi produksi) dan diperbarui lewat PR Renovate/Dependabot.

| Lapisan | Pilihan | Versi | Catatan |
| --- | --- | --- | --- |
| Runtime | Node.js LTS | 24.x | `.nvmrc` = 24 (CI). Lokal minimal 22.12 (`engines`) |
| Framework | **Next.js** App Router + Cache Components | 16.5 | Sama dengan Rinegetan. Langsung, tanpa fase statis |
| UI | **React** | 19.3 | React Compiler aktif |
| Bahasa | **TypeScript** `strict` | 6.0 | Tidak ada `.js`/`.jsx` di `src/` (`npm run cek:src`). TS 7 belum didukung `typescript-eslint`/`eslint-config-next` (per Des 2026) |
| Styling | **Tailwind CSS** v4 (CSS-first `@theme`) | 4.3 | Token di `src/styles/tokens.css` |
| Komponen dasar | **Radix UI** primitives + pola shadcn/ui (disalin ke repo) | radix-ui 1.8 | Aksesibilitas bawaan |
| Ikon | **Heroicons** (`@heroicons/react`, MIT) | 2.2 | Set ikon yang sama dengan Adventech web |
| Huruf | **Lato** + **PT Serif** (SIL OFL) dari Fontsource, `@font-face` sendiri di `public/fonts/v<versi>/` | @fontsource 5.3 (Lato versi Google Fonts) | Sama dengan Adventech ([ADR-013](ADR.md#adr-013-desain-wajib-berdasar-adventech)) |
| Gerak | CSS transition + `@starting-style`, **Motion** (`motion/react`, bila perlu), **GSAP** + ScrollTrigger (hanya adegan Seminggu, desktop) | motion 15 · gsap 3.15 | Gerak tenang ala Adventech. Pembagian peran di [MOTION.md](../02-desain/MOTION.md) |
| Validasi | **Zod** | 4.x | Skema bersama untuk form, Server Action, dan CMS |
| Backend | **Supabase**: Postgres 17, Auth, Storage, RLS, pg_cron | supabase-js 2.120 · @supabase/ssr 0.12 | Region Singapore |
| Gambar | **sharp** (pra-proses saat upload) | 0.35 | AVIF/WebP/JPEG, tanpa EXIF |
| PDF warta | **@react-pdf/renderer** | 4.9 | Tanpa Chromium di server |
| Gambar OG/WhatsApp | `next/og` (ImageResponse) | bawaan | Warta → 1080×1350 |
| Anti-spam | Cloudflare Turnstile | | Diverifikasi di server |
| Email | Resend (notifikasi tanpa isi sensitif) | 6.x | Setelah domain tersedia |
| Push (R4) | web-push + VAPID | 4.0 | |
| Error | Sentry (`@sentry/nextjs`) | 11.x | Tanpa PII, `sendDefaultPii: false` |
| Kinerja | Vercel Speed Insights | | Core Web Vitals lapangan |
| Lint | **ESLint** (flat config, `eslint-config-next` + jsx-a11y + import), Prettier | eslint 9 | ESLint 10 belum didukung plugin jsx-a11y/import (per Des 2026) |
| Test | **Vitest**, Testing Library, **Playwright** + axe, **pgTAP** | vitest 5 · playwright 1.66 | Lihat [Strategi Kualitas](../05-kualitas/STRATEGI-PENGUJIAN-DAN-KUALITAS.md) |
| Hosting | **Vercel** (pilot) | | Alternatif: Cloudflare Workers via OpenNext (ADR-008) |
| CI | GitHub Actions | | |

**Tidak dipakai:** MongoDB/FastAPI, ORM terpisah (Supabase client + RPC cukup; tipe dari `supabase gen types`), state manager global (Server Components + URL state), pustaka animasi lain.

## 2. Konteks dan batas kepercayaan

```text
                ┌────────────────────────────── Internet ───────────────────────────────┐
 Pengunjung ──► │  Vercel Edge/CDN ──► Next.js (Node runtime)                            │
 (tanpa akun)   │                       ├─ Halaman publik: Server Components + cache     │
                │                       ├─ Route Handlers: form publik, .ics, PDF, OG    │
 Pengurus ────► │                       ├─ /pengurus: sesi Supabase Auth, Server Actions │
 (undangan)     │                       └─ proxy.ts: refresh sesi, header keamanan       │
                └───────────────┬────────────────────────────┬───────────────────────────┘
                                │ publishable key + JWT       │ secret key (server-only)
                                ▼                             ▼
                ┌──────────────────────────── Supabase (Singapore) ─────────────────────┐
                │ Auth (undangan, OTP)  Postgres + RLS + has_permission()  Storage      │
                │ pg_cron: terbit terjadwal, retensi, pengingat Sabat (R4)              │
                └───────────────────────────────────────────────────────────────────────┘
                                │ (server-side, ter-cache)
                ┌───────────────┴─────────────── Integrasi ─────────────────────────────┐
                │ Adventech (Sekolah Sabat) · YouTube (facade/Data API opsional) ·      │
                │ Turnstile · Resend · Sentry                                           │
                └───────────────────────────────────────────────────────────────────────┘
```

**Aturan kepercayaan:**

1. Browser hanya menerima publishable key. Secret key hanya di modul bertanda `import "server-only"`.
2. **RLS adalah penegak akses utama.** Pemeriksaan hak di UI dan Server Action hanya untuk pengalaman pengguna dan pesan galat yang ramah.
3. Form publik tidak pernah menulis langsung ke tabel dari browser. Semua lewat Route Handler yang memvalidasi, memeriksa Turnstile, dan menerapkan rate limit.
4. Data pastoral tidak pernah di-cache, di-log, dikirim lewat email, atau disimpan service worker.

## 3. Struktur repository

Satu aplikasi di root (bukan monorepo). Lebih sederhana untuk relawan.

```text
.
├─ src/
│  ├─ app/
│  │  ├─ (publik)/                 rute publik + layout (header, nav bawah, footer)
│  │  │  ├─ page.tsx               beranda
│  │  │  ├─ kunjungi/ tentang/ ibadah/ warta/ kegiatan/ khotbah/ galeri/ …
│  │  ├─ pengurus/
│  │  │  ├─ masuk/                 login
│  │  │  └─ (terlindungi)/         layout cek sesi + hak
│  │  │     ├─ page.tsx            dashboard
│  │  │     ├─ [sumber]/           kerangka CRUD generik (list, baru, [id])
│  │  │     ├─ siapkan-sabat/      wizard warta
│  │  │     ├─ media/ staf/ hak-akses/ audit/ pengaturan/
│  │  ├─ api/                      form publik, unduhan, webhook, cron
│  │  ├─ katalog/page.katalog.tsx   katalog komponen (pengganti Storybook); hanya build non-produksi
│  │  ├─ kalender.ics/route.ts
│  │  ├─ sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx
│  ├─ components/
│  │  ├─ ui/                       Button, Dialog, … (Radix + token)
│  │  ├─ identitas/                AdventistSymbol, EntityLockup, CreationGrid
│  │  ├─ tata-letak/               Header, NavBawah, Footer, Band
│  │  └─ gerak/                    Reveal, SplitHeading, useShouldAnimate
│  ├─ features/                    satu folder per modul domain
│  │  ├─ jadwal/   kegiatan/  pengumuman/  warta/  khotbah/  galeri/
│  │  ├─ pastoral/ persembahan/ pengaturan/ pencarian/ sekolah-sabat/
│  │  │   └─ (schema.ts · queries.ts · actions.ts · resource.ts · components/)
│  ├─ lib/
│  │  ├─ supabase/                 server.ts · browser.ts · admin.ts (server-only)
│  │  ├─ auth/                     getStaf(), requirePermission()
│  │  ├─ waktu/                    matahari.ts (NOAA) · wita.ts · sabat.ts
│  │  ├─ keamanan/                 turnstile.ts · rate-limit.ts · hmac.ts
│  │  ├─ media/                    proses-gambar.ts · consent.ts
│  │  └─ seo/                      metadata.ts · jsonld.ts
│  ├─ styles/                      tokens.css · globals.css
│  └─ proxy.ts
├─ supabase/
│  ├─ migrations/                  SQL berurutan (tabel + RLS + grants + test dalam satu PR)
│  ├─ tests/                       pgTAP
│  ├─ seed.sql                     data sintetis untuk lokal
│  └─ config.toml
├─ tests/
│  ├─ e2e/                         Playwright (alur J1–J4)
│  └─ visual/                      screenshot + axe
├─ public/                         ikon; fonts/v<versi>/ hasil `npm run font:siapkan` (cache immutable)
├─ docs/
└─ .github/workflows/ci.yml
```

## 4. Rendering dan cache

Next.js 16 dengan **Cache Components** (`cacheComponents: true`): halaman publik menjadi *static shell* + lubang dinamis kecil (PPR).

| Konten | Strategi | Invalidasi |
| --- | --- | --- |
| Halaman publik dari DB (kegiatan, warta, pengumuman, khotbah) | Fungsi query bertanda `"use cache"` + `cacheTag("kegiatan")`, `cacheLife("hours")` | `revalidateTag` dipanggil Server Action setelah mutasi. Terbit terjadwal: pg_cron menandai terbit lalu memanggil endpoint revalidasi bertanda tangan |
| Pengaturan gereja (alamat, koordinat) | `"use cache"` + tag `pengaturan`, `cacheLife("days")` | Saat diubah |
| **Langit + hitung mundur** | HTML berisi waktu terbit/terbenam 8 hari ke depan (ter-cache harian). Skrip inline kecil (di-hash untuk CSP) di `<head>` menetapkan `data-langit` **sebelum paint** dari jam perangkat. Komponen klien memperbarui per menit | Tanpa server per kunjungan, tanpa kedipan, benar di zona waktu mana pun |
| Sekolah Sabat (Adventech): metadata triwulan untuk kartu beranda (judul, `cover`, `color_primary`, pelajaran) dan reader | `"use cache"` + `cacheLife({ revalidate: 3600 })`, key menyertakan tanggal WITA. Gagal ambil → kartu disembunyikan | TTL |
| Portal Pengurus | Dinamis, tanpa cache publik, `noindex` | |
| Data pastoral | Tidak pernah di-cache | |

**Ketahanan:** bila Supabase gagal, halaman ter-cache tetap tersaji. Halaman memakai `error.tsx` yang ramah dengan informasi jadwal statis dari pengaturan terakhir.

## 5. Akses data

```text
Komponen Server ──► features/x/queries.ts  ("use cache", proyeksi kolom publik, hanya status=terbit)
Form Pengurus  ──► features/x/actions.ts  (Server Action: Zod → requirePermission → supabase(sesi) → revalidateTag)
Form Publik    ──► app/api/x/route.ts     (Zod → honeypot → rate-limit HMAC → Turnstile → insert via secret key)
```

- Tiga klien Supabase: `server.ts` (sesi cookie via `@supabase/ssr`), `browser.ts` (hanya untuk upload langsung ke Storage), `admin.ts` (secret key, `server-only`, hanya untuk Route Handler form publik, undangan Auth, dan cron).
- Tipe database dihasilkan `supabase gen types typescript` dan di-commit (`src/lib/supabase/database.types.ts`). CI memeriksa tipe tidak basi.
- Query publik memakai **proyeksi eksplisit** (tanpa `created_by`/`updated_by`).

## 6. Kerangka CRUD generik (Portal Pengurus)

Pelajaran dari Rinegetan (±30 komponen manager buatan tangan): setiap jenis konten didefinisikan sebagai **resource**:

```ts
// features/kegiatan/resource.ts
export const kegiatanResource = defineResource({
  nama: "kegiatan",
  label: { tunggal: "Kegiatan", jamak: "Kegiatan" },
  tabel: "kegiatan",
  skema: kegiatanSchema,               // Zod: dipakai form & Server Action
  hak: { lihat: "kegiatan.lihat", kelola: "kegiatan.kelola", hapus: "kegiatan.hapus" },
  kolomDaftar: ["judul", "mulai", "kategori", "status"],
  cari: ["judul"],
  filter: { status: true, kategori: kategoriKegiatan },
  form: [
    { field: "judul", widget: "text" },
    { field: "mulai", widget: "datetime-wita" },
    { field: "flyer_id", widget: "media" },
    { field: "isi", widget: "rich-text-ringan" },
  ],
  pratinjau: (row) => `/kegiatan/${row.slug}`,
  tagCache: ["kegiatan", "beranda"],
});
```

Rute `/pengurus/[sumber]` membaca registry ini untuk membangun daftar, form, status (Draft → Terjadwal → Terbit → Arsip), pratinjau, dan audit. Layar khusus (wizard warta, matriks hak, media library) tetap dibuat manual.

## 7. Modul waktu dan matahari

- `lib/waktu/matahari.ts`: implementasi algoritma NOAA (±80 baris, tanpa dependensi) untuk terbit/terbenam dari lintang, bujur, dan tanggal. Diuji terhadap tabel referensi (timeanddate.com/BMKG) dengan toleransi ±1 menit.
- `lib/waktu/sabat.ts`: `statusSabat(now, koordinat)` mengembalikan `{ keadaan: "menuju" | "sabat", mulai, berakhir, sisaMs }` dan `keadaanLangit(now)` mengembalikan `fajar | siang | senja | malam`.
- Semua timestamp disimpan **UTC** (`timestamptz`). Tampilan dan aturan jadwal memakai `Asia/Makassar` (via `Intl.DateTimeFormat` dan `@date-fns/tz`).

## 8. Pipeline media

```text
Pengurus pilih foto → klien kompres ringan (maks 2560px) → upload ke bucket privat "masuk" (signed upload URL)
 → Server Action proses-gambar: sharp → buang EXIF/GPS → 4 lebar (480/960/1440/2048) × AVIF + WebP + JPEG fallback
 → simpan ke bucket publik "media" (path berisi hash) → baris media_aset (alt wajib, consent) → hapus file di "masuk"
```

Gambar disajikan dengan `<Image>` + *custom loader* yang menunjuk turunan siap pakai (tanpa optimasi on-demand Vercel, sehingga kuota tetap aman). Kuota storage dipantau: peringatan 70%, bekukan upload non-kritis 85%.

## 9. Keluaran turunan Warta

| Keluaran | Rute | Teknologi | Cache |
| --- | --- | --- | --- |
| Web | `/warta/[tanggal]` | Server Component | tag `warta` |
| PDF A5 | `/warta/[tanggal]/pdf` | `@react-pdf/renderer` + font Lato/PT Serif tertanam | tag `warta`, header `Content-Disposition` |
| Gambar WA/IG | `/warta/[tanggal]/gambar` | `next/og` 1080×1350 | tag `warta` |
| Kalender | `/kalender.ics`, `/kegiatan/[slug]/kalender.ics` | Generator iCalendar (RFC 5545) buatan sendiri, TZID Asia/Makassar | tag `kegiatan`,`jadwal` |

## 10. Pencarian (R3)

Kolom `tsvector` *generated* pada tabel konten (konfigurasi `simple` + `unaccent`, karena Postgres belum punya kamus Bahasa Indonesia bawaan), indeks GIN, dan RPC `public.cari(q text)` yang hanya mengembalikan konten Terbit dengan proyeksi publik. Hasil diurutkan `ts_rank` + kebaruan.

## 11. Pekerjaan terjadwal (pg_cron)

| Job | Jadwal (WITA) | Fungsi |
| --- | --- | --- |
| Terbit terjadwal | tiap 5 menit | Ubah `terjadwal → terbit` saat `terbit_pada ≤ now()`, lalu panggil endpoint revalidasi (pg_net + HMAC) |
| Kedaluwarsa pengumuman | tiap jam | Sembunyikan yang lewat `tayang_berakhir` |
| Retensi pastoral | Senin 02.00 | Hapus data lewat cut-off, catat audit jumlah |
| Pengingat Sabat (R4) | Jumat, 2 jam sebelum terbenam | Masukkan push ke outbox |
| Health ping | harian | Menjaga project Free tidak dijeda karena tidak aktif |

## 12. Keamanan aplikasi

Header via `next.config.ts`/`proxy.ts`: `Content-Security-Policy` (mulai *Report-Only*; skrip inline langit di-hash; `frame-src` hanya `youtube-nocookie.com` dan `challenges.cloudflare.com`), `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Permissions-Policy` minimal. Detail ancaman dan kontrol ada di [Keamanan & Privasi](KEAMANAN-DAN-PRIVASI.md).

## 13. Lingkungan

| Lingkungan | Next.js | Supabase | Data |
| --- | --- | --- | --- |
| Lokal | `next dev` | `supabase start` (Docker) | `seed.sql` sintetis |
| Preview (per PR) | Vercel Preview | Project **staging** (Free, project ke-2) | Sintetis |
| Produksi | Vercel Production | Project **produksi** (Singapore) | Nyata |

Variabel lingkungan:

```text
NEXT_PUBLIC_SITE_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
SUPABASE_SECRET_KEY                 # server-only
NEXT_PUBLIC_TURNSTILE_SITE_KEY
TURNSTILE_SECRET_KEY                # server-only
FORM_HMAC_SECRET                    # server-only, hash IP untuk rate limit
REVALIDATE_SECRET                   # server-only, dipakai pg_net → /api/internal/revalidate
RESEND_API_KEY                      # server-only (R3)
VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY  # R4
SENTRY_DSN
YOUTUBE_API_KEY                     # opsional, status live
```

`.env.example` berisi nama saja. Nilai rahasia hanya di dashboard Vercel/Supabase.
