# Design System: GMAHK Kosio (berbasis Adventech)

Sistem ini menerjemahkan [Arah Visual](ARAH-VISUAL.md) menjadi token dan komponen. **Semua nilai dasar berasal dari Adventech**: aplikasi web Sabbath School, aplikasi Android, dan situs adventech.io ([analisis](../00-analisis/ANALISIS-DESAIN-ADVENTECH.md)). Nilai yang diturunkan demi aksesibilitas ditandai *turunan*.

Token didefinisikan sekali di `src/styles/tokens.css` lewat `@theme static` Tailwind CSS v4 (palet, radius, dan bayangan bawaan Tailwind dimatikan, sehingga hanya token di sini yang tersedia sebagai kelas). Nama skala huruf sengaja **disamakan dengan `tailwind.config.js` Adventech** supaya kelas seperti `text-base` atau `text-4xl` berarti ukuran yang sama di kedua proyek. Komponen membaca token, **bukan** nilai hex langsung.

## 1. Prinsip

1. **Adventech menjadi induk.** Kosio tidak menambah huruf atau warna merek di luar Adventech.
2. **Identitas Advent dihormati.** Simbol resmi tidak dimodifikasi, dan kolom Sabat dibiarkan tanpa teks.
3. **Kejelasan sebelum efek.** Bila nilai Adventech tidak lolos kontras untuk suatu pemakaian, dibuat turunannya. Aksesibilitas tidak boleh dikorbankan.
4. **Token, bukan angka ajaib.** Token baru wajib mencantumkan sumber (Adventech atau *turunan*) beserta uji kontrasnya.

## 2. Warna

### 2.1 Token terang (bawaan)

| Token | Hex | Sumber | Pemakaian | Kontras |
| --- | --- | --- | --- | --- |
| `--color-bg` | `#FFFFFF` | Adventech | Latar baca, kartu | |
| `--color-bg-soft` | `#F9FAFB` | web `gray-50` | Latar halaman/seksi tenang | |
| `--color-surface-2` | `#EFEFEF` | `BaseGrey1` | Kartu info, latar sekunder | Abu-3 di atasnya 5,47:1 |
| `--color-ink` | `#1A1A1A` | `BaseGrey5` | Judul | 17,40:1 |
| `--color-ink-strong` | `#383838` | `BaseGrey4` | Teks tegas, teks di sepia | 11,73:1 · 10,37:1 di sepia |
| `--color-ink-body` | `#606060` | `BaseGrey3` (`onSurface`) | **Teks isi** | 6,29:1 · 6,02:1 di bg-soft |
| `--color-ink-faint` | `#8F8E94` | `BaseGrey2` | **Hanya** ikon, garis, teks ≥ 24px | 3,25:1 |
| `--color-line` | `#E8E9EB` | adventech.io | Garis header, pemisah | |
| `--color-line-strong` | `#8F8E94` | `BaseGrey2` | Batas input (≥ 3:1) | 3,25:1 |
| `--color-primary` | `#2E5797` | `BaseBlue` | **Utama:** tombol, tautan, label grup, "hari ini", fokus | 7,18:1 · putih di atasnya 7,18:1 |
| `--color-primary-hover` | `#244677` | *turunan* (primary −20% L) | Hover/tekan tombol utama | 9,47:1 |
| `--color-aksen-1000` | `#2F557F` | `sspm-accent-1000` | Langit malam (bawah), ilustrasi | Putih 7,70:1 |
| `--color-aksen-900` | `#002D47` | `sspm-accent-900` | Footer, langit malam (atas) | Putih 14,32:1 |
| `--color-aksen-800` | `#00506B` | `sspm-accent-800` | Band warta, bidang ajakan | Putih 8,90:1 · aksen-50 7,81:1 |
| `--color-aksen-600` | `#0096B4` | `sspm-accent-600` | Langit siang, ikon besar. **Bukan** teks di putih | 3,49:1 · tinta di atasnya 4,99:1 |
| `--color-aksen-50` | `#E3F3F7` | `sspm-accent-50` | Chip, sorotan, kolom Sabat, langit | Aksen-800 7,81:1 · primer 6,30:1 |
| `--color-sepia` | `#FBF0D9` | web reader | Tema sepia, langit fajar/senja | Abu-4 10,37:1 · Abu-3 5,56:1 |
| `--color-hijau` | `#21D368` | adventech.io | Bidang "sedang berlangsung" / "langsung", maks. satu per layar | Tinta di atasnya 8,77:1. **Bukan** teks |
| `--color-merah` | `#F1706B` | `BaseRed` | Ikon galat, langit senja | Tinta di atasnya 6,03:1. **Bukan** teks |
| `--color-danger` | `#B3261E` | *turunan* (Material error) | Teks galat, tombol hapus | 6,54:1 |
| `--color-success` | `#0E7A4B` | *turunan* (dari hijau) | Teks berhasil | 5,38:1 |

