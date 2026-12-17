import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Header, TombolAa } from "./header";

const TAUTAN = [
  { label: "Kunjungi", href: "/kunjungi" },
  { label: "Ibadah", href: "/ibadah" },
  { label: "Khotbah", href: "/khotbah" },
];

describe("Header", () => {
  it("memuat lockup beranda, navigasi utama, Aa, dan tombol ajakan", () => {
    render(
      <Header
        tautan={TAUTAN}
        aktif="/ibadah"
        ajakan={{ label: "Rencanakan kunjungan", href: "/kunjungi" }}
        opsiBaca={<TombolAa />}
      />,
    );

    const header = screen.getByRole("banner");
    expect(
      within(header).getByRole("link", { name: "Gereja Masehi Advent Hari Ketujuh Jemaat Kosio" }),
    ).toHaveAttribute("href", "/");
    const nav = within(header).getByRole("navigation", { name: "Utama" });
    expect(within(nav).getAllByRole("link")).toHaveLength(3);
    expect(within(nav).getByRole("link", { name: "Ibadah" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "Kunjungi" })).not.toHaveAttribute("aria-current");
    expect(within(header).getByRole("button", { name: "Opsi baca (Aa)" })).toBeInTheDocument();
    expect(within(header).getByRole("link", { name: "Rencanakan kunjungan" })).toBeInTheDocument();
  });

  it("tanpa tautan tidak membuat navigasi kosong", () => {
    render(<Header tautan={[]} />);

    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("TombolAa meneruskan props pemicu dialog", () => {
    render(<TombolAa aria-haspopup="dialog" aria-expanded={false} />);

    expect(screen.getByRole("button", { name: "Opsi baca (Aa)" })).toHaveAttribute(
      "aria-haspopup",
      "dialog",
    );
  });
});
