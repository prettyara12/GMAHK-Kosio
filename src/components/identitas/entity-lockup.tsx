import NextLink from "next/link";

import { cx } from "@/lib/cx";
import { NAMA_GEREJA, NAMA_JEMAAT } from "@/lib/identitas";
import type { BerkasSimbol } from "@/lib/identitas";

import { AdventistSymbol } from "./adventist-symbol";

import type { Route } from "next";

/**
 * Lockup jemaat ala Header Adventech: simbol 36px + nama dua baris tebal kecil
 * ("Gereja Masehi Advent Hari Ketujuh" / "Jemaat Kosio"). Di HP hanya baris kedua yang
 * tampil (ARAH-VISUAL §8), tetapi nama lengkap tetap dibacakan.
 */
type Props = {
  /** Tautan ke beranda. Tanpa `href` lockup tampil sebagai teks biasa. */
  href?: string;
  className?: string;
  berkasSimbol?: BerkasSimbol;
};

export function EntityLockup({ href, className, berkasSimbol }: Props) {
  const kelas = cx(
    "flex min-h-[max(2.75rem,44px)] items-center gap-3 text-ink no-underline",
    className,
  );
  const isi = (
    <>
      <AdventistSymbol berkas={berkasSimbol} />
      <span className="flex flex-col text-(length:--text-tombol) leading-tight font-bold whitespace-nowrap">
        <span className="max-sm:sr-only">{NAMA_GEREJA}</span> <span>{NAMA_JEMAAT}</span>
      </span>
    </>
  );
  if (href) {
    return (
      <NextLink href={href as Route} className={kelas}>
        {isi}
      </NextLink>
    );
  }
  return <div className={kelas}>{isi}</div>;
}
