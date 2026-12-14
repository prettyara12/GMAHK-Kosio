# Analisis Bahasa Visual Adventech

> **Mengapa dokumen ini ada.** Pemilik produk menetapkan (14 Desember 2026) bahwa desain situs Kosio **wajib berdasar Adventech**. Dokumen ini mencatat bahasa visual Adventech yang sebenarnya, diambil dari kode sumber dan berkas desain mereka yang terbuka untuk publik, bukan dari kesan atau tangkapan layar. Keputusan yang diambil dari temuan ini ada di [Arah Visual](../02-desain/ARAH-VISUAL.md), [Design System](../02-desain/DESIGN-SYSTEM.md), dan [ADR-013](../03-arsitektur/ADR.md#adr-013-desain-wajib-berdasar-adventech).

## 1. Siapa Adventech

Adventech adalah gerakan sukarelawan. Semua kontributornya anggota Gereja Masehi Advent Hari Ketujuh. Adventech membuat aplikasi resmi **Sabbath School & PM** dan bermitra dengan Departemen Sekolah Sabat dan Pelayanan Perorangan General Conference. Aplikasi ini tersedia di Android, iOS, dan web dalam 39 bahasa, termasuk Bahasa Indonesia (kode `in`). Banyak anggota jemaat sudah membukanya setiap minggu, dan Rinegetan Connect pun mengambil pelajaran Sekolah Sabat dari API-nya.

Bagi Kosio, menyelaraskan diri dengan Adventech berarti situs gereja **terasa akrab** bagi jemaat yang sudah terbiasa dengan aplikasi itu.

## 2. Sumber yang diperiksa

Semua repositori di-*clone* dalam mode baca saja pada 14 Desember 2026.

| Repositori | Isi | Lisensi | Yang diambil |
| --- | --- | --- | --- |
| [`Adventech/sabbath-school-web`](https://github.com/Adventech/sabbath-school-web) | Aplikasi web Sabbath School (Vue 3, Tailwind 3.4) | **Tanpa berkas LICENSE** | Hanya nilai desain (warna, skala huruf, ukuran sampul) dan pola tata letak. **Kode tidak disalin** |
| [`Adventech/sabbath-school-android`](https://github.com/Adventech/sabbath-school-android) | Aplikasi Android (Jetpack Compose) | MIT | Token warna, tipografi, dan dimensi |
| [`Adventech/adventech.io`](https://github.com/Adventech/adventech.io) | Situs adventech.io (Bootstrap) | Tanpa berkas LICENSE | Gaya judul, paragraf, dan tombol ajakan |
| [`Adventech/design`](https://github.com/Adventech/design) | Berkas Sketch untuk iOS, web, dan situs | MIT | Palet desain iOS dan situs |
| [`Adventech/sabbath-school-lessons`](https://github.com/Adventech/sabbath-school-lessons) | Konten pelajaran semua bahasa | MIT untuk kode. Isi dan sampul pelajaran milik penerbitnya | Metadata triwulan bahasa `in` (judul, tanggal, warna) |

Berkas kunci: `tailwind.config.js`, `src/style.css`, `src/components/Header.vue`, `src/views/Quarterlies.vue`, `src/views/Lessons.vue`, `src/views/Read.vue`, `src/components/Reader/ReaderOptions.vue`, `src/components/Resources/*` (web); `common/design-compose/.../theme/color/SsColors.kt`, `Type.kt`, `Dimensions.kt` (Android); `style/base.css`, `scss/adventech.scss` (adventech.io).

## 3. DNA visual Adventech

### 3.1 Warna

| Nama di sumber | Hex | Asal | Peran di Adventech | Kontras di putih |
| --- | --- | --- | --- | --- |
| `BaseBlue` / `--color-primary` | `#2E5797` | Android `LightColorScheme.primary`, web `:root` | **Warna utama.** Tombol, tautan, label grup, butir aktif | 7,18:1 |
| `sspm-accent-900` | `#002D47` | web `tailwind.config.js` | Aksen tergelap | 14,32:1 |
| `sspm-accent-800` / `sspm-accent` | `#00506B` | web | Aksen utama Sabbath School & PM | 8,90:1 |
| `sspm-accent-600` | `#0096B4` | web | Aksen terang | 3,49:1 (bukan untuk teks kecil) |
| `sspm-accent-1000` | `#2F557F` | web | Biru baja | 7,70:1 |
| `sspm-accent-50` / `sspm-secondary` | `#E3F3F7` | web | Latar berwarna lembut | |
| `BaseGrey1` | `#EFEFEF` | Android | Latar sekunder, *drag handle* | |
| `BaseGrey2` | `#8F8E94` | Android, Sketch iOS | Ikon, metadata besar | 3,25:1 (bukan untuk teks kecil) |
| `BaseGrey3` | `#606060` | Android `onSurface` | **Warna teks isi** | 6,29:1 |
| `BaseGrey4` | `#383838` | Android | Teks tegas | 11,73:1 |
| `BaseGrey5` | `#1A1A1A` | Android | Judul, permukaan gelap | 17,40:1 |
| `BaseRed` | `#F1706B` | Android `error` | Galat | 2,89:1 (bukan untuk teks) |
| `TextLink` (gelap) | `#94BDFD` | Android | Tautan di tema gelap | 10,96:1 di hitam |
| `sepia` | `#FBF0D9` | web | Tema baca sepia | |
| `primary` (situs) | `#21D368` | adventech.io | Tombol unduh/donasi situs adventech.io | 1,98:1 (hanya bidang + teks gelap) |
| `info` (situs) | `#E8ECF3` | adventech.io | Latar info | |
| garis header | `#E8E9EB` | adventech.io | Garis bawah header | |

Tema gelap Adventech memakai **hitam murni** (`#000000`) sebagai latar, teks putih, dan warna utama berubah menjadi putih. Latar halaman web terang memakai `gray-50` (`#F9FAFB`).

### 3.2 Tipografi

- **Lato di semua tempat.** Lato dipakai di web (`fontFamily.sans: ['lato', 'sans-serif']`), Android (`LatoFontFamily` untuk seluruh `SsTypography`), dan adventech.io (Lato 400/700/900).
- Judul situs adventech.io memakai **Lato 900**, sedangkan judul aplikasi memakai Bold. Paragraf pembuka situs berukuran 22px dengan berat 300 dan warna `#4A4A4A`.
- **Pilihan huruf pembaca:** Lato, Andada, PT Serif, dan PT Sans. Berkas Lora juga tersedia di aset web.
- **Skala huruf web** memakai *major third* (×1,25): `xs` 0,8rem · `sm` 1rem · **`base` 1,125rem (18px)** · `lg` 1,25 · `xl` 1,563 · `2xl` 1,953 · `3xl` 2,441 · `4xl` 3,052 · `5xl` 3,815 · `6xl` 4,768 · `7xl` 5,96rem. Teks isi bawaannya 18px, ramah untuk pembaca senior.
- **Skala Android (Material 3):** display 57/64 Bold · 45/52 Medium · 36/44; headline 32/40 · 28/36 · 24/32 Bold; title 20/26 Bold · 16/24 Medium · 14/20 Bold; body 18/24.

### 3.3 Tata letak dan komponen

| Pola | Bentuk di Adventech |
| --- | --- |
| **Header** | Logo 36px + nama dua baris tebal kecil ("Sabbath School and / Personal Ministries"), tombol di kanan, **garis bawah tipis** sebagai pemisah. Tanpa bayangan |
| **Sampul lebih dulu** (*cover-first*) | Sampul triwulan potret 250×335px, sudut `rounded` (4px), `shadow-lg` keabuan. Di bawahnya judul `xl` tebal dan tanggal kapital `xs` abu |
| **Label grup** | Nama grup `text-sm font-bold uppercase` berwarna primer, dengan tautan "See All ›" di kanan yang menjadi bidang primer saat hover |
| **Tampilan feed** | Empat bentuk: `folio` (potret), `square`, `tile` (lanskap), `banner` (lanskap lebar). Grup bisa horizontal atau vertikal |
| **Daftar pelajaran bernomor** | Nomor besar abu (`2xl` tebal), judul primer tebal `xl`, rentang tanggal `sm` abu |
| **Hero bacaan** | Gambar sampul pelajaran selebar kartu (min. 335px), gradien transparan → hitam di bawah, tanggal kapital tipis, judul `4xl` tebal putih. Opsi pembaca di pojok kanan atas, di atas bidang `black/60` |
| **Opsi pembaca** | Segmen Light · Sepia · Dark · Auto, pilihan huruf, dan *slider* ukuran 1–5 di antara "Aa" kecil dan "Aa" besar |
| **Tombol** | Pil `rounded-full`, bidang primer, teks putih tebal kapital, `tracking-wider`. Tombol ajakan adventech.io: radius 25px dengan bayangan `0 20px 30px rgba(0,0,0,.2)` |
| **Kartu info** | `rounded p-4 bg-gray-100`, hover `bg-gray-200`, teks abu kecil, *chevron* dalam lingkaran primer |
| **Kredit** | Nama tebal + peran abu, rata kanan di samping sampul |
| **Memuat** | *Shimmer skeleton* (`LoadingList`, `LoadingDetail`), bukan *spinner* |
| **Spasi** | Kelipatan 4dp (4–32dp). Di layar ≥600dp, kelipatannya menjadi 8dp |

### 3.4 Gerak

Tenang dan fungsional:

- Menu: masuk 100ms *ease-out* (skala 0,95 → 1, *opacity* 0 → 1), keluar 75ms *ease-in*.
- Hover tombol: `drop-shadow-lg`, 200ms *ease-in*.
- Hover tautan unduh: `scale(1.038)` + bayangan, 250ms *ease-in-out*.
- Tombol bulat "lihat semua": naik 4px (`-translate-y-1`).
- Perubahan warna: 0,5 detik *ease*.

Tidak ada parallax, adegan *pinned*, atau animasi masuk besar.

### 3.5 Warna dinamis per konten

Setiap triwulan pelajaran membawa warnanya sendiri (`color_primary`, `color_primary_dark`), dan aplikasi mewarnai label serta tombol dengan warna itu lewat variabel `--color-primary`. Contoh nyata untuk bahasa Indonesia, triwulan IV 2026 (`src/in/2026-04/info.yml`):

| Bidang | Nilai |
| --- | --- |
| Judul | **Karunia Nubuat** |
| Periode | Oktober · November · Desember 2026 (26/09–25/12/2026) |
| `color_primary` / `color_primary_dark` | `#5A2C32` / `#541B23` (putih di atasnya 11,4:1) |
| Pelajaran 12 (12–18 Des) | Wahyu Nubuat Akhir Zaman |
| Pelajaran 13 (19–25 Des) | Berkat-Berkat dari Firman Nubuat |

## 4. Kekuatan dan keterbatasan untuk situs gereja

**Kekuatan**

1. **Akrab.** Jemaat sudah mengenal tampilan ini dari aplikasi Sekolah Sabat.
2. **Berfokus pada bacaan.** Teks 18px, tema sepia, dan pilihan huruf cocok untuk warta dan pelajaran.
3. **Tenang dan tahan lama.** Biru, abu, dan putih tidak cepat usang.
4. **Konten sebagai warna.** Sampul dan warna triwulan memberi variasi alami tanpa perlu dekorasi.

**Keterbatasan dan cara menanganinya**

| Keterbatasan | Penanganan di Kosio |
| --- | --- |
| Adventech dirancang untuk aplikasi baca, bukan situs penyambutan pengunjung. Tidak ada pola hero atau beranda gereja | Kosio menambah **Langit Kosio** sebagai hero, tetapi seluruh warnanya diambil dari token Adventech |
| Beberapa warna tidak lolos kontras untuk teks: `#8F8E94` (3,25), `#0096B4` (3,49), `#F1706B` (2,89), dan `#21D368` (1,98) | Dibatasi untuk ikon, bidang, dan teks besar. Ada aturan pemakaian di [Design System §2](../02-desain/DESIGN-SYSTEM.md#2-warna) |
| Tombol kapital `text-xs` (±13px) terlalu kecil untuk jemaat senior | Ukurannya dinaikkan ke 14px dengan tinggi minimal 44px |
| Fokus keyboard tidak dirancang khusus | Cincin fokus primer 2px ditambahkan |
| Tidak ada token keberhasilan atau galat untuk teks | Turunan gelap ditambahkan dan ditandai *turunan* |

## 5. Kesimpulan

Kosio mengambil **token, komponen, dan pola baca Adventech apa adanya**, lalu menambah lapisan kecil yang khas Kosio: langit, hitung mundur Sabat, seminggu di Kosio, dan konten lokal. Lapisan itu pun memakai token Adventech. Rincian keputusannya ada di [Arah Visual](../02-desain/ARAH-VISUAL.md).
