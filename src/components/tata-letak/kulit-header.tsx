"use client";

import { useEffect, useState } from "react";

import { cx } from "@/lib/cx";

import type { ReactNode } from "react";

/** Jarak gulir sebelum header transparan menjadi solid (MOTION §4.4). */
export const AMBANG_SOLID = 24;

/**
 * Elemen `<header>` beserta perilaku gulirnya (MOTION §4.4):
 * - bawaan: solid (`bg`, garis bawah `line`), menempel di atas saat digulir;
 * - `transparan`: tetap di atas Langit tanpa latar dan garis, warna teks mengikuti langit
 *   (`skema-langit`), lalu menjadi solid setelah 24px gulir dalam `--dur-hover`.
 * Tanpa JS, header transparan tetap terbaca karena `<noscript>` menjadikannya solid.
 */
type Props = {
  transparan?: boolean;
  className?: string;
  children: ReactNode;
};

export function KulitHeader({ transparan = false, className, children }: Props) {
  const [digulir, setDigulir] = useState(false);

  useEffect(() => {
    if (!transparan) return;
    let antre = false;
    const periksa = () => {
      antre = false;
      setDigulir(window.scrollY > AMBANG_SOLID);
    };
    const saatGulir = () => {
      if (antre) return;
      antre = true;
      requestAnimationFrame(periksa);
    };
    periksa();
    window.addEventListener("scroll", saatGulir, { passive: true });
    return () => window.removeEventListener("scroll", saatGulir);
  }, [transparan]);

  const solid = !transparan || digulir;
  return (
    <header
      data-header=""
      data-solid={solid ? "" : undefined}
      className={cx(
        "top-0 z-40 border-b transition-[background-color,border-color,color] duration-(--dur-hover) ease-keluar",
        transparan ? "fixed inset-x-0" : "sticky",
        solid
          ? "border-line bg-bg text-ink"
          : "skema-langit border-transparent bg-transparent text-ink",
        className,
      )}
    >
      {transparan ? (
        <noscript>
          {/* Tanpa JS tidak ada pemantau gulir: header tampil solid dengan warna tema. */}
          <style>{`[data-header].skema-langit{--color-ink:inherit;--color-primary:inherit;--color-fokus:inherit;--color-surface-2:inherit;background-color:var(--color-bg);border-color:var(--color-line)}`}</style>
        </noscript>
      ) : null}
      {children}
    </header>
  );
}
