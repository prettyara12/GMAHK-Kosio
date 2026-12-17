import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import TataLetakPublik from "./layout";

vi.mock("next/navigation", () => ({ usePathname: () => "/ibadah" }));

describe("Tata letak publik", () => {
  it("urutan landmark: header, main, footer, nav bawah", () => {
    render(
      <TataLetakPublik>
        <h1>Isi</h1>
      </TataLetakPublik>,
    );

    const header = screen.getByRole("banner");
    const main = screen.getByRole("main");
    const footer = screen.getByRole("contentinfo");
    const navBawah = screen.getByRole("navigation", { name: "Navigasi bawah" });
    const urut = [header, main, footer, navBawah];
    for (let i = 1; i < urut.length; i++) {
      expect(urut[i - 1]!.compareDocumentPosition(urut[i]!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    }
    expect(main).toContainElement(screen.getByRole("heading", { name: "Isi" }));
  });

  it("tab pertama menjangkau tautan lewati yang menuju isi utama", async () => {
    const pengguna = userEvent.setup();
    render(
      <TataLetakPublik>
        <h1>Isi</h1>
      </TataLetakPublik>,
    );

    await pengguna.tab();
    const lewati = screen.getByRole("link", { name: "Lewati ke isi utama" });
    expect(lewati).toHaveFocus();
    expect(lewati).toHaveAttribute("href", "#utama");
    expect(screen.getByRole("main")).toHaveAttribute("id", "utama");
  });

  it("halaman aktif dari URL ditandai di NavBawah", () => {
    render(
      <TataLetakPublik>
        <h1>Isi</h1>
      </TataLetakPublik>,
    );

    expect(screen.getByRole("link", { name: "Ibadah" })).toHaveAttribute("aria-current", "page");
  });
});