**Aturan pakai:**

- Hanya `--color-primary` yang menandai hal yang bisa diklik. Aksen tidak dipakai untuk tautan.
- `aksen-600`, `ink-faint`, `hijau`, dan `merah` tidak boleh menjadi warna teks kecil di latar terang.
- Hijau maksimal satu kali per layar, sebagai titik perhatian ("Sabat sedang berlangsung", "Siaran langsung").

### 2.2 Warna konten dinamis (`--color-konten`)

Mengikuti pola `--color-primary` per triwulan di Adventech:

- Kartu **Sekolah Sabat** memakai `color_primary` triwulan yang sedang berjalan dari API Adventech. Contohnya `#5A2C32` untuk "Karunia Nubuat" (putih 11,4:1).
- **Seri khotbah** dan **kegiatan** boleh punya warna sendiri yang dipilih di Portal.
- **Validasi:** server menghitung kontras putih terhadap warna tersebut. Jika di bawah 4,5:1, warna digelapkan otomatis sampai lolos (sama seperti `color_primary_dark`). Warna konten hanya untuk label, bidang tombol, dan aksen kartu konten itu, bukan untuk navigasi.

### 2.3 Tema baca (atribut `data-tema` di `<html>`)

| Token | Terang | Sepia | Gelap (Adventech: hitam murni) |
| --- | --- | --- | --- |
| `--color-bg` | `#FFFFFF` | `#FBF0D9` | `#000000` |
| `--color-bg-soft` | `#F9FAFB` | `#F6E8CB` *turunan* | `#000000` |
| `--color-surface-2` | `#EFEFEF` | `#F3E4C4` *turunan* | `#1A1A1A` |
| `--color-ink` | `#1A1A1A` | `#1A1A1A` | `#FFFFFF` (21:1) |
| `--color-ink-body` | `#606060` | `#383838` (10,37:1) | `#EFEFEF` (15,14:1 di `#1A1A1A`) |
| `--color-ink-faint` | `#8F8E94` | `#606060` | `#8F8E94` (6,46:1 di hitam) |
| `--color-line` | `#E8E9EB` | `#E6D5B3` *turunan* | `rgb(255 255 255 / .12)` (Android `dividers`) |
| `--color-primary` (tautan) | `#2E5797` | `#2E5797` | `#94BDFD` (`TextLink`, 10,96:1) |
| Tombol utama | primer + teks putih | sama | **putih + teks hitam** (Android `DarkColorScheme.primary = White`) |

**Token tambahan dari implementasi (KOS-004), semuanya alias warna yang sudah ada:**

- `--color-tombol`, `--color-tombol-hover`, `--color-tombol-teks`: bidang tombol utama dipisah dari `--color-primary` (warna tautan), karena di tema Gelap tautan `#94BDFD` sedangkan tombol putih dengan teks hitam.
- `--color-fokus`: primer di Terang/Sepia, putih di Gelap (§2.5).
- Gelap: `--color-ink-strong` putih, `--color-primary-hover` putih, `--color-tombol-hover` `#EFEFEF`, `--color-danger` = merah `#F1706B`, `--color-success` = hijau `#21D368` (*turunan*: merah-tua dan hijau-tua di bawah 4,5:1 di atas hitam).
- Sepia: `--color-line-strong` = `#606060` (*turunan*: `#8F8E94` di bawah 3:1 di atas sepia).

Semua pasangan diuji otomatis di browser untuk tiga tema (`tests/visual/kontras-token.spec.ts`). Warna dan nama font di luar `tokens.css`/`fonts.css` ditolak `npm run cek:token`.

