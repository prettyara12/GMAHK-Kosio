import NextLink from "next/link";

import type { Route } from "next";
import type { ReactNode } from "react";

type PropsTautanDasar = {
  href: string;
  eksternal?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Tautan tanpa gaya untuk komponen yang seluruh bidangnya bisa diklik (Sampul, KartuInfo,
 * DaftarBernomor). Tautan ke situs lain membuka tab baru dengan rel aman dan keterangan
 * pembaca layar, sama seperti `Link`.
 */
export function TautanDasar({ href, eksternal = false, className, children }: PropsTautanDasar) {
  if (eksternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children} <span className="sr-only">(membuka situs lain)</span>
      </a>
    );
  }
  return (
    <NextLink href={href as Route} className={className}>
      {children}
    </NextLink>
  );
}
