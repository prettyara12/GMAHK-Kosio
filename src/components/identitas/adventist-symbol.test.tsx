import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AdventistSymbol } from "./adventist-symbol";

const BERKAS = { src: "/uji/simbol.svg", srcGelap: "/uji/simbol-putih.svg", lebar: 40, tinggi: 36 };

describe("AdventistSymbol", () => {
  it("tanpa berkas resmi tidak menampilkan apa pun", () => {
    const { container } = render(
      <AdventistSymbol berkas={{ src: null, srcGelap: null, lebar: 36, tinggi: 36 }} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("menampilkan berkas resmi apa adanya, tanpa gaya yang mengubahnya", () => {
    render(<AdventistSymbol alt="Simbol Gereja Advent" berkas={{ ...BERKAS, srcGelap: null }} />);

    const gambar = screen.getByRole("img", { name: "Simbol Gereja Advent" });
    expect(gambar).toHaveAttribute("src", "/uji/simbol.svg");
    expect(gambar).toHaveAttribute("width", "40");
    expect(gambar).toHaveAttribute("height", "36");
    expect(gambar).not.toHaveAttribute("style");
    expect(gambar.className).not.toMatch(/filter|invert|rotate|scale|opacity|grayscale|hue/);
  });

  it("tema Gelap memakai berkas versi putih", () => {
    const { container } = render(<AdventistSymbol berkas={BERKAS} />);

    const gambar = container.querySelectorAll("img");
    expect([...gambar].map((g) => g.getAttribute("src"))).toEqual([
      "/uji/simbol.svg",
      "/uji/simbol-putih.svg",
    ]);
    expect(gambar[0]).toHaveClass("gelap:hidden");
    expect(gambar[1]).toHaveClass("hidden", "gelap:block");
    // Dekoratif bila tanpa alt: tidak dibacakan dua kali.
    expect(gambar[0]).toHaveAttribute("alt", "");
  });
});
