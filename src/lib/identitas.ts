/**
 * Identitas resmi jemaat (DESIGN-SYSTEM §5.2).
 *
 * Simbol Advent HANYA boleh berasal dari berkas resmi yang diberikan pemilik (keputusan
 * pemilik KOS-006; konfirmasi Ketua: OPERASI-KONTEN butir 12). Jangan menggambar ulang,
 * mewarnai ulang, atau mengambilnya dari sumber lain. Selama berkas belum ada, nilainya
 * `null` dan `AdventistSymbol` tidak menampilkan apa pun (tidak ada logo pengganti).
 *
 * Saat berkas tiba: taruh di `public/identitas/`, isi `src` (versi untuk latar terang) dan
 * `srcGelap` (versi putih untuk tema Gelap), lalu sesuaikan `lebar`/`tinggi` dengan
 * `viewBox` berkas agar rasio aslinya terjaga.
 */
export type BerkasSimbol = {
  src: string | null;
  srcGelap: string | null;
  lebar: number;
  tinggi: number;
};

export const SIMBOL_ADVENT: BerkasSimbol = {
  src: null,
  srcGelap: null,
  lebar: 36,
  tinggi: 36,
};

export const NAMA_GEREJA = "Gereja Masehi Advent Hari Ketujuh";
export const NAMA_JEMAAT = "Jemaat Kosio";
