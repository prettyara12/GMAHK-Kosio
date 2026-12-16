import { ChevronRightIcon } from "@heroicons/react/20/solid";

import { cx } from "@/lib/cx";

import { TautanDasar } from "./tautan-dasar";

/**
 * Kartu info ala `publishingInfo` Adventech (DESIGN-SYSTEM §5.1): `rounded` 4px, `p-4`,
 * bidang `surface-2` yang menggelap saat hover (ke warna garis), chevron dalam lingkaran
 * bidang tombol. Seluruh kartu adalah satu tautan.
 */
type PropsKartuInfo = {
  judul: string;
  deskripsi?: string;
  href: string;
  eksternal?: boolean;
  className?: string;
};

export function KartuInfo({
  judul,
  deskripsi,
  href,
  eksternal = false,
  className,
}: PropsKartuInfo) {
  return (
    <TautanDasar
      href={href}
      eksternal={eksternal}
      className={cx(
        "flex items-center gap-4 rounded-sampul bg-surface-2 p-4 text-ink no-underline transition-colors duration-(--dur-hover) hover:bg-line",
        className,
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="font-bold">{judul}</span>
        {deskripsi ? " " : null}
        {deskripsi ? <span className="text-sm text-ink-body">{deskripsi}</span> : null}
      </span>
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-full bg-tombol text-tombol-teks"
      >
        <ChevronRightIcon className="size-5" />
      </span>
    </TautanDasar>
  );
}
