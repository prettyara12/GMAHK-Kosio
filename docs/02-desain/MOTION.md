# Panduan Gerak (Motion)

> Gerak di Kosio **mengikuti Adventech: tenang dan fungsional** ([analisis §3.4](../00-analisis/ANALISIS-DESAIN-ADVENTECH.md#34-gerak)). Semua micro-interaction memakai durasi dan bentuk gerak Adventech. Hanya ada dua adegan tambahan khas Kosio, yaitu **Langit** dan **Seminggu di Kosio**, dan keduanya tunduk pada aturan di bawah. Setiap animasi harus bisa menjawab satu pertanyaan: *apa yang membantu pengguna memahami gerak ini?*

## 1. Prinsip

1. **Konten tidak pernah menunggu animasi.** Teks dan gambar di atas lipatan sudah terlihat saat HTML tiba. Animasi hanya menggeser `transform` dari keadaan yang sudah terbaca. Dilarang memberi `opacity: 0` awal pada elemen LCP. Ini pelajaran langsung dari hero Rinegetan yang tampil kosong sebelum JS berjalan.
2. **Gerak Adventech sebagai bawaan.** Durasinya pendek (75–250ms), bentuknya naik 4px atau membesar 3,8%, dan bayangannya menguat. Tidak ada animasi masuk besar.
3. **Satu adegan khas per halaman.** Adegan itu hanya Langit (beranda) dan Seminggu di Kosio (beranda/ibadah).
4. **Hormati pengguna.** `prefers-reduced-motion`, opsi **Kurangi gerak** di Opsi Baca, dan `Save-Data` mematikan gerak non-esensial secara total, bukan sekadar mempercepatnya.
5. **Murah untuk GPU.** Hanya `transform`, `opacity`, dan warna. Jangan menganimasikan elemen yang diberi `filter`, `backdrop-filter`, atau `mix-blend-mode`.
6. **Progresif.** Tanpa JS atau di browser lama, situs tetap lengkap. Gerak adalah bonus.

## 2. Token gerak

| Token | Nilai | Sumber | Pemakaian |
| --- | --- | --- | --- |
| `--dur-keluar` | 75ms | Adventech `MenuItems` (leave) | Menu, popover, dialog menutup |
| `--dur-masuk` | 100ms | Adventech `MenuItems` (enter) | Menu, popover, dialog membuka (skala .95 → 1 + *opacity*) |
| `--dur-hover` | 200ms | Adventech tombol `duration-200` | Hover/fokus tombol, chip |
| `--dur-sheet-naik` | 200ms | Kosio (§4.4) | Sheet HP naik dari bawah (*ease-out*) |
| `--dur-sheet-turun` | 150ms | Kosio (§4.4) | Sheet HP turun (*ease-in*) |
| `--dur-angkat` | 250ms | adventech.io `.adventech-download-link` | Hover sampul dan kartu |
| `--dur-warna` | 500ms | adventech.io `transition: all ease .5s` | Pergantian tema baca, latar |
| `--dur-langit` | 2000ms | Kosio | Perpindahan warna dan posisi matahari di Langit |
| `--ease-masuk` | `cubic-bezier(0, 0, .2, 1)` (`ease-out`) | Adventech | Elemen masuk |
| `--ease-keluar` | `cubic-bezier(.4, 0, 1, 1)` (`ease-in`) | Adventech | Elemen keluar, hover tombol |
| `--ease-angkat` | `cubic-bezier(.4, 0, .2, 1)` (`ease-in-out`) | Adventech | Angkat dan skala |
| `--angkat` | `-4px` | Adventech `hover:-translate-y-1` | Hover sampul, kartu, tombol bulat |
| `--skala-hover` | `1.038` | adventech.io | Hover tautan unduh dan sampul utama |

## 3. Pembagian teknologi (wajib dipatuhi)

| Kebutuhan | Teknologi | Alasan |
| --- | --- | --- |
| Hover, fokus, tekan, toggle, ganti tema | **CSS transition** | Tanpa JS. Bisa memenuhi semua gerak Adventech |
| Menu, dialog, sheet, toast (masuk/keluar) | **CSS** `@starting-style` + `transition-behavior: allow-discrete`, atau **Motion** (`motion/react`, `LazyMotion` + `domAnimation`) bila butuh animasi keluar atau layout bersama | Setara transisi Headless UI di Adventech web |
| Shimmer memuat | **CSS** `@keyframes` (gradien sapuan 1,2 detik) | Pola `Shimmer` Adventech |
| Transisi antarhalaman, kartu → detail | **View Transitions API** (React `<ViewTransition>`) | Native dan ringan. Fallback: tanpa transisi |
| Adegan khas: pin "Seminggu di Kosio" (desktop) | **GSAP** + ScrollTrigger, diimpor dinamis hanya di komponen itu | Paling andal untuk pin dan scrub lintas browser. Gratis sejak April 2025 |

**Tidak dipakai** (supaya setia pada gerak Adventech yang tenang): SplitText/animasi huruf, smooth scroll (Lenis), parallax teks, WebGL/three.js, sekuens gambar per-frame, video latar autoplay, kursor kustom, dan marquee. Pustaka animasi tambahan di luar daftar ini wajib lewat ADR.

## 4. Katalog gerak Kosio

### 4.1 Langit (beranda, adegan khas)

- **Saat dimuat:** server sudah menghitung keadaan langit, jadi warnanya langsung benar tanpa kedipan. Judul hero (Lato 900) tampil statis, seperti adventech.io.
- **Berjalan:** setiap 60 detik, token `--sky-*` dan posisi matahari diperbarui dengan transisi `--dur-langit`, sehingga perubahannya nyaris tak terasa, seperti langit sungguhan. Matahari/bulan selalu bergerak di area kanan teks dan tidak pernah menimpa judul.
- **Bintang (malam):** berkedip dengan `opacity` 4–7 detik, maks. 24 bintang. Mati pada kurangi-gerak.

### 4.2 Seminggu di Kosio (adegan khas)

- **Desktop ≥ 1024px:** seksi dipin. Saat scroll, sorotan berjalan dari Minggu ke Jumat. Kolom aktif naik `--angkat` dan diberi tepi primer. Saat mencapai Sabat, kolom ketujuh (tanpa teks, sesuai pedoman identitas Advent) mendapat cahaya aksen-50, dan panel acara Sabat di bawah kolom 1–6 ikut menyala. Total jarak scroll 110vh. Tersedia tautan "Lewati" untuk pengguna keyboard. Semua isi, termasuk acara Sabat, **sudah terlihat sejak awal**. Scroll hanya memindahkan sorotan.
- **HP:** tanpa pin. Baris 7 kartu digeser horizontal dengan CSS `scroll-snap`, dan kartu hari ini berada di posisi awal.
- **Kurangi gerak:** grid statis, dengan sorotan pada hari ini.

### 4.3 Sampul, kartu, dan tombol (gerak Adventech)

- **Sampul/kartu:** hover naik `--angkat` + bayangan sampul menguat (`--dur-angkat`, `--ease-angkat`).
- **Tautan unduh** (PDF warta, kalender): hover `scale(var(--skala-hover))` + `--shadow-ajakan`.
- **Tombol pil:** hover warna `primary-hover` + `drop-shadow-lg` (`--dur-hover`, `--ease-keluar`).
- **"Lihat semua ›":** latar berubah menjadi primer dan teks menjadi putih (`--dur-hover`).
- **Tekan (HP):** `scale(.98)` selama 100ms.
- Daftar tampil langsung, tanpa *stagger* (sama seperti Adventech).

### 4.4 Navigasi

- **Header:** transparan di atas langit, lalu menjadi putih dengan `border-b` setelah 24px scroll (`--dur-hover`). Pemantau gulir memakai `requestAnimationFrame` dan listener pasif (`KulitHeader`). Tanpa JS, header langsung solid.
- **Menu/popover:** masuk `--dur-masuk` (skala .95 → 1, *opacity* 0 → 1), keluar `--dur-keluar`. Untuk komponen Radix (pilihan `Select`, nanti `Menu`/`Popover`) gerak ini tersedia sebagai utilitas `menu-gerak` di `globals.css`, berbasis `data-state`.
- **Sheet HP:** naik dari bawah 200ms *ease-out*, turun 150ms *ease-in* (utilitas `sheet-gerak`).
- **Scrim dialog dan sheet:** hanya *opacity*, masuk `--dur-masuk` dan keluar `--dur-keluar` (utilitas `scrim-gerak`). Panel `Dialog` dan `Toast` memakai `menu-gerak`.
- **Indikator segmen** di Opsi Baca (Terang/Sepia/Gelap/Otomatis) berpindah dengan transisi latar `--dur-hover`.

### 4.5 Transisi halaman

- Bawaan: *cross-fade* 200ms.
- Kartu kegiatan/khotbah → detail: sampul kartu "terbang" menjadi `HeroBacaan` (`view-transition-name: konten-{id}`).
- Tombol kembali: arah transisi dibalik.

### 4.6 Umpan balik dan memuat

- **Shimmer:** kerangka abu dengan sapuan terang 1,2 detik *linear*. Pada kurangi-gerak, kerangka tetap abu statis.
- **Form terkirim:** tanda centang digambar (SVG stroke 400ms) + pesan yang diumumkan `aria-live`.
- **Galat:** ikon merah + teks `danger`. Tanpa animasi getar.
- **Ganti tema baca:** latar dan teks berpindah warna `--dur-warna`.

## 5. Implementasi aman

```css
/* Gerak Adventech: angkat sampul */
.sampul { transition: transform var(--dur-angkat) var(--ease-angkat), box-shadow var(--dur-angkat) var(--ease-angkat); }
.sampul:hover { transform: translateY(var(--angkat)); }

/* Menu masuk/keluar tanpa JS */
.menu { transition: opacity var(--dur-keluar) var(--ease-keluar), transform var(--dur-keluar) var(--ease-keluar), display var(--dur-keluar) allow-discrete; }
.menu:popover-open { transition-duration: var(--dur-masuk); transition-timing-function: var(--ease-masuk); }
@starting-style { .menu:popover-open { opacity: 0; transform: scale(.95); } }

/* Matikan gerak: preferensi sistem, opsi "Kurangi gerak", atau Save-Data */
@media (prefers-reduced-motion: reduce) { *, ::before, ::after { animation: none !important; transition: none !important; } }
html[data-gerak="kurang"] *, html[data-hemat] * { animation: none !important; transition: none !important; }
```

```ts
// src/lib/motion/should-animate.ts
export function shouldAnimate(): boolean {
  if (typeof window === "undefined") return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  return !reduce && root.dataset.gerak !== "kurang" && !root.hasAttribute("data-hemat");
}
```

GSAP hanya dimuat di komponen klien `SemingguDiKosio`, dan hanya di desktop:

```ts
if (shouldAnimate() && matchMedia("(min-width: 1024px)").matches) {
  const { gsap } = await import("gsap");
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  gsap.registerPlugin(ScrollTrigger);
  // Bersihkan dengan ctx.revert() saat unmount (useGSAP dari @gsap/react)
}
```

## 6. Anggaran performa gerak

| Ukuran | Batas |
| --- | --- |
| JS animasi di beranda (gzip) | ≤ 40 KB (GSAP core + ScrollTrigger), dimuat setelah idle dan hanya di desktop |
| Motion | `LazyMotion` + `domAnimation` (±15 KB), hanya bila CSS tidak cukup |
| Frame | 60 fps di Android kelas menengah (uji dengan Chrome DevTools, CPU 4× lebih lambat). Tidak ada *long task* > 50ms akibat animasi |
| CLS akibat animasi | 0 |

## 7. Checklist review gerak

1. Durasi dan bentuk gerak sesuai token Adventech di §2?
2. Konten utama terbaca tanpa JS dan tanpa scroll?
3. Mati total pada reduced-motion, opsi "Kurangi gerak", dan Save-Data?
4. Hanya `transform`, `opacity`, dan warna?
5. Ada tujuan yang jelas (orientasi, umpan balik, hubungan sebab-akibat)?
6. Tidak menambah pustaka di luar §3?
7. Adegan pinned dapat dilewati dengan keyboard?
