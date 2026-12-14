# GMAHK Kosio: Bahasa Domain

Glosarium agar pengurus, pengembang, dan kode memakai istilah yang sama. Nama di kolom **Kode** dipakai untuk tabel/folder.

| Istilah | Kode | Arti | Jangan dikacaukan dengan |
| --- | --- | --- | --- |
| **GMAHK** | — | Gereja Masehi Advent Hari Ketujuh (Seventh-day Adventist Church) | |
| **Jemaat** | — | Satu gereja lokal: GMAHK Jemaat Kosio | Anggota (orang) |
| **Sabat** | `sabat` | Hari ketujuh, sejak Jumat matahari terbenam hingga Sabtu matahari terbenam | "Sabtu" sebagai hari kalender biasa |
| **Matahari terbenam** | `matahari` | Waktu terbenam yang dihitung dari koordinat gereja. Penanda awal/akhir Sabat | |
| **Sekolah Sabat** (SS) | `sekolah_sabat` | Sesi belajar Alkitab berkelas setiap Sabat pagi, memakai pelajaran triwulan (Adventech) | Pelajari Alkitab |
| **Ibadah Khotbah** | — | Ibadah utama Sabat dengan khotbah | |
| **Warta Jemaat** | `warta` | Lembar informasi satu Sabat: tata ibadah, petugas, pengumuman | Pengumuman (satu butir info) |
| **Tata ibadah** / **Acara** | `warta_acara` | Urutan acara dalam ibadah (pujian, doa, ayat, khotbah) | Kegiatan |
| **Petugas** | `petugas_jadwal` | Orang yang bertugas pada satu Sabat untuk satu jenis tugas | Pelayan (jabatan tetap) |
| **Jenis tugas** | `jenis_tugas` | Khotbah, Pemimpin SS, Diakon/Diakones, Musik, Doa Syafaat, dll. | |
| **Pelayan jemaat** | `orang` | Pemegang jabatan (Gembala, Ketua, Sekretaris, kepala departemen) | Staf portal |
| **Gembala** | — | Pendeta yang melayani jemaat | |
| **Kegiatan** | `kegiatan` | Acara dengan tanggal tertentu (KKR, kemah, bakti sosial) | Jadwal rutin |
| **Jadwal rutin** | `jadwal_rutin` | Kegiatan berulang mingguan (Doa Rabu, Pemuda Advent) | Kegiatan |
| **Pengecualian jadwal** | `jadwal_pengecualian` | Pembatalan/perubahan jadwal rutin pada satu tanggal | |
| **Pengumuman** | `pengumuman` | Informasi singkat dengan masa tayang | Warta |
| **Kelompok Kecil** (KK) | `kelompok_kecil` | Persekutuan rumah tangga per wilayah | |
| **Pemuda Advent** (PA/AY) | — | Pelayanan pemuda | |
| **Pathfinder / Adventurer** | — | Kepanduan anak dan remaja Advent | |
| **Dorkas** | — | Pelayanan sosial kaum ibu | |
| **Lagu Sion** (LS) | `lagu_buku = 'LS'` | Buku nyanyian GMAHK Indonesia. Hanya nomor + judul yang disimpan | |
| **Persembahan / Perpuluhan** | `persembahan` | Pemberian jemaat. Situs hanya **menginformasikan** cara resmi | Pembayaran online |
| **Permohonan doa** | `pastoral.permohonan_doa` | Data pastoral privat | |
| **Pengurus / Staf** | `staf` | Pengguna Portal Pengurus | Pelayan jemaat |
| **Peran** | `peran` | Kumpulan hak (mis. Sekretaris) | Jabatan gerejawi |
| **Hak** | `hak` | Izin `modul.aksi` (mis. `warta.kelola`) | |
| **Terbit / Draft / Terjadwal / Arsip** | `status_konten` | Siklus hidup konten | |
| **Langit Kosio** | `Langit` | Hero beranda yang warnanya mengikuti posisi matahari | |
| **Opsi Baca** | `data-tema`, `data-baca`, `data-kontras`, `data-gerak` | Preferensi pembaca ala Adventech: tema Terang/Sepia/Gelap/Otomatis, huruf PT Serif/Lato, ukuran 5 langkah, plus kontras tinggi dan kurangi gerak. Disimpan di perangkat | Mode Baca Nyaman (nama lama) |
| **Adventech** | | Gerakan sukarelawan Advent pembuat aplikasi Sabbath School & PM. Sumber pelajaran Sekolah Sabat (API) dan **dasar wajib desain** Kosio | |
| **Triwulan** | `quarterly` (Adventech) | Satu seri pelajaran Sekolah Sabat (13 minggu) dengan sampul dan `color_primary` sendiri | |
| **WITA** | `Asia/Makassar` | Waktu Indonesia Tengah (UTC+8) | |
