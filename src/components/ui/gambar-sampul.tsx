"use client";

import Image from "next/image";
import { useState } from "react";

import type { ReactNode } from "react";

type PropsGambarSampul = {
  src: string;
  alt: string;
  sizes: string;
  /** Panel pengganti bila gambar gagal dimuat (pola prototipe `.sampul.gagal`). */
  pengganti: ReactNode;
};

/**
 * Gambar sampul. Sampul Sekolah Sabat dirujuk langsung dari URL penerbit lewat API Adventech
 * (tanpa salinan, tanpa optimasi on-demand), jadi `unoptimized`. Turunan gambar milik Kosio
 * nanti memakai custom loader (ARSITEKTUR §8).
 */
export function GambarSampul({ src, alt, sizes, pengganti }: PropsGambarSampul) {
  const [gagal, setGagal] = useState(false);

  if (gagal) return pengganti;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized
      className="object-cover"
      onError={() => setGagal(true)}
    />
  );
}