`Otomatis` (bawaan) mengikuti `prefers-color-scheme`. Pilihan disimpan di `localStorage` dan diterapkan oleh skrip *pre-paint* di `<head>` supaya tidak berkedip.

### 2.4 Langit

Token `--sky-top` dan `--sky-bottom` diisi server, lalu diperbarui setiap menit di klien. Keempat keadaannya memakai token Adventech ([Arah Visual §4.2](ARAH-VISUAL.md#42-langit-empat-keadaan-dari-token-adventech)). Bukit memakai turunan aksen-50 → aksen-1000 (siang/fajar), sepia → merah (senja), dan aksen-1000 → aksen-900 (malam). Gradien **hanya** boleh dipakai di `<Langit>`, `<HeroBacaan>`, dan `<Shimmer>`.

### 2.5 Fokus

Cincin fokus 2px dengan offset 2px: `--color-primary` di latar terang (7,18:1) dan putih di latar gelap atau langit malam. Outline tidak boleh dihapus tanpa pengganti.

### 2.6 Skema bidang

Bidang aksen tidak memberi warna satu per satu. Kelas skema di `tokens.css` menimpa token semantik di dalam bidang itu, sehingga judul, isi, tautan, tombol, dan cincin fokus di dalamnya ikut berubah. Nilainya sama di semua tema.

| Skema | Latar | Judul / isi | Tautan, fokus | Tombol utama | Dipakai |
| --- | --- | --- | --- | --- | --- |
| `skema-aksen-800` | aksen-800 | putih / aksen-50 | putih | putih, teks aksen-800, hover aksen-50 (prototipe `.btn-putih`) | Band warta, bidang ajakan |
| `skema-aksen-900` | aksen-900 | putih / aksen-50 | putih | sama | Footer |
| `skema-langit` | transparan | `--sky-ink` (bawaan abu-5, tinta langit siang) | `--sky-ink` | tidak berubah | Header transparan di atas Langit |

Garis di bidang aksen memakai putih 14% (prototipe footer). Catatan kaki footer memakai aksen-50, bukan `#B9D9E2` dari prototipe, agar tidak menambah warna. `--sky-ink` diisi komponen Langit (KOS-102) bersama `--sky-top` dan `--sky-bottom`.

## 3. Tipografi

### 3.1 Keluarga

```css
--font-sans:  "Lato", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;  /* Adventech: semua UI */
--font-serif: "PT Serif", Georgia, "Times New Roman", serif;                     /* Adventech reader */
```

Kedua font di-*self-host*, dengan subset Latin + Latin Extended, berat Lato 300/400/700/900 + 400 italic, dan PT Serif 400/700 + 400 italic. Gunakan `font-display: swap` dan fallback dengan metrik yang disesuaikan agar CLS ≈ 0. Preload maksimal dua berkas: Lato 400 dan Lato 900.

**Implementasi (KOS-004):** berkas diambil dari paket `@fontsource/lato` dan `@fontsource/pt-serif` (Lato versi Google Fonts, bukan Lato 2.0; keputusan pemilik). `npm run font:siapkan` menyalinnya ke `public/fonts/v<versi>/` (di-cache `immutable`), lalu menulis `src/styles/fonts.css` berisi `@font-face` dengan `unicode-range` per subset dan fallback `"Lato Fallback"`/`"PT Serif Fallback"` yang metriknya dihitung dengan algoritma `next/font` (`adjustFontFallback`). Setiap fallback punya dua wajah: berat 400 (Arial/Times New Roman, dikalibrasi ke berkas 400) dan 700 (Arial Bold/Times New Roman Bold, dikalibrasi ke berkas 700), masing-masing dengan Liberation Sans/Serif sebagai padanan Linux yang bermetrik sama. Tanpa wajah tebal, teks tebal di header bergeser saat font dimuat (temuan KOS-007). `next/font/local` tidak dipakai karena tidak mendukung `unicode-range` per berkas dan selalu mem-*preload* semua berkas satu keluarga. Preload Lato 400/900 dikirim lewat `preload()` React (header `Link`).

### 3.2 Skala (nama sama dengan Adventech, rasio ×1,25)

| Kelas | Ukuran Adventech | Line-height | Berat | Pemakaian di Kosio |
| --- | --- | --- | --- | --- |
| `text-xs` | 0,8rem (12,8px) | 1,4 | 400 | **Hanya** catatan hukum di footer. Tidak untuk UI |
| `text-sm` | 1rem (16px) | 1,5 | 700 kapital | **Label grup**, metadata |
| `text-tombol` | 0,875rem (14px, **minimum UI**) | 1 | 700 kapital, `tracking` .06em | Tombol pil (Adventech memakai `text-xs` ≈ 12,8px; dinaikkan demi keterbacaan). Di kode dipakai lewat utilitas `teks-tombol`, karena kelas `text-tombol` bertabrakan dengan warna `--color-tombol` dan Tailwind memilih warnanya |
| `text-base` | 1,125rem (18px) | 1,6 | 400 | **Teks isi** (sama dengan Adventech) |
| `text-lg` | 1,25rem | 1,5 | 400/300 | Paragraf pembuka (300 hanya di ukuran ini ke atas) |
| `text-xl` | 1,563rem | 1,3 | 700 | Judul kartu, judul sampul |
| `text-2xl` | 1,953rem | 1,2 | 700 | Nomor daftar, judul seksi kecil |
| `text-3xl` | 2,441rem | 1,15 | 700 | Judul seksi |
| `text-4xl` | 3,052rem | 1,1 | 900 | Judul halaman, judul hero bacaan |
| `text-hero` | `clamp(2.441rem, 1.4rem + 4.6vw, 5.96rem)` (3xl → 7xl) | 1,05 | 900 | Judul beranda di Langit |
| `text-read` | 1,125rem → 1,25rem | 1,75 | PT Serif 400 | Warta, pelajaran, ayat |

- Label grup memakai `text-sm font-bold uppercase tracking-[.04em] text-primary`, seperti `.feed-group` Adventech. Dipakai untuk nama grup, bukan sebagai hiasan di atas setiap judul.
- Jam dan tanggal memakai `font-variant-numeric: tabular-nums`.
- Panjang baris isi maksimal 68ch.
- **Dilarang:** label monospace, penomoran seksi 01/02, kata berwarna di judul, dan teks UI di bawah 14px.

### 3.3 Ukuran baca

Atribut `data-baca="90" | "112" | "125" | "150"` di `<html>` mengubah `--text-scale`, sesuai slider 5 langkah Adventech (bawaan 100). Layout memakai `rem` dan `min()` sehingga tidak ada geser horizontal pada 150% di lebar 360px. Hal ini diuji otomatis.

## 4. Ruang, grid, dan bentuk

| Token | Nilai | Sumber |
| --- | --- | --- |
| Spasi dasar | 4px. Skala: 4, 8, 12, 16, 20, 24, 28, 32, 48, 64, 96 | Android `grid_1..8` (4–32dp) |
| Spasi tablet/desktop | Kelipatan 8px untuk padding seksi ≥ 600px | Android `sw600Dimensions` |
| Container | Maks. 1240px, padding samping 12px (HP) / 96px (lg) | web `px-3 lg:px-24` |
| Band (seksi selebar layar) | Padding atas-bawah `clamp(48px, 7vw, 96px)`, samping `max(5vw, 12px)` plus area aman, isi maks. 1240px. Padding samping sama dengan Header (prototipe `.band`) | Prototipe Kosio |
| Grid sampul | 1 → 2 → 3 → 4 → 5 kolom (sm → 2xl), jarak baris 56px | web `.ss-grid` |
| Seminggu di Kosio | 7 kolom `minmax(0,1fr)`, jarak 24/32px. Kolom 7 Sabat tanpa teks. Grid dipakai bila wadahnya ≥ 64rem (container query dalam rem, jadi ikut ukuran baca); lebih sempit dari itu kolom hari digeser horizontal dan kolom Sabat disembunyikan (prototipe) | Lapisan Kosio |
| Radius | `--radius-sampul` 4px (`rounded`) · `--radius-menu` 6px (`rounded-md`) · `--radius-panel` 8px (`rounded-lg`) · pil `9999px` (tombol, chip, ikon bulat) | web |
| Bayangan sampul | `0 10px 15px -3px rgb(156 163 175 / .5), 0 4px 6px -4px rgb(156 163 175 / .5)` | web `shadow-lg shadow-gray-400` |
| Bayangan ajakan | `0 20px 30px 0 rgb(0 0 0 / .20)` | adventech.io `.adventech-hero-cta` |
| Bayangan menu | `0 10px 15px -3px rgb(0 0 0 / .1)` + `ring-1 ring-black/5` | web `MenuItems` |
| Breakpoint | `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536 | Tailwind (sama dengan Adventech) |

Ukuran sampul: potret 250×335px (`folio`), turun ke lebar 128px di HP dengan rasio yang sama (±128×172px) agar sampul penerbit tidak terpotong. `square` 1:1 (192px, 128px di HP). Lanskap (`tile`/`banner`) memakai rasio 16:9. Teks di bawah sampul selebar sampulnya.

Contoh deklarasi Tailwind v4:

```css
/* src/styles/tokens.css */
@import "tailwindcss";

@theme {
  /* Adventech */
  --color-primary: #2E5797;
  --color-aksen-50: #E3F3F7;
  --color-aksen-600: #0096B4;
  --color-aksen-800: #00506B;
  --color-aksen-900: #002D47;
  --color-aksen-1000: #2F557F;
  --color-abu-1: #EFEFEF;
  --color-abu-2: #8F8E94;
  --color-abu-3: #606060;
  --color-abu-4: #383838;
  --color-abu-5: #1A1A1A;
  --color-sepia: #FBF0D9;
  --color-hijau: #21D368;
  --color-merah: #F1706B;
  /* turunan */
  --color-primary-hover: #244677;
  --color-danger: #B3261E;
  --color-success: #0E7A4B;

  --font-sans: "Lato", system-ui, sans-serif;
  --font-serif: "PT Serif", Georgia, serif;

  /* skala huruf Adventech */
  --text-xs: 0.8rem;  --text-sm: 1rem;     --text-base: 1.125rem; --text-lg: 1.25rem;
  --text-xl: 1.563rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem; --text-4xl: 3.052rem;
  --text-5xl: 3.815rem; --text-6xl: 4.768rem; --text-7xl: 5.96rem;

  --radius-sampul: 0.25rem;
  --shadow-sampul: 0 10px 15px -3px rgb(156 163 175 / .5), 0 4px 6px -4px rgb(156 163 175 / .5);
  --shadow-ajakan: 0 20px 30px 0 rgb(0 0 0 / .2);
}

html[data-tema="sepia"] { --color-bg: #FBF0D9; --color-ink-body: #383838; }
html[data-tema="gelap"] { --color-bg: #000000; --color-ink: #FFFFFF; --color-primary: #94BDFD; }
@media (prefers-color-scheme: dark) { html:not([data-tema]) { /* = gelap */ } }
```

## 5. Komponen

**Katalog:** semua komponen dan state-nya tampil di `/katalog` (lokal, CI, dan Vercel Preview; tidak ikut build produksi lewat `pageExtensions` di `next.config.ts`). Test Playwright menjalankan axe di katalog untuk tema Terang, Sepia, dan Gelap, memeriksa target sentuh ≥ 44px, cincin fokus, dan ukuran baca 150% di 360px.

Komponen dasar dibangun di atas **Radix UI primitives** (pola shadcn/ui yang disalin ke repo), lalu diberi gaya dengan token di atas. Setiap komponen interaktif wajib punya state *default, hover, focus-visible, active, disabled, loading, error*.

### 5.1 Fondasi (pola Adventech)

| Komponen | Pola Adventech | Spesifikasi Kosio |
| --- | --- | --- |
| `Button` | Pil primer, tebal, kapital `tracking-wider` | Varian `utama` (primer, teks putih, hover `primary-hover` + `drop-shadow-lg` 200ms), `garis` (garis 2px primer, seperti `btn-outline` adventech.io), `teks`, `ajakan` (utama + `--shadow-ajakan`, satu per halaman). Teks `teks-tombol` (14px) tebal kapital `tracking-[.06em]`. Tinggi min 44px (48px di ukuran ≥ 125%) |
| `LabelGrup` | `.feed-group` + "See All ›" | Label kapital primer di kiri. Tautan "Lihat semua ›" di kanan menjadi bidang primer saat hover |
| `Sampul` | `folio` / `square` / `tile` / `banner` | Gambar + radius 4px + `--shadow-sampul`. Judul `text-xl` tebal, meta kapital `text-sm` Abu-3. Hover naik 4px (hanya bila bertautan). Tanpa gambar atau gambar gagal dimuat: panel `--color-konten` (bawaan aksen-800) berisi judul putih, `aria-hidden` |
| `DaftarBernomor` | Daftar pelajaran `Lessons.vue` | Nomor `text-2xl` tebal Abu-2 (dekoratif, `aria-hidden`), judul `text-xl` tebal primer bila bertautan (tanpa tautan: `ink`), tanggal Abu-3. Butir aktif: nomor dalam lingkaran primer (atau `--color-konten`) dan keterangan pembaca layar. Kolom nomor selebar nomor terpanjang, jadi bisa berisi jam (tata ibadah) |
| `KartuInfo` | `publishingInfo` | `rounded` 4px, `p-4`, `bg-surface-2`, hover lebih gelap (`--color-line`), *chevron* dalam lingkaran bidang tombol (putih di atas primer; hitam di atas putih pada tema Gelap) |
| `Kredit` | `ResourceCredits` | Nama tebal + peran Abu-3 (`<dl>`: pembaca layar membaca peran lalu nama). Rata kanan di samping sampul (desktop), di bawah (HP) |
| `Shimmer` | `LoadingList`, `LoadingDetail` | Kerangka abu bergerak 1,2 detik. Mati pada kurangi-gerak (abu statis) |
| `Link` | Primer, garis bawah saat hover | Tautan isi selalu bergaris bawah (offset 3px). Tautan navigasi bergaris bawah saat hover |
| `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch` | Headless UI | Label selalu terlihat (bukan placeholder), tebal, dengan penanda "(wajib)" untuk medan wajib. Kotak isian `rounded-md`, huruf 18px (Safari iOS tidak memperbesar layar), tinggi min 44px, batas 1px `line-strong` (hover `ink-body`, galat 2px `danger`). Keterangan dan galat terhubung lewat `aria-describedby`. Pesan galat `danger` dengan ikon di bawah kontrol dan diumumkan `aria-live`. `Select` dan `Checkbox` memakai Radix; daftar pilihan memakai pola menu (`menu-gerak`). Label checkbox di samping kotak 24px dan ikut bisa diklik (baris ≥ 44px) |
| `Menu`, `Dialog`, `Sheet` (HP), `Popover`, `Toast` | Headless UI `MenuItems` | `rounded-md`, `--shadow` menu + `ring-black/5`. Masuk 100ms, keluar 75ms. Fokus terkunci, Esc menutup. **Implementasi (KOS-005d):** Radix `DropdownMenu`, `Dialog`, dan `Toast`. Butir menu setinggi ≥ 44px dengan ikon 20px `ink-body`, sorotan `surface-2`, butir tautan eksternal diberi keterangan "(membuka situs lain)". `Dialog` di tengah (lebar maks 28rem) dan `Sheet` dari bawah (sudut atas `rounded-md`, pegangan 40×4px `line-strong`, maks 85dvh, di ≥ 768px berdiri di tengah bawah selebar maks 32rem) memakai scrim hitam 25% (prototipe Opsi Baca), judul `text-xl` tebal, tombol Tutup bulat 44px, dan aksi di kaki rata kanan. `Toast` memakai panel menu yang sama dengan ikon info `primary`, sukses `success`, galat `danger`, muncul di bawah tengah (HP) atau kanan bawah (desktop), hilang setelah 5 detik (galat 8 detik, diumumkan segera), bisa digeser ke kanan, dan F8 memindahkan fokus ke daftarnya. `Popover` dibuat saat pertama dibutuhkan, dengan panel dan gerak yang sama |

### 5.2 Identitas

| Komponen | Catatan |
| --- | --- |
| `AdventistSymbol` | SVG resmi, tanpa modifikasi. **Implementasi (KOS-006):** berkas resmi hanya dari pemilik, ditampilkan apa adanya lewat `<img>` (CSS halaman tidak bisa mewarnai ulang), tinggi 36px, versi putih untuk tema Gelap. Lokasi berkas di `src/lib/identitas.ts`; selama berkas belum ada, komponen tidak menampilkan apa pun (tanpa logo pengganti) |
| `EntityLockup` | Simbol + nama dua baris tebal 14px ("Gereja Masehi Advent Hari Ketujuh" / "Jemaat Kosio"), tanpa patah baris. Di HP hanya "Jemaat Kosio" yang tampil, nama lengkap tetap dibacakan. Simbol di dalamnya dekoratif (`alt=""`) |
| `Header` | Pola `Header.vue`: logo 36px + nama dua baris tebal ("Gereja Masehi Advent Hari Ketujuh" / "Jemaat Kosio"), tautan + `Aa` + tombol ajakan di kanan, `border-b` `--color-line`. **Implementasi (KOS-006):** selebar layar dengan padding `max(5vw, 12px)` (prototipe). Tautan tebal `ink` tampil mulai 1024px, halaman aktif `primary` bergaris bawah (`aria-current`). Tombol ajakan tampil di 768–1023px dan mulai 1280px; di 1024–1279px tempatnya dipakai navigasi (tautan "Kunjungi" menuju tujuan yang sama). `TombolAa`: lingkaran 44px bergaris 2px warna teks, nama "Opsi baca (Aa)". **KOS-007:** grup navigasi (Ibadah, Tentang) membuka `Menu` berisi tautan; pemicu grup yang memuat halaman aktif bergaris bawah `primary`, dan butir aktifnya diberi keterangan "(halaman ini)". Di 768–1023px tautan diganti tombol "Menu" yang membuka seluruh navigasi dalam `Sheet` (di bawah 768px lewat NavBawah). Semua batas lebar Header dan NavBawah adalah container query dalam rem (48/64/80rem = 768/1024/1280px pada ukuran baca 100%), jadi pada 150% di layar 1440px header memakai tombol Menu dan tidak melebar. Header menempel di atas saat digulir (`sticky`). Mode `transparan` (di atas Langit): `fixed`, tanpa latar dan garis, warna `skema-langit` (§2.6), lalu solid setelah 24px gulir. Tanpa JS, header transparan tampil solid. `html` diberi `scroll-padding-top: 5rem` agar sasaran tautan tidak tertutup header |
| `Band` | Seksi selebar layar (§4) dengan bidang `polos`, `aksen-800`, atau `aksen-900` (skema §2.6). Ritme bidang ARAH-VISUAL §7 |
| `TautanLewati` | "Lewati ke isi utama" ke `<main id="utama">`: elemen pertama yang dijangkau Tab, tersembunyi di atas layar sampai fokus, lalu tampil sebagai panel `bg` bergaris dengan teks `primary` tebal bergaris bawah |
| `CreationGrid` + `KolomHari` | Grid 7 hari (§4). Kolom hari: panel `rounded-lg` bergaris `line`, judul Lato 900, hari ini bidang tombol + naik 4px (`aria-current="date"`). Kolom Sabat `surface-2`, `aria-hidden`, dan **menolak teks**: isi bertek tidak dirender dan memicu peringatan di mode pengembangan |
| `Footer` | Bidang `aksen-900` (adventech.io memakai hitam). Teks putih, sekunder `aksen-50`. **Implementasi (KOS-007):** `Band` `aksen-900`, empat kolom (desktop) → dua (≥ 640px) → satu: identitas + alamat (+ kontak dan media sosial bila diisi), Ibadah, Jemaat, Lainnya. Judul kolom putih tebal, tautan aksen-50 setinggi 44px dengan garis bawah saat hover. Baris kaki `text-xs` di atas garis putih 14%: catatan atribusi Adventech dan tautan kecil "Portal pengurus". Data jemaat datang dari Pengaturan (KOS-101); alamat yang belum diisi tampil "Alamat lengkap menyusul" |

### 5.3 Domain

| Komponen | Isi |
| --- | --- |
| `Langit` | Hero langit (token Adventech): gradien keadaan, matahari/bulan pada busur di kanan teks, bintang (malam), siluet gereja. Judul Lato 900 |
| `HitungMundurSabat` | Teks hidup (`aria-live="off"`, diperbarui setiap menit) dengan titik Hijau saat Sabat berlangsung. Versi statis dirender server |
| `KartuSabatIni` | Label grup "SABAT INI", tanggal, jam Sekolah Sabat & Khotbah, tombol arah |
| `KartuSekolahSabat` | **Sampul asli + warna triwulan dari API Adventech** (`cover`, `color_primary`), judul triwulan, pelajaran minggu ini dan berikutnya (`DaftarBernomor`), tombol "Baca di Sabbath School ↗" ke aplikasi resmi, atribusi |
| `SemingguDiKosio` | 7 kolom hari. "Hari ini" ditandai primer. Kolom Sabat berlatar aksen-50 tanpa teks |
| `KartuKegiatan` | `Sampul` lanskap (`tile`) + blok tanggal + judul + tempat. `view-transition-name` untuk transisi ke detail |
| `HeroBacaan` | Pola `Read.vue`: gambar penuh (min. 335px), gradien transparan → hitam, tanggal kapital tipis, judul Lato 900 putih, `OpsiBaca` di bidang `black/60` |
| `TataIbadah` | `DaftarBernomor` (waktu, acara, lagu, petugas) |
| `TabelPetugas` | Tabel di desktop, daftar bertumpuk di HP |
| `TabelMatahariTerbenam` | Bulanan, baris Jumat/Sabtu ditonjolkan aksen-50, siap cetak |
| `PemutarKhotbah` | Facade YouTube (gambar + tombol putar pil), iframe `youtube-nocookie` dimuat saat diklik |
| `OpsiBaca` | Pola `ReaderOptions` Adventech: segmen **Terang · Sepia · Gelap · Otomatis**, huruf **PT Serif · Lato**, slider ukuran "Aa — **Aa**" 5 langkah, ditambah kontras tinggi dan kurangi gerak |
| `NavBawah` | Navigasi bawah HP (4 tujuan), ikon + label, butir aktif primer. **Implementasi (KOS-007):** tampil di bawah 48rem (768px pada 100%, ikut ukuran baca). Beranda · Ibadah · Warta · Menu (Heroicons outline 24px + label 14px tebal, butir ≥ 56px), latar `bg` bergaris atas `line`, plus area aman bawah. Butir aktif `primary` dengan `aria-current="page"` (awalan URL terpanjang, mis. `/warta/2026-12-19` → Warta). "Menu" membuka seluruh navigasi dalam `Sheet`. Menempel lewat `sticky` di akhir halaman (bukan `fixed`), jadi isi terakhir tidak tertutup; tingginya diumumkan sebagai `--tinggi-nav-bawah` agar Toast muncul di atasnya |

### 5.4 Portal Pengurus

`DataTable` (cari, filter, urut, paginasi), `ResourceForm` (form dari skema Zod), `StatusBadge` (Draft/Terjadwal/Terbit/Arsip), `PublishBar` (simpan draft, pratinjau, terbitkan, jadwalkan), `MediaPicker`, `PemilihWarnaKonten` (dengan uji kontras otomatis, §2.2), `AuditTimeline`, `PermissionMatrix`, `ConfirmDestructive` (wajib mengetik nama item untuk hapus permanen). Portal memakai token yang sama, dengan latar `bg-soft` dan kartu putih.

## 6. Konten dan bahasa (microcopy)

- Bahasa Indonesia yang hangat dan langsung. Menyapa dengan "Anda", bukan "kamu", sebagai penghormatan lintas usia.
- Tombol memakai kata kerja: "Rencanakan kunjungan", "Unduh warta", "Tambah ke kalender", "Baca di Sabbath School".
- Penulisan waktu: "Sabtu, 19 Desember 2026 · 09.00 WITA", dengan titik sebagai pemisah jam sesuai PUEBI.
- Istilah Sekolah Sabat mengikuti terjemahan resmi Adventech/penerbit (`in`), misalnya "Pedoman Pendalaman Alkitab Sekolah Sabat Dewasa".
- Hindari jargon internal di halaman publik (misalnya "KK" ditulis "Kelompok Kecil" pada kemunculan pertama).
- Pesan galat menjelaskan apa yang terjadi dan apa yang bisa dilakukan.

## 7. Aksesibilitas (ringkas)

Standar WCAG 2.2 AA. Target sentuh ≥ 44px. Fokus terlihat. Urutan heading benar (satu `h1`). Teks alternatif wajib pada upload: Portal menolak menyimpan tanpa alt, kecuali gambar ditandai dekoratif. Sampul Sekolah Sabat diberi alt "Sampul pelajaran Sekolah Sabat: {judul}". Gerak mengikuti [Panduan Gerak](MOTION.md). Detail pengujian ada di [Strategi Kualitas](../05-kualitas/STRATEGI-PENGUJIAN-DAN-KUALITAS.md).
