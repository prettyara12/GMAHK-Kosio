import { cx } from "@/lib/cx";
import { SIMBOL_ADVENT } from "@/lib/identitas";
import type { BerkasSimbol } from "@/lib/identitas";

/**
 * Simbol resmi Gereja Advent (DESIGN-SYSTEM §5.2): berkas SVG resmi ditampilkan apa adanya
 * lewat `<img>`, sehingga warna dan bentuknya tidak bisa diubah CSS halaman. Tidak ada
 * filter, rotasi, pewarnaan ulang, atau pemotongan. Tema Gelap memakai berkas versi putih.
 * Tingginya mengikuti `className` (bawaan 36px, logo Header Adventech) dan lebarnya
 * mengikuti rasio berkas.
 *
 * Tanpa berkas resmi komponen ini tidak menampilkan apa pun.
 */
type Props = {
  /** Kosongkan bila simbol berada di dalam tautan/teks yang sudah menyebut nama gereja. */
  alt?: string;
  className?: string;
  /** Hanya untuk test. Bawaan: berkas di `src/lib/identitas.ts`. */
  berkas?: BerkasSimbol;
};

export function AdventistSymbol({ alt = "", className, berkas = SIMBOL_ADVENT }: Props) {
  if (!berkas.src) return null;
  const gelap = berkas.srcGelap ?? berkas.src;
  const dasar = cx("block h-9 w-auto shrink-0", className);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG resmi dipakai apa adanya */}
      <img
        src={berkas.src}
        alt={alt}
        width={berkas.lebar}
        height={berkas.tinggi}
        className={cx(dasar, gelap !== berkas.src && "gelap:hidden")}
      />
      {gelap !== berkas.src ? (
        // eslint-disable-next-line @next/next/no-img-element -- SVG resmi dipakai apa adanya
        <img
          src={gelap}
          alt={alt}
          width={berkas.lebar}
          height={berkas.tinggi}
          className={cx(dasar, "hidden gelap:block")}
        />
      ) : null}
    </>
  );
}
