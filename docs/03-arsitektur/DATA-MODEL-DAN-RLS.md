# Model Data dan Row Level Security

## 1. Prinsip

- Primary key `uuid` (`gen_random_uuid()`), timestamp `timestamptz` dalam UTC.
- Nama tabel dan kolom memakai **Bahasa Indonesia** `snake_case` agar mudah dibaca pengurus teknis lokal (`kegiatan.mulai`, `warta.tanggal_sabat`).
- Setiap konten publik memiliki kolom standar: `status`, `terbit_pada`, `dibuat_pada`, `diubah_pada`, `dibuat_oleh`, `diubah_oleh`. Kolom metadata diisi **trigger** dari sesi, bukan dari klien.
- Slug unik per jenis konten. Slug dikunci setelah terbit pertama.
- `CHECK` constraint untuk panjang teks dan enum. Foreign key eksplisit.
- **Satu migration = tabel + RLS + grants + policy + trigger audit + test pgTAP.**
- Data pastoral berada di schema terpisah `pastoral` yang tidak diekspos ke Data API.

## 2. Siklus hidup konten

```text
            jadwalkan(terbit_pada)            pg_cron saat terbit_pada ≤ now()
  draft ─────────────────────────► terjadwal ──────────────────────────────► terbit
    ▲  └──────────────── terbitkan sekarang ──────────────────────────────────► │
    │                                                                           │
    └────────────────────── pulihkan ◄────── arsip ◄──────── arsipkan ──────────┘
```

Enum `public.status_konten = ('draft','terjadwal','terbit','arsip')`. Publik hanya membaca `terbit`. Hapus permanen hanya oleh hak `*.hapus` dan selalu diaudit.

## 3. Diagram relasi

```text
pengaturan_gereja (1 baris)

jadwal_rutin ─1:N─ jadwal_pengecualian
kegiatan ─0:1─ media_aset (flyer) ; kegiatan ─0:N─ album
pengumuman ─N:M─ warta (warta_pengumuman)
warta ─1:N─ warta_acara (urutan) ─0:1─ orang (petugas acara)
warta ─1:N─ petugas_jadwal ─N:1─ jenis_tugas ; petugas_jadwal ─N:1─ orang
khotbah_seri ─1:N─ khotbah ─0:1─ orang (pembicara)
album ─N:M─ media_aset (album_aset) ; media_aset ─1:N─ consent_foto
halaman (konten statis berbasis blok) ; faq ; kelompok_kecil ─0:1─ orang (pemimpin)

auth.users ─1:1─ staf ─1:1─ staf_peran ─N:1─ peran ─N:M─ hak (peran_hak)
audit_log ─N:1─ auth.users (aktor)

pastoral.permohonan_doa ; pastoral.kunjungan ; private.form_rate_event
push_langganan ; push_outbox (R4)
```

## 4. Tabel

### 4.1 Konten publik

| Tabel | Kolom inti (selain kolom standar) | Akses anon |
| --- | --- | --- |
| `pengaturan_gereja` | nama, nama_lengkap, alamat, lintang, bujur, zona_waktu (`Asia/Makassar`), telepon, whatsapp, email, tautan_sosial jsonb, maps_url, live_url | SELECT kolom publik |
| `jadwal_rutin` | judul, kategori, hari (0–6, 6 = Sabat), jam_mulai `time`, jam_selesai, lokasi, keterangan, berlaku_dari, berlaku_sampai, urutan | SELECT terbit + berlaku |
| `jadwal_pengecualian` | jadwal_id (opsional), tanggal `date`, jenis (`batal`/`ubah`/`tambah`), judul, jam_mulai, jam_selesai, lokasi, alasan | SELECT terbit |
| `kegiatan` | judul, slug, ringkasan, isi, mulai, selesai, sepanjang_hari, lokasi, kategori, flyer_id, tautan_daftar | SELECT terbit |
| `pengumuman` | judul, isi, penting bool, tayang_mulai, tayang_berakhir | SELECT terbit + dalam masa tayang |
| `warta` | tanggal_sabat `date` unik, tema, ayat_tema, catatan, matahari_terbenam_jumat (cache tampilan) | SELECT terbit |
| `warta_acara` | warta_id, bagian (`sekolah_sabat`/`khotbah`/`lain`), urutan, acara, lagu_buku (`LS`/`lain`), lagu_nomor, lagu_judul, ayat, orang_id, nama_bebas | Melalui warta terbit |
| `jenis_tugas` | nama (Khotbah, Pemimpin SS, Diakon, Musik, …), urutan | SELECT |
| `petugas_jadwal` | tanggal `date`, jenis_tugas_id, orang_id / nama_bebas, catatan | SELECT terbit |
| `orang` | nama_tampil, jabatan, foto_id, bio_singkat, **tampil_publik bool** (consent), kontak_publik | SELECT bila tampil_publik |
| `khotbah_seri` / `khotbah` | judul, slug, tanggal, pembicara (orang_id / nama_bebas), ayat_utama, ringkasan, youtube_id, durasi | SELECT terbit |
| `album` | judul, slug, kegiatan_id, tanggal, deskripsi, sampul_id | SELECT terbit |
| `media_aset` | path, mime, lebar, tinggi, varian jsonb (url per lebar/format), alt, keterangan, consent_status (`menunggu`/`disetujui`/`ditolak`/`dicabut`), ada_anak bool, izin_wali bool, disembunyikan_pada | SELECT bila disetujui + tidak disembunyikan + (tanpa anak atau izin_wali) |
| `album_aset` | album_id, aset_id, urutan | Melalui keduanya |
| `consent_foto` | aset_id, jenis (`lisan`/`tertulis`/`formulir`), dicatat_oleh, dicatat_pada, rujukan | Tidak |
| `halaman` | slug (`kunjungi`, `tentang`, `persembahan`, …), judul, blok jsonb (tervalidasi Zod + CHECK `jsonb_typeof`) | SELECT terbit |
| `faq` | pertanyaan, jawaban, grup, urutan | SELECT terbit |
| `kelompok_kecil` | nama, wilayah, hari, jam, pemimpin_id, kontak_publik | SELECT terbit |

