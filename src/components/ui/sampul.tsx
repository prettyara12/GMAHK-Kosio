import { cx } from "@/lib/cx";

import { GambarSampul } from "./gambar-sampul";
import { TautanDasar } from "./tautan-dasar";

import type { CSSProperties } from "react";

/**
 * Sampul ala Adventech (DESIGN-SYSTEM §5.1): `folio` potret 250×335 (128px lebar di HP,
 * rasio tetap agar sampul penerbit tidak terpotong), `square` 1:1, `tile` dan `banner` 16:9.
 * Gambar + radius 4px + bayangan sampul. Judul `text-xl` tebal, meta kapital `text-sm`.
 * Bila punya tautan, sampul naik 4px saat hover (MOTION §4.3).
 */
export type VarianSampul = "folio" | "square" | "tile" | "banner";

/** Lebar kartu (sampul + teks di bawahnya), agar teks tidak melebar melewati sampul. */
const LEBAR: Record<VarianSampul, string> = {
  folio: "w-32 sm:w-[250px]",
  square: "w-32 sm:w-48",
  tile: "w-full",
  banner: "w-full",
};

const RASIO: Record<VarianSampul, string> = {
  folio: "aspect-[250/335]",
  square: "aspect-square",
  tile: "aspect-video",
  banner: "aspect-video",
};

const UKURAN: Record<VarianSampul, string> = {
  folio: "(min-width: 640px) 250px, 128px",
  square: "(min-width: 640px) 192px, 128px",
  tile: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  banner: "(min-width: 1240px) 1240px, 100vw",
};

type PropsSampul = {
  varian?: VarianSampul;
  judul: string;
  meta?: string;
  /** Tingkat heading judul. */
  level?: 2 | 3 | 4;
  /** Gambar sampul. `alt` kosong bila judul sudah tampil di bawahnya. */
  gambar?: { src: string; alt: string };
  /** Warna konten (DESIGN-SYSTEM §2.2), sudah lolos uji kontras putih di server. */
  warnaKonten?: string;
  href?: string;
  eksternal?: boolean;
  className?: string;
};

export function Sampul({
  varian = "folio",
  judul,
  meta,
  level = 3,
  gambar,
  warnaKonten,
  href,
  eksternal = false,
  className,
}: PropsSampul) {
  const Judul = `h${level}` as const;
  const pengganti = (
    <span
      aria-hidden="true"
      className="flex size-full flex-col justify-between gap-2 overflow-hidden p-4 text-white"
    >
      <span className="text-xl leading-tight font-black">{judul}</span>
      {meta ? <span className="text-xs font-bold tracking-grup uppercase">{meta}</span> : null}
    </span>
  );
  const gaya = warnaKonten ? ({ "--color-konten": warnaKonten } as CSSProperties) : undefined;

  const isi = (
    <>
      <div
        style={gaya}
        className={cx(
          "relative w-full overflow-hidden rounded-sampul bg-[var(--color-konten,var(--color-aksen-800))] shadow-sampul",
          RASIO[varian],
          href &&
            "transition-transform duration-(--dur-angkat) ease-angkat group-hover:translate-y-(--angkat)",
        )}
      >
        {gambar ? (
          <GambarSampul
            src={gambar.src}
            alt={gambar.alt}
            sizes={UKURAN[varian]}
            pengganti={pengganti}
          />
        ) : (
          pengganti
        )}
      </div>
      <div className="mt-4 flex flex-col gap-1">
        <Judul className="text-xl leading-snug font-bold">{judul}</Judul>
        {meta ? (
          <span className="text-sm font-bold tracking-grup break-words text-ink-body uppercase">
            {meta}
          </span>
        ) : null}
      </div>
    </>
  );

  const lebarKartu = cx(LEBAR[varian], "max-w-full");
  if (href) {
    return (
      <TautanDasar
        href={href}
        eksternal={eksternal}
        className={cx("group flex flex-col text-ink no-underline", lebarKartu, className)}
      >
        {isi}
      </TautanDasar>
    );
  }
  return <div className={cx("flex flex-col", lebarKartu, className)}>{isi}</div>;
}
