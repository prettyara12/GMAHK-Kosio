# Brainstorming: Platform Digital GMAHK Kosio

> Hasil sesi ide awal (14 Des 2026). Semua ide di sini masih **usulan** dan harus disaring oleh pengurus jemaat. Ide yang lolos sudah dipindahkan ke [PRD](../01-produk/PRD.md).

## 1. Pertanyaan pemantik

1. Apa yang dicari **orang yang belum pernah datang** dalam 10 detik pertama?
2. Apa yang **jemaat** butuhkan setiap minggu dan sekarang masih tersebar di WhatsApp atau kertas warta?
3. Apa yang membuat situs ini **khas Advent** dan **khas Kosio**, bukan template gereja mana pun?
4. Siapa yang akan **mengisi konten** setiap minggu, dan berapa menit waktunya?

## 2. Peta kebutuhan

| Kelompok | Kebutuhan utama | Saat ini (asumsi, perlu dicek) |
| --- | --- | --- |
| Pengunjung baru / pencari | Jam ibadah, lokasi, suasana, apakah disambut, apa yang dipercayai | Bertanya lewat kenalan atau media sosial |
| Jemaat aktif | Warta mingguan, siapa bertugas, kegiatan, pelajaran Sekolah Sabat, jam matahari terbenam | Grup WhatsApp, warta cetak, pengumuman mimbar |
| Lansia (oma/opa) | Teks besar, tombol jelas, sedikit langkah | Sering kesulitan dengan teks kecil di HP |
| Pemuda (AY/Pathfinder) | Kegiatan, galeri, Instagram, khotbah video | Instagram/YouTube |
| Jemaat di perantauan | Siaran langsung, khotbah, kabar jemaat, persembahan | YouTube/Facebook |
| Pengurus (Sekretaris, Ketua, Gembala) | Menerbitkan warta dan pengumuman cepat, data doa yang aman | Mengetik ulang di beberapa tempat |

## 3. Daftar ide (dikelompokkan)

### A. Sabat sebagai inti pengalaman
- **A1. Langit Kosio.** Hero berwarna sesuai posisi matahari sebenarnya di koordinat gereja, plus hitung mundur "Sabat dimulai dalam …".
- **A2. Mode Sabat.** Sejak Jumat matahari terbenam, beranda menampilkan "Selamat Hari Sabat", tata ibadah hari itu, dan tombol live.
- **A3. Tabel matahari terbenam** sebulan, bisa dicetak atau dibagikan sebagai gambar ke WhatsApp.
- A4. Pengingat Jumat sore lewat Web Push: "Sabat dimulai pukul 17.52".

### B. Pengunjung dulu
- **B1. Rencanakan Kunjungan.** Halaman berisi apa yang diharapkan, FAQ, peta, parkir, layanan anak, dan form "beri tahu penyambut".
- **B2. Uji 3 detik** di beranda: jam, lokasi, tombol arah (Google Maps).
- B3. "Apa yang kami percayai": 28 Pokok Kepercayaan dalam bahasa sederhana, dengan tautan ke sumber resmi.
- B4. Wajah penyambut dan pendeta (dengan consent) agar pengunjung merasa dikenal.

### C. Kebutuhan jemaat mingguan
- **C1. Warta Jemaat digital.** Tata ibadah, petugas, pengumuman, dan ulang tahun (opsional, dengan consent). Satu input menghasilkan tiga bentuk: halaman web, PDF A5 cetak, dan gambar untuk WhatsApp.
- **C2. Jadwal Petugas** (khotbah, Sekolah Sabat, musik, diakon) per Sabat. Petugas bisa melihat jadwalnya sendiri.
- **C3. Kalender kegiatan** dengan "Tambah ke kalender" (.ics) dan langganan kalender jemaat (webcal).
- C4. Kelompok Kecil: daftar KK, wilayah, dan kontak pemimpin.
- C5. Daftar lagu Sabat ini (nomor dan judul Lagu Sion saja, **tanpa lirik** karena hak cipta).

### D. Firman dan media
- **D1. Khotbah & Live.** Status live YouTube, arsip khotbah per seri/pembicara/ayat, pemutar ringan (facade, video dimuat saat diklik).
- **D2. Sekolah Sabat** dari Adventech (bahasa `in`), seperti Rinegetan.
- D3. Pelajari Alkitab (course → lesson) dengan progres lokal.
- D4. Renungan singkat dari pendeta/pengurus (opsional, bila ada penulis tetap).

### E. Pelayanan dan komunitas
- **E1. Permohonan doa** privat dengan consent dan retensi.
- E2. Galeri foto dengan consent, album per kegiatan.
- **E3. Persembahan.** Informasi resmi (rekening atas nama gereja, QRIS resmi bila ada) dan peringatan anti-penipuan. **Tanpa pemrosesan pembayaran** di situs.
- E4. Sejarah jemaat dalam bentuk linimasa interaktif.
- E5. Pelayanan masyarakat (Dorkas, kesehatan, penginjilan) sebagai cerita, bukan sekadar daftar.

