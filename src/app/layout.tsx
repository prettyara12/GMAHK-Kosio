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
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
