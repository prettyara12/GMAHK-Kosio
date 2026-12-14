# Deployment dan Operasi

## 1. Model biaya pilot

| Layanan | Paket | Batas yang dipantau | Ambang tindakan |
| --- | --- | --- | --- |
| Vercel | Hobby (pilot; tinjau syarat sebelum produksi, ADR-008) | Bandwidth, fungsi | 70% → tinjau cache |
| Supabase | Free × 2 project (produksi, staging) | DB 500 MB, Storage 1 GB, egress | Storage: 70% peringatan, 85% bekukan upload non-kritis, 95% rapat kapasitas |
| Cloudflare Turnstile | Gratis | — | — |
| Resend | Gratis (setelah domain) | Kuota email/bulan | Hanya notifikasi tanpa isi |
| Sentry | Developer (gratis) | Event/bulan | Sampling 10% performa |
| YouTube | Gratis | Kuota Data API (bila status live otomatis dipakai) | Cek hanya pada jendela ibadah |
| Domain | **Berbayar** (≈ tahunan) | — | Disarankan `.or.id` (organisasi) atau `.org` |

Harga dan kuota penyedia bisa berubah, jadi periksa ulang saat rilis.

## 2. Penyiapan awal (sekali)

1. Buat organisasi GitHub/akun milik **gereja** (bukan akun pribadi pengembang), lalu transfer repo ini ke sana bila perlu.
2. Supabase: buat project `kosio-staging` dan `kosio-produksi` (region Singapore). Simpan *project ref* di brankas operasional gereja, bukan di repo.
3. Supabase Auth: matikan pendaftaran publik, aktifkan email OTP + TOTP MFA, atur Site URL dan redirect URL.
4. Vercel: hubungkan repo, set variabel lingkungan per lingkungan (lihat [Arsitektur §13](../03-arsitektur/ARSITEKTUR.md#13-lingkungan)).
5. Turnstile: buat site key untuk domain produksi dan staging.
6. Jalankan migration ke staging → bootstrap Superadmin pertama → undang staf uji.
7. Domain: atur DNS ke Vercel, dan SPF/DKIM/DMARC untuk Resend.

## 3. Runbook rutin

| Frekuensi | Tugas | Penanggung jawab |
| --- | --- | --- |
| Mingguan | Periksa dashboard: warta Sabat sudah terjadwal? Ada permohonan doa belum ditangani? | Sekretaris / Gembala |
| Mingguan (otomatis) | Retensi data pastoral, pembersihan rate limit | pg_cron |
| Bulanan | Backup terenkripsi DB + Storage. Cek kuota. Pembaruan dependensi | Admin teknis |
| Triwulan | Tinjau daftar staf aktif dan peran. Impor jadwal petugas triwulan berikutnya | Ketua + Superadmin |
| 6 bulanan | Uji pemulihan backup ke staging | Admin teknis |
| Tahunan | Perpanjang domain. Tinjau teks consent dan privasi. Tinjau syarat hosting | Ketua + Admin teknis |

## 4. Pemantauan

- **Sentry**: galat server/klien (tanpa PII, `beforeSend` menghapus body form).
- **Speed Insights**: Core Web Vitals lapangan.
- **Health check** harian: endpoint `/api/kesehatan` memeriksa koneksi DB (tanpa data), dipanggil pg_cron/GitHub Actions. Ini juga mencegah project Free dijeda.
- **Supabase Advisor** (keamanan + performa) dicek setiap selesai migration.

## 5. Pemulihan

| Kejadian | Langkah |
| --- | --- |
| Deploy rusak | Vercel *Instant Rollback* ke deploy sebelumnya |
| Migration salah | Migration koreksi (bukan edit migration lama). Bila data rusak, pulihkan dari backup ke staging, ekstrak, lalu terapkan |
| Project Supabase dijeda | Pulihkan dari dashboard. Konten publik tetap tersaji dari cache selama jeda singkat |
| Akun staf diretas | Nonaktifkan staf → cabut sesi → rotasi secret bila perlu → tinjau audit → periksa halaman persembahan |
| Secret bocor | Rotasi di penyedia → perbarui Vercel → redeploy → tinjau log |
