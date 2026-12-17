import { cx } from "@/lib/cx";

import type { ComponentProps, ReactNode } from "react";

/**
 * Band: seksi selebar layar dengan ritme ruang prototipe (`.band`): padding atas-bawah
 * `clamp(48px, 7vw, 96px)`, samping `max(5vw, 12px)` plus area aman, isi dibatasi 1240px.
 * Ritme bidang (ARAH-VISUAL §7): polos → aksen-800 (warta, ajakan) → polos → aksen-900 (footer).
 * Bidang aksen menimpa token semantik (`skema-aksen-*`, DESIGN-SYSTEM §2.6) sehingga judul,
 * tautan, tombol, dan cincin fokus di dalamnya otomatis berwarna putih/aksen-50.
 */
export type BidangBand = "polos" | "aksen-800" | "aksen-900";

const KELAS_BIDANG: Record<BidangBand, string> = {
  polos: "",
  "aksen-800": "skema-aksen-800 bg-bg text-ink-body",
  "aksen-900": "skema-aksen-900 bg-bg text-ink-body",
};

type Props = Omit<ComponentProps<"section">, "children" | "ref"> & {
  bidang?: BidangBand;
  /** Elemen pembungkus; `footer` untuk Footer, `div` bila bukan seksi bermakna. */
  sebagai?: "section" | "footer" | "div";
  /** Kelas untuk kontainer isi (maks. 1240px), mis. grid kolom. */
  kelasIsi?: string;
  children: ReactNode;
};

export function Band({
  bidang = "polos",
  sebagai: Elemen = "section",
  kelasIsi,
  className,
  children,
  ...props
}: Props) {
  return (
    <Elemen
      {...props}
      data-bidang={bidang}
      className={cx(
        "py-[clamp(3rem,7vw,6rem)] pr-[max(5vw,0.75rem,env(safe-area-inset-right))] pl-[max(5vw,0.75rem,env(safe-area-inset-left))]",
        KELAS_BIDANG[bidang],
        className,
      )}
    >
      <div className={cx("mx-auto max-w-halaman", kelasIsi)}>{children}</div>
    </Elemen>
  );
}
