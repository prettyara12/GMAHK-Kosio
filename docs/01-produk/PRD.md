# PRD: Platform Digital GMAHK Kosio

| Atribut | Nilai |
| --- | --- |
| Status | Draf 1. Menunggu tinjauan pengurus jemaat |
| Tanggal | 14 Desember 2026 |
| Pemilik produk | *(isi: nama perwakilan pengurus)* |
| Pengembang | *(isi)* |
| Dokumen terkait | [Brainstorming](../00-analisis/BRAINSTORMING.md) · [Arsitektur Informasi](ARSITEKTUR-INFORMASI.md) · [Arah Visual](../02-desain/ARAH-VISUAL.md) · [Arsitektur](../03-arsitektur/ARSITEKTUR.md) · [Roadmap](../04-delivery/ROADMAP.md) |

## 1. Ringkasan

GMAHK Kosio membutuhkan **satu rumah digital resmi**. Bagi orang yang belum pernah datang, situs ini menjadi pintu depan. Bagi jemaat, situs ini menjadi papan warta mingguan. Bagi pengurus, situs ini menjadi alat kerja yang aman. Produk ini dibangun dengan Next.js + Supabase, terinspirasi [Rinegetan Connect](../00-analisis/ANALISIS-RINEGETAN-CONNECT.md), tetapi dengan identitas visual, model domain, dan fondasi otorisasi sendiri sejak hari pertama.

**Visi:** *"Setiap orang yang mencari GMAHK Kosio menemukan sambutan yang hangat, informasi yang tepat, dan jalan untuk bertumbuh, kapan pun, termasuk ketika matahari terbenam pada hari Jumat."*

## 2. Masalah

1. **Pengunjung baru tidak punya sumber resmi** untuk jam ibadah, lokasi, dan suasana jemaat.
2. **Informasi mingguan tersebar** di warta cetak, pengumuman mimbar, dan grup WhatsApp. Informasinya mudah hilang, sulit dicari, dan tidak menjangkau perantau.
3. **Pengurus mengetik ulang** konten yang sama di beberapa tempat.
4. **Data sensitif** (permohonan doa, data pengunjung) belum punya tempat yang aman dan beraturan.

## 3. Tujuan dan ukuran keberhasilan

| # | Tujuan | Indikator | Target awal |
| --- | --- | --- | --- |
| T1 | Pengunjung baru menemukan info inti dengan cepat | Jam, lokasi, dan tombol arah terlihat di layar pertama beranda (HP 360px) | 100% (diuji otomatis) |
| T2 | Warta mingguan selalu tepat waktu | Warta Sabat terbit sebelum Jumat 18.00 WITA | ≥ 90% minggu, setelah 3 bulan |
| T3 | Penerbitan ringan bagi pengurus | Waktu menyiapkan warta + tata ibadah + petugas lewat wizard | ≤ 15 menit/minggu |
| T4 | Cepat di HP dan koneksi pedesaan | LCP p75 (mobile) dan Lighthouse Performance | ≤ 2,5 dtk; ≥ 90 |
| T5 | Inklusif | WCAG 2.2 AA, Opsi Baca tersedia | 0 pelanggaran axe kritis |
| T6 | Data pastoral aman | Insiden akses data doa oleh pihak tak berhak | 0 |
| T7 | Biaya rendah | Biaya bulanan selama pilot | Rp0 di luar domain |
| T8 | Dipakai | Kunjungan unik/bulan, klik "Arah ke gereja", pengiriman form kunjungan | Baseline diambil 3 bulan pertama, lalu ditetapkan target |

## 4. Pengguna

### 4.1 Persona (ilustrasi, bukan orang nyata)

| Persona | Konteks | Yang dibutuhkan | Hambatan |
| --- | --- | --- | --- |
| **Daniel, 34, pendatang baru** | Baru pindah kerja ke sekitar Kosio, dibesarkan di gereja lain | Jam ibadah, lokasi, "apakah saya akan canggung?" | Ragu datang tanpa kenalan |
| **Rina, 28, perantau** | Bekerja di Manado, keluarga di Kosio | Live/khotbah, kabar jemaat, cara memberi persembahan | Jarak |
| **Om Hendrik, 67, jemaat lansia** | Memakai HP Android dengan teks diperbesar | Warta Sabat, siapa bertugas, jam matahari terbenam | Teks kecil, menu rumit |
| **Kevin, 16, Pathfinder** | Aktif di Instagram | Jadwal kegiatan pemuda, galeri | Situs gereja biasanya membosankan |
| **Ibu Sekretaris, 45, pengurus** | Menyusun warta setiap Kamis/Jumat | Input sekali, tampil di mana-mana | Waktu terbatas, bukan orang teknis |
| **Pendeta/Gembala** | Melayani beberapa jemaat | Melihat permohonan doa dengan aman, mengatur khotbah | Mobilitas tinggi |