### 4.2 Staf, akses, dan audit

| Tabel | Kolom | Akses |
| --- | --- | --- |
| `staf` | user_id (PK, FK auth.users), nama, aktif bool, dibuat_pada | Staf membaca dirinya; `staf.kelola` membaca semua |
| `peran` | kode (PK), nama, deskripsi, sistem bool, urutan | `hak_akses.kelola` |
| `hak` | kode (PK, mis. `kegiatan.kelola`), modul, label, sensitif bool | Katalog, hanya diisi migration |
| `peran_hak` | peran_kode, hak_kode | `hak_akses.kelola` |
| `staf_peran` | user_id (PK), peran_kode | `hak_akses.kelola` |
| `audit_log` | id, terjadi_pada, aktor_id, aksi, entitas, entitas_id, field_berubah text[], ringkasan jsonb (tersanitasi) | SELECT `audit.lihat`. Tidak bisa ditulis langsung |

### 4.3 Pastoral (schema `pastoral`, tidak diekspos Data API)

| Tabel | Kolom | Akses |
| --- | --- | --- |
| `pastoral.permohonan_doa` | nama (opsional), kontak (opsional), isi (1–2000), ingin_dihubungi, status (`baru`/`didoakan`/`selesai`), consent_versi, consent_pada, ditangani_oleh, ditangani_pada | Insert: hanya Route Handler (secret key). Baca/ubah status: RPC dengan hak `pastoral.lihat` / `pastoral.kelola` |
| `pastoral.kunjungan` | nama, kontak, tanggal_rencana, jumlah_orang, kebutuhan, status, consent_* | Idem |
| `private.form_rate_event` | form, ip_hash (HMAC), terjadi_pada | Hanya via RPC `check_form_rate` (service role). Dibersihkan > 24 jam |

### 4.4 Notifikasi dan statistik (R4)

`push_langganan` (endpoint, kunci, kategori[], dibuat_pada), `push_outbox` (payload, kategori, dijadwalkan, terkirim_pada, gagal), dan `kunjungan_halaman_harian` (path, tanggal, jumlah. Tanpa IP/cookie/PII).

## 5. RBAC berbasis hak modul

### 5.1 Katalog hak (awal)

| Modul | Hak |
| --- | --- |
| Konten | `pengumuman.kelola`, `kegiatan.kelola`, `jadwal.kelola`, `halaman.kelola`, `faq.kelola`, `kelompok_kecil.kelola` |
| Sabat | `warta.kelola`, `petugas.kelola`, `khotbah.kelola` |
| Media | `media.kelola`, `media.consent` (mencatat/mencabut consent), `media.sembunyikan` |
| Orang | `orang.kelola` |
| Persembahan | `persembahan.kelola` (sensitif) |
| Pastoral | `pastoral.lihat` (sensitif), `pastoral.kelola` (sensitif), `pastoral.hapus_kedaluwarsa` |
| Hapus permanen | `konten.hapus` |
| Sistem | `pengaturan.kelola`, `staf.kelola`, `hak_akses.kelola`, `audit.lihat`, `push.kirim` |

### 5.2 Peran bawaan (dapat diubah Superadmin)

| Hak ↓ / Peran → | Superadmin | Gembala | Ketua | Sekretaris | Editor Media | Pastoral | Bendahara |
| --- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Konten (pengumuman, kegiatan, jadwal, halaman, faq, KK) | ✓ | ✓ | ✓ | ✓ | kegiatan saja | | |
| Warta, petugas | ✓ | ✓ | ✓ | ✓ | | | |
| Khotbah, media, consent | ✓ | ✓ | | | ✓ | | |
| Orang (pelayan) | ✓ | ✓ | ✓ | ✓ | | | |
| Persembahan | ✓ | | | | | | ✓ |
| Pastoral lihat/kelola | ✓ | ✓ | | | | ✓ | |
| Hapus permanen | ✓ | | | | | | |
| Pengaturan, staf, hak akses, audit | ✓ | | audit | | | | |

