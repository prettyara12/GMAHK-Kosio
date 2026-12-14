# Keamanan dan Privasi

Dasar hukum yang relevan: **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)**. Data permohonan doa dapat mengungkap keyakinan, kesehatan, atau masalah keluarga, sehingga diperlakukan sebagai **data paling sensitif** di sistem ini. (Catatan: tinjauan hukum resmi tetap dianjurkan sebelum produksi.)

## 1. Klasifikasi data

| Kelas | Contoh | Pengendalian |
| --- | --- | --- |
| Publik | Kegiatan terbit, jadwal, warta, foto ber-consent | RLS SELECT anon terbatas kolom |
| Internal | Draft, audit, profil staf | RLS berbasis hak modul |
| Sensitif pastoral | Permohonan doa, data rencana kunjungan | Schema `pastoral` tidak diekspos. Akses via RPC + hak `pastoral.*`. Setiap akses diaudit |
| Sensitif finansial | Rekening/QRIS di halaman persembahan | Hak `persembahan.kelola`, audit + notifikasi perubahan ke Superadmin |
| Rahasia operasional | Secret key, Turnstile secret, HMAC, VAPID | Hanya di secret manager hosting. Tidak pernah di repo, log, atau klien |

## 2. Model ancaman (ringkas)

| Ancaman | Contoh | Kontrol |
| --- | --- | --- |
| Akses data doa oleh pihak tak berhak | Staf media melihat isi doa | Hak modul + schema terpisah + audit baca + test pgTAP per peran |
| Spam/bot pada form publik | Ribuan kiriman palsu | Honeypot → rate limit HMAC-IP (20 percobaan/jam, 5 tersimpan/jam) → Turnstile *fail-closed* → validasi Zod + batas ukuran 8 KB |
| **Penipuan rekening persembahan** | Akun staf diretas lalu rekening diganti | Hak khusus, audit, email notifikasi ke Superadmin + Gembala setiap perubahan, tampilan "terakhir diverifikasi pada" |
| Pengambilalihan akun staf | Password bocor | Undangan + OTP/magic link, sesi berumur terbatas, 2FA (TOTP Supabase) **wajib** untuk peran dengan hak sensitif |
| Eskalasi hak | Staf memberi dirinya Superadmin | Hanya `hak_akses.kelola`. Trigger mencegah Superadmin terakhir dihapus. Perubahan peran diaudit |
| XSS dari konten | Skrip disisipkan di isi kegiatan | Isi kaya disimpan sebagai blok terstruktur (bukan HTML mentah). HTML eksternal (Adventech) disanitasi. CSP |
| Kebocoran foto anak/lokasi | EXIF GPS di foto | Turunan tanpa metadata, file asli tidak disimpan, izin wali wajib untuk anak |
| Cache menyimpan halaman privat | Service worker menyimpan halaman pengurus | SW hanya didaftarkan di layout publik dengan daftar tolak `/pengurus`, `/api`, `/doa` |
| Rahasia bocor ke bundle | Secret key terimpor di komponen klien | `import "server-only"`, lint aturan impor, pemindaian bundle di CI |
| Kehilangan data | Salah hapus, project dijeda | Arsip sebelum hapus, backup terenkripsi bulanan, uji pulih 6 bulanan |

## 3. Auth staf

- Tidak ada pendaftaran publik. Superadmin pertama dibuat lewat prosedur bootstrap terdokumentasi (RPC sekali pakai).
- Superadmin mengundang staf lewat email → staf menetapkan login (OTP email / password).
- **2FA TOTP wajib** untuk peran dengan hak bertanda `sensitif`. Dashboard pengurus menolak aksi sensitif bila sesi belum `aal2`.
- Menonaktifkan staf mencabut akses seketika (`staf.aktif = false` dicek di `has_permission`). Riwayat audit tidak dihapus.

## 4. Form publik

Urutan pemeriksaan di Route Handler (pola dari Rinegetan, ditingkatkan):

