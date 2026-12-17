# Arsitektur Informasi dan Perjalanan Pengguna

## 1. Peta situs

```text
/                                   Beranda (Langit Kosio, Uji 3 detik, Seminggu di Kosio)
├─ /kunjungi                        Rencanakan Kunjungan (apa yang diharapkan, FAQ, peta, form)
├─ /tentang                         Tentang Kami
│  ├─ /tentang/kepercayaan          Apa yang kami percayai
│  ├─ /tentang/pelayan              Pelayan jemaat
│  └─ /tentang/sejarah              Linimasa sejarah (C)
├─ /ibadah                          Jadwal ibadah mingguan + pengecualian
│  └─ /ibadah/matahari-terbenam     Tabel matahari terbenam (?bulan=2026-12)
├─ /warta                           Arsip Warta Jemaat (R2)
│  └─ /warta/[tanggal]              Warta Sabat, mis. /warta/2026-12-19  (+ /pdf, /gambar)
├─ /kegiatan                        Kegiatan (mendatang | lampau, filter kategori)
│  └─ /kegiatan/[slug]              Detail kegiatan (+ /kalender.ics)
├─ /pengumuman                      Pengumuman aktif
├─ /khotbah                         Khotbah & Live (R2)
│  └─ /khotbah/[slug]
├─ /galeri                          Album foto (R2)
│  └─ /galeri/[slug]
├─ /kelompok-kecil                  Kelompok Kecil (R2)
├─ /sekolah-sabat/…                 Sekolah Sabat Adventech (R3)
├─ /pelajari-alkitab/…              Course → lesson (R3, opsional)
├─ /doa                             Permohonan doa (R3)
├─ /persembahan                     Informasi persembahan & perpuluhan
├─ /kontak                          Kontak dan media sosial
├─ /cari                            Pencarian (R3)
├─ /kalender.ics                    Feed kalender langganan
├─ /privasi                         Kebijakan privasi
└─ /pengurus/…                      Portal Pengurus (terlindungi, noindex)
```

**Konvensi URL:** huruf kecil, Bahasa Indonesia, tanpa ID acak. Tanggal memakai format ISO (`2026-12-19`). Slug tidak berubah setelah terbit pertama (pelajaran dari Rinegetan). Bila slug harus berubah, buat pengalihan 301.

## 2. Navigasi

**Desktop (header):**

```text
[Lockup GMAHK Kosio]   Kunjungi · Ibadah ▾ · Kegiatan · Khotbah · Tentang ▾      [Aa] [Rencanakan kunjungan]
                              ├ Jadwal ibadah          ├ Tentang kami
                              ├ Warta jemaat           ├ Kepercayaan
                              ├ Sekolah Sabat          ├ Pelayan jemaat
                              └ Matahari terbenam      └ Kontak
```

- `[Aa]` membuka **Opsi Baca** ala Adventech: tema Terang · Sepia · Gelap · Otomatis, huruf PT Serif/Lato, ukuran 5 langkah, kontras tinggi, kurangi gerak.
- Header transparan di atas Langit. Setelah scroll menjadi solid putih dengan garis tipis, tanpa blur dekoratif.
- **HP:** bilah bawah tetap (*bottom nav*) berisi 4 tujuan: **Beranda · Ibadah · Warta · Menu**. Jangkauan jempol lebih baik, dan lansia tidak perlu mencari ikon hamburger di pojok. "Menu" membuka seluruh navigasi di atas dalam *sheet*.
- **Tablet (768–1023px):** belum ada ruang untuk lima tautan, dan bilah bawah sudah tidak tampil. Header memakai tombol "Menu" (sheet yang sama) dan tombol "Rencanakan kunjungan".
- Struktur navigasi disimpan di satu tempat (`src/lib/navigasi.ts`) dan dipakai Header, NavBawah, menu, dan Footer. Tautan ke halaman R1–R3 sudah disiapkan meski halamannya belum ada.
- Footer: alamat, jam ibadah, kontak, media sosial, persembahan, privasi, tautan Portal Pengurus (kecil).

## 3. Blok konten per halaman

### Beranda