Superadmin adalah peran `sistem`. Trigger menolak perubahan yang membuat **tidak ada Superadmin aktif**.

### 5.3 Fungsi inti

```sql
create or replace function private.has_permission(p_hak text)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.staf s
    join public.staf_peran sp on sp.user_id = s.user_id
    join public.peran_hak ph on ph.peran_kode = sp.peran_kode
    where s.user_id = (select auth.uid())
      and s.aktif
      and ph.hak_kode = p_hak
  );
$$;
revoke all on function private.has_permission(text) from public;
-- anon ikut diberi execute karena policy SELECT publik memanggilnya; untuk anon hasilnya selalu false.
-- Schema `private` tidak masuk daftar schema yang diekspos Data API, jadi fungsi ini tidak bisa dipanggil lewat REST.
grant usage on schema private to anon, authenticated;
grant execute on function private.has_permission(text) to anon, authenticated;
```

`(select auth.uid())` dibungkus subquery agar dievaluasi sekali per query (performa RLS).

### 5.4 Contoh policy (kegiatan)

```sql
alter table public.kegiatan enable row level security;
revoke all on public.kegiatan from anon, authenticated;
grant select (id, judul, slug, ringkasan, isi, mulai, selesai, sepanjang_hari,
              lokasi, kategori, flyer_id, tautan_daftar, terbit_pada)
  on public.kegiatan to anon, authenticated;
grant insert, update, delete on public.kegiatan to authenticated;

create policy kegiatan_select on public.kegiatan for select to anon, authenticated
  using (status = 'terbit' or (select private.has_permission('kegiatan.kelola')));

create policy kegiatan_insert on public.kegiatan for insert to authenticated
  with check ((select private.has_permission('kegiatan.kelola')));

create policy kegiatan_update on public.kegiatan for update to authenticated
  using ((select private.has_permission('kegiatan.kelola')))
  with check ((select private.has_permission('kegiatan.kelola')));

create policy kegiatan_delete on public.kegiatan for delete to authenticated
  using ((select private.has_permission('konten.hapus')));
```

Satu policy per operasi yang menggabungkan semua persona menghindari peringatan `multiple_permissive_policies` dari Supabase advisor.

## 6. Matriks akses ringkas

| Sumber | anon | Staf dengan hak modul | Staf tanpa hak |
| --- | --- | --- | --- |
| Konten publik (terbit) | SELECT kolom publik | CRUD (hapus butuh `konten.hapus`) | SELECT terbit |
| Draft/terjadwal/arsip | — | SELECT/CRUD | — |
| Media | SELECT bila consent sah + tidak disembunyikan | Upload/ubah; consent butuh `media.consent` | SELECT publik |
| Staf/peran/hak | — | `staf.kelola` / `hak_akses.kelola` | Baca diri sendiri |
| Audit log | — | `audit.lihat` | — |
| Pastoral | — | RPC dengan `pastoral.*`, setiap baca diaudit | — |
| Storage `media` (publik) | Baca | Tulis via Server Action | — |
| Storage `masuk` (privat) | — | Upload (signed URL) | — |

## 7. Audit

Trigger generik `private.catat_audit()` pada setiap tabel konten mencatat `aksi` (`dibuat`/`diubah`/`status_berubah`/`dihapus`), `field_berubah` (nama field saja), dan aktor dari sesi. **Tidak pernah mencatat** isi doa, kontak lengkap, token, atau URL bertanda tangan. Akses data pastoral mencatat `pastoral.dilihat` dengan jumlah baris, tanpa id.

## 8. Indeks awal

| Tabel | Indeks |
| --- | --- |
| kegiatan | `(status, mulai)`, unique `(slug)` |
| pengumuman | `(status, tayang_mulai, tayang_berakhir)` |
| jadwal_rutin | `(status, hari)` |
| jadwal_pengecualian | `(tanggal)` |
| warta | unique `(tanggal_sabat)`, `(status, tanggal_sabat desc)` |
| petugas_jadwal | `(tanggal)`, `(orang_id, tanggal)` |
| khotbah | `(status, tanggal desc)`, unique `(slug)` |
| media_aset | `(consent_status, disembunyikan_pada)` |
| audit_log | `(aktor_id, terjadi_pada desc)`, `(entitas, entitas_id, terjadi_pada desc)` |
| Semua tabel ber-`tsvector` (R3) | GIN `(cari)` |

Tambahkan indeks berikutnya hanya setelah melihat `EXPLAIN ANALYZE` dan Supabase advisor.
