import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { NAV_UTAMA } from "@/lib/navigasi";

import { NavBawah } from "./nav-bawah";

const pathname = vi.hoisted(() => ({ nilai: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.nilai }));

describe("NavBawah", () => {
  it("empat tujuan: Beranda, Ibadah, Warta, Menu", () => {
    render(<NavBawah menu={NAV_UTAMA} />);

    const nav = screen.getByRole("navigation", { name: "Navigasi bawah" });
    const butir = within(nav).getAllByRole("listitem");
    expect(butir.map((b) => b.textContent)).toEqual(["Beranda", "Ibadah", "Warta", "Menu"]);
    expect(within(nav).getByRole("button", { name: "Menu" })).toBeInTheDocument();
  });

  it.each([
    ["/", "Beranda"],
    ["/ibadah/matahari-terbenam", "Ibadah"],
    ["/warta/2026-12-19", "Warta"],
  ])("di %s butir %s aktif", (jalur, label) => {
    pathname.nilai = jalur;
    render(<NavBawah menu={NAV_UTAMA} />);

    const nav = screen.getByRole("navigation", { name: "Navigasi bawah" });
    const aktif = within(nav)
      .getAllByRole("link")
      .filter((a) => a.getAttribute("aria-current") === "page");
    expect(aktif.map((a) => a.textContent)).toEqual([label]);
  });

  it("halaman di luar tiga tujuan tidak menandai butir mana pun", () => {
    pathname.nilai = "/kegiatan";
    render(<NavBawah menu={NAV_UTAMA} />);

    expect(
      within(screen.getByRole("navigation", { name: "Navigasi bawah" }))
        .getAllByRole("link")
        .some((a) => a.hasAttribute("aria-current")),
    ).toBe(false);
  });

  it("Menu membuka sheet berisi seluruh navigasi utama", async () => {
    pathname.nilai = "/kegiatan";
    const pengguna = userEvent.setup();
    render(
      <NavBawah menu={NAV_UTAMA} ajakan={{ label: "Rencanakan kunjungan", href: "/kunjungi" }} />,
    );

    await pengguna.click(screen.getByRole("button", { name: "Menu" }));
    const sheet = await screen.findByRole("dialog", { name: "Menu" });
    expect(within(sheet).getByRole("link", { name: "Kegiatan" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(sheet).getByRole("link", { name: "Kepercayaan" })).toBeInTheDocument();
    expect(within(sheet).getByRole("link", { name: "Rencanakan kunjungan" })).toBeInTheDocument();
  });

  it("aktif dari props menggantikan URL (katalog)", () => {
    pathname.nilai = "/";
    render(<NavBawah menu={NAV_UTAMA} aktif="/warta" />);

    expect(screen.getByRole("link", { name: "Warta" })).toHaveAttribute("aria-current", "page");
  });
});
