import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ShimmerDaftar } from "./shimmer";

describe("ShimmerDaftar", () => {
  it("mengumumkan satu status memuat dan menyembunyikan kerangka dari pembaca layar", () => {
    render(<ShimmerDaftar baris={3} label="Memuat kegiatan" />);

    const status = screen.getByRole("status", { name: "Memuat kegiatan" });
    expect(status).toHaveAttribute("aria-busy", "true");
    const kerangka = status.querySelectorAll(".shimmer");
    expect(kerangka).toHaveLength(9);
    for (const k of kerangka) expect(k).toHaveAttribute("aria-hidden", "true");
  });
});
