# Arah Visual: Berbasis Adventech, dengan "Langit Kosio"

> **Status:** usulan desain, perlu persetujuan pengurus. Desain **wajib berdasar Adventech** (keputusan pemilik produk, [ADR-013](../03-arsitektur/ADR.md#adr-013-desain-wajib-berdasar-adventech)). Bukti sumbernya ada di [Analisis Bahasa Visual Adventech](../00-analisis/ANALISIS-DESAIN-ADVENTECH.md). Prototipe interaktif ada di [`prototipe/index.html`](prototipe/index.html) dan bisa dibuka langsung di browser.

## 1. Gagasan inti

Setiap minggu jemaat membuka aplikasi **Sabbath School** buatan Adventech. Situs Kosio harus terasa seperti rumah dari aplikasi itu: huruf Lato yang sama, biru Adventech yang sama, sampul pelajaran sebagai pusat perhatian, dan pilihan baca Terang · Sepia · Gelap yang sama.

Di atas fondasi itu, Kosio menambahkan **satu ciri khas lokal**:

> **Langit Kosio.** Sabat dimulai saat matahari terbenam.

- **Hero langit hidup.** Warna langit beranda mengikuti posisi matahari sebenarnya di koordinat gereja. Keempat keadaannya, yaitu fajar, siang, senja, dan malam, **seluruhnya memakai token warna Adventech** (§4.2).
- **Hitung mundur Sabat.** Contohnya: "Sabat dimulai dalam 1 hari 4 jam. Matahari terbenam Jumat pukul 17.43 WITA."
- **Seminggu di Kosio.** Tujuh kolom untuk tujuh hari. Kolom Sabat dibiarkan tanpa teks sebagai ruang kudus, sesuai pedoman identitas Advent. Acara Sabat ditampilkan di panel di bawah kolom 1–6.

**Rumusnya: 80% Adventech, 20% Kosio.** Adventech menyumbang token, komponen, dan pola bacanya. Kosio menyumbang langit, hitung mundur, seminggu di Kosio, dan konten lokal. Lapisan Kosio pun tidak menambah warna atau huruf di luar Adventech.

## 2. Kata kunci rasa

**Akrab · Tenang · Jernih · Hidup · Lokal**

Yang dihindari: megah, gelap misterius, korporat, trendi, ramai, dan "berbeda sendiri" dari aplikasi Adventech.

## 3. Yang diambil dari Adventech

| Unsur | Adventech (sumber) | Di Kosio |
| --- | --- | --- |
| Huruf | Lato di web, Android, dan adventech.io. Pembaca bisa memilih PT Serif | **Lato** untuk UI dan judul (900 untuk hero, seperti adventech.io). **PT Serif** untuk bacaan panjang dan ayat. Pembaca bisa beralih ke Lato |
| Warna utama | `#2E5797` (`BaseBlue`, `--color-primary`) | Tombol utama, tautan, label grup, penanda "hari ini" |
| Aksen | Skala SSPM: `#002D47` · `#00506B` · `#0096B4` · `#2F557F` · `#E3F3F7` | Bidang warna penuh (warta, footer), langit, latar lembut |
| Abu | `#1A1A1A` · `#383838` · `#606060` · `#8F8E94` · `#EFEFEF` | Judul, teks isi (`#606060`), ikon, latar sekunder |
| Latar | Putih dan `gray-50` `#F9FAFB` | Sama |
| Tema baca | Light · Sepia `#FBF0D9` · Dark (hitam murni) · Auto | **Opsi Baca** dengan pilihan yang sama, ditambah ukuran teks, kontras tinggi, dan kurangi gerak |
| Sampul | Potret 250×335, `rounded` 4px, `shadow-lg` | Sampul Sekolah Sabat (asli dari API Adventech), seri khotbah, dan warta |
| Label grup | Kapital tebal kecil berwarna primer + "See All ›" | "SABAT INI", "KEGIATAN", ... + "Lihat semua ›" |
| Daftar bernomor | Nomor besar abu + judul primer + tanggal | Tata ibadah, seri khotbah, arsip warta |
| Hero bacaan | Gambar penuh, gradien ke hitam, tanggal kapital, judul putih | Detail warta, khotbah, dan kegiatan |
| Tombol | Pil `rounded-full`, primer, tebal | Sama, minimal 14px dan tinggi 44px |
| Warna per konten | `color_primary` per triwulan | Kartu Sekolah Sabat memakai warna triwulan yang berjalan. Seri khotbah dan kegiatan boleh punya warna sendiri yang sudah diuji kontrasnya |
| Gerak | Tenang: 75–250ms, naik 4px, skala 1,038 | Sama. Langit dan adegan "Seminggu" adalah tambahan Kosio ([Panduan Gerak](MOTION.md)) |
| Memuat | *Shimmer skeleton* | Sama |

## 4. Palet

Semua warna berasal dari Adventech. Warna yang **diturunkan** demi aksesibilitas ditandai *turunan*. Kontras lengkapnya ada di [Design System §2](DESIGN-SYSTEM.md#2-warna).

### 4.1 Peran warna

| Peran | Nama Kosio | Hex | Sumber | Dipakai untuk |
| --- | --- | --- | --- | --- |
| Dasar | Putih | `#FFFFFF` | Adventech | Latar baca, kartu |
| Latar halaman | Abu-50 | `#F9FAFB` | web `gray-50` | Latar seksi tenang |
| **Utama** | **Biru Adventech** | `#2E5797` | `BaseBlue` | Tombol utama, tautan, label grup, "hari ini". Satu-satunya warna interaktif |
| Bidang tenang | Aksen-800 | `#00506B` | `sspm-accent-800` | Band warta, ajakan |
| Bidang tergelap | Aksen-900 | `#002D47` | `sspm-accent-900` | Footer, langit malam |
| Latar lembut | Aksen-50 | `#E3F3F7` | `sspm-accent-50` | Chip, sorotan, kolom Sabat |
| Judul | Abu-5 | `#1A1A1A` | `BaseGrey5` | Judul |
| Isi | Abu-3 | `#606060` | `BaseGrey3` | Teks isi (sama dengan aplikasi) |
| Tanda hidup | Hijau Adventech | `#21D368` | adventech.io | Hanya **bidang** dengan teks gelap: "Sedang berlangsung", "Siaran langsung". Maks. satu per layar |
| Baca sepia | Sepia | `#FBF0D9` | web reader | Tema baca sepia, langit fajar dan senja |

**Larangan palet:** menambah warna merek di luar daftar ini, gradien di luar `Langit`, hero bacaan, dan *shimmer*, teks bergradien, ungu, dan glassmorphism. Bidang semi-hitam di atas foto (`black/60`, seperti opsi pembaca Adventech) boleh dipakai karena berfungsi sebagai *scrim*, bukan efek kaca.

### 4.2 Langit: empat keadaan dari token Adventech

Gradien langit adalah satu-satunya gradien dekoratif. Gradien hero bacaan dan *shimmer* bersifat fungsional (pola Adventech). Setiap titik warnanya adalah token Adventech.

| Keadaan | Kapan (relatif terhadap matahari) | Atas → bawah | Tinta | Kontras terendah |
| --- | --- | --- | --- | --- |
| Fajar | −30 s.d. +60 mnt dari terbit | Aksen-50 `#E3F3F7` → Sepia `#FBF0D9` | Abu-5 | 15,3:1 |
| Siang | Setelah fajar s.d. 90 mnt sebelum terbenam | Aksen-600 `#0096B4` → Aksen-50 `#E3F3F7` | Abu-5 | 4,99:1 |
| Senja | 90 mnt sebelum s.d. 30 mnt setelah terbenam | Merah Adventech `#F1706B` → Sepia `#FBF0D9` | Abu-5 | 6,0:1 |
| Malam | Selebihnya | Aksen-900 `#002D47` → Aksen-1000 `#2F557F` | Putih | 7,7:1 |

Di Opsi Baca dengan ukuran 125/150% atau kontras tinggi, langit menjadi satu warna datar, sedangkan matahari dan bintang disembunyikan.

## 5. Tipografi

| Peran | Font | Gaya |
| --- | --- | --- |
| Hero dan judul halaman | **Lato 900** | Rapat (`line-height` 1,05), *sentence case*, seperti judul adventech.io |
| Judul seksi dan kartu | **Lato 700** | Skala Adventech (§3.2 analisis) |
| Label grup | Lato 700, kapital, `tracking` 0,04em | Hanya untuk nama grup, seperti `feed-group` Adventech. Bukan monospace |
| UI dan isi | **Lato 400**, isi 18px | Warna Abu-3 `#606060`, sama dengan aplikasi |
| Paragraf pembuka | Lato 300, ≥ 20px | Seperti paragraf adventech.io. Jangan dipakai di bawah 20px |
| Bacaan panjang dan ayat | **PT Serif** 400/700 | Warta, pelajaran, kutipan Alkitab. Pembaca bisa beralih ke Lato |
| Lockup jemaat | Mengikuti identitas resmi Advent (simbol + nama) | Sama seperti sampul pelajaran Adventech yang memakai simbol resmi |

Lato dan PT Serif berlisensi SIL OFL dan di-*self-host*.

## 6. Gambar dan sampul

1. **Sampul lebih dulu.** Konten yang punya sampul (Sekolah Sabat, seri khotbah, warta) ditampilkan dengan sampul potret 3:4 sebagai jangkar, mengikuti `Quarterlies.vue` dan `Lessons.vue`.
2. **Sampul Sekolah Sabat asli** diambil dari API Adventech (bidang `cover`), lengkap dengan warna triwulannya. Kosio **tidak menyimpan salinan** sampul. Sampul dirujuk seperti di aplikasi resmi, dan hak ciptanya tetap pada penerbit.
3. **Foto gereja di cakrawala hero.** Sebelum foto tersedia, pakai siluet gereja dan bukit dari token Aksen.
4. **Foto jemaat asli** dengan consent. Cahaya alami, momen nyata.
5. Tanpa foto stok dan tanpa ilustrasi 3D/AI generik di produksi.
6. **Ikon:** Heroicons (set yang dipakai Adventech web), varian *outline* 24px untuk navigasi dan *solid* 20px untuk butir kecil. Jangan dicampur dengan set lain. Tanpa emoji.

## 7. Komposisi

- Kontainer maks. 1240px. Ritme bidangnya: putih → aksen-800 (warta) → putih → aksen-900 (footer).
- **Header ala Adventech:** logo + nama dua baris tebal, tautan di kanan, garis bawah tipis. Di atas langit, header transparan lalu menjadi putih bergaris setelah digulir.
- **Grup ala feed Adventech:** setiap seksi dibuka label grup + "Lihat semua ›", lalu deretan sampul atau kartu.
- **Halaman detail ala `Lessons.vue`:** sampul dan kredit di kiri (3/12), sedangkan judul, deskripsi, tombol "Baca", dan daftar bernomor di kanan.
- Judul satu warna. Penekanan datang dari ukuran dan berat, bukan warna.

## 8. Halaman kunci (sketsa)

### Beranda, desktop

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│ (◎) Gereja Masehi Advent Hari Ketujuh   Kunjungi Ibadah Kegiatan Warta  Aa (Rencanakan)│
│     Jemaat Kosio                                                    · ✦        │  LANGIT
│   Selamat sore.                                                  ☀ (posisi nyata)│  (token Adventech)
│   Ada tempat untuk Anda di hari Sabat.          ← Lato 900                     │
│   ● Sabat dimulai dalam 1 hari 4 jam. Terbenam Jumat 17.43 WITA                │
│ ▁▂▃▅▆▇█  bukit aksen  ⛪ siluet gereja  ▇▆▅▃▂▁                                    │
├───────────────────────────────────────────────────────────────────────────────┤
│ SABAT INI                                                     Lihat semua ›    │  label grup
│ ┌ Sabtu, 19 Des ────────┐ ┌ Lokasi ────────────┐ ┌ Pertama kali? ────────────┐ │
│ │ 09.00 Sekolah Sabat   │ │ Jl. … Kosio        │ │ Kami siap menyambut       │ │
│ │ 10.45 Ibadah Khotbah  │ │ (Arah ke gereja ↗) │ │ (RENCANAKAN KUNJUNGAN)    │ │
│ └───────────────────────┘ └────────────────────┘ └───────────────────────────┘ │
├───────────────────────────────────────────────────────────────────────────────┤
│ SEKOLAH SABAT                                                 Lihat semua ›    │
│ ┌──────┐  Karunia Nubuat                         ← warna triwulan #5A2C32       │
│ │sampul│  OKTOBER · NOVEMBER · DESEMBER 2026                                   │
│ │ asli │  12  Wahyu Nubuat Akhir Zaman      12–18 Des                          │
│ │      │  13  Berkat-Berkat dari Firman...  19–25 Des   (BACA DI SABBATH SCHOOL)│
│ └──────┘                                                                       │
├───────────────────────────────────────────────────────────────────────────────┤
│ SEMINGGU DI KOSIO                                                              │
│ │ Min │ Sen │ Sel │ Rab 18.30 Doa │ Kam │ Jum 18.00 VP ││ ░ cahaya, tanpa teks ░ │
│ │ Sabat · 09.00 Sekolah Sabat · 10.45 Ibadah Khotbah · 15.00 PA ││ ░░░░░░░░░░░░ │
├───────────────────────────────────────────────────────────────────────────────┤
│ ███ AKSEN-800 ███  Warta Sabat · tata ibadah · petugas · (UNDUH PDF)         ███│
└───────────────────────────────────────────────────────────────────────────────┘
```

### Beranda, HP (360px)

```text
┌──────────────────────────┐
│ (◎) Jemaat Kosio    Aa  │
│  LANGIT                  │
│  Selamat sore.           │
│  Ada tempat untuk Anda   │
│  di hari Sabat.          │
│  ● Sabat dalam 1h 4j     │
│  ▂▃▅ ⛪ ▅▃▂              │
├──────────────────────────┤
│ SABAT INI · 19 Des       │  ← terlihat tanpa scroll
│ 09.00 SS · 10.45 Khotbah │
│ (ARAH) (RENCANAKAN)      │
├──────────────────────────┤
│ SEKOLAH SABAT            │
│ [sampul] Karunia Nubuat  │
├──────────────────────────┤
│ Beranda Ibadah Warta Menu│  ← nav bawah
└──────────────────────────┘
```

### Detail warta / khotbah (hero bacaan Adventech)

```text
┌───────────────────────────────────────────────┐
│ [foto/sampul penuh]             ▓ Aa ♪ ▤ ▓    │ ← opsi baca di bidang black/60
│                                               │
│ ░░░░░░ gradien transparan → hitam ░░░░░░░░░░░ │
│ SABTU, 19 DESEMBER                            │
│ Warta Sabat                     ← Lato 900 putih│
└───────────────────────────────────────────────┘
  Isi PT Serif 18px, Abu-3, maks. 68ch
```

## 9. Opsi Baca dan tema gelap

Mengikuti `ReaderOptions` Adventech, dengan tambahan aksesibilitas:

| Kontrol | Pilihan | Asal |
| --- | --- | --- |
| Tema | **Terang · Sepia · Gelap · Otomatis** | Adventech |
| Huruf bacaan | **PT Serif · Lato** | Adventech |
| Ukuran | Slider 5 langkah "Aa → **Aa**" (90/100/112,5/125/150%) | Adventech + skala Kosio |
| Kontras tinggi | Aktif/nonaktif | Tambahan Kosio |
| Kurangi gerak | Aktif/nonaktif | Tambahan Kosio |

- **Gelap** mengikuti Adventech: latar hitam murni `#000000`, permukaan `#1A1A1A`, teks putih, teks sekunder `#8F8E94`, tautan `#94BDFD`, dan tombol utama putih dengan teks hitam.
- **Sepia:** latar `#FBF0D9`, teks `#383838`.
- **Otomatis** mengikuti `prefers-color-scheme` dan menjadi bawaan.

## 10. Batas penyesuaian

| Boleh (lapisan Kosio) | Tidak boleh |
| --- | --- |
| Langit hidup, hitung mundur, seminggu di Kosio, konten lokal | Mengganti Lato atau PT Serif dengan huruf lain |
| Menaikkan ukuran minimum, kontras, dan target sentuh | Menambah warna merek di luar §4 |
| Warna konten per seri/triwulan yang lolos uji kontras | Mengubah bentuk sampul (3:4, radius 4px) dan tombol pil |
| Satu adegan gerak khas per halaman | Efek di luar gaya Adventech: glass, glow, parallax teks, kursor kustom |

Biru dan putih memang umum. Pembeda Kosio datang dari langit, sampul asli, dan konten lokal, bukan dari warna tambahan.

## 11. Checklist review desain (wajib sebelum merge)

1. **Konsistensi Adventech:** hanya token §4, huruf Lato/PT Serif, sampul 3:4 radius 4px, tombol pil, label grup kapital.
2. Lolos uji 3 detik di 360×740 (jam, lokasi, tombol arah).
3. Tidak ada ciri anti-slop ([Riset §5](../00-analisis/RISET-DESAIN-WEB-MODERN.md#5-ciri-ai-slop-dan-aturan-anti-slop)).
4. Gradien hanya ada di `Langit`, hero bacaan, dan *shimmer* memuat.
5. Hijau Adventech maksimal satu per layar dan hanya sebagai bidang.
6. Kontras lulus AA di tema Terang, Sepia, Gelap, dan ukuran 150%.
7. Konten utama terlihat tanpa JS dan tanpa menunggu scroll.
8. Simbol Advent tidak dimodifikasi. Kolom Sabat tidak berisi teks.
9. Sampul Sekolah Sabat memakai data API Adventech dan mencantumkan atribusi.
10. Foto punya consent dan teks alternatif bermakna.
