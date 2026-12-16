import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { KartuInfo } from "./kartu-info";

describe("KartuInfo", () => {
  it("seluruh kartu adalah satu tautan berisi judul dan deskripsi", () => {
    render(
      <KartuInfo judul="Tentang pelajaran" deskripsi="Penerbit dan penulis" href="/tentang" />,
    );

    const tautan = screen.getByRole("link", { name: "Tentang pelajaran Penerbit dan penulis" });
    expect(tautan).toHaveAttribute("href", "/tentang");
  });

  it("tautan eksternal membuka tab baru", () => {
    render(<KartuInfo judul="Adventech" href="https://adventech.io" eksternal />);

    const tautan = screen.getByRole("link", { name: "Adventech (membuka situs lain)" });
    expect(tautan).toHaveAttribute("target", "_blank");
    expect(tautan).toHaveAttribute("rel", "noopener noreferrer");
  });
});