1. `Content-Type: application/json`, body ≤ 8 KB, daftar kunci yang diizinkan.
2. Honeypot terisi → respons sukses generik, tidak disimpan.
3. Rate limit percobaan per HMAC-SHA256(IP, `FORM_HMAC_SECRET`).
4. Verifikasi Turnstile di server (timeout 5 dtk, *fail-closed*: tanpa secret → 503).
5. Validasi Zod (panjang, format kontak, tanggal kunjungan tidak lampau menurut WITA).
6. Rate limit penyimpanan → insert via secret key → respons generik.
7. Notifikasi ke pengurus berisi **"Ada 1 permohonan doa baru"** dan tautan ke portal. Tanpa isi.

Teks consent ditampilkan dengan tujuan, siapa yang membaca, dan masa simpan. Checkbox tidak tercentang default. Versi teks consent disimpan per baris.

## 5. Foto dan anak

- Foto tampil hanya bila `consent_status = 'disetujui'` dan tidak disembunyikan. Foto yang berisi anak juga harus `izin_wali = true`.
- Permintaan hapus dari jemaat → `media.sembunyikan` (seketika) → hapus permanen menyusul.
- Panduan untuk fotografer gereja: hindari wajah anak yang dapat dikenali tanpa izin wali, dan jangan memotret orang yang sedang menangis/berdoa pribadi tanpa izin.

## 6. Retensi

| Data | Retensi | Mekanisme |
| --- | --- | --- |
| Permohonan doa, rencana kunjungan | 24 bulan dikurangi jendela backup (≤ 90 hari) | pg_cron mingguan + tombol manual. Audit hanya mencatat jumlah |
| `form_rate_event` | 24 jam | Dibersihkan oleh RPC rate limit |
| Audit log | 3 tahun | Job tahunan |
| Konten arsip | Sampai dihapus pemilik konten | Manual |
| Backup | 90 hari | Rotasi manual |

## 7. Privasi pengunjung

- Tidak ada cookie pelacak dan tidak ada iklan. Analytics berupa hitungan halaman harian tanpa IP/cookie, plus Core Web Vitals anonim.
- YouTube memakai `youtube-nocookie.com` dan hanya dimuat setelah klik.
- Google Maps berupa tautan keluar, bukan embed (tidak ada cookie pihak ketiga di halaman).
- Halaman `/privasi` menjelaskan semua hal di atas dalam bahasa sederhana, termasuk kontak pengelola data.

## 8. Backup dan pemulihan

- Backup manual terenkripsi (`supabase db dump` + `age`/`gpg`) **bulanan** dan **sebelum migration** yang mengubah data.
- Simpan di dua lokasi milik gereja (mis. Google Drive akun gereja + disk lokal pengurus). Catat tanggal, checksum, dan penanggung jawab.
- Uji pemulihan ke project staging setiap 6 bulan.
- Objek Storage dicadangkan dengan skrip sinkronisasi (rclone/S3 API Supabase).

## 9. Respons insiden

1. **Hentikan.** Cabut peran/akun, rotasi secret, nonaktifkan endpoint terdampak.
2. **Amankan bukti.** Audit log, riwayat deploy, waktu, cakupan, tanpa menyebarkan PII.
3. **Nilai dampak** dan laporkan ke pimpinan jemaat. Bila data pribadi bocor, pemberitahuan kepada subjek data mengikuti UU PDP (maks. 3×24 jam).
4. **Perbaiki dan cegah.** Perbaiki policy/kode, tambah test regresi, tinjau ulang sebelum layanan dibuka.

## 10. Gerbang sebelum produksi

- [ ] Semua tabel exposed memakai RLS dan Supabase Security Advisor bersih.
- [ ] Test pgTAP per peran untuk data pastoral lulus.
- [ ] Tidak ada secret di bundle klien (pemindaian CI).
- [ ] 2FA aktif untuk semua pemegang hak sensitif.
- [ ] Teks consent dan halaman privasi disetujui pengurus.
- [ ] Backup + uji pulih tercatat.
- [ ] Domain, HTTPS, header keamanan, dan CSP (enforce) aktif.
- [ ] Rekening/QRIS persembahan diverifikasi bendahara dan ketua jemaat.