### F. Akses dan inklusi
- **F1. Opsi Baca** (dulu "Mode Baca Nyaman"). Mengikuti `ReaderOptions` Adventech: Terang/Sepia/Gelap/Otomatis, huruf, dan ukuran, ditambah kontras tinggi dan kurangi gerak. Satu tombol `Aa`, diingat perangkat.
- **F2. Mode Hemat Data.** Otomatis bila header `Save-Data` aktif. Foto kualitas rendah, video tidak dimuat, animasi berat mati.
- F3. PWA: pasang di layar utama, warta terakhir bisa dibaca offline.
- F4. Bacakan (text-to-speech browser) untuk warta dan pelajaran.

### G. Portal Pengurus
- **G1. Satu kerangka CRUD** untuk semua konten (Draft → Terbit → Arsip).
- **G2. Hak akses berbasis modul** sejak awal (Gembala, Ketua, Sekretaris, Editor Media, Pastoral, Bendahara).
- G3. "Siapkan Sabat ini": wizard yang mengisi warta, tata ibadah, dan petugas dari template minggu lalu.
- G4. Pratinjau sebelum terbit dan jadwal terbit otomatis.

## 4. Tiga arah desain yang dipertimbangkan

| Arah | Gambaran | Kelebihan | Kekurangan | Keputusan |
| --- | --- | --- | --- | --- |
| **1. Editorial Klasik** | Krem, serif besar, foto bingkai, gaya majalah | Tenang, sakral | Sekarang menjadi klise "AI slop" (krem + serif + karat), mirip banyak situs | Ditolak |
| **2. Bold Kontemporer** | Latar gelap, tipografi raksasa, WebGL, efek kursor | Mengesankan di desktop | Berat di HP, menyulitkan lansia, terlalu "agensi" untuk gereja kecil | Ditolak |
| **3. Langit Kosio** | Putih bersih + bidang warna *Laut* (teal tua) + aksen *Senja* (koral), hero langit hidup sesuai waktu matahari, Creation Grid sebagai alat bercerita | Unik, bermakna (Sabat dimulai saat matahari terbenam), ringan (CSS + data), ramah lansia | Butuh foto gereja yang bagus dan koordinat akurat | **Dipilih** |

> **Pembaruan 14 Des 2026.** Pemilik produk menetapkan bahwa desain **wajib berdasar Adventech**. Arah 3 tetap dipakai, tetapi hanya sebagai **lapisan khas** (langit hidup, hitung mundur, seminggu di Kosio) di atas bahasa visual Adventech. Palet Laut/Senja dan huruf Noto diganti token Adventech (Lato, `#2E5797`, skala aksen SSPM). Lihat [Analisis Adventech](ANALISIS-DESAIN-ADVENTECH.md) dan [ADR-013](../03-arsitektur/ADR.md#adr-013-desain-wajib-berdasar-adventech).

Detail arah 3 ada di [Arah Visual](../02-desain/ARAH-VISUAL.md).

## 5. Prioritas (dampak × usaha)

| | Usaha rendah | Usaha tinggi |
| --- | --- | --- |
| **Dampak tinggi** | B2 Uji 3 detik, A1 Langit + hitung mundur, A3 Tabel matahari terbenam, C3 .ics, F1 Opsi Baca, E3 Info persembahan | C1 Warta digital (3 bentuk), D1 Khotbah & Live, B1 Rencanakan Kunjungan, G1 CRUD generik, G2 RBAC |
| **Dampak sedang** | F2 Hemat Data, B3 Kepercayaan, C5 Daftar lagu | D2 Sekolah Sabat, E1 Doa privat, E2 Galeri consent, G3 Wizard Sabat |
| **Nanti saja** | E4 Linimasa sejarah, D4 Renungan | D3 Pelajari Alkitab, A4/F3 Push + PWA, F4 Bacakan |

## 6. Ide yang sengaja **ditolak**

- **Akun jemaat / login publik.** Membebani privasi dan dukungan teknis. Sama seperti Rinegetan, publik tidak perlu akun.
- **Pembayaran online di situs.** Risiko hukum dan keamanan. Cukup informasi resmi.
- **Lirik lagu lengkap.** Hak cipta penerbit.
- **Chatbot AI.** Risiko jawaban doktrin yang keliru dan biaya. Bisa ditinjau lagi nanti.
- **Direktori anggota publik.** Privasi. Kontak hanya untuk pelayan yang menyetujui.
- **Video latar autoplay.** Boros data jemaat.

## 7. Pertanyaan terbuka untuk pengurus

Daftar lengkap ada di [docs/README.md](../README.md#pertanyaan-terbuka-untuk-pengurus-jemaat).
