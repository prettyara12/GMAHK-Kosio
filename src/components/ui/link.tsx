import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import NextLink from "next/link";

import { cx } from "@/lib/cx";

import type { Route } from "next";
import type { ReactNode } from "react";

/**
 * Tautan teks (DESIGN-SYSTEM §5.1): warna primer.
 * - `isi`: di dalam paragraf, selalu bergaris bawah (offset 3px).
 * - `navigasi`: bergaris bawah saat hover.
 * Tautan ke situs lain membuka tab baru, diberi ikon ↗ dan keterangan pembaca layar.
 */
export type VarianTautan = "isi" | "navigasi";

const VARIAN: Record<VarianTautan, string> = {
  isi: "underline",
  navigasi: "no-underline hover:underline",
};

type PropsTautan = {
  href: string;
  varian?: VarianTautan;
  eksternal?: boolean;
  className?: string;
  children: ReactNode;
};

export function Link({
  href,
  varian = "isi",
  eksternal = false,
  className,
  children,
}: PropsTautan) {
  const kelas = cx(
    "text-primary underline-offset-[3px] transition-colors duration-(--dur-hover) hover:text-primary-hover",
    VARIAN[varian],
    className,
  );

  if (eksternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cx(kelas, "inline-flex items-baseline gap-0.5")}
      >
        {children}
        <ArrowUpRightIcon aria-hidden="true" className="size-[0.875em] shrink-0 self-center" />{" "}
        <span className="sr-only">(membuka situs lain)</span>
      </a>
    );
  }
  return (
    <NextLink href={href as Route} className={kelas}>
      {children}
    </NextLink>
  );
}
