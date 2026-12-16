import { cx } from "@/lib/cx";

import { TautanDasar } from "./tautan-dasar";

import type { CSSProperties, ReactNode } from "react";

/**
 * Daftar bernomor ala `Lessons.vue` (DESIGN-SYSTEM §5.1): nomor `text-2xl` tebal abu
 * (dekoratif, `aria-hidden`), judul `text-xl` tebal (primer bila tautan), keterangan abu.
 * Butir aktif: nomor dalam lingkaran bidang tombol atau warna konten.
 * Kolom nomor selebar nomor terpanjang (subgrid), jadi bisa juga berisi jam (tata ibadah).
 */
export type ButirBernomor = {
  nomor: string | number;
  judul: string;
  href?: string;
  eksternal?: boolean;
  keterangan?: ReactNode;
  aktif?: boolean;
};

type PropsDaftarBernomor = {
  butir: ButirBernomor[];
  /** Keterangan pembaca layar untuk butir aktif. */
  labelAktif?: string;
  /** Warna konten (DESIGN-SYSTEM §2.2) untuk lingkaran butir aktif. */
  warnaKonten?: string;
  className?: string;
};

export function DaftarBernomor({
  butir,
  labelAktif = "sedang berjalan",
  warnaKonten,
  className,
}: PropsDaftarBernomor) {
  const gaya = warnaKonten ? ({ "--color-konten": warnaKonten } as CSSProperties) : undefined;

  return (
    <ol
      style={gaya}
      className={cx("grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-4", className)}
    >
      {butir.map((b) => (
        <li
          key={`${b.nomor}-${b.judul}`}
          className="col-span-2 grid grid-cols-subgrid items-center"
        >
          <span
            aria-hidden="true"
            className={cx(
              "justify-self-center font-bold tabular-nums",
              b.aktif
                ? cx(
                    "grid size-10 place-items-center rounded-full bg-[var(--color-konten,var(--color-tombol))] text-base",
                    warnaKonten ? "text-white" : "text-tombol-teks",
                  )
                : "min-w-10 text-center text-2xl leading-none text-ink-faint",
            )}
          >
            {b.nomor}
          </span>
          <div className="min-w-0">
            {b.href ? (
              <TautanDasar
                href={b.href}
                eksternal={b.eksternal}
                className="text-xl leading-snug font-bold text-primary no-underline hover:underline"
              >
                {b.judul}
              </TautanDasar>
            ) : (
              <span className="text-xl leading-snug font-bold text-ink">{b.judul}</span>
            )}
            {b.aktif ? <span className="sr-only"> ({labelAktif})</span> : null}
            {b.keterangan ? (
              <span className="block text-sm text-ink-body">{b.keterangan}</span>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
