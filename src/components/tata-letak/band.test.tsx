import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Band } from "./band";

describe("Band", () => {
  it("bawaan: seksi polos dengan isi dibatasi lebar halaman", () => {
    render(
      <Band aria-label="Contoh">
        <p>Isi</p>
      </Band>,
    );

    const seksi = screen.getByRole("region", { name: "Contoh" });
    expect(seksi.tagName).toBe("SECTION");
    expect(seksi).toHaveAttribute("data-bidang", "polos");
    expect(screen.getByText("Isi").parentElement).toHaveClass("max-w-halaman", "mx-auto");
  });

  it.each([
    ["aksen-800", "skema-aksen-800"],
    ["aksen-900", "skema-aksen-900"],
  ] as const)("bidang %s memakai skema warnanya", (bidang, skema) => {
    render(
      <Band bidang={bidang} aria-label="Warta">
        Isi
      </Band>,
    );

    expect(screen.getByRole("region", { name: "Warta" })).toHaveClass(skema, "bg-bg");
  });

  it("bisa menjadi elemen lain dan menerima kelas isi", () => {
    render(
      <Band sebagai="div" kelasIsi="grid">
        <span>Isi</span>
      </Band>,
    );

    const isi = screen.getByText("Isi").parentElement!;
    expect(isi).toHaveClass("grid");
    expect(isi.parentElement!.tagName).toBe("DIV");
  });
});
