import { ChevronRightIcon } from "@heroicons/react/20/solid";
import NextLink from "next/link";

import { cx } from "@/lib/cx";

import type { Route } from "next";

/**
 * Label grup ala `.feed-group` Adventech (DESIGN-SYSTEM §3.2, §5.1):
 * nama grup kapital tebal warna primer di kiri, "Lihat semua ›" di kanan
 * yang menjadi bidang tombol saat hover. Dipakai untuk nama grup, bukan hiasan.
 */
type PropsLabelGrup = {
  judul: string;
  /** Tingkat heading sesuai struktur halaman (bawaan h2). */
  level?: 2 | 3 | 4;
  id?: string;
  lihatSemua?: { href: string; label?: string };
  className?: string;
};

export function LabelGrup({ judul, level = 2, id, lihatSemua, className }: PropsLabelGrup) {
  const Heading = `h${level}` as const;

  return (
    <div
      className={cx("mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1", className)}
    >
      <Heading id={id} className="text-sm font-bold tracking-grup text-primary uppercase">
        {judul}
      </Heading>
      {lihatSemua ? (
        <NextLink
          href={lihatSemua.href as Route}
          className={cx(
            "-mr-1.5 inline-flex min-h-[max(2.75rem,44px)] shrink-0 items-center gap-0.5 rounded-sampul py-1.5 pr-1.5 pl-3 text-sm text-primary no-underline",
            "transition-colors duration-(--dur-hover) hover:bg-tombol hover:text-tombol-teks",
          )}
        >
          {lihatSemua.label ?? "Lihat semua"} <span className="sr-only">{judul}</span>
          <ChevronRightIcon aria-hidden="true" className="size-4" />
        </NextLink>
      ) : null}
    </div>
  );
}
