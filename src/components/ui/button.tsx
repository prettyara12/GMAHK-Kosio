import NextLink from "next/link";

import { cx } from "@/lib/cx";

import type { Route } from "next";
import type { ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Tombol pil ala Adventech (DESIGN-SYSTEM §5.1).
 * - `utama`: bidang tombol + teks kontras; hover lebih gelap + drop-shadow-lg (200ms).
 * - `garis`: garis 2px warna tautan (btn-outline adventech.io); hover menjadi bidang.
 * - `teks`: tanpa bidang, untuk aksi sekunder.
 * - `ajakan`: `utama` + bayangan ajakan. Maksimal satu per halaman.
 * Tinggi minimal 44px dan mengikuti ukuran baca (rem). Teks 14px tebal kapital.
 */
export type VarianTombol = "utama" | "garis" | "teks" | "ajakan";

const DASAR =
  "inline-flex min-h-[max(2.75rem,44px)] cursor-pointer items-center justify-center gap-2 rounded-full px-6 teks-tombol font-bold uppercase select-none " +
  "transition-[background-color,color,box-shadow,filter,transform] duration-(--dur-hover) ease-keluar " +
  "active:scale-[.98] active:duration-100 " +
  "disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100 " +
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-60";

const VARIAN: Record<VarianTombol, string> = {
  utama:
    "bg-tombol text-tombol-teks enabled:hover:bg-tombol-hover enabled:hover:drop-shadow-lg [&:is(a)]:hover:bg-tombol-hover [&:is(a)]:hover:drop-shadow-lg",
  ajakan:
    "bg-tombol text-tombol-teks shadow-ajakan enabled:hover:bg-tombol-hover [&:is(a)]:hover:bg-tombol-hover",
  garis:
    "bg-transparent text-primary inset-ring-2 inset-ring-current enabled:hover:bg-tombol enabled:hover:text-tombol-teks enabled:hover:inset-ring-tombol [&:is(a)]:hover:bg-tombol [&:is(a)]:hover:text-tombol-teks [&:is(a)]:hover:inset-ring-tombol",
  teks: "bg-transparent px-3 text-primary underline-offset-[3px] enabled:hover:underline [&:is(a)]:hover:underline",
};

export function kelasTombol(varian: VarianTombol = "utama", tambahan?: string): string {
  return cx(DASAR, VARIAN[varian], tambahan);
}

type PropsBersama = {
  varian?: VarianTombol;
  /** Ikon di kiri teks (Heroicons solid 20px), dekoratif. */
  ikon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type PropsTombol = PropsBersama &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    /** Sedang memproses: tombol nonaktif, aria-busy, teks diganti `labelMemuat`. */
    memuat?: boolean;
    labelMemuat?: string;
  };

export function Button({
  varian = "utama",
  ikon,
  className,
  children,
  memuat = false,
  labelMemuat = "Memproses…",
  type = "button",
  disabled,
  ...rest
}: PropsTombol) {
  return (
    <button
      type={type}
      disabled={disabled || memuat}
      aria-busy={memuat || undefined}
      className={kelasTombol(varian, className)}
      {...rest}
    >
      {ikon && !memuat ? <IkonTombol>{ikon}</IkonTombol> : null}
      {memuat ? labelMemuat : children}
    </button>
  );
}

type PropsTombolTautan = PropsBersama & {
  href: string;
  /** Membuka situs lain di tab baru, dengan keterangan untuk pembaca layar. */
  eksternal?: boolean;
};

/** Tautan yang tampil sebagai tombol (mis. "Rencanakan kunjungan", "Arah ke gereja"). */
export function ButtonLink({
  varian = "utama",
  ikon,
  className,
  children,
  href,
  eksternal = false,
}: PropsTombolTautan) {
  const isi = (
    <>
      {ikon ? <IkonTombol>{ikon}</IkonTombol> : null}
      {children}
    </>
  );
  if (eksternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={kelasTombol(varian, className)}
      >
        {isi} <span className="sr-only">(membuka situs lain)</span>
      </a>
    );
  }
  return (
    <NextLink href={href as Route} className={kelasTombol(varian, className)}>
      {isi}
    </NextLink>
  );
}

function IkonTombol({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="inline-flex size-[1.125rem] shrink-0 [&>svg]:size-full">
      {children}
    </span>
  );
}
