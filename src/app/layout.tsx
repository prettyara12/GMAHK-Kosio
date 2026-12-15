import { preload } from "react-dom";

import { FONT_PRELOAD } from "@/lib/font/preload";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "GMAHK Jemaat Kosio",
    template: "%s · GMAHK Jemaat Kosio",
  },
  description: "Gereja Masehi Advent Hari Ketujuh Jemaat Kosio.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  for (const href of FONT_PRELOAD) {
    preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }

  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