| Urutan | Blok | Sumber data | Catatan |
| --- | --- | --- | --- |
| 1 | **Langit Kosio** (hero): sapaan sesuai waktu, judul, hitung mundur Sabat, foto/ilustrasi gereja di cakrawala | Pengaturan (koordinat) + perhitungan matahari | Gradien langit = satu-satunya gradien di situs |
| 2 | **Uji 3 detik**: kartu "Sabat ini" (jam Sekolah Sabat & Khotbah), alamat, [Arah], [Rencanakan kunjungan] | Jadwal + pengaturan | Menempel di bawah hero, terlihat di layar pertama HP |
| 3 | Pengumuman penting (bila ada) | Pengumuman | Maks. 3, kedaluwarsa otomatis |
| 4 | **Seminggu di Kosio**: 7 kolom hari | Jadwal + kegiatan minggu ini | Adegan khas. Kolom Sabat tanpa teks |
| 4a | **Sekolah Sabat** (pola sampul Adventech): sampul + judul triwulan, pelajaran minggu ini dan berikutnya, "Baca di Sabbath School ↗" | API Adventech (`in`), metadata saja | Warna kartu = `color_primary` triwulan |
| 5 | Warta Sabat ini (R2) | Warta | Petugas & tata ibadah ringkas |
| 6 | Kegiatan mendatang | Kegiatan | 2–4 kartu dengan flyer |
| 7 | Khotbah terbaru / Live (R2) | Khotbah | Facade YouTube |
| 8 | "Anda diundang": ajakan kunjungan + foto penyambut | Halaman statis | |
| 9 | Footer | Pengaturan | |

### Rencanakan Kunjungan

Hero foto pintu masuk → "Hari Sabat Anda bersama kami" (linimasa jam per jam) → Anak-anak → Apa yang dipakai → Parkir & aksesibilitas → FAQ (akordion) → Peta + petunjuk arah → Form "Beri tahu kami".

### Warta `/warta/[tanggal]`

Judul (tanggal Sabat + tema) → Matahari terbenam Jumat/Sabtu → Tata ibadah Sekolah Sabat → Tata ibadah Khotbah (lagu, ayat, pembicara) → Petugas (tabel) → Pengumuman → Kegiatan minggu depan → Tombol: Unduh PDF · Bagikan gambar · Tambah ke kalender.

## 4. Perjalanan pengguna utama

### J1. Pendatang baru memutuskan datang (Daniel)

```text
Google "gereja advent kosio" → Beranda (Langit: "Sabat dimulai dalam 1 hari 3 jam")
  → Uji 3 detik: jam 09.00, alamat → [Rencanakan kunjungan]
  → Baca "Hari Sabat Anda bersama kami" + FAQ anak-anak
  → [Arah ke gereja] (Google Maps)  atau  isi form "Beri tahu kami" → penyambut siap
```

Titik ukur: klik "Arah", pengiriman form kunjungan.

### J2. Jemaat lansia membaca warta Sabat (Om Hendrik)

```text
Ikon di layar utama (PWA) atau tautan WhatsApp → /warta/2026-12-19
  → [Aa] Opsi Baca: Sepia, ukuran 150% (diingat perangkat)
  → Melihat dirinya bertugas sebagai doa syafaat → selesai
```

Titik ukur: waktu muat di 4G, tidak ada geser horizontal pada 150%.

### J3. Sekretaris menyiapkan Sabat (Ibu Sekretaris)

```text
/pengurus → "Siapkan Sabat 19 Des" (wizard)
  1. Salin dari 12 Des  2. Ubah lagu, ayat, pembicara  3. Petugas (otomatis dari jadwal kuartal)
  4. Pilih pengumuman  5. Pratinjau (web/PDF/gambar)  6. Jadwalkan terbit Jumat 12.00
→ Jumat 12.00: warta terbit, beranda berubah, push "Warta Sabat sudah terbit" (R4)
```

Titik ukur: durasi wizard ≤ 15 menit.

### J4. Perantau ikut ibadah dari jauh (Rina)

```text
Push Sabtu 08.55 "Ibadah dimulai, saksikan live" → /khotbah (Live) → setelah ibadah: /persembahan
```

## 5. Model konten (ringkas)

| Tipe | Field inti | Relasi |
| --- | --- | --- |
| Pengaturan Gereja | nama, alamat, koordinat, zona, kontak, sosial | tunggal |
| Jadwal Rutin | hari, jam mulai/selesai, judul, lokasi, kategori | → Pengecualian |
| Kegiatan | judul, slug, mulai/selesai, tempat, kategori, flyer, isi | → Album |
| Pengumuman | judul, isi, tayang_mulai/berakhir, penting | → Warta (dipilih) |
| Warta | tanggal_sabat, tema, catatan | → Acara (urutan), → Petugas, → Pengumuman |
| Acara Ibadah | jenis (SS/Khotbah), urutan, nama acara, lagu, ayat, petugas | → Warta |
| Petugas | tanggal, tugas, nama orang | → Orang |
| Khotbah | judul, pembicara, tanggal, ayat, seri, youtube_id | → Seri |
| Album / Foto | judul, kegiatan, consent, alt | → Kegiatan |
| Halaman Statis | slug, judul, blok konten | |
| Orang (pelayan) | nama tampil, jabatan, foto, consent_tampil | → Petugas |

Detail schema ada di [Model Data dan RLS](../03-arsitektur/DATA-MODEL-DAN-RLS.md).