### 4.2 Peran sistem

| Peran | Siapa | Ringkasan hak (detail di [Model Data](../03-arsitektur/DATA-MODEL-DAN-RLS.md#5-rbac-berbasis-hak-modul)) |
| --- | --- | --- |
| Pengunjung | Siapa pun | Baca konten Terbit; kirim form yang diizinkan |
| Superadmin | 1–2 admin teknis | Semua hak + kelola staf, peran, pengaturan, audit |
| Gembala | Pendeta jemaat | Konten + data pastoral (doa, kunjungan) |
| Ketua Jemaat | Ketua | Konten + jadwal petugas + lihat dashboard |
| Sekretaris Jemaat | Sekretaris | Warta, tata ibadah, petugas, pengumuman, kegiatan |
| Editor Media | Tim media/pemuda | Kegiatan, galeri, khotbah/video |
| Pastoral | Diakon/diakones yang ditunjuk | Data doa dan kunjungan saja |
| Bendahara | Bendahara | Halaman informasi persembahan saja |

Peran hanyalah **kumpulan hak**. Superadmin dapat membuat peran baru tanpa mengubah kode.

## 5. Prinsip produk

1. **Pengunjung dulu, jemaat kemudian, pengurus di belakang layar.** Setiap layar publik harus lolos uji 3 detik.
2. **Input sekali, tampil di mana-mana.** Satu data ibadah mengisi beranda, warta, kalender, dan push.
3. **Tanpa akun publik.** Privasi dan kesederhanaan lebih penting daripada personalisasi.
4. **Ringan dan inklusif.** HP murah, data terbatas, mata lansia.
5. **Wajib berdasar Adventech.** Huruf, warna, komponen, dan gerak mengikuti bahasa visual Adventech (aplikasi Sabbath School) agar akrab bagi jemaat. Lapisan khas Kosio hanya Langit Kosio dan konten lokal ([ADR-013](../03-arsitektur/ADR.md#adr-013-desain-wajib-berdasar-adventech)). Identitas resmi Advent (simbol, kolom Sabat) tetap dihormati.
6. **Jujur.** Tidak ada angka, testimoni, atau foto karangan. Konten lama ditandai sebagai lama.

## 6. Ruang lingkup per rilis

Ringkasan saja. Urutan, estimasi, dan exit criteria ada di [Roadmap](../04-delivery/ROADMAP.md).

| Rilis | Nama | Isi utama |
| --- | --- | --- |
| R0 | Fondasi | Repo, CI, design system, Supabase + RLS + RBAC, auth staf, kerangka CRUD, pengaturan gereja |
| R1 | Pintu Depan (MVP publik) | Beranda Langit Kosio, Rencanakan Kunjungan, Tentang Kami, Ibadah & Jadwal, Kegiatan + .ics, Pengumuman, Persembahan (info), Matahari Terbenam, Kontak, Opsi Baca, kartu Sekolah Sabat, SEO |
| R2 | Sabat Mingguan | Warta Jemaat (web/PDF/gambar), Jadwal Petugas, Khotbah & Live, Mode Sabat, wizard "Siapkan Sabat ini", Galeri + consent, Kelompok Kecil |
| R3 | Pelayanan Digital | Permohonan doa, form kunjungan, Sekolah Sabat (Adventech), Pencarian, Pelajari Alkitab (opsional) |
| R4 | Selalu Dekat | PWA + offline warta, Web Push (pengingat Sabat, pengumuman), dashboard statistik, Mode Hemat Data lanjutan |

## 7. Kebutuhan fungsional

Prioritas: **M** = Must, **S** = Should, **C** = Could.

### 7.1 Beranda (R1)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-HOM-01 | Hero **Langit Kosio**: warna langit dihitung dari posisi matahari di koordinat gereja (fajar/siang/senja/malam), dirender di server agar langsung benar saat pertama dimuat | M |
| FR-HOM-02 | Hitung mundur "Sabat dimulai dalam X" (Minggu–Jumat) dan "Selamat Hari Sabat. Sabat berakhir pukul HH.MM" (Jumat senja–Sabtu senja) | M |
| FR-HOM-03 | Blok **Uji 3 detik**: jadwal ibadah Sabat berikutnya (jam), alamat singkat, tombol "Arah ke gereja" (Google Maps), dan tombol "Rencanakan kunjungan" | M |
| FR-HOM-04 | Seksi **Seminggu di Kosio**: 7 kolom hari (Minggu–Sabat) berisi kegiatan rutin minggu ini. Kolom Sabat ditonjolkan. Desktop: adegan pinned; HP: geser horizontal | M |
| FR-HOM-05 | Pengumuman penting (maks. 3) dengan tanggal kedaluwarsa otomatis | M |
| FR-HOM-06 | Kegiatan mendatang (maks. 4) dan khotbah terbaru (R2) | S |
| FR-HOM-07 | **Mode Sabat** (R2): sejak Jumat senja, hero menampilkan tata ibadah hari itu dan tombol live bila ada siaran | S |
| FR-HOM-08 | **Kartu Sekolah Sabat** (R1): sampul, judul, dan warna triwulan bahasa `in` yang berjalan, pelajaran minggu ini dan berikutnya, tombol "Baca di Sabbath School" ke aplikasi resmi, dan atribusi Adventech. Data hanya metadata dari API Adventech. Bila API gagal, kartu disembunyikan | S |

**Kriteria penerimaan FR-HOM-02:** Dengan koordinat dan zona Asia/Makassar, pada Jumat 15.00 WITA tampil "Sabat dimulai dalam 2 jam 52 menit" (contoh bila matahari terbenam 17.52). Pada Jumat 18.00 tampil "Selamat Hari Sabat". Pada Sabtu setelah matahari terbenam tampil hitung mundur ke Jumat berikutnya. Test unit menutup batas pergantian (±1 menit) dan perhitungan dari zona waktu lain (perangkat pengunjung di luar WITA).

### 7.2 Rencanakan Kunjungan (R1)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-VIS-01 | Halaman "Apa yang diharapkan": urutan Sabat (Sekolah Sabat → Ibadah Khotbah → acara siang), durasi, pakaian, anak-anak, parkir, aksesibilitas, foto pintu masuk dan penyambut | M |
| FR-VIS-02 | FAQ pengunjung (bisa dikelola CMS) | M |
| FR-VIS-03 | Peta (tautan ke Google Maps, bukan embed berat) dan petunjuk arah teks | M |
| FR-VIS-04 | Form "Beri tahu kami Anda akan datang" (nama, kontak, tanggal, jumlah orang, kebutuhan khusus) dengan consent, Turnstile, dan rate limit. Masuk ke data pastoral (R3; di R1 cukup tombol WhatsApp ke nomor resmi) | S |

### 7.3 Tentang Kami (R1)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-ABT-01 | Profil jemaat: sejarah singkat, wilayah, hubungan organisasi (Daerah/Konferens, Uni, Divisi) | M |
| FR-ABT-02 | "Apa yang kami percayai": ringkasan sederhana + tautan ke 28 Pokok Kepercayaan resmi | M |
| FR-ABT-03 | Pelayan jemaat (Gembala, Ketua, pengurus, kepala departemen), hanya yang memberi persetujuan tampil | S |
| FR-ABT-04 | Linimasa sejarah interaktif | C |

### 7.4 Ibadah, Jadwal, dan Matahari Terbenam (R1)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-SCH-01 | Jadwal rutin mingguan (Sekolah Sabat, Ibadah Khotbah, Pemuda Advent, Doa Rabu, KK) dengan pengecualian per tanggal (batal/ganti jam/tambah) | M |
| FR-SCH-02 | **Tabel matahari terbenam** per bulan untuk Jumat & Sabtu, dihitung dari koordinat gereja, dengan tombol cetak dan "Bagikan sebagai gambar" | M |
| FR-SCH-03 | Feed kalender langganan `webcal://…/kalender.ics` (jadwal + kegiatan Terbit) | S |

### 7.5 Kegiatan dan Pengumuman (R1)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-EVT-01 | Daftar kegiatan (mendatang/lampau) dengan filter kategori (Ibadah, Pemuda, Pathfinder, Dorkas, KK, Penginjilan, Kesehatan, Sosial) | M |
| FR-EVT-02 | Detail kegiatan: waktu (WITA), tempat, flyer utuh, deskripsi, tombol "Tambah ke kalender" (.ics) | M |
| FR-EVT-03 | Pengumuman dengan masa tayang (mulai–berakhir) dan tingkat penting | M |
| FR-EVT-04 | Transisi kartu → detail dengan View Transitions | S |

### 7.6 Warta Jemaat dan Petugas (R2)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-WRT-01 | Satu **Warta** per Sabat: tata ibadah (urutan acara, lagu: nomor + judul, ayat), petugas, pengumuman yang dipilih, catatan | M |
| FR-WRT-02 | Satu input menghasilkan **tiga keluaran**: halaman web (`/warta/2026-12-19`), PDF A5 siap cetak, dan gambar 1080×1350 untuk WhatsApp/Instagram | M |
| FR-WRT-03 | **Jadwal Petugas** per Sabat/per kuartal, dengan impor dari teks/CSV | M |
| FR-WRT-04 | Wizard **"Siapkan Sabat ini"**: salin struktur minggu lalu, isi bagian yang berubah, pratinjau, lalu jadwalkan terbit | S |
| FR-WRT-05 | Arsip warta yang bisa dicari | S |

### 7.7 Khotbah dan Live (R2)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-MED-01 | Arsip khotbah: judul, pembicara, tanggal, ayat utama, seri, video YouTube | M |
| FR-MED-02 | Status live: tampilkan "Sedang live" bila jadwal siaran berjalan. Pemeriksaan otomatis via YouTube Data API dibuat bila kuota/kunci tersedia (opsional) | S |
| FR-MED-03 | Pemutar memakai *facade*: thumbnail statis, iframe dimuat saat diklik | M |

### 7.8 Galeri (R2)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-GAL-01 | Album per kegiatan. Foto tampil bila Terbit **dan** consent disetujui. Foto anak perlu izin wali | M |
| FR-GAL-02 | Upload membuat turunan AVIF/WebP + JPEG tanpa EXIF/GPS. File asli tidak disimpan | M |
| FR-GAL-03 | Lightbox yang aksesibel (Esc, panah, fokus terkunci) | M |
| FR-GAL-04 | Admin dapat menyembunyikan foto seketika (permintaan hapus dari jemaat) | M |

### 7.9 Pelayanan Digital (R3)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-PAS-01 | Form **permohonan doa** (nama dan kontak opsional, isi wajib, "ingin dihubungi", consent) | M |
| FR-PAS-02 | Data doa/kunjungan hanya terbaca peran dengan hak `pastoral.lihat`. Setiap akses diaudit | M |
| FR-PAS-03 | Retensi otomatis 24 bulan (dikurangi jendela backup) dan tombol penghapusan kedaluwarsa | M |
| FR-PAS-04 | Notifikasi ke pengurus hanya berbunyi "Ada permohonan baru", **tanpa isi** | S |

### 7.10 Sekolah Sabat, Pencarian, Pelajari Alkitab (R3)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-SS-01 | Katalog dan reader Sekolah Sabat Dewasa bahasa Indonesia (Adventech `in`) dengan pola tampilan Adventech (sampul, daftar pelajaran bernomor, hero bacaan, Opsi Baca), atribusi, cache server, dan sanitasi HTML | S |
| FR-SRC-01 | Pencarian situs (kegiatan, warta, khotbah, halaman) memakai Postgres full-text search konfigurasi `simple` + `unaccent` | S |
| FR-BIB-01 | Course → lesson dengan progres di perangkat (localStorage) | C |

### 7.11 Persembahan (R1)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-GIV-01 | Halaman informasi persembahan dan perpuluhan: arti, cara memberi di gereja, rekening **atas nama gereja/organisasi**, QRIS resmi (bila ada) | M |
| FR-GIV-02 | Peringatan anti-penipuan: "Kami tidak pernah meminta transfer lewat pesan pribadi" | M |
| FR-GIV-03 | Hanya peran dengan hak `persembahan.kelola` yang dapat mengubah halaman ini, dan setiap perubahan diaudit + memicu notifikasi ke Superadmin | M |

### 7.12 Aksesibilitas dan preferensi (R1)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-A11Y-01 | **Opsi Baca** (pola `ReaderOptions` Adventech): tema Terang/Sepia/Gelap/Otomatis, huruf PT Serif/Lato, ukuran 5 langkah (90–150%), ditambah kontras tinggi dan kurangi gerak, target sentuh 48px pada ≥ 125%. Disimpan di perangkat dan diterapkan sebelum render pertama (tanpa kedipan) | M |
| FR-A11Y-02 | Menghormati `prefers-reduced-motion`, `prefers-contrast`, dan `Save-Data` | M |
| FR-A11Y-03 | Tema gelap ala Adventech (hitam murni) mengikuti preferensi sistem saat Opsi Baca = Otomatis | S |

### 7.13 Portal Pengurus (R0–R2)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-ADM-01 | Login staf melalui undangan email + magic link/OTP atau password. Tidak ada pendaftaran publik | M |
| FR-ADM-02 | **Kerangka CRUD generik**: daftar (cari, filter status), form berbasis skema, Draft → Terbit → Arsip, jadwal terbit, pratinjau | M |
| FR-ADM-03 | Matriks peran × hak. Superadmin terakhir tidak bisa terhapus atau terkunci | M |
| FR-ADM-04 | Audit log (siapa, apa, kapan, field yang berubah) | M |
| FR-ADM-05 | Pengaturan gereja: nama, alamat, koordinat, kontak, tautan sosial, zona waktu | M |
| FR-ADM-06 | Media library (upload, potong/fokus, teks alternatif wajib) | M |
| FR-ADM-07 | Dashboard ringkas: konten terjadwal, warta minggu ini, permohonan baru (sesuai hak) | S |

### 7.14 PWA dan Notifikasi (R4)

| ID | Kebutuhan | Prio |
| --- | --- | --- |
| FR-PWA-01 | Dapat dipasang. Warta terakhir dan jadwal tersedia offline dengan cap waktu "disimpan pada …" | S |
| FR-PSH-01 | Web Push dengan persetujuan eksplisit dan kategori: Pengingat Sabat, Pengumuman, Kegiatan. Ada batas frekuensi dan berhenti langganan | S |

## 8. Kebutuhan nonfungsional

| Area | Ketentuan |
| --- | --- |
| Performa | LCP ≤ 2,5 dtk, INP ≤ 200 ms, CLS ≤ 0,1 (p75 mobile). JS awal beranda ≤ 120 KB gzip. Font ≤ 2 berkas preload |
| Aksesibilitas | WCAG 2.2 AA, navigasi keyboard penuh, fokus terlihat, teks alternatif wajib |
| Keamanan | RLS deny-by-default di semua tabel, hak modul, rahasia hanya di server, header keamanan (CSP, HSTS), audit mutasi |
| Privasi | Consent berversi, minimisasi data, retensi, tidak ada PII di log/analytics. Patuh UU 27/2022 tentang Pelindungan Data Pribadi |
| SEO | Metadata per halaman, Open Graph, sitemap, data terstruktur `Church` + `Event`, URL Bahasa Indonesia yang stabil |
| Ketersediaan | Konten publik tetap tampil (dari cache) walau database sementara tidak tersedia |
| Operasi | Migration dapat direproduksi, backup terenkripsi bulanan, uji pulih 6 bulanan |
| Lokalisasi | Bahasa Indonesia. Zona waktu `Asia/Makassar` (WITA). Format tanggal "Sabtu, 19 Desember 2026" |
| Biaya | Pilot memakai paket gratis dengan ambang peringatan kuota |

## 9. Di luar cakupan

Akun/login jemaat, pembayaran online, keanggotaan/statistik jemaat (buku induk), keuangan/kas, lirik lagu lengkap, aplikasi native, chatbot AI, multi-bahasa.

## 10. Asumsi, dependensi, risiko

| Jenis | Butir | Mitigasi |
| --- | --- | --- |
| Asumsi | Kosio berada di Sulawesi Utara (data GeoNames: ±0,53° LU, 123,99° BT) dengan zona WITA | **Konfirmasi koordinat** titik gereja dari pengurus. Koordinat menjadi pengaturan, bukan konstanta |
| Dependensi | Foto asli gereja, jemaat, dan pelayan dengan consent | Rilis R1 bisa memakai ilustrasi langit + foto gedung. Tanpa foto stok |
| Dependensi | Konten awal (sejarah, jadwal, kontak resmi, rekening) | Formulir pengumpulan konten di [Operasi Konten](../04-delivery/OPERASI-KONTEN.md) |
| Risiko | Relawan pengurus berhenti mengisi konten | Wizard, template, jadwal terbit; lebih dari satu orang berhak menerbitkan |
| Risiko | Kuota gratis habis (storage galeri) | Turunan gambar terkompresi, ambang 70/85/95% |
| Risiko | Penipuan atas nama gereja (rekening palsu) | Halaman persembahan resmi, perubahan diaudit + notifikasi |
| Risiko | Izin materi Sekolah Sabat | Ikuti pola Rinegetan: tampil online dengan atribusi, offline hanya dengan izin tertulis |

## 11. Keputusan yang ditunda

Domain resmi, email pengirim resmi, logo/lockup jemaat, rekening dan QRIS resmi, kebijakan foto anak, siapa saja pemegang peran awal, dan kanal live (YouTube/Facebook).
