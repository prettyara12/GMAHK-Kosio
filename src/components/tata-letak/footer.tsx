import NextLink from "next/link";

import { NAMA_GEREJA, NAMA_JEMAAT } from "@/lib/identitas";
import { NAV_FOOTER, TAUTAN_PORTAL } from "@/lib/navigasi";
import type { TautanNav } from "@/lib/navigasi";

import { Band } from "./band";

import type { Route } from "next";
import type { ReactNode } from "react";

/**
 * Footer (DESIGN-SYSTEM §5.2, prototipe `footer`): Band `aksen-900`, judul kolom putih tebal,
 * isi dan tautan aksen-50. Empat kolom di desktop, dua di tablet, satu di HP. Baris kaki
 * memuat catatan dan tautan Portal Pengurus yang kecil (ARSITEKTUR-INFORMASI §2).
 * Data jemaat (alamat, kontak, media sosial) datang dari Pengaturan (KOS-101) lewat props;
 * yang belum diisi tidak ditampilkan, kecuali alamat yang ditandai "menyusul".
 */
export type InfoFooter = {
  /** Baris alamat. Kosong: "Alamat lengkap menyusul". */
  alamat?: string[];
  kontak?: TautanNav[];
  mediaSosial?: TautanNav[];
};

type Props = {
  info?: InfoFooter;
  /** Catatan di baris kaki, mis. penanda isi contoh. */
  catatan?: ReactNode;
};

const KELAS_TAUTAN =
  "inline-flex min-h-[max(2.75rem,44px)] items-center text-ink-body underline-offset-[3px] hover:text-ink hover:underline";

export function Footer({ info = {}, catatan }: Props) {
  const { alamat = [], kontak = [], mediaSosial = [] } = info;
  return (
    <Band
      sebagai="footer"
      bidang="aksen-900"
      className="text-sm"
      kelasIsi="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
    >
      <div>
        <p className="mb-1.5 font-bold text-ink">
          {NAMA_GEREJA} {NAMA_JEMAAT}
        </p>
        <address className="not-italic">
          {alamat.length > 0 ? (
            alamat.map((baris) => (
              <span key={baris} className="block">
                {baris}
              </span>
            ))
          ) : (
            <span className="block">Alamat lengkap menyusul</span>
          )}
        </address>
        <DaftarTautan judul="Kontak" tautan={kontak} />
        <DaftarTautan judul="Media sosial" tautan={mediaSosial} eksternal />
      </div>
      {NAV_FOOTER.map((kolom) => (
        <nav key={kolom.judul} aria-label={kolom.judul}>
          <p className="mb-1.5 font-bold text-ink">{kolom.judul}</p>
          <ul>
            {kolom.tautan.map((t) => (
              <li key={t.href}>
                <NextLink href={t.href as Route} className={KELAS_TAUTAN}>
                  {t.label}
                </NextLink>
              </li>
            ))}
          </ul>
        </nav>
      ))}
      <div className="flex flex-col gap-2 border-t border-line pt-4 text-xs sm:col-span-2 lg:col-span-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <p>
          {catatan ? <>{catatan} </> : null}
          Pelajaran Sekolah Sabat disajikan melalui Adventech.
        </p>
        <NextLink
          href={TAUTAN_PORTAL.href as Route}
          className="inline-flex min-h-[max(2.75rem,44px)] shrink-0 items-center self-start text-ink-body underline underline-offset-[3px] hover:text-ink lg:self-auto"
        >
          {TAUTAN_PORTAL.label}
        </NextLink>
      </div>
    </Band>
  );
}

function DaftarTautan({
  judul,
  tautan,
  eksternal = false,
}: {
  judul: string;
  tautan: TautanNav[];
  eksternal?: boolean;
}) {
  if (tautan.length === 0) return null;
  return (
    <div className="mt-4">
      <p className="font-bold text-ink">{judul}</p>
      <ul>
        {tautan.map((t) => (
          <li key={t.href}>
            {eksternal ? (
              <a href={t.href} target="_blank" rel="noopener noreferrer" className={KELAS_TAUTAN}>
                {t.label} <span className="sr-only">(membuka situs lain)</span>
              </a>
            ) : (
              <a href={t.href} className={KELAS_TAUTAN}>
                {t.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
