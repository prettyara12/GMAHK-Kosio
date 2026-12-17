/**
 * Struktur navigasi situs publik (ARSITEKTUR-INFORMASI §2). Dipakai Header, NavBawah,
 * menu HP, dan Footer agar tujuan dan labelnya selalu sama.
 * Sebagian rute baru dibuat di R1–R3; tautannya sudah disiapkan di sini.
 */
export type TautanNav = { label: string; href: string };

/** Butir navigasi utama: tautan langsung, atau grup dengan anak (menu tarik-turun). */
export type ButirNav = TautanNav | { label: string; anak: TautanNav[] };

export function punyaAnak(butir: ButirNav): butir is { label: string; anak: TautanNav[] } {
  return "anak" in butir;
}

export const NAV_UTAMA: ButirNav[] = [
  { label: "Kunjungi", href: "/kunjungi" },
  {
    label: "Ibadah",
    anak: [
      { label: "Jadwal ibadah", href: "/ibadah" },
      { label: "Warta jemaat", href: "/warta" },
      { label: "Sekolah Sabat", href: "/sekolah-sabat" },
      { label: "Matahari terbenam", href: "/ibadah/matahari-terbenam" },
    ],
  },
  { label: "Kegiatan", href: "/kegiatan" },
  { label: "Khotbah", href: "/khotbah" },
  {
    label: "Tentang",
    anak: [
      { label: "Tentang kami", href: "/tentang" },
      { label: "Kepercayaan", href: "/tentang/kepercayaan" },
      { label: "Pelayan jemaat", href: "/tentang/pelayan" },
      { label: "Kontak", href: "/kontak" },
    ],
  },
];

export const AJAKAN_KUNJUNGAN: TautanNav = { label: "Rencanakan kunjungan", href: "/kunjungi" };

/** Tiga tujuan langsung NavBawah; butir keempat "Menu" membuka seluruh navigasi. */
export const NAV_BAWAH = [
  { label: "Beranda", href: "/", ikon: "beranda" },
  { label: "Ibadah", href: "/ibadah", ikon: "ibadah" },
  { label: "Warta", href: "/warta", ikon: "warta" },
] as const satisfies ReadonlyArray<TautanNav & { ikon: string }>;

/** Kolom tautan Footer (di luar kolom identitas). */
export const NAV_FOOTER: Array<{ judul: string; tautan: TautanNav[] }> = [
  {
    judul: "Ibadah",
    tautan: [
      { label: "Jadwal ibadah", href: "/ibadah" },
      { label: "Warta jemaat", href: "/warta" },
      { label: "Matahari terbenam", href: "/ibadah/matahari-terbenam" },
    ],
  },
  {
    judul: "Jemaat",
    tautan: [
      { label: "Kegiatan", href: "/kegiatan" },
      { label: "Pengumuman", href: "/pengumuman" },
      { label: "Kontak", href: "/kontak" },
    ],
  },
  {
    judul: "Lainnya",
    tautan: [
      { label: "Persembahan", href: "/persembahan" },
      { label: "Privasi", href: "/privasi" },
    ],
  },
];

export const TAUTAN_PORTAL: TautanNav = { label: "Portal pengurus", href: "/pengurus" };

/**
 * Memilih tautan yang mewakili halaman `pathname`: kecocokan persis, atau awalan segmen
 * terpanjang (mis. `/ibadah/matahari-terbenam` lebih tepat daripada `/ibadah`).
 * Beranda `/` hanya cocok persis. Mengembalikan `undefined` bila tidak ada yang cocok.
 */
export function hrefAktif(daftarHref: readonly string[], pathname: string): string | undefined {
  const jalur = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  let terbaik: string | undefined;
  for (const href of daftarHref) {
    const cocok = href === "/" ? jalur === "/" : jalur === href || jalur.startsWith(`${href}/`);
    if (cocok && (terbaik === undefined || href.length > terbaik.length)) terbaik = href;
  }
  return terbaik;
}

/** Semua href dalam daftar butir, termasuk anak grup. */
export function semuaHref(butir: readonly ButirNav[]): string[] {
  return butir.flatMap((b) => (punyaAnak(b) ? b.anak.map((a) => a.href) : [b.href]));
}
