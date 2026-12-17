import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

  it("grup membuka menu tarik-turun; grup berisi halaman aktif ikut ditandai", async () => {
    const pengguna = userEvent.setup();
    render(
      <Header
        tautan={[
          { label: "Kunjungi", href: "/kunjungi" },
          {
            label: "Ibadah",
            anak: [
              { label: "Jadwal ibadah", href: "/ibadah" },
              { label: "Matahari terbenam", href: "/ibadah/matahari-terbenam" },
            ],
          },
        ]}
        aktif="/ibadah/matahari-terbenam"
      />,
    );

    const nav = screen.getByRole("navigation", { name: "Utama" });
    const pemicu = within(nav).getByRole("button", { name: "Ibadah" });
    expect(pemicu).toHaveAttribute("data-aktif");
    expect(pemicu).toHaveAttribute("aria-haspopup", "menu");

    await pengguna.click(pemicu);
    const menu = await screen.findByRole("menu", { name: "Ibadah" });
    expect(within(menu).getByRole("menuitem", { name: "Jadwal ibadah" })).toHaveAttribute(
      "href",
      "/ibadah",
    );
    // Halaman aktif di dalam menu diberi keterangan untuk pembaca layar.
    expect(
      within(menu).getByRole("menuitem", { name: "Matahari terbenam (halaman ini)" }),
    ).toBeInTheDocument();
  });

  it("tombol Menu (tablet) membuka seluruh navigasi dalam sheet", async () => {
    const pengguna = userEvent.setup();
    render(
      <Header
        tautan={[
          { label: "Kunjungi", href: "/kunjungi" },
          { label: "Tentang", anak: [{ label: "Kepercayaan", href: "/tentang/kepercayaan" }] },
        ]}
        aktif="/kunjungi"
        ajakan={{ label: "Rencanakan kunjungan", href: "/kunjungi" }}
      />,
    );

    await pengguna.click(screen.getByRole("button", { name: "Menu" }));
    const sheet = await screen.findByRole("dialog", { name: "Menu" });
    const nav = within(sheet).getByRole("navigation", { name: "Menu" });
    expect(within(nav).getByRole("link", { name: "Kunjungi" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "Kepercayaan" })).toBeInTheDocument();
    expect(within(sheet).getByRole("link", { name: "Rencanakan kunjungan" })).toBeInTheDocument();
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
