import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Beranda from "./page";

describe("Beranda (placeholder)", () => {
  it("menampilkan tepat satu judul utama berisi nama jemaat", () => {
    render(<Beranda />);

    const judul = screen.getAllByRole("heading", { level: 1 });
    expect(judul).toHaveLength(1);
    expect(judul[0]).toHaveTextContent("Jemaat Kosio");
  });
});
