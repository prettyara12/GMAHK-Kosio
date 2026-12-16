import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LabelGrup } from "./label-grup";

describe("LabelGrup", () => {
  it("menjadi heading dengan tingkat yang diminta", () => {
    render(<LabelGrup judul="Sabat ini" level={3} />);

    expect(screen.getByRole("heading", { level: 3, name: "Sabat ini" })).toBeInTheDocument();
  });

  it("heading h2 secara bawaan dan tanpa tautan bila tidak diminta", () => {
    render(<LabelGrup judul="Sabat ini" />);

    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("tautan 'Lihat semua' menyebut nama grup untuk pembaca layar", () => {
    render(<LabelGrup judul="Kegiatan mendatang" lihatSemua={{ href: "/kegiatan" }} />);

    const tautan = screen.getByRole("link", { name: "Lihat semua Kegiatan mendatang" });
    expect(tautan).toHaveAttribute("href", "/kegiatan");
  });
});
